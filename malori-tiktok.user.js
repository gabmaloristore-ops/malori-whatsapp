// ==UserScript==
// @name         malori TCG · TikTok Shop
// @namespace    malori-tcg
// @version      1.2
// @description  Lê os pedidos do TikTok Shop e manda pra planilha e pra mesa de Separação. NF-e, etiqueta e PDF num botão só, aqui ou no card da mesa, sempre a partir de um clique do Gabriel.
// @match        https://seller-br.tiktok.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      docs.google.com
// @connect      googleusercontent.com
// @require      https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/lib/pdf-lib-1.17.1.min.js#sha256=D5pcrQeUHwgmWGyU4InYm5GMRuXBfPLVo8b2ZuO8aU8=
// @run-at       document-idle
// @noframes
// @updateURL    https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-tiktok.user.js
// @downloadURL  https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-tiktok.user.js
// ==/UserScript==
// v1.2 (26/12/2026): botão "Fazer tudo" (NF-e, etiqueta e PDF em seguida) e o PDF vai sozinho pro card da mesa. O "Fazer agora" da mesa marca as
//   caixas A/B da aba TikTok pedidos; com o Seller Center aberto, este script olha essas caixas a cada minuto e faz. Fechado, a rotina faz depois.
// v1.1 (26/12/2026): botões por pedido: Emitir NF-e, Criar etiqueta e PDF (etiqueta + NF-e). Cada um pede confirmação, confere o pedido no TikTok
//   antes, clica uma vez só na tela do próprio Seller Center e depois confere se deu certo. Nunca age sozinho e nunca cancela nada.
// v1.0 (26/12/2026): lê os pedidos a cada 15 min com o Seller Center aberto. Só o que mudou vai pra aba "Dados do script" ("Tiktok;{...}"),
//   e a mesa de Separação, quando está aberta, grava em TikTok pedidos / Vendas / Clientes e cria o card.
//   Nunca manda CPF, telefone nem e-mail. Pedido não pago é ignorado.
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (W.__maloriTikTok) return; W.__maloriTikTok = { v: '1.2' };
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfom2laoQvcuoEg1mgU9VyqoWVUuC3BFso2zn18QOVZuCAncw/formResponse', ENTRY = 'entry.881405093';
  const LOJA = '7494262052093920476', Q = `?aid=4068&locale=pt-BR&oec_seller_id=${LOJA}&seller_id=${LOJA}`;
  const DIAS = 45, CADA = 15 * 60e3, TAM = 4000, PEDACO = 24000; // o formulário recusa texto perto de 40 mil letras
  const CAIXAS = 'https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=386099996';
  const dorme = ms => new Promise(r => setTimeout(r, ms));
  const guarda = (k, v) => GM_setValue(k, JSON.stringify(v));
  const pega = (k, p) => { try { const v = GM_getValue(k, null); return v == null ? p : JSON.parse(v); } catch (e) { return p; } };

  // ---------- leitura (a mesma chamada que a página faz) ----------
  const post = async (p, b) => {
    const r = await W.fetch(p + Q, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
    let j; try { j = JSON.parse(await r.text()); } catch (e) { throw new Error('login'); }
    if (j.code !== 0) throw new Error(/login|auth|session/i.test(j.message || '') || r.status === 401 ? 'login' : 'TikTok ' + (j.code || r.status));
    return j.data;
  };
  const seg = s => { let n = Number(s || 0); if (n > 1e11) n = Math.floor(n / 1000); return n; };
  const nome = (m, s) => m === 101 ? 'A enviar' : m === 102 ? (s === 310 ? 'Entregue' : 'Enviado') : m === 103 ? 'Concluído' : m === 104 ? 'Cancelado' : '';
  const limpo = v => typeof v === 'string' && !v.includes('**') ? v.trim() : '';
  const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

  async function ler() {
    const corte = Date.now() / 1000 - DIAS * 86400; let all = [];
    for (let off = 0; off < 1000; off += 50) {
      const d = await post('/api/fulfillment/order/list', { search_condition: { condition_list: {} }, offset: off, count: 50, sort_info: '6', pagination_type: 0 });
      const l = d.main_orders || []; all.push(...l);
      const u = l[l.length - 1]; if (l.length < 50 || (u && seg(u.trade_order_module.create_time) < corte)) break;
    }
    const st = o => o.order_status_module[0].main_order_status;
    all = all.filter(o => st(o) !== 100 && (seg(o.trade_order_module.create_time) >= corte || st(o) < 103));
    const det = {};
    for (let i = 0; i < all.length; i += 20) {
      const d = await post('/api/fulfillment/order/get', { main_order_id: all.slice(i, i + 20).map(o => o.main_order_id) });
      (d.main_order || []).forEach(o => { det[o.main_order_id] = o; });
    }
    // sem o detalhe não dá pra saber o preço que o Gabriel recebe nem o endereço: esse pedido fica pra próxima leitura
    return all.filter(o => det[o.main_order_id]).sort((a, b) => seg(a.trade_order_module.create_time) - seg(b.trade_order_module.create_time)).map(o => monta(o, det[o.main_order_id])).filter(o => o.st);
  }
  function monta(o, d) {
    const t = o.trade_order_module, f = (o.fulfillment_module || [])[0] || {}, dm = (o.delivery_module || [])[0] || {}, os = o.order_status_module[0];
    const st = nome(os.main_order_status, os.main_sub_order_status), bi = d.buyer_info_module || {}, it = {};
    ((bi.shipping_address || {}).items || []).forEach(x => { it[x.key] = limpo(x.value); });
    const rev = (o.reverse_module || []).map(r => {
      const m = r.reverse_reminder && (r.reverse_reminder.items || []).find(i => i.position === 1);
      return (r.reverse_status !== 100 ? 'SOLICITADO - ' : '') + (r.reverse_type === 3 ? 'Devolução' : (m && m.message_content) || 'Cancelamento') + ': ' + (r.reverse_reason || '');
    }).join(' | ');
    let nfe = (dm.invoices || []).map(i => i.invoice_status_v2 === 11 ? 'Emitida' : i.invoice_status_v2 === 12 ? 'Cancelada' : i.invoice_status_v2 === 14 ? 'Pendente' : 'Status ' + i.invoice_status_v2).join(', ');
    if (!nfe && st === 'A enviar') nfe = 'Pendente';
    const pl = (o.print_label_module || [])[0] || {}, tem = pl.label_status === 50 || !!pl.batch_id;
    const lives = (o.order_label_module || []).map(x => { try { return x.label_express_map.sales_source_live_tag.value.v_dynamic_express.items[0].message_content; } catch (e) { return ''; } }).filter(Boolean);
    // o que o Gabriel recebe = o que o cliente pagou + a parte do cupom bancada pelo TikTok
    const pm = d.price_module || {}, v = k => Number((pm[k] || {}).price_val || 0), pago = v('sub_total'), cupom = v('platform_discount_total');
    const skus = d.sku_module || o.sku_module || [];
    return {
      id: String(o.main_order_id), st, c: seg(t.create_time), pz: seg(t.latest_tts_time), rt: seg(f.rts_time), ca: st === 'A enviar' ? seg(t.collection_cancellation_plan_time) : 0,
      ra: dm.tracking_no || dm.last_tracking_no || '', et: st === 'Cancelado' && !tem ? '' : tem ? 'Criada' : pl.label_status ? 'Não criada' : '', nf: nfe, rv: rev,
      lv: lives[0] ? lives[0].replace(/^LIVE:\s*/, '') : '', us: bi.buyer_nickname || '', no: limpo(bi.cpf_name) || it.name || '',
      en: [[it.street_name, it.street_number].filter(Boolean).join(', '), it.address_detail, it.neighborhood].filter(Boolean).join(', '),
      cd: it.geo_l2 ? `${it.geo_l2}/${it.geo_l1}` : '', cp: /^\d{8}$/.test(it.zipcode || '') ? it.zipcode.slice(0, 5) + '-' + it.zipcode.slice(5) : '',
      pm: pago > 0 ? 1 : 0,
      its: skus.map(s => { const q = Number(s.quantity) || 1, u = Number((s.sku_unit_price || {}).price_val || 0), tot = Number((s.sku_total_price || {}).price_val || 0) || u * q;
        return { n: s.sku_name && s.sku_name !== 'Padrão' ? `${s.product_name} (${s.sku_name})` : s.product_name, q, u: r2(u), r: r2(tot + (pago > 0 ? cupom * tot / pago : 0)) }; })
    };
  }

  // ---------- fila pro formulário (aba Dados do script) ----------
  const manda = txt => new Promise((ok, no) => GM_xmlhttpRequest({
    method: 'POST', url: FORM, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: ENTRY + '=' + encodeURIComponent(txt), timeout: 60000,
    onload: r => r.status === 200 ? ok() : no(new Error('planilha ' + r.status)), onerror: () => no(new Error('sem rede')), ontimeout: () => no(new Error('planilha demorou'))
  }));
  // endereço some (****) quando o pedido termina: essa mudança sozinha não conta como novidade
  const marca = o => JSON.stringify([o.st, o.pz, o.rt, o.ca, o.ra, o.et, o.nf, o.rv, o.its]);
  async function enviar(l) {
    const vistos = pega('vistos', {}), novos = l.filter(o => vistos[o.id] !== marca(o)); let n = 0;
    for (let i = 0; i < novos.length;) {
      const lote = [novos[i++]];
      while (i < novos.length && JSON.stringify(lote.concat(novos[i])).length < TAM) lote.push(novos[i++]);
      await manda('Tiktok;' + JSON.stringify({ t: Date.now(), o: lote }));
      const a = pega('vistos', {}); lote.forEach(o => { a[o.id] = marca(o); }); guarda('vistos', a); n += lote.length;
      if (i < novos.length) await dorme(1500);
    }
    const ids = new Set(l.map(o => o.id)), a = pega('vistos', {}); Object.keys(a).forEach(k => { if (!ids.has(k)) delete a[k]; }); guarda('vistos', a);
    return n;
  }

  // ---------- NF-e, etiqueta e PDF: só com clique do Gabriel ----------
  const bruto = async id => { const o = ((await post('/api/fulfillment/order/get', { main_order_id: [id] })).main_order || []).find(x => String(x.main_order_id) === id); if (!o) throw new Error('não achei o pedido no TikTok'); return o; };
  const notas = o => ((o.delivery_module || [])[0] || {}).invoices || [];
  const temNota = o => notas(o).some(i => i.invoice_status_v2 === 11);
  const temEtiq = o => { const p = (o.print_label_module || [])[0] || {}, d = (o.delivery_module || [])[0] || {}; return !!d.tracking_no && (p.label_status === 50 || !!p.batch_id); };
  const visivel = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  const txt = e => (e.textContent || '').replace(/\s+/g, ' ').trim();
  const espera = async (f, ms) => { const fim = Date.now() + ms; for (;;) { const v = f(); if (v) return v; if (Date.now() > fim) return null; await dorme(400); } };
  // aba escondida às vezes não desenha a tela: se não achou, chama o Gabriel e tenta de novo quando ele abrir a aba
  async function esperaTela(f, ms) {
    let v = await espera(f, ms); if (v || !document.hidden) return v;
    const tit = document.title, fim = Date.now() + 10 * 60e3; avisa('Deixe esta aba aberta na tela para eu continuar.'); conta('abre', 'Abra a aba do Seller Center no Chrome para eu continuar.');
    while (document.hidden && Date.now() < fim) { document.title = '👉 malori: abra esta aba'; vivo(); await dorme(1000); }
    document.title = tit; return document.hidden ? null : espera(f, ms);
  }
  const NOME = { nf: 'NF-e', et: 'etiqueta' };
  const clicou = (id, k) => pega('cliques', {})[id + k] || 0;
  // guardado ANTES do clique que vale: se a página recarregar no meio, não clica de novo
  const anota = (id, k) => { const c = pega('cliques', {}); Object.keys(c).forEach(x => { if (Date.now() - c[x] > 5 * 864e5) delete c[x]; }); c[id + k] = Date.now(); guarda('cliques', c); };

  // devolve '' se pode fazer, ou o motivo de não poder
  async function impede(id, k) {
    const l = await ler(), p = l.find(o => o.id === id); if (!p) return 'Não achei esse pedido no TikTok.';
    if (p.st !== 'A enviar') return `Esse pedido está como ${p.st}.`;
    if (/SOLICITADO/.test(p.rv)) return 'O cliente pediu cancelamento ou devolução. Resolva isso antes no Seller Center.';
    const o = await bruto(id), t = clicou(id, k);
    if (k === 'nf') {
      if (temNota(o)) return 'A NF-e desse pedido já está emitida.';
      if (notas(o).some(i => i.invoice_status_v2 === 14)) return 'A NF-e já está sendo gerada pelo TikTok.';
      if (notas(o).length) return 'Esse pedido já teve uma NF-e. Confira no Seller Center.';
    } else {
      if (temEtiq(o)) return 'A etiqueta desse pedido já foi criada.';
      if (!temNota(o)) return 'Emita a NF-e antes da etiqueta.';
    }
    if (Date.now() - t < 30 * 60e3) return `Já cliquei às ${hora(t)} e o TikTok ainda não confirmou. Confira o pedido no Seller Center antes de tentar de novo.`;
    return '';
  }
  const paginas = { nf: id => `/order/detail?order_no=${id}&shop_region=BR`, et: () => '/order?order_status[]=1&selected_sort=1&tab=to_ship' };
  const job = v => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem('maloriJob') || 'null'); if (v) sessionStorage.setItem('maloriJob', JSON.stringify(v)); else sessionStorage.removeItem('maloriJob'); } catch (e) { return null; } };
  let vai = u => { W.location.assign(u); };

  // só uma aba trabalha de cada vez, mesmo com várias abertas
  const EU = (() => { try { const v = sessionStorage.getItem('maloriAba') || Math.random().toString(36).slice(2); sessionStorage.setItem('maloriAba', v); return v; } catch (e) { return Math.random().toString(36).slice(2); } })();
  const vivo = () => guarda('dono', { a: EU, t: Date.now() });
  async function dono() { const d = pega('dono', null); if (d && d.a !== EU && Date.now() - d.t < 4 * 60e3) return false; vivo(); await dorme(500 + Math.random() * 700); return (pega('dono', null) || {}).a === EU; }
  const solta = () => { if ((pega('dono', null) || {}).a === EU) guarda('dono', null); };
  // conta pro card da mesa como está indo
  const conta = (st, msg) => { const j = job(); if (!j || j.quer !== 'tudo' && !j.mesa) return Promise.resolve(); return manda('TiktokFeito;' + JSON.stringify({ t: Date.now(), ids: j.ids, st, msg: String(msg || '').slice(0, 300) })).catch(() => 0); };
  async function fim(ok, msg) {
    const j = job(); avisa(msg);
    if (j) { await leJa(); if (j.mesa) { const t = pega('tentei', {}); j.ids.forEach(i => { t[i] = { n: ok ? 9 : ((t[i] || {}).n || 0) + 1, t: Date.now() }; }); guarda('tentei', t); } await conta(ok ? 'ok' : 'erro', msg); }
    job(null); solta();
  }
  // se outra aba estiver lendo, espera ela terminar pra mandar o estado novo antes do PDF
  const leJa = async () => { for (let i = 0; i < 15 && (ocup || ((pega('trava', null) || {}).a || EU) !== EU); i++) await dorme(2000); await rodar(true); };
  const errou = e => e.message === 'login' ? 'Entre na sua conta do Seller Center.' : String(e.message || e).slice(0, 200);

  // quer: 'tudo' (o que faltar de NF-e e etiqueta, e o PDF pra mesa), 'nf' ou 'et'
  async function comeca(ids, quer, mesa) {
    if (agindo || job()) return; agindo = true; avisa('Conferindo o pedido no TikTok…'); lista();
    try {
      if (!await dono()) { avisa('Outra aba do Seller Center já está fazendo um pedido. Espere ela terminar.'); return; }
      job({ ids, quer, mesa: mesa ? 1 : 0, t: Date.now() });
      if (!mesa && quer !== 'tudo') { const m = await impede(ids[0], quer); if (m) return await fim(false, m); }
      const l = await ler();
      for (const id of ids) { const p = l.find(o => o.id === id);
        if (!p) return await fim(false, 'Não achei esse pedido no TikTok.');
        if (p.st !== 'A enviar') return await fim(false, `Esse pedido está como ${p.st}.`);
        if (/SOLICITADO/.test(p.rv)) return await fim(false, 'O cliente pediu cancelamento ou devolução. Resolva isso antes no Seller Center.'); }
      if (mesa) await conta('indo', 'Começou.');
      await proximo(job());
    } catch (e) { await fim(false, e.message === 'login' ? errou(e) : 'Não consegui continuar (' + errou(e) + ')'); }
    finally { agindo = false; lista(); }
  }
  // olha no TikTok o que ainda falta e faz a próxima etapa; cada etapa abre a tela dela
  async function proximo(j) {
    vivo(); const os = []; for (const id of j.ids) os.push(await bruto(id));
    const ir = async (id, k) => { const m = await impede(id, k); if (m) return fim(false, m); job(Object.assign(j, { id, k, clicado: 0, t: Date.now() })); avisa(`Abrindo a tela da ${NOME[k]}…`); vai(paginas[k](id)); };
    if (j.quer !== 'et') for (const o of os) if (!temNota(o)) {
      const id = String(o.main_order_id); if (!notas(o).some(i => i.invoice_status_v2 === 14)) return ir(id, 'nf');
      job(Object.assign(j, { id, k: 'nf', clicado: 1, t: Date.now() })); return confirma(j);
    }
    if (j.quer !== 'nf') for (const o of os) if (!temEtiq(o)) return ir(String(o.main_order_id), 'et');
    if (j.quer !== 'tudo') return fim(true, j.quer === 'nf' ? '✓ NF-e emitida.' : '✓ Etiqueta criada.');
    avisa('Gerando o PDF…'); const b = await pdf(j.ids, os); await leJa(); await prosMesa(j, os, b);
    return fim(true, '✓ Tudo pronto: NF-e, etiqueta e PDF. O PDF já foi pro card da mesa.');
  }
  async function confirma(j) {
    avisa(`Esperando o TikTok confirmar a ${NOME[j.k]}…`);
    for (let i = 0; i < 24; i++) { await dorme(5000); vivo(); let ok = false; try { const o = await bruto(j.id); ok = j.k === 'nf' ? temNota(o) : temEtiq(o); } catch (e) { /* tenta de novo */ } if (ok) return proximo(j); }
    return fim(false, `Cliquei, mas o TikTok ainda não confirmou a ${NOME[j.k]}. Veja na tela se ele pediu alguma coisa e não clique de novo sem conferir.`);
  }
  const linhaNota = () => { const l = [...document.querySelectorAll('body *')].filter(e => visivel(e) && /Sem NF-e/.test(txt(e)) && txt(e).length < 60); return l.filter(e => !l.some(x => x !== e && e.contains(x)))[0]; };
  const botoes = t => { const l = [...document.querySelectorAll('button,[role=button]')].filter(e => visivel(e) && txt(e) === t && !e.disabled && e.getAttribute('aria-disabled') !== 'true'); return l.filter(e => !l.some(x => x !== e && e.contains(x))); };
  const NADA = ' Nada foi feito. Pode tentar de novo ou fazer pela tela.';

  async function clicaNota(id) {
    if (!W.location.search.includes(id)) throw new Error('A página aberta não é a desse pedido.' + NADA);
    const l = await esperaTela(linhaNota, 30e3); if (!l) throw new Error('Não achei a linha "Sem NF-e" na página.' + NADA);
    await dorme(800); (linhaNota() || l).click();
    const aberto = () => [...document.querySelectorAll('body *')].some(e => !e.children.length && visivel(e) && txt(e) === 'Detalhes da NF-e') && botoes('Emitir NF-e').length;
    if (!await esperaTela(aberto, 12e3)) throw new Error('A janela da NF-e não abriu como eu esperava.' + NADA);
    await dorme(1000); const b = botoes('Emitir NF-e'); if (b.length !== 1) throw new Error('Achei mais de um botão "Emitir NF-e".' + NADA);
    return b[0];
  }
  async function achaEtiqueta(id, ids) {
    const dona = b => { let r = b; for (let i = 0; i < 15 && r; i++) { r = r.parentElement; const m = r && [...new Set(r.textContent.match(/58\d{16}/g) || [])]; if (m && m.length) return m.every(x => ids.includes(x)) && m.includes(id) ? id : null; } return null; }; // pacote com pedidos juntos: todos têm que ser deste trabalho
    const f = () => [...document.querySelectorAll('body *')].filter(e => !e.children.length && ['Criar etiqueta', 'Criar e imprimir etiqueta'].includes(txt(e))).find(e => dona(e) === id);
    if (!await esperaTela(f, 30e3)) throw new Error('Não achei o botão "Criar etiqueta" desse pedido na lista.' + NADA);
    await dorme(800); const x = f(); if (!x) throw new Error('A lista mudou na hora do clique.' + NADA); return x.closest('button') || x;
  }
  async function continua() {
    const j = job(); if (!j || agindo) return;
    if (!Array.isArray(j.ids) || !j.ids.length || !j.ids.every(i => /^58\d{16}$/.test(i)) || !j.ids.includes(j.id) || !NOME[j.k] || Date.now() - j.t > 3 * 60e3) { job(null); solta(); return; }
    agindo = true; const n = NOME[j.k]; abreLista = true; lista();
    try {
      if (!await dono()) { job(null); return; }
      if (!j.clicado) {
        avisa(`Procurando o botão da ${n}…`); const b = j.k === 'nf' ? await clicaNota(j.id) : await achaEtiqueta(j.id, j.ids);
        const m = await impede(j.id, j.k); if (m) return await fim(false, m);
        if (!b.isConnected || b.disabled) throw new Error('A tela mudou na hora do clique.' + NADA);
        anota(j.id, j.k); job(Object.assign(j, { clicado: 1 })); b.click();
      }
      await confirma(j);
    } catch (e) { await fim(false, errou(e)); }
    finally { agindo = false; lista(); }
  }
  // gera o documento de novo pelo próprio TikTok (não muda o pedido) e junta: etiqueta primeiro, NF-e depois
  async function pdf(ids, os) {
    const partes = [], fus = [...new Set(os.map(o => ((o.fulfillment_module || [])[0] || {}).fulfill_unit_id))];
    for (const fu of fus) for (const [ct, pre, opt] of [[1, 'etiqueta', { tmpl: 0, template_size: 0, layout: [0] }], [5, 'NF-e', { tmpl: 0, template_size: 0 }]]) {
      const d = await post('/api/v1/fulfillment/shipping_doc/generate', { fulfill_unit_id_list: [fu], content_type_list: [ct], template_type: 0, op_scene: 2, file_prefix: pre === 'NF-e' ? 'nfe' : 'lbl', request_time: Date.now(), print_option: opt, print_source: 201 });
      if (!d || !d.doc_url) throw new Error(`PDF não gerado: o TikTok não fez a ${pre}: ` + ((((d || {}).failed_reason || [])[0] || {}).status_msg_text || 'sem motivo'));
      const b = new Uint8Array(await (await W.fetch(d.doc_url)).arrayBuffer()); if (String.fromCharCode(...b.subarray(0, 5)) !== '%PDF-') throw new Error(`PDF não gerado: a ${pre} não veio em PDF`);
      partes.push(b);
    }
    const L = typeof PDFLib !== 'undefined' ? PDFLib : W.PDFLib, t = await L.PDFDocument.create();
    for (const b of partes) { const d = await L.PDFDocument.load(b, { ignoreEncryption: true }); (await t.copyPages(d, d.getPageIndices())).forEach(x => t.addPage(x)); }
    const r = await t.save(), u = URL.createObjectURL(new Blob([r], { type: 'application/pdf' })); ids.forEach(i => { pdfs[i] = u; }); return r;
  }
  // o PDF vai em pedaços pela mesma fila dos pedidos; a mesa junta, anexa no card e apaga os pedaços da planilha
  async function prosMesa(j, os, b) {
    const gz = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    let s = ''; for (let i = 0; i < gz.length; i += 8192) s += String.fromCharCode(...gz.subarray(i, i + 8192));
    s = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const k = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n = Math.ceil(s.length / PEDACO), ra = [...new Set(os.map(o => o.delivery_module[0].tracking_no))];
    if (n > 60) throw new Error('O PDF ficou grande demais pra mandar pra mesa. Abra por aqui.');
    for (let i = 0; i < n; i++) {
      avisa(`Mandando o PDF pra mesa (${i + 1} de ${n})…`); vivo(); const x = 'TiktokPdf;' + JSON.stringify({ k, i, n, tam: s.length, t: Date.now(), ids: j.ids, ra, d: s.slice(i * PEDACO, (i + 1) * PEDACO) });
      for (let v = 0; ; v++) try { await manda(x); break; } catch (e) { if (v > 2) throw new Error('A NF-e e a etiqueta estão prontas, mas o PDF não chegou na mesa (' + e.message + '). Toque em "PDF pra mesa" de novo.'); await dorme(4000); }
      if (i < n - 1) await dorme(1200);
    }
  }

  // ---------- "Fazer agora" da mesa: caixas A (etiqueta) e B (NF-e) da aba TikTok pedidos ----------
  const csv = t => { const L = [[]]; let c = '', q = false; for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += x; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === ',') { L[L.length - 1].push(c); c = ''; } else if (x === '\n') { L[L.length - 1].push(c); c = ''; L.push([]); } else if (x !== '\r') c += x; } L[L.length - 1].push(c); return L; };
  const leCaixas = () => new Promise((ok, no) => GM_xmlhttpRequest({ method: 'GET', url: CAIXAS, timeout: 30000, onload: r => r.status === 200 && /^"?Criar etiqueta/.test(r.responseText || '') ? ok(csv(r.responseText).slice(1)) : no(new Error('planilha ' + r.status)), onerror: () => no(new Error('sem rede')), ontimeout: () => no(new Error('planilha demorou')) }));
  async function daMesa(forca) {
    if (agindo || job() || (!forca && Date.now() - pega('mesaEm', 0) < 50e3)) return; guarda('mesaEm', Date.now());
    let R; try { R = await leCaixas(); } catch (e) { guarda('mesaEm', Date.now() + 4 * 60e3); return; } // Google limitando ou fora do ar: espera 5 min
    const sim = v => /^(true|verdadeiro)$/i.test(v || ''), P = {};
    for (const r of R) { const id = String(r[11] || '').replace(/\D/g, ''); if (!/^58\d{16}$/.test(id) || (r[4] || '').trim() !== 'A enviar') continue; const p = P[id] = P[id] || { id, us: r[10] || id, nf: r[13] }; p.a = p.a || sim(r[0]); p.b = p.b || sim(r[1]); }
    const l = Object.values(P).filter(p => p.a || p.b), ve = pega('tentei', {}), t = {}; l.forEach(p => { if (ve[p.id]) t[p.id] = ve[p.id]; }); guarda('tentei', t); // desmarcou: esquece
    const pode = l.filter(p => !t[p.id] || (t[p.id].n < 3 && Date.now() - t[p.id].t > 5 * 60e3)); if (!pode.length || agindo || job()) return;
    const tudo = p => p.a && (p.b || p.nf === 'Emitida'), g = pode.filter(p => tudo(p) || p.b); if (!g.length) return; // só etiqueta sem NF-e: espera a NF-e
    const x = g[0], q = tudo(x) ? 'tudo' : 'nf'; await comeca(g.filter(p => p.us === x.us && (tudo(p) ? 'tudo' : 'nf') === q).map(p => p.id), q, true);
  }

  // ---------- aviso no canto ----------
  let el, corpo, bt, ocup = false, agindo = false, abreLista = false, pergunta = '', cxL, btL, rec; const pdfs = {};
  function painel() {
    if (el && el.isConnected) return;
    el = document.createElement('div'); el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483000';
    const s = el.attachShadow({ mode: 'open' }), st = document.createElement('style');
    st.textContent = 'div{font:14px/1.4 system-ui,sans-serif;background:#1d2b57;color:#fff;border-radius:10px;padding:10px 12px;max-width:300px;box-shadow:0 2px 10px #0005}b,span{display:block}button{font:inherit;margin-top:8px;border:0;border-radius:7px;background:#fff;color:#1d2b57;padding:6px 10px;cursor:pointer}button:disabled{opacity:.6;cursor:default}button.sim{background:#ffd34d}button+button,button+a{margin-left:6px}a{display:inline-block;margin-top:8px;border-radius:7px;background:#ffd34d;color:#1d2b57;padding:6px 10px;text-decoration:none}.l{max-height:45vh;overflow:auto;padding:0;border-radius:0;box-shadow:none}.p{padding:8px 0 0;margin-top:8px;border-top:1px solid #fff4;border-radius:0;box-shadow:none}.r{margin-top:8px;color:#ffd34d}';
    const cx = document.createElement('div'), h = document.createElement('b'); h.textContent = 'malori · pedidos';
    corpo = document.createElement('span'); bt = document.createElement('button'); bt.type = 'button'; bt.textContent = 'Ler agora'; bt.onclick = () => { rodar(true); daMesa(true); };
    btL = document.createElement('button'); btL.type = 'button'; btL.onclick = () => { abreLista = !abreLista; pergunta = ''; lista(); };
    rec = document.createElement('span'); rec.className = 'r'; rec.setAttribute('role', 'status'); cxL = document.createElement('div'); cxL.className = 'l';
    cx.append(h, corpo, bt, btL, rec, cxL); s.append(st, cx); document.body.appendChild(el); mostra(); lista();
  }
  const avisa = t => { painel(); rec.textContent = t || ''; };
  function lista() {
    if (!cxL) return; const l = pega('aenviar', null); btL.textContent = abreLista ? 'Fechar pedidos' : 'NF-e e etiqueta'; cxL.replaceChildren(); if (!abreLista) return;
    if (!l) { cxL.textContent = 'Lendo os pedidos…'; if (!ocup) rodar(true); return; }
    if (!l.length) { cxL.textContent = 'Nenhum pedido a enviar.'; return; }
    for (const o of l) {
      const d = document.createElement('div'); d.className = 'p'; const n = document.createElement('b'), i = document.createElement('span'), s = document.createElement('span');
      n.textContent = `${o.no} · @${o.us}`; i.textContent = o.its; s.textContent = `NF-e: ${o.nf} · Etiqueta: ${o.et || 'Não criada'}`; d.append(n, i, s);
      const b = (t, k, f) => { const x = document.createElement('button'), sim = pergunta === o.id + k; x.type = 'button'; x.disabled = agindo; x.textContent = sim ? `Confirmar ${t}` : t; if (sim) x.className = 'sim';
        x.onclick = () => { if (k && !sim) { pergunta = o.id + k; lista(); return; } pergunta = ''; f(); }; d.append(x); };
      if (/SOLICITADO/.test(o.rv)) { const a = document.createElement('span'); a.textContent = 'Pedido de cancelamento aberto.'; d.append(a); }
      else {
        // pedidos do mesmo cliente vão na mesma caixa e no mesmo PDF
        const js = l.filter(x => x.us === o.us && !/SOLICITADO/.test(x.rv)), ids = js.map(x => x.id), pronto = js.every(x => x.nf === 'Emitida' && x.et === 'Criada');
        if (pronto) b('PDF pra mesa', '', () => comeca(ids, 'tudo')); else b('Fazer tudo' + (ids.length > 1 ? ` (${ids.length} pedidos)` : ''), 'tudo', () => comeca(ids, 'tudo'));
        if (o.nf !== 'Emitida') b('Emitir NF-e', 'nf', () => comeca([o.id], 'nf')); else if (o.et !== 'Criada') b('Criar etiqueta', 'et', () => comeca([o.id], 'et'));
        if (pdfs[o.id]) { const a = document.createElement('a'); a.href = pdfs[o.id]; a.target = '_blank'; a.textContent = 'Abrir PDF'; d.append(a); }
      }
      cxL.append(d);
    }
  }
  const hora = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const mostra = t => { if (!corpo) return; const e = pega('estado', null); corpo.textContent = t || (e ? (e.erro ? e.erro : `${e.ae} a enviar · lido às ${hora(e.t)}` + (e.n ? ` · ${e.n} mudança${e.n > 1 ? 's' : ''} pra mesa` : ' · sem mudança')) : 'Esperando a primeira leitura'); bt.disabled = ocup; };

  async function rodar(forca) {
    if (ocup) return; const e0 = pega('estado', null), tr = pega('trava', null) || {};
    // com várias abas abertas, só uma lê
    if ((tr.a !== EU && Date.now() - tr.t < 120e3) || (!forca && e0 && !e0.erro && Date.now() - e0.t < CADA - 5000)) return mostra();
    ocup = true; guarda('trava', { a: EU, t: Date.now() }); mostra('Lendo os pedidos…');
    try { const l = await ler();
      guarda('aenviar', l.filter(o => o.st === 'A enviar').map(o => ({ id: o.id, no: o.no.split(' ').filter((x, i, a) => !i || i === a.length - 1).join(' '), us: o.us, its: o.its.map(i => `${i.q}× ${i.n}`).join(' + '), nf: o.nf, et: o.et, rv: o.rv }))); lista();
      const n = await enviar(l); guarda('estado', { t: Date.now(), n, ae: l.filter(o => o.st === 'A enviar').length }); }
    catch (e) { guarda('estado', { t: Date.now(), erro: e.message === 'login' ? 'Entre na sua conta do Seller Center para eu ler os pedidos.' : 'Não consegui ler agora (' + String(e.message || e).slice(0, 60) + '). Tento de novo em 15 min.' }); }
    finally { ocup = false; guarda('trava', null); mostra(); }
  }
  setTimeout(() => { painel(); if (job()) continua(); else rodar(false).then(() => daMesa()); }, 6000);
  setInterval(async () => { painel(); if (agindo) return; await rodar(false); await daMesa(); }, 60e3);
  W.__maloriTikTok.ler = () => rodar(true);
})();
