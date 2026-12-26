'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const fr = () => root.lang === 'fr';
const t = (en, f) => (fr() ? f : en);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const redraw = [];
const onLang = f => { redraw.push(f); f(); }; // run now, and again whenever the language changes
const DEMOS = {}; // filled by js/demos/*.js

let ac; // sound, only ever started by a click
const audio = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
