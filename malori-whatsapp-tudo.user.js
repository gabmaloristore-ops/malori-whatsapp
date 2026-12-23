// ==UserScript==
// @name         malori TCG · WhatsApp (tudo num script só)
// @namespace    malori-tcg
// @version      4.1
// @description  Carregador: baixa o script da malori TCG do GitHub a cada recarga do WhatsApp (sem cache do Tampermonkey).
// @match        https://web.whatsapp.com/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      docs.google.com
// @connect      googleusercontent.com
// @connect      raw.githubusercontent.com
// @connect      repositorio.sbrauble.com
// @connect      ligapokemon.com.br
// @connect      *
// @run-at       document-start
// @noframes
// @updateURL    https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// @downloadURL  https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// ==/UserScript==
// v3.0 (09/12/2026): o código todo fica em malori-whatsapp-codigo.js (@require). O Claude publica lá e a versão nova entra sozinha na próxima recarga do WhatsApp.
// Este arquivo quase nunca muda. Ver a versão do código: /versao no seu chat.
// v3.2 (09/12/2026): igual à 3.0 (@require). A 3.1 (baixar e rodar com new Function) foi desfeita: o CSP do WhatsApp bloqueia eval.
// v4.0 (10/12/2026): sem @require. O Tampermonkey guardava o código velho em cache e a recarga não trazia a versão nova
// (10/12 21h07: GitHub na 2.89, recarregou e continuou 2.88). Agora o carregador baixa o código do GitHub a cada abertura
// e roda como <script src="blob:..."> (o CSP do WhatsApp libera blob:, diferente de eval). Guarda a última cópia boa
// no navegador e usa ela se o GitHub não responder em 10 s.
(function(){
  const U = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (U.__maloriCarregador) return; U.__maloriCarregador = { v: '4.0' };
  const RAW = 'https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-codigo.js';
  U.__maloriGM = function (o) { return GM_xmlhttpRequest(o); };
  const ver = c => (String(c).match(/@version\s+(\S+)/) || [])[1] || '?';
  let feito = false;
  const rodar = (c, fonte) => {
    if (feito) return; feito = true;
    U.__maloriCarregador.codigo = ver(c); // v4.1: o código usa isso como a versão rodando
    try {
      const src = '(function(GM_xmlhttpRequest, unsafeWindow){\n' + c + '\n})(window.__maloriGM, window);\n//# sourceURL=malori-whatsapp-codigo.js';
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      const s = document.createElement('script'); s.src = url;
      s.onload = () => { U.__maloriCarregador.rodando = ver(c); U.__maloriCarregador.fonte = fonte; URL.revokeObjectURL(url); s.remove(); };
      s.onerror = e => { U.__maloriCarregador.erro = 'script bloqueado'; console.error('[malori] carregador: não consegui rodar o código', e); };
      (document.head || document.documentElement).appendChild(s);
    } catch (e) { U.__maloriCarregador.erro = String(e); console.error('[malori] carregador', e); }
  };
  const guardada = () => { let c = null; try { c = localStorage.malori_codigo_ok || null; } catch (e) {} if (c) rodar(c, 'guardada'); else { feito = true; console.error('[malori] carregador: GitHub não respondeu e não tem cópia guardada'); } };
  const t = setTimeout(guardada, 10000);
  GM_xmlhttpRequest({ method: 'GET', url: RAW + '?t=' + Date.now(), timeout: 9500, headers: { 'Cache-Control': 'no-cache' },
    onload: r => { clearTimeout(t); const c = r.status === 200 ? String(r.responseText || '') : '';
      if (c.length > 100000 && /@version/.test(c)) { try { localStorage.malori_codigo_ok = c; } catch (e) {} rodar(c, 'github'); } else guardada(); },
    onerror: () => { clearTimeout(t); guardada(); }, ontimeout: () => { clearTimeout(t); guardada(); } });
})();
// v4.1 (10/12/2026): avisa ao código qual @version ele é (__maloriCarregador.codigo) antes de rodar.
