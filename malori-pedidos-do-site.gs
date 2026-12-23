// malori TCG — pedidos do site → aba Reservas (v1.0, 21/12/2026)
// Arquivo separado, no MESMO projeto do "cadastro automático" (usa as funções dele). Lê da aba "Dados do script" as linhas que o script do WhatsApp manda:
//   Pedido;id|conversa|telefone|perfil|data|nome|entrega|pagamento|frete|cupom|total|cpf|cep|endereço|qtd~nome no site~chave~total¦...
// Cada item vira uma linha "reservado" na aba Reservas (a mesa de Separação puxa de lá; quando o Pix cai, o cadastro automático transforma em venda paga).
// Cliente que ainda não existe entra na aba Clientes. Não apaga nada e não repete pedido (guarda "zap:id" na Obs.).
// Instalar: Extensões → Apps Script → + (Script) → colar tudo → salvar → escolher "instalarPedidos" → Executar.
function instalarPedidos() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'pedidosDoSite') ScriptApp.deleteTrigger(t); });
  const ss = SpreadsheetApp.getActive();
  ScriptApp.newTrigger('pedidosDoSite').forSpreadsheet(ss).onFormSubmit().create();
  ScriptApp.newTrigger('pedidosDoSite').timeBased().everyMinutes(5).create();
  pedidosDoSite();
  ss.toast('Pedidos do site ligados ✅', 'malori TCG', 8);
}
function pedidosDoSite() {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(25000)) return;
  try {
    const ss = SpreadsheetApp.getActive(), d = ss.getSheetByName('Dados do script'), n = d.getLastRow() - 1; if (n < 1) return;
    const ini = Math.max(2, n + 2 - 60); // olha as últimas 60 linhas; o "zap:id" impede repetir
    d.getRange(ini, 2, n + 2 - ini, 1).getValues().map(r => String(r[0] || '')).filter(s => /^Pedido;/.test(s))
      .forEach(s => { try { pedidoSite_(ss, s.slice(7).split('|')); } catch (e) { console.log('pedido: ' + e + ' em ' + s.slice(0, 80)); } });
  } finally { lock.releaseLock(); }
}
function pedidoSite_(ss, p) {
  const [id, conversa, tel, perfil, data, nome, entrega, pag, frete, cupom, total, cpf, cep, end, itens] = p.map(x => String(x || '').trim());
  if (!id || !itens) return;
  const R = ss.getSheetByName('Reservas'), tag = 'zap:' + id, ult = Math.max(R.getLastRow(), 5), ja = R.getRange(5, 1, ult - 4, 9).getValues();
  if (ja.some(r => String(r[8]).indexOf(tag) >= 0)) return;
  // cliente: pelo número; se não achar, pelo nome completo; se não existir, cadastra
  let t = tabela_(ss), i = acha_(t, '', tel);
  if (i < 0) { const m = t.v.map((r, k) => sem_(r[4]) && sem_(r[4]) === sem_(nome) ? k : -1).filter(k => k >= 0); if (m.length === 1) i = m[0]; }
  if (i < 0) {
    const pr = (nome || perfil || conversa || 'cliente').split(/\s+/)[0], d4 = tel.replace(/\D/g, '').slice(-4);
    novo_(ss, [pr + (d4 ? ' ' + d4 : ''), tel, '', perfil, 'pedido pelo site']); t = tabela_(ss); i = acha_(t, d4 ? pr + ' ' + d4 : pr, tel); if (i < 0) throw 'não cadastrei o cliente';
  }
  const cli = String(t.v[i][0]).trim();
  envio_(ss, [cli, tel, nome, cpf, cep, end]);
  // produtos: chave que veio do site; sem ela, procura na aba Estoque pelo nome
  const E = ss.getSheetByName('Estoque').getRange(6, 1, 300, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean);
  const sac = /sacolinha/i.test(entrega), fr = Number(frete) || 0, reg = data.replace(/\/\d{4}$/, '');
  const base = 'pedido site ' + reg + ' · ' + (pag || 'Pix') + ' (ainda não pagou)' + (sac ? ' · SACOLINHA' : ' · ' + entrega) + (cupom ? ' · cupom ' + cupom : '')
    + (fr > 0 ? ' · frete ' + brl_(fr) : '') + (total ? ' · total ' + brl_(Number(total)) : '') + ' · entrou sozinho pelo zap · ' + tag;
  const novas = [];
  itens.split('¦').forEach(s => {
    const [q0, n0, k0, tot] = s.split('~').map(x => String(x || '').trim()), q = Number(q0) || 1, prod = n0.replace(/\s*\[estado ([^\]]+)\]/i, ' $1');
    const chave = k0 || E.find(e => sem_(e) === sem_(n0)) || n0, vu = Math.round((Number(tot) || 0) / q * 100) / 100;
    // já lançado à mão hoje (mesmo cliente, produto e quantidade, sem marca do zap)? só marca, não repete
    const m = ja.findIndex(r => String(r[1]).trim().toLowerCase() === cli.toLowerCase() && String(r[3]).trim().toLowerCase() === chave.toLowerCase() && Number(r[5]) === q && dt_(r[0]) === dt_(data) && String(r[8]).indexOf('zap:') < 0);
    if (m >= 0) { ja[m][8] = String(ja[m][8]) + ' · ' + tag; R.getRange(5 + m, 9).setValue(ja[m][8]); return; }
    novas.push([data, cli, 'site', chave, prod, q, vu, 'reservado', base + (k0 || chave !== n0 ? '' : ' · ⚠️ produto não reconhecido: ajustar a coluna D')]);
  });
  if (fr > 0 && novas.length) novas.push([data, cli, 'site', 'frete', 'Frete', 1, fr, 'reservado', 'frete do pedido site ' + reg + ' · ' + tag]);
  if (novas.length) R.getRange(livre_(R, 5, 500, 8), 1, novas.length, 9).setValues(novas);
}
