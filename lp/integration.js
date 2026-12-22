/* FRANMER integrations: public identifiers only. Webhook secrets stay on PHP. */
(() => {
  'use strict';
  if (window.FranmerIntegration) return;
  const counterId = 113918669;
  const calltouchModId = 'yng6fd5s';
  const enabled = /^(www\.)?franmerpools\.ru$/.test(location.hostname) && /^\/lp(?:\/|$)/.test(location.pathname);
  const formRequests = new WeakMap();
  const reported = new Set();
  const attributionKey = 'franmer.attribution.v1';
  const keys = ['yclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const cookie = name => {
    try { return decodeURIComponent(document.cookie.split('; ').find(v => v.startsWith(name + '='))?.slice(name.length + 1) || ''); }
    catch (_) { return ''; }
  };
  function attribution() {
    let result = {};
    try {
      const saved = JSON.parse(localStorage.getItem(attributionKey) || '{}');
      if (Date.now() - Number(saved.at || 0) < 30 * 86400000) result = saved.values || {};
      const query = new URLSearchParams(location.search);
      const incoming = Object.fromEntries(keys.filter(k => query.has(k)).map(k => [k, query.get(k).slice(0, 500)]));
      if (Object.keys(incoming).length) {
        result = {...result, ...incoming};
        localStorage.setItem(attributionKey, JSON.stringify({at: Date.now(), values: result}));
      }
    } catch (_) {
      const query = new URLSearchParams(location.search);
      result = Object.fromEntries(keys.filter(k => query.has(k)).map(k => [k, query.get(k).slice(0, 500)]));
    }
    return result;
  }
  const campaign = attribution();
  function sessionId() {
    if (!enabled) return '';
    try {
      const params = window.ct?.('calltracking_params', calltouchModId);
      if (params?.sessionId) return String(params.sessionId);
    } catch (_) {}
    return cookie('_ct_session_id');
  }
  function clientId() {
    if (!enabled || typeof window.ym !== 'function') return Promise.resolve('');
    return new Promise(resolve => {
      let done = false;
      const finish = value => { if (!done) {done = true; clearTimeout(timer); resolve(String(value || ''));} };
      const timer = setTimeout(() => finish(''), 450);
      try { window.ym(counterId, 'getClientID', finish); } catch (_) { finish(''); }
    });
  }
  function uuid() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    const bytes = new Uint8Array(16); window.crypto.getRandomValues(bytes);
    return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function prepare(form, payload) {
    const fingerprint = JSON.stringify(payload);
    let request = formRequests.get(form);
    if (!request || request.fingerprint !== fingerprint) {
      request = {fingerprint, id: uuid()}; formRequests.set(form, request);
    }
    return {...payload, request_id: request.id, tracking: {...campaign, session_id: sessionId(), client_id: await clientId()}};
  }
  function success(form, requestId) {
    formRequests.delete(form);
    if (!enabled || reported.has(requestId) || typeof window.ym !== 'function') return Promise.resolve();
    reported.add(requestId);
    return new Promise(resolve => {
      let done = false;
      const finish = () => {if (!done) {done = true; clearTimeout(timer); resolve();}};
      const timer = setTimeout(finish, 500);
      try {window.ym(counterId, 'reachGoal', 'formsubmit', {}, finish);} catch (_) {finish();}
    });
  }
  window.FranmerIntegration = {enabled, prepare, success};
  if (!enabled) return;
  // Calltouch loader from the supplied specification; load once per document.
  (function(w,d,n,c){w.CalltouchDataObject=n;w[n]=function(){w[n].callbacks.push(arguments)};w[n].callbacks=[];w[n].loaded=false;w[n].counters=[c];var s=d.createElement('script');s.async=true;s.src='https://mod.calltouch.ru/'+(typeof Array.prototype.find==='function'?'init-min.js':'init.js')+'?id='+c;d.head.appendChild(s)})(window,document,'ct',calltouchModId);
  // Yandex Metrika loader and parameters from the supplied specification.
  window.dataLayer = window.dataLayer || [];
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=Date.now();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+counterId,'ym');
  window.ym(counterId,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
})();
