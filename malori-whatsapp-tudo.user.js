// ==UserScript==
// @name         malori TCG · WhatsApp (tudo num script só)
// @namespace    malori-tcg
// @version      3.1
// @description  Carregador: puxa o script da malori TCG do GitHub a cada recarga (baixa direto, sem depender do cache do Tampermonkey).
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
// v3.1 (09/12/2026): sem @require. A cada abertura do WhatsApp baixa o código do GitHub na hora e roda; guarda a última cópia boa no navegador
// pra usar se o GitHub não responder. Assim versão nova entra em qualquer recarga, sem esperar o Tampermonkey.
(function(){
 const U=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
 const RAW='https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-codigo.js';
 U.__maloriBoot={de:'carregador 3.1'};
 const rodar=(c,ori)=>{try{new Function('GM_xmlhttpRequest','unsafeWindow',c)(GM_xmlhttpRequest,U);U.__maloriBoot.fonte=ori;U.__maloriBoot.rodando=(c.match(/@version\s+(\S+)/)||[])[1];return true;}catch(e){U.__maloriBoot.erro=String(e);console.error('[malori] carregador: erro ao rodar',e);return false;}};
 let feito=false;const guardada=()=>{if(feito)return;feito=true;let c=null;try{c=localStorage.malori_codigo_ok||null;}catch(e){}if(c)rodar(c,'guardada');else console.error('[malori] carregador: sem GitHub e sem cópia guardada');};
 const t=setTimeout(guardada,12000);
 GM_xmlhttpRequest({method:'GET',url:RAW+'?t='+Date.now(),timeout:11000,headers:{'Cache-Control':'no-cache'},
  onload:r=>{if(feito)return;const c=r.status===200?String(r.responseText||''):'';
   if(c.length>100000&&/@version/.test(c)){clearTimeout(t);feito=true;if(rodar(c,'github')){try{localStorage.malori_codigo_ok=c;}catch(e){}}else{feito=false;guardada();}}
   else{clearTimeout(t);guardada();}},
  onerror:()=>{clearTimeout(t);guardada();},ontimeout:()=>{clearTimeout(t);guardada();}});
})();
