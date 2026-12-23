// malori TCG — cadastro automático de clientes + baixa de Pix (v2, 19/12/2026)
// Fica na planilha "Pokémon TCG – Controle v2" (Extensões → Apps Script).
// Lê as linhas novas da aba "Dados do script" (o script do WhatsApp manda pelo form):
//   Cliente;nome|+55...|nome no grupo|nome do perfil|obs  → cliente novo no fim da aba Clientes
//   Nome;nome antigo|nome novo|+55...                      → troca o nome (aba Clientes e linhas do leilão)
//   Envio;cliente|chat|nome|CPF|CEP|endereço|...           → completa nome completo, endereço, cidade, CEP e CPF que estiverem VAZIOS
//   PixAvisado;id                                          → marca na aba "Pix recebidos" que o cliente já foi avisado
// Nunca apaga nada: só escreve em célula vazia (a única troca é o nome, no caso "Nome;").
// v2 — Pix: lê no Gmail os e-mails do Nubank "Você recebeu uma transferência pelo Pix" (encaminhados do Hotmail),
//   acha o cliente pelo nome de quem pagou (aba Clientes: nome completo/apelido; ou o que você escreveu antes na aba Pix recebidos),
//   dá baixa no que ele deve (mais antigo primeiro: Leilões coluna J, Vendas e Vendas Cartas coluna Pagamento/Valor pago),
//   aceita pagamento parcial ou a mais, e deixa a mensagem pronta na aba "Pix recebidos" (o script do WhatsApp manda e avisa você).
// Instalar: colar tudo, salvar, escolher a função "instalar" e clicar em Executar (autorizar com a sua conta).

const ABA_DADOS = 'Dados do script', ABA_CLI = 'Clientes', LINHA1 = 6;

function instalar() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'aoReceber') ScriptApp.deleteTrigger(t); });
  const ss = SpreadsheetApp.getActive();
  ScriptApp.newTrigger('aoReceber').forSpreadsheet(ss).onFormSubmit().create();
  ScriptApp.newTrigger('aoReceber').timeBased().everyMinutes(5).create(); // Pix do Gmail + reserva do form
  PropertiesService.getScriptProperties().setProperty('ult', '1'); // 1ª vez: passa por tudo (só completa o que está vazio)
  aoReceber();
  ss.toast('Cadastro automático de clientes e baixa de Pix ligados ✅', 'malori TCG', 8);
}

function aoReceber() {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return;
  try { processar_(); try { pix_(); } catch (e) { console.log('pix: ' + e); } } finally { lock.releaseLock(); }
}

function processar_() {
  const ss = SpreadsheetApp.getActive(), d = ss.getSheetByName(ABA_DADOS), pr = PropertiesService.getScriptProperties();
  const fim = d.getLastRow(); let ult = Number(pr.getProperty('ult') || fim);
  if (ult > fim) ult = Math.max(1, fim - 20); // linhas apagadas: olha as últimas de novo
  if (fim <= ult) return;
  const linhas = d.getRange(ult + 1, 2, fim - ult, 1).getValues().map(r => String(r[0] || ''));
  for (const s of linhas) {
    try {
      if (/^Cliente;/.test(s)) novo_(ss, s.slice(8).split('|'));
      else if (/^Nome;/.test(s)) renomear_(ss, s.slice(5).split('|'));
      else if (/^Envio;/.test(s)) envio_(ss, s.slice(6).split('|'));
      else if (/^PixAvisado;/.test(s)) pixAvisado_(ss, s.slice(11).trim());
    } catch (e) { console.log('erro na linha "' + s.slice(0, 80) + '": ' + e); }
  }
  pr.setProperty('ult', String(fim));
}

// ---------- ajudantes ----------
function chave_(t) { let d = String(t || '').replace(/\D/g, ''); if (d.indexOf('55') === 0 && d.length >= 12) d = d.slice(2); return d.length >= 10 ? d.slice(0, 2) + d.slice(-8) : ''; }
function fone_(t) { let d = String(t || '').replace(/\D/g, ''); if (d.indexOf('55') === 0 && d.length >= 12) d = d.slice(2); if (d.length < 10) return String(t || ''); const n = d.slice(2); return '+55 ' + d.slice(0, 2) + ' ' + n.slice(0, n.length - 4) + '-' + n.slice(-4); }
function tabela_(ss) { const sh = ss.getSheetByName(ABA_CLI), n = Math.max(sh.getLastRow() - LINHA1 + 1, 1); return { sh, v: sh.getRange(LINHA1, 1, n, 12).getValues() }; }
function acha_(t, nome, tel) {
  const k = chave_(tel), a = String(nome || '').trim().toLowerCase();
  for (let i = 0; i < t.v.length; i++) { const r = t.v[i]; if ((a && String(r[0]).trim().toLowerCase() === a) || (k && chave_(r[1]) === k)) return i; }
  return -1;
}
function txt_(v) { return v ? "'" + v : v; } // apóstrofo: telefone/CPF/CEP ficam como texto
function nomeOk_(s) { s = String(s || '').replace(/mensagem (autom[aá]tica|apagada)[^|]*?tcg/ig, '').replace(/\s+/g, ' ').trim(); return /^[\p{L}' .-]{5,60}$/u.test(s) && s.split(' ').length >= 2 ? s : ''; }
function cpfOk_(s) { const d = String(s || '').replace(/\D/g, ''); return d.length === 11 ? d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-' + d.slice(9) : ''; }
function cepOk_(s) { const d = String(s || '').replace(/\D/g, ''); return d.length === 8 ? d.slice(0, 5) + '-' + d.slice(5) : ''; }
function limpaEnd_(s) {
  s = String(s || '').replace(/\(rua, n[uú]mero[^)]*\)\s*,?\s*/i, '').replace(/\s+/g, ' ').trim();
  let p = s.split(/\s*,\s*/).filter(Boolean);
  if (p.length % 2 === 0) { const h = p.length / 2; if (p.slice(0, h).join(',').toLowerCase() === p.slice(h).join(',').toLowerCase()) p = p.slice(0, h); }
  p = p.filter(x => !/^\d{5}-?\d{3}$/.test(x)); // CEP fica na coluna própria
  let cid = '';
  if (p.length) { const m = p[p.length - 1].match(/^(.*?)\s*[-\/]\s*([A-Za-z]{2})$/); if (m && m[1] && !/\d/.test(m[1])) { cid = m[1].replace(/^.*\s-\s/, '').trim() + '/' + m[2].toUpperCase(); p.pop(); } }
  if (!cid) { const m = (p[p.length - 1] || '').match(/^(.*?)\s+-\s+(.+?)\s*[-\/]\s*([A-Za-z]{2})$/); if (m) { p[p.length - 1] = m[1]; cid = m[2] + '/' + m[3].toUpperCase(); } }
  return { end: p.join(', '), cid };
}

// ---------- ações ----------
function novo_(ss, p) {
  const [nome, tel, voto, perfil, obs] = p.map(x => String(x || '').trim());
  if (!nome) return;
  const t = tabela_(ss); if (acha_(t, nome, tel) >= 0) return; // já existe: não mexe
  let i = t.v.length; while (i > 0 && !String(t.v[i - 1][0]).trim()) i--;
  const sh = t.sh, row = LINHA1 + i;
  if (!sh.getRange(row, 3).getFormula()) { // fórmulas de Já comprou / Falta pagar / Trello: copia da linha de cima
    sh.getRange(row - 1, 3, 1, 2).copyTo(sh.getRange(row, 3, 1, 2));
    sh.getRange(row - 1, 11).copyTo(sh.getRange(row, 11));
  }
  sh.getRange(row, 1, 1, 2).setValues([[nome, txt_(tel ? fone_(tel) : '')]]);
  const v = voto.replace(/^~\s*/, '');
  const o = ['Cadastro automático ' + Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy'), obs,
    voto && v !== nome ? 'no grupo: ' + voto : '', perfil && perfil !== v ? 'perfil: ' + perfil : ''].filter(Boolean).join(' · ');
  sh.getRange(row, 10).setValue(o);
}

function renomear_(ss, p) {
  const [velho, novo] = p.map(x => String(x || '').trim());
  if (!velho || !novo || velho === novo) return;
  const t = tabela_(ss), i = acha_(t, velho, '');
  if (i >= 0 && acha_(t, novo, '') < 0) t.sh.getRange(LINHA1 + i, 1).setValue(novo);
  // linhas do leilão (N;k|carta|cliente|...) com o nome antigo → nome novo, pra aba Leilões continuar ligada ao cliente
  const d = ss.getSheetByName(ABA_DADOS), n = d.getLastRow() - 1; if (n < 1) return;
  const v = d.getRange(2, 2, n, 1).getValues(), velhoP = '|' + velho + '|';
  for (let j = 0; j < v.length; j++) { const s = String(v[j][0] || ''); if (/^\d+;\d+\|/.test(s) && s.indexOf(velhoP) >= 0) d.getRange(j + 2, 2).setValue(s.split(velhoP).join('|' + novo + '|')); }
}

function envio_(ss, p) {
  const [cli, chat, nome, cpf, cep, end] = p.map(x => String(x || '').trim());
  const t = tabela_(ss);
  let i = cli ? acha_(t, cli, '') : -1;
  if (i < 0 && /^\+?[\d\s()-]{10,}$/.test(chat)) i = acha_(t, '', chat);
  if (i < 0) return;
  const r = t.v[i], row = LINHA1 + i, sh = t.sh;
  const put = (col, val) => { if (val && !String(r[col - 1]).trim()) { sh.getRange(row, col).setValue(val); r[col - 1] = val; } };
  if (!/mesmo endere/i.test(end) && !/mesmo endere/i.test(nome)) {
    const e = limpaEnd_(end);
    put(5, nomeOk_(nome)); put(6, e.end); put(7, e.cid); put(8, txt_(cepOk_(cep)));
  }
  put(9, txt_(cpfOk_(cpf)));
  if (!String(r[1]).trim() && /^\+?[\d\s()-]{10,}$/.test(chat)) put(2, txt_(fone_(chat)));
}

// ================= v2: Pix recebido (Nubank) =================
const ABA_PIX = 'Pix recebidos';
const PIX_IGNORA = /tiktok|bytedance|superfrete|infinite ?pay|cloudwalk|mercado ?pago|pagseguro|pag ?bank|nu pagamentos|stone|shopee|getnet/i; // repasses de plataforma: só registra
const PIX_DONO = /gabriel malanzuk/i; // transferência sua (conta pessoal → loja): só registra
function sem_(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function brl_(v) { return 'R$ ' + Number(v).toFixed(2).replace('.', ','); }
function dt_(v) { if (v instanceof Date) return v.getTime(); const m = String(v || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/); if (!m) return 9e15; const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]); return new Date(y, m[2] - 1, m[1]).getTime(); }
function lerPix_(t) {
  t = String(t || '').replace(/\r/g, '');
  if (!/recebeu uma transfer[eê]ncia/i.test(t)) return null;
  const v = t.match(/Valor recebido\s*\n?\s*R\$\s*([\d.]+,\d{2})/i); if (!v) return null;
  const n = t.match(/recebeu uma transfer[eê]ncia de\s+([\s\S]+?)\s+e o valor/i);
  return { pagador: n ? n[1].replace(/\s+/g, ' ').trim() : '?', valor: Number(v[1].replace(/\./g, '').replace(',', '.')) };
}
function clientes_(ss) {
  const t = tabela_(ss);
  return t.v.map((r, i) => ({ nome: String(r[0]).trim(), zap: String(r[1]).trim(), completo: String(r[4]).trim(), row: LINHA1 + i })).filter(c => c.nome);
}
function acharPagador_(ss, sh, pagador) {
  const cs = clientes_(ss), p = sem_(pagador), toks = p.split(' ');
  // 1) você já disse antes quem é esse pagador (coluna D da aba Pix recebidos)
  const ant = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 3).getValues() : [];
  for (let i = ant.length - 1; i >= 0; i--) if (sem_(ant[i][0]) === p && String(ant[i][2]).trim()) { const c = cs.find(x => sem_(x.nome) === sem_(ant[i][2])); if (c) return c; }
  // 2) nome completo igual
  let hit = cs.filter(c => c.completo && sem_(c.completo) === p); if (hit.length === 1) return hit[0];
  // 3) primeiro e último nome batem com o nome completo ou o apelido
  const pri = toks[0], ult = toks[toks.length - 1];
  hit = cs.filter(c => { const a = (sem_(c.completo) + ' ' + sem_(c.nome)).split(' '); return a.includes(pri) && (toks.length < 2 || a.includes(ult)); });
  if (hit.length === 1) return hit[0];
  if (hit.length > 1) { const dev = hit.filter(c => dividas_(ss, c.nome).length); if (dev.length === 1) return dev[0]; }
  return null;
}
function dividas_(ss, cli) {
  const a = String(cli).trim().toLowerCase(), out = [];
  const L = ss.getSheetByName('Leilões'), ln = L.getLastRow() - 5;
  if (ln > 0) L.getRange(6, 1, ln, 14).getValues().forEach((r, i) => { if (String(r[8]).trim().toLowerCase() === a && Number(r[13]) > 0.005) out.push({ aba: 'L', row: 6 + i, data: dt_(r[0]), falta: Number(r[13]), pago: Number(r[9]) || 0, desc: String(r[2]) + ' (leilão)' }); });
  const V = ss.getSheetByName('Vendas'), vn = V.getLastRow() - 5;
  if (vn > 0) V.getRange(6, 1, vn, 28).getValues().forEach((r, i) => { if (Number(r[22]) === 1 && String(r[20]).trim().toLowerCase() === a && Number(r[24]) > 0.005) out.push({ aba: 'V', row: 6 + i, pedido: r[15], data: dt_(r[21]), falta: Number(r[24]), pago: Number(r[27]) || 0, desc: String(r[26]).slice(0, 80) }); });
  const C = ss.getSheetByName('Vendas Cartas'), cn = C.getLastRow() - 5;
  if (cn > 0) C.getRange(6, 1, cn, 26).getValues().forEach((r, i) => { if (Number(r[20]) === 1 && String(r[18]).trim().toLowerCase() === a && Number(r[22]) > 0.005) out.push({ aba: 'C', row: 6 + i, data: dt_(r[19]), falta: Number(r[22]), pago: Number(r[25]) || 0, desc: String(r[24]).slice(0, 80) }); });
  return out.sort((x, y) => x.data - y.data || x.row - y.row);
}
function pagar_(ss, d, q) {
  const cheio = q >= d.falta - 0.005;
  if (d.aba === 'L') { ss.getSheetByName('Leilões').getRange(d.row, 10).setValue(Math.round((d.pago + q) * 100) / 100); return; }
  if (d.aba === 'C') { const sh = ss.getSheetByName('Vendas Cartas'); if (cheio) sh.getRange(d.row, 8).setValue('pago'); else sh.getRange(d.row, 8, 1, 2).setValues([['parcial', Math.round((d.pago + q) * 100) / 100]]); return; }
  // Vendas: todas as linhas do pedido
  const sh = ss.getSheetByName('Vendas'), n = sh.getLastRow() - 5, v = sh.getRange(6, 1, n, 16).getValues();
  const rows = []; v.forEach((r, i) => { if (r[15] === d.pedido && String(r[3]).trim()) rows.push({ row: 6 + i, h: String(r[7]).trim().toLowerCase(), i: Number(r[8]) || 0 }); });
  if (cheio) { rows.forEach(x => { if (x.h !== 'pago') sh.getRange(x.row, 8).setValue('pago'); }); return; }
  const x = rows.find(r => r.h !== 'pago') || rows[0]; // soma no "valor já pago" de uma linha ainda não paga
  sh.getRange(x.row, 8, 1, 2).setValues([['parcial', Math.round(((x.h === 'parcial' ? x.i : 0) + q) * 100) / 100]]);
}
function aplicarPix_(ss, c, valor) {
  const ds = dividas_(ss, c.nome), total = ds.reduce((a, d) => a + d.falta, 0);
  let resto = valor; const onde = [];
  for (const d of ds) { if (resto <= 0.005) break; const q = Math.min(resto, d.falta); pagar_(ss, d, q); resto -= q; onde.push(d.desc + ' ' + brl_(q) + (q >= d.falta - 0.005 ? '' : ' (parcial)')); }
  const pn = ((c.completo || c.nome).replace(/^[~\s]+/, '').split(' ')[0] || ''), Pn = pn.charAt(0).toUpperCase() + pn.slice(1).toLowerCase();
  let msg = '', sit = '';
  if (!ds.length) sit = 'sem nada em aberto na planilha (reserva do site? frete?): confira';
  else {
    const ls = [`Oi${Pn ? ', ' + Pn : ''}! Recebi seu Pix de *${brl_(valor)}* ✅`];
    if (Math.abs(valor - total) <= 0.01) ls.push('', 'Tá tudo pago, obrigado! 🙏');
    else if (valor < total) ls.push('', `Suas compras davam *${brl_(total)}*, então ainda faltam *${brl_(total - valor)}*.`);
    else ls.push('', `Suas compras davam *${brl_(total)}*, então sobraram *${brl_(valor - total)}*. Se foi o frete, já tá certo; se não, fica de crédito pra próxima 😉`);
    ls.push('', '🤖 _Mensagem automática da malori TCG_');
    msg = ls.join('\n'); sit = c.zap ? 'avisar' : 'sem WhatsApp na aba Clientes: mande na mão';
  }
  return { onde: onde.join(' · '), sobra: valor - total > 0.005 && ds.length ? Math.round((valor - total) * 100) / 100 : '', msg, sit };
}
function abaPix_(ss) { let sh = ss.getSheetByName(ABA_PIX); if (!sh) { sh = ss.insertSheet(ABA_PIX); sh.appendRow(['Recebido em', 'Quem pagou (banco)', 'Valor', 'Cliente', 'Onde deu baixa', 'Sobrou', 'Situação', 'Mensagem pro cliente', 'WhatsApp', 'id']); } return sh; }
function pix_() {
  const ss = SpreadsheetApp.getActive(), sh = abaPix_(ss);
  const n0 = sh.getLastRow() - 1, ids = new Set(n0 > 0 ? sh.getRange(2, 10, n0, 1).getValues().map(r => String(r[0])) : []);
  const lbl = GmailApp.getUserLabelByName('malori-pix-lido') || GmailApp.createLabel('malori-pix-lido');
  const q = 'subject:(recebeu transferência pix) newer_than:10d -label:malori-pix-lido';
  const ths = GmailApp.search(q, 0, 30).concat(GmailApp.search('in:spam ' + q, 0, 30));
  for (const th of ths) {
    for (const m of th.getMessages()) {
      const id = m.getId(); if (ids.has(id)) continue;
      const p = lerPix_(m.getPlainBody()); if (!p) continue; ids.add(id);
      let cli = '', zap = '', r = { onde: '', sobra: '', msg: '', sit: '' };
      if (PIX_DONO.test(p.pagador)) r.sit = 'transferência sua (só registrado)';
      else if (PIX_IGNORA.test(p.pagador)) r.sit = 'repasse de plataforma (só registrado)';
      else { const c = acharPagador_(ss, sh, p.pagador); if (!c) r.sit = 'sem dono: escreva o cliente na coluna D'; else { cli = c.nome; zap = c.zap; r = aplicarPix_(ss, c, p.valor); } }
      sh.appendRow([m.getDate(), p.pagador, p.valor, cli, r.onde, r.sobra, r.sit, r.msg, zap ? "'" + zap : '', id]);
    }
    th.addLabel(lbl);
  }
  // "sem dono" que você completou com o nome do cliente (coluna D) → dá baixa agora
  const n = sh.getLastRow() - 1; if (n < 1) return;
  const v = sh.getRange(2, 1, n, 10).getValues();
  v.forEach((x, i) => {
    if (!/^sem dono/.test(String(x[6])) || !String(x[3]).trim()) return;
    const c = clientes_(ss).find(k => sem_(k.nome) === sem_(x[3]));
    if (!c) { sh.getRange(i + 2, 7).setValue('sem dono: "' + x[3] + '" não está na aba Clientes'); return; }
    const r = aplicarPix_(ss, c, Number(x[2]));
    sh.getRange(i + 2, 4, 1, 6).setValues([[c.nome, r.onde, r.sobra, r.sit, r.msg, c.zap ? "'" + c.zap : '']]);
  });
}
function pixAvisado_(ss, id) {
  const sh = ss.getSheetByName(ABA_PIX); if (!sh || !id) return; const n = sh.getLastRow() - 1; if (n < 1) return;
  const v = sh.getRange(2, 10, n, 1).getValues();
  for (let i = 0; i < v.length; i++) if (String(v[i][0]) === id) { sh.getRange(i + 2, 7).setValue('avisado'); return; }
}
