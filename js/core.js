'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const fr = () => root.lang === 'fr';
const nb = s => String(s).replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // French: these signs never start a line
const t = (en, f) => (fr() ? nb(f) : en);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const redraw = [];
const onLang = f => { redraw.push(f); f(); }; // run now, and again whenever the language changes
const DEMOS = {}; // filled by js/demos/*.js
