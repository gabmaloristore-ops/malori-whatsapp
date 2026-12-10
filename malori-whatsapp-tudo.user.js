// ==UserScript==
// @name         malori TCG · WhatsApp (tudo num script só)
// @namespace    malori-tcg
// @version      3.2
// @description  Carregador: puxa o script da malori TCG do GitHub a cada recarga (precisa de Tampermonkey → Configurações → Recursos externos → Intervalo de atualizações: Sempre).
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
// @require      https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-codigo.js
// @updateURL    https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// @downloadURL  https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// ==/UserScript==
// v3.0 (09/12/2026): o código todo fica em malori-whatsapp-codigo.js (@require). O Claude publica lá e a versão nova entra sozinha na próxima recarga do WhatsApp.
// Este arquivo quase nunca muda. Ver a versão do código: /versao no seu chat.
// v3.2 (09/12/2026): igual à 3.0 (@require). A 3.1 (baixar e rodar com new Function) foi desfeita: o CSP do WhatsApp bloqueia eval.
