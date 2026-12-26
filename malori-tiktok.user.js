// ==UserScript==
// @name         malori TCG · TikTok Shop
// @namespace    malori-tcg
// @version      1.1
// @description  Lê os pedidos do TikTok Shop e manda pra planilha e pra mesa de Separação. NF-e, etiqueta e PDF por botão, um pedido por vez, só quando o Gabriel clica.
// @match        https://seller-br.tiktok.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      docs.google.com
// @require      https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/lib/pdf-lib-1.17.1.min.js#sha256=D5pcrQeUHwgmWGyU4InYm5GMRuXBfPLVo8b2ZuO8aU8=
// @run-at       document-idle
// @noframes
// @updateURL    https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-tiktok.user.js
// @downloadURL  https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-tiktok.user.js
// ==/UserScript==
// v1.1 (26/12/2026): botões por pedido: Emitir NF-e, Criar etiqueta e PDF (etiqueta + NF-e). Cada um pede confirmação, confere o pedido no TikTok
//   antes, clica uma vez só na tela do próprio Seller Center e depois confere se deu certo. Nunca age sozinho e nunca cancela nada.
// v1.0 (26/12/2026): lê os pedidos a cada 15 min com o Seller Center aberto. Só o que mudou vai pra aba "Dados do script" ("Tiktok;{...}"),
//   e a mesa de Separação, quando está aberta, grava em TikTok pedidos / Vendas / Clientes e cria o card.
//   Nunca manda CPF, telefone nem e-mail. Pedido não pago é ignorado.
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (W.__maloriTikTok) return; W.__maloriTikTok = { v: '1.1' };
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfom2laoQvcuoEg1mgU9VyqoWVUuC3BFso2zn18QOVZuCAncw/formResponse', ENTRY = 'entry.881405093';
  const LOJA = '7494262052093920476', Q = `?aid=4068&locale=pt-BR&oec_seller_id=${LOJA}&seller_id=${LOJA}`;
  const DIAS = 45, CADA = 15 * 60e3, TAM = 4000;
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

  async function comeca(id, k) {
    if (agindo) return; agindo = true; avisa('Conferindo o pedido no TikTok…');
    try {
      const m = await impede(id, k); if (m) { avisa(m); rodar(true); return; }
      job({ id, k, t: Date.now() }); avisa(`Abrindo a tela da ${NOME[k]}…`); vai(paginas[k](id));
    } catch (e) { avisa(e.message === 'login' ? 'Entre na sua conta do Seller Center.' : 'Não consegui conferir o pedido (' + String(e.message || e).slice(0, 60) + '). Nada foi feito.'); }
    finally { agindo = false; lista(); }
  }
  const linhaNota = () => { const l = [...document.querySelectorAll('body *')].filter(e => visivel(e) && /Sem NF-e/.test(txt(e)) && txt(e).length < 60); return l.filter(e => !l.some(x => x !== e && e.contains(x)))[0]; };
  const botoes = t => { const l = [...document.querySelectorAll('button,[role=button]')].filter(e => visivel(e) && txt(e) === t && !e.disabled && e.getAttribute('aria-disabled') !== 'true'); return l.filter(e => !l.some(x => x !== e && e.contains(x))); };
  const NADA = ' Nada foi feito. Pode tentar de novo ou fazer pela tela.';

  async function clicaNota(id) {
    if (!W.location.search.includes(id)) throw new Error('A página aberta não é a desse pedido.' + NADA);
    const l = await espera(linhaNota, 30e3); if (!l) throw new Error('Não achei a linha "Sem NF-e" na página.' + NADA);
    await dorme(800); (linhaNota() || l).click();
    const aberto = () => [...document.querySelectorAll('body *')].some(e => !e.children.length && visivel(e) && txt(e) === 'Detalhes da NF-e') && botoes('Emitir NF-e').length;
    if (!await espera(aberto, 12e3)) throw new Error('A janela da NF-e não abriu como eu esperava.' + NADA);
    await dorme(1000); const b = botoes('Emitir NF-e'); if (b.length !== 1) throw new Error('Achei mais de um botão "Emitir NF-e".' + NADA);
    return b[0];
  }
  async function achaEtiqueta(id) {
    const dona = b => { let r = b; for (let i = 0; i < 15 && r; i++) { r = r.parentElement; const m = r && [...new Set(r.textContent.match(/58\d{16}/g) || [])]; if (m && m.length) return m.length === 1 ? m[0] : null; } return null; };
    const f = () => [...document.querySelectorAll('body *')].filter(e => !e.children.length && ['Criar etiqueta', 'Criar e imprimir etiqueta'].includes(txt(e))).find(e => dona(e) === id);
    if (!await espera(f, 30e3)) throw new Error('Não achei o botão "Criar etiqueta" desse pedido na lista.' + NADA);
    await dorme(800); const x = f(); if (!x) throw new Error('A lista mudou na hora do clique.' + NADA); return x.closest('button') || x;
  }
  async function continua() {
    const j = job(); if (!j || agindo) return;
    if (!/^58\d{16}$/.test(j.id) || !NOME[j.k] || Date.now() - j.t > 3 * 60e3) { job(null); return; }
    agindo = true; const n = NOME[j.k]; abreLista = true; lista();
    try {
      if (!j.clicado) {
        avisa(`Procurando o botão da ${n}…`); const b = j.k === 'nf' ? await clicaNota(j.id) : await achaEtiqueta(j.id);
        const m = await impede(j.id, j.k); if (m) { avisa(m); job(null); return; }
        if (!b.isConnected || b.disabled) throw new Error('A tela mudou na hora do clique.' + NADA);
        anota(j.id, j.k); job(Object.assign(j, { clicado: 1 })); b.click();
      }
      avisa(`Cliquei. Esperando o TikTok confirmar a ${n}…`);
      let ok = false; for (let i = 0; i < 24 && !ok; i++) { await dorme(5000); try { const o = await bruto(j.id); ok = j.k === 'nf' ? temNota(o) : temEtiq(o); } catch (e) { /* tenta de novo */ } }
      job(null);
      avisa(ok ? (j.k === 'nf' ? '✓ NF-e emitida.' : '✓ Etiqueta criada. Já dá pra abrir o PDF.') : `Cliquei, mas o TikTok ainda não confirmou a ${n}. Veja na tela se ele pediu alguma coisa e não clique de novo sem conferir.`);
    } catch (e) { job(null); avisa(String(e.message || e).slice(0, 200)); }
    finally { agindo = false; lista(); rodar(true); }
  }
  // gera o documento de novo pelo próprio TikTok (não muda o pedido) e junta: etiqueta primeiro, NF-e depois
  async function pdf(id) {
    if (agindo) return; agindo = true; avisa('Gerando o PDF…'); lista();
    try {
      const o = await bruto(id); if (!temEtiq(o)) { avisa('Crie a etiqueta antes do PDF.'); return; }
      const fu = ((o.fulfillment_module || [])[0] || {}).fulfill_unit_id, partes = [];
      for (const [ct, pre, opt] of [[1, 'etiqueta', { tmpl: 0, template_size: 0, layout: [0] }], [5, 'NF-e', { tmpl: 0, template_size: 0 }]]) {
        const d = await post('/api/v1/fulfillment/shipping_doc/generate', { fulfill_unit_id_list: [fu], content_type_list: [ct], template_type: 0, op_scene: 2, file_prefix: pre === 'NF-e' ? 'nfe' : 'lbl', request_time: Date.now(), print_option: opt, print_source: 201 });
        if (!d || !d.doc_url) throw new Error(`o TikTok não gerou a ${pre}: ` + ((((d || {}).failed_reason || [])[0] || {}).status_msg_text || 'sem motivo'));
        const b = new Uint8Array(await (await W.fetch(d.doc_url)).arrayBuffer()); if (String.fromCharCode(...b.subarray(0, 5)) !== '%PDF-') throw new Error(`a ${pre} não veio em PDF`);
        partes.push(b);
      }
      const L = typeof PDFLib !== 'undefined' ? PDFLib : W.PDFLib, t = await L.PDFDocument.create();
      for (const b of partes) { const d = await L.PDFDocument.load(b, { ignoreEncryption: true }); (await t.copyPages(d, d.getPageIndices())).forEach(x => t.addPage(x)); }
      if (pdfs[id]) URL.revokeObjectURL(pdfs[id]);
      pdfs[id] = URL.createObjectURL(new Blob([await t.save()], { type: 'application/pdf' })); avisa('✓ PDF pronto: toque em "Abrir PDF" no pedido.');
    } catch (e) { avisa(e.message === 'login' ? 'Entre na sua conta do Seller Center.' : 'PDF não gerado: ' + String(e.message || e).slice(0, 160)); }
    finally { agindo = false; lista(); }
  }

  // ---------- aviso no canto ----------
  let el, corpo, bt, ocup = false, agindo = false, abreLista = false, pergunta = '', cxL, btL, rec; const pdfs = {};
  function painel() {
    if (el && el.isConnected) return;
    el = document.createElement('div'); el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483000';
    const s = el.attachShadow({ mode: 'open' }), st = document.createElement('style');
    st.textContent = 'div{font:14px/1.4 system-ui,sans-serif;background:#1d2b57;color:#fff;border-radius:10px;padding:10px 12px;max-width:300px;box-shadow:0 2px 10px #0005}b,span{display:block}button{font:inherit;margin-top:8px;border:0;border-radius:7px;background:#fff;color:#1d2b57;padding:6px 10px;cursor:pointer}button:disabled{opacity:.6;cursor:default}button.sim{background:#ffd34d}button+button,button+a{margin-left:6px}a{display:inline-block;margin-top:8px;border-radius:7px;background:#ffd34d;color:#1d2b57;padding:6px 10px;text-decoration:none}.l{max-height:45vh;overflow:auto;padding:0;border-radius:0;box-shadow:none}.p{padding:8px 0 0;margin-top:8px;border-top:1px solid #fff4;border-radius:0;box-shadow:none}.r{margin-top:8px;color:#ffd34d}';
    const cx = document.createElement('div'), h = document.createElement('b'); h.textContent = 'malori · pedidos';
    corpo = document.createElement('span'); bt = document.createElement('button'); bt.type = 'button'; bt.textContent = 'Ler agora'; bt.onclick = () => rodar(true);
    btL = document.createElement('button'); btL.type = 'button'; btL.onclick = () => { abreLista = !abreLista; pergunta = ''; lista(); };
    rec = document.createElement('span'); rec.className = 'r'; rec.setAttribute('role', 'status'); cxL = document.createElement('div'); cxL.className = 'l';
    cx.append(h, corpo, bt, btL, rec, cxL); s.append(st, cx); document.body.appendChild(el); mostra(); lista();
  }
  const avisa = t => { painel(); rec.textContent = t || ''; };
  function lista() {
    if (!cxL) return; const l = pega('aenviar', []); btL.textContent = abreLista ? 'Fechar pedidos' : 'NF-e e etiqueta'; cxL.replaceChildren(); if (!abreLista) return;
    if (!l.length) { cxL.textContent = 'Nenhum pedido a enviar.'; return; }
    for (const o of l) {
      const d = document.createElement('div'); d.className = 'p'; const n = document.createElement('b'), i = document.createElement('span'), s = document.createElement('span');
      n.textContent = `${o.no} · @${o.us}`; i.textContent = o.its; s.textContent = `NF-e: ${o.nf} · Etiqueta: ${o.et || 'Não criada'}`; d.append(n, i, s);
      const b = (t, k, f) => { const x = document.createElement('button'), sim = pergunta === o.id + k; x.type = 'button'; x.disabled = agindo; x.textContent = sim ? `Confirmar ${t}` : t; if (sim) x.className = 'sim';
        x.onclick = () => { if (k && !sim) { pergunta = o.id + k; lista(); return; } pergunta = ''; f(); }; d.append(x); };
      if (/SOLICITADO/.test(o.rv)) { const a = document.createElement('span'); a.textContent = 'Pedido de cancelamento aberto.'; d.append(a); }
      else if (o.nf !== 'Emitida') b('Emitir NF-e', 'nf', () => comeca(o.id, 'nf'));
      else if (o.et !== 'Criada') b('Criar etiqueta', 'et', () => comeca(o.id, 'et'));
      else if (pdfs[o.id]) { const a = document.createElement('a'); a.href = pdfs[o.id]; a.target = '_blank'; a.textContent = 'Abrir PDF'; d.append(a); }
      else b('Gerar PDF', '', () => pdf(o.id));
      cxL.append(d);
    }
  }
  const hora = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const mostra = t => { if (!corpo) return; const e = pega('estado', null); corpo.textContent = t || (e ? (e.erro ? e.erro : `${e.ae} a enviar · lido às ${hora(e.t)}` + (e.n ? ` · ${e.n} mudança${e.n > 1 ? 's' : ''} pra mesa` : ' · sem mudança')) : 'Esperando a primeira leitura'); bt.disabled = ocup; };

  async function rodar(forca) {
    if (ocup) return; const e0 = pega('estado', null), tr = pega('trava', 0);
    // com várias abas abertas, só uma lê
    if (Date.now() - tr < 120e3 || (!forca && e0 && !e0.erro && Date.now() - e0.t < CADA - 5000)) return mostra();
    ocup = true; guarda('trava', Date.now()); mostra('Lendo os pedidos…');
    try { const l = await ler();
      guarda('aenviar', l.filter(o => o.st === 'A enviar').map(o => ({ id: o.id, no: o.no.split(' ').filter((x, i, a) => !i || i === a.length - 1).join(' '), us: o.us, its: o.its.map(i => `${i.q}× ${i.n}`).join(' + '), nf: o.nf, et: o.et, rv: o.rv }))); lista();
      const n = await enviar(l); guarda('estado', { t: Date.now(), n, ae: l.filter(o => o.st === 'A enviar').length }); }
    catch (e) { guarda('estado', { t: Date.now(), erro: e.message === 'login' ? 'Entre na sua conta do Seller Center para eu ler os pedidos.' : 'Não consegui ler agora (' + String(e.message || e).slice(0, 60) + '). Tento de novo em 15 min.' }); }
    finally { ocup = false; guarda('trava', 0); mostra(); }
  }
  setTimeout(() => { painel(); if (job()) continua(); else rodar(false); }, 6000);
  setInterval(() => { painel(); if (!agindo) rodar(false); }, 60e3);
  W.__maloriTikTok.ler = () => rodar(true);
})();
