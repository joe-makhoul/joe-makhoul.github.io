'use strict';
{
/* One home page with still pictures, and one page per project. Technical details stay closed until asked for.
   A new project goes in js/items.js; its words here (COPY), its still picture (PIC) and its demo (START) are optional. */
const both = x => (typeof x === 'string' ? x : `<span lang="en">${x.en}</span><span lang="fr">${String(x.fr).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')}</span>`), L = (en, f) => both({ en, fr: f });
const projects = ITEMS.filter(o => o.tray === 'projects'), roles = ITEMS.filter(o => o.tray === 'experience' && !o.badges), certs = ITEMS.flatMap(o => o.badges ?? []);

/* ---------- words. one: the card. lead: the project's page. tech: only inside Technical details ---------- */
const TEAM = L('Team', 'Équipe'), WHEN = L('Date', 'Date');
const COPY = {
  oncompanion: {
    one: L('An app for people in cancer therapy and their families', 'Une appli pour les personnes en traitement contre le cancer et leurs proches'),
    lead: L('An app that helps people in cancer therapy follow their medicines, symptoms and appointments, with their family’s help.', 'Une appli qui aide les personnes en traitement contre le cancer à suivre leurs médicaments, symptômes et rendez-vous, avec l’aide de leurs proches.'),
    mine: L('The prescriptions, and the messages that tell patients what their relatives changed.', 'Les ordonnances, et les messages qui informent les patient·e·s de ce que leurs proches ont modifié.'),
    facts: [[L('Result', 'Résultat'), L('2nd place in the <a href="https://github.com/swent-epfl/public/blob/main/project/BOTA.md">Battle of the Apps</a>, an EPFL course competition. Tested with patients through the Geneva Cancer League.', '2e place à la <a href="https://github.com/swent-epfl/public/blob/main/project/BOTA.md">Battle of the Apps</a>, une compétition organisée dans un cours de l’EPFL. Testée avec des patient·e·s grâce à la Ligue genevoise contre le cancer.')],
      [TEAM, L('7 people, September to December 2026', '7 personnes, de septembre à décembre 2026')]],
    tech: [
      [L('How prescriptions are stored', 'Le stockage des ordonnances'), L('One Firestore document holds a prescription and all its medications. A phone that is offline has the whole prescription or none of it, so deleting it never leaves a medication behind.', 'Un document Firestore contient l’ordonnance et tous ses médicaments. Un téléphone hors ligne a toute l’ordonnance, ou rien : la supprimer n’oublie jamais de médicament.')],
      [L('The trade-off', 'Le compromis'), L('If two people edit the same prescription at once, the last save wins. In exchange, no offline edit is ever refused for a conflict.', 'Si deux personnes modifient la même ordonnance en même temps, le dernier enregistrement l’emporte. En échange, aucune modification hors ligne n’est refusée à cause d’un conflit.')]],
    links: [[L('Download for Android', 'Télécharger pour Android'), 'https://github.com/Oncompanion/Oncompanion/releases/latest/download/oncompanion.apk']],
  },
  voices: {
    one: L('A computer voice for people who can’t speak', 'Une voix de synthèse pour les personnes qui ne peuvent pas parler'),
    lead: L('Turns written sentences into speech. The goal: a voice for people who can’t speak.', 'Un programme qui lit des phrases à voix haute. Le but : une voix pour les personnes qui ne peuvent pas parler.'),
    mine: L('The first version of the model that decides how a sentence should sound, and most of the code that prepares the recordings it learns from. Teammates then improved it: the sound above comes from the final version.', 'La première version du modèle qui décide comment une phrase doit sonner, et la majorité du code qui prépare les enregistrements dont il apprend. Des coéquipier·e·s l’ont ensuite amélioré : le son ci-dessus vient de la version finale.'),
    facts: [[TEAM, L('EPFL AI Team, spring 2026', 'EPFL AI Team, printemps 2026')]],
    tech: [
      [L('The model I wrote', 'Le modèle que j’ai écrit'), L('A FastSpeech-style acoustic model: it reads phonemes, predicts their duration, pitch and energy, and draws the whole spectrogram in one pass.', 'Un modèle acoustique de type FastSpeech : il lit les phonèmes, prédit leur durée, leur hauteur et leur énergie, et dessine tout le spectrogramme en une passe.')],
      [L('What the team added', 'Ce que l’équipe a ajouté'), L('An extended, trained version of it, and a HiFi-GAN that turns the spectrogram into sound. Nothing is pre-trained: the models learned from the public LJSpeech recordings.', 'Une version étendue et entraînée, et un HiFi-GAN qui transforme le spectrogramme en son. Rien n’est pré-entraîné : les modèles ont appris à partir des enregistrements publics LJSpeech.')],
      [L('The sound on this page', 'Le son de cette page'), L('It comes from the final model’s spectrogram, rebuilt with Griffin-Lim instead of HiFi-GAN.', 'Il vient du spectrogramme du modèle final, reconstruit avec Griffin-Lim au lieu de HiFi-GAN.')]],
  },
  match: {
    one: L('Scores your dancing against the original video', 'Compare votre danse à la vidéo d’origine et vous note'),
    lead: L('Film yourself dancing, and it scores how close you are to the original.', 'Filmez-vous en train de danser : l’appli note à quel point vous êtes proche de l’original.'),
    mine: L('The app’s first screens, the demo for a high-school visit day, and the step shown here: making two different bodies comparable. Teammates then improved it.', 'Les premiers écrans de l’appli, la démo pour la Journée des gymnasien·ne·s, et l’étape montrée ici : rendre comparables deux corps différents. Des coéquipier·e·s l’ont ensuite améliorée.'),
    facts: [[TEAM, L('EPFL AI Team, September to December 2025', 'EPFL AI Team, de septembre à décembre 2025')]],
    tech: [
      [L('The step I wrote', 'L’étape que j’ai écrite'), L('MediaPipe finds the joints. Each pose is centered on the hips, then divided by the shoulder width. On this clip, the average gap between the dancers goes from 0.51 shoulder widths to 0.28.', 'MediaPipe repère les articulations. Chaque pose est centrée sur les hanches, puis divisée par la largeur d’épaules. Sur cet extrait, l’écart moyen entre les danseur·euse·s passe de 0,51 largeur d’épaules à 0,28.')],
      [L('What the team added', 'Ce que l’équipe a ajouté'), L('One steady scale for the whole video. The app then aligns the two dances in time (CTW or Soft-DTW) and scores them.', 'Une seule échelle stable pour toute la vidéo. L’appli aligne ensuite les deux danses dans le temps (CTW ou Soft-DTW) et leur donne une note.')]],
  },
  queens: {
    one: L('Solves two of LinkedIn’s daily puzzles', 'Résout deux des casse-tête quotidiens de LinkedIn'),
    lead: L('Solves two of LinkedIn’s daily puzzles. Try one yourself first.', 'Une appli qui résout deux des casse-tête quotidiens de LinkedIn. Essayez d’abord vous-même.'),
    mine: L('Solo project. I designed and built the whole app: the two solvers and the interface.', 'Projet individuel. J’ai conçu et développé toute l’appli : les deux solveurs et l’interface.'),
    facts: [[WHEN, L('April 2025', 'Avril 2025')]],
    tech: [
      [L('How it solves them', 'Comment elle les résout'), L('Backtracking. In Queens, it places a queen in one color, moves to the next, and goes back a step when nothing fits. In Tango, it does the same square by square.', 'Par backtracking. Dans Queens, elle place une reine dans une couleur, passe à la suivante, et revient d’un pas quand rien ne convient. Dans Tango, elle fait de même case par case.')]],
  },
};
const ABOUT = { // [on the timetable, first sentence of its page], then one sentence per role, oldest first
  s4s: [[L('EPFL’s preparation week, for 750 students', 'La pré-rentrée de l’EPFL, pour 750 étudiant·e·s'), L('The student association that runs EPFL’s preparation week, for 750 students: <a href="https://students4students.ch">students4students.ch</a>', 'L’association étudiante qui organise la pré-rentrée de l’EPFL, pour 750 étudiant·e·s : <a href="https://students4students.ch">students4students.ch</a>')], L('I taught a lecture to around 200 students, in a math course I helped design.', 'J’ai enseigné devant environ 200 étudiant·e·s, dans un cours de maths que j’ai aidé à concevoir.'), L('I hired and managed the coordinators of every course, and reviewed what they prepared.', 'J’ai recruté et encadré l’ensemble des responsables de cours, et relu leur travail.'), L('I co-lead a committee of 17 team leads and 6 team members. I oversee the organization of all our events, and coordinate with other EPFL associations, the school’s management and its administration.<ul><li><b>Students 4 Students week</b></li><li><b>Philip’s Exam Boost:</b> Q&amp;A sessions for first-year students before their first exams at EPFL</li><li><b>IntBee:</b> EPFL’s integral bee, inspired by MIT’s</li></ul>', 'Je codirige un comité de 17 responsables de pôle et 6 équipier·e·s. Je supervise l’organisation de tous nos événements, en coordination avec d’autres associations, la direction et l’administration de l’EPFL.<ul><li><b>La semaine Students 4 Students</b></li><li><b>Philip’s Exam Boost :</b> des séances de questions-réponses pour les étudiant·e·s de première année, avant leurs premiers examens à l’EPFL</li><li><b>IntBee :</b> le concours d’intégrales de l’EPFL, inspiré de celui du MIT</li></ul>')],
  teaching: [[L('Every semester since my second year', 'Chaque semestre depuis ma deuxième année'), L('Every semester since my second year, I help other students with their courses.', 'Chaque semestre depuis ma deuxième année, j’aide d’autres étudiant·e·s dans leurs cours.')], L('I guided first-semester students on time, study methods and pressure.', 'J’ai accompagné des étudiant·e·s de premier semestre : gestion du temps et du stress, méthodes de travail.'), L('I helped students learn object-oriented programming in Java, in class and online.', 'J’ai aidé les étudiant·e·s à apprendre la programmation orientée objet en Java, en classe et en ligne.'), L('I help students learn functional programming in Scala, and software engineering tools such as Git, in class and online.', 'J’aide les étudiant·e·s à apprendre la programmation fonctionnelle en Scala, et des outils de génie logiciel comme Git, en classe et en ligne.')],
};

/* ---------- pictures: still, one per card ---------- */
window.LOOK = { calm: true, queens: { A: '#f3b8a2', B: '#b9d7ea', C: '#f6dd8f', D: '#b8dcb4', E: '#d3b8e6', F: '#a9dcd6', G: '#f2b5cf', H: '#d9cdb8' } }; // close to the colors of the Java app
const lines = p => { // joints: nose, then left and right: shoulders, elbows, wrists, hips, knees, ankles, toes
  const go = (...js) => `M${js.map(j => `${p[j * 2]} ${p[j * 2 + 1]}`).join('L')}`; return go(5, 3, 1, 2, 4, 6) + go(1, 7, 8, 2) + go(7, 9, 11, 13) + go(8, 10, 12, 14); };
const body = (cls, p, w, r) => `<g class="${cls}"><path stroke-width="${w}" d="${lines(p)}"/><circle r="${r}" cx="${p[0]}" cy="${p[1]}"/></g>`;
const RAW = '0 110 370 480', NORM = '-159 -282 357 614', STILL = 50, FROM = 36; // the clip starts after the dancers turn sideways
const mine = p => { const x = (p[14] + p[16]) / 2, y = (p[15] + p[17]) / 2, w = Math.hypot(p[2] - p[4], p[3] - p[5]); return p.map((v, k) => (v - (k % 2 ? y : x)) / w * 100); }; // the step Joe wrote: center on the hips, divide by the shoulder width
const two = (set, i, w) => DANCE.raw.map((d, k) => body('ab'[k], set === 'norm' ? mine(d[i]) : d[i], w[k * 2], w[k * 2 + 1])).join(''), THICK = { raw: [13, 18, 6, 11], norm: [16, 21, 7, 12] };
const PIC = {
  oncompanion: () => '<img class="shot" src="assets/work/onc-form.webp" alt="" width="540" height="1080">',
  voices: () => '<img class="wave" src="assets/work/voices-mel.webp" alt="" width="2210" height="902">',
  match: () => `<svg class="duo" viewBox="${NORM}" aria-hidden="true">${two('norm', STILL, THICK.norm)}</svg>`,
  queens: () => { const R = 'AABBBBBCAABBBBCAAABBBCAAADDDCAEADFFCAEADGGAAEAGGG', Q = [1, 10, 14, 25, 34, 37, 47]; // one of the app's puzzles, solved
    return `<svg class="mini" viewBox="-.1 -.1 7.2 7.2" aria-hidden="true"><rect x="-.1" y="-.1" width="7.2" height="7.2" rx=".15"/>${[...R].map((c, i) => `<rect x="${i % 7 + .03}" y="${(i / 7 | 0) + .03}" width=".94" height=".94" fill="${LOOK.queens[c]}"/>`).join('')}${Q.map(i => `<path transform="translate(${i % 7 + .2} ${(i / 7 | 0) + .2}) scale(.01875)" d="M3 9l7 7 6-12 6 12 7-7-3 18H6z"/>`).join('')}</svg>`; },
};

/* ---------- demos: one per project, started when its page is opened ---------- */
const START = {}, leave = []; // leave: what must stop when the visitor moves on
START.oncompanion = el => DEMOS.oncompanion(el);
START.queens = el => { DEMOS.queens(el); for (let i = 0; i < 2; i++) $('[data-a=next]', el).click(); };
const SAID = [['Hello', 0], ['ladies', .32], ['and', .84], ['gentlemen,', 1.04], ['how', 1.62], ['is', 1.95], ['everyone', 2.27], ['doing', 2.76], ['today?', 3.02]];
START.voices = el => {
  el.innerHTML = `<div class="mel"><img src="assets/work/voices-mel.webp" width="2210" height="902" alt="${t('A picture of the sound of the sentence', 'Une image du son de la phrase')}"><i class="at"></i></div><p class="said" lang="en-US">“${SAID.map(w => `<span>${w[0]}</span>`).join(' ')}”</p><p class="note" lang="fr">« Bonjour mesdames et messieurs, comment allez-vous aujourd’hui ? »</p><button class="btn solid" type="button">${L('Hear it speak', 'Écouter la voix')}</button>`;
  const a = new Audio('assets/work/voices.m4a'), b = $('button', el), at = $('.at', el), w = $$('.said span', el), LEN = 3.715; a.preload = 'none'; let run = 0;
  const show = () => { const s = a.currentTime; at.style.left = `${Math.min(100, s / LEN * 100)}%`; w.forEach((e, i) => e.classList.toggle('on', !a.paused && s >= SAID[i][1] && s < (SAID[i + 1]?.[1] ?? 9))); };
  const loop = () => { show(); run = a.paused ? 0 : requestAnimationFrame(loop); };
  a.onplay = () => { b.innerHTML = L('Stop', 'Arrêter'); if (!run) loop(); };
  a.onpause = () => { b.innerHTML = L('Hear it again', 'Réécouter'); a.currentTime = 0; show(); };
  a.onerror = () => { b.innerHTML = L('The sound didn’t load', 'Le son n’a pas pu être chargé'); };
  b.onclick = () => (a.paused ? a.play().catch(() => {}) : a.pause()); leave.push(() => a.pause());
};
START.match = el => {
  el.innerHTML = `<div class="dance"><p class="big">${L('<b class="r">Red</b> and <b class="t">teal</b> are two people doing the same dance, filmed separately. The app gives them the same size, so only their moves differ.', 'Le <b class="r">rouge</b> et le <b class="t">bleu-vert</b> sont deux personnes qui font la même danse, filmées séparément. L’appli leur donne la même taille : seuls leurs mouvements diffèrent.')}</p><div class="duos"><figure><svg viewBox="${RAW}" aria-hidden="true"></svg><figcaption>${L('As filmed', 'Telles que filmées')}</figcaption></figure><figure><svg viewBox="${NORM}" aria-hidden="true"></svg><figcaption>${L('Same size', 'Même taille')}</figcaption></figure></div><button class="btn solid" type="button"></button></div>`;
  const [l, r] = $$('.duos svg', el), b = $('button', el), N = DANCE.raw[0].length; let run = 0;
  const draw = i => { l.innerHTML = two('raw', i, THICK.raw); r.innerHTML = two('norm', i, THICK.norm); };
  const end = () => { cancelAnimationFrame(run); run = 0; draw(STILL); b.innerHTML = L('Play the dance', 'Lancer la danse'); };
  b.onclick = () => { if (run) return end(); b.innerHTML = L('Stop', 'Arrêter'); const t0 = performance.now(), go = now => { const i = FROM + Math.floor((now - t0) / 1000 * 15); if (i >= N) return end(); draw(Math.max(FROM, i)); run = requestAnimationFrame(go); }; run = requestAnimationFrame(go); };
  end(); leave.push(end);
};

/* ---------- home ---------- */
const words = o => COPY[o.id] ?? { one: both(o.what), lead: both({ en: o.text.en[0], fr: o.text.fr[0] }), mine: o.mine && both(o.mine), facts: o.when ? [[WHEN, both(o.when)]] : [], tech: [] };
$('#intro').innerHTML = L('Third-year computer science student and teaching assistant at EPFL', 'Étudiant en 3e année d’informatique et assistant d’enseignement à l’EPFL');
$('#projects').innerHTML = `<h2>${L('My projects', 'Mes projets')}</h2><div class="cards">${projects.map(o => `<a class="card" href="#${o.id}"><span class="pic">${PIC[o.id]?.() ?? ''}</span><span><b>${both(o.name)}</b><span class="one">${words(o).one}</span></span></a>`).join('')}</div>`;
/* the timetable: only titles in the bars, and each row opens its page. Terms nobody uses are narrow, the last one is now */
const steps = o => o.track ?? o.path ?? [], num = k => k.slice(1) * 3 + 'SUF'.indexOf(k[0]), used = roles.flatMap(o => steps(o).flatMap(s => s.on.map(num))), T0 = Math.min(...used), T1 = Math.max(...used);
const terms = Array.from({ length: T1 - T0 + 1 }, (_, i) => T0 + i), busy = terms.map(k => roles.some(o => steps(o).some(s => num(s.on[0]) <= k && num(s.on.at(-1)) >= k)));
const about = o => ABOUT[o.id]?.[0] ?? [o.hint ? both(o.hint) : '', both({ en: o.text.en[0], fr: o.text.fr[0] })];
$('#experience').style.setProperty('--cols', busy.map(b => (b ? 'minmax(0,1fr)' : 'minmax(0,.2fr)')).join(' '));
$('#experience').innerHTML = `<div class="axis"><h2>${L('Experience', 'Expérience')}</h2>${terms.map((k, i) => (busy[i] ? `<span style="grid-column:${i + 2}">${L(`${['Spring', 'Summer', 'Fall'][k % 3]} 20${k / 3 | 0}`, `${['Printemps', 'Été', 'Automne'][k % 3]} 20${k / 3 | 0}`)}</span>` : '')).join('')}</div>` + roles.map(o => { const ends = []; // steps that overlap go on their own line
  return `<a class="role" href="#${o.id}"><span class="who"><b>${both(o.name)}</b><small>${about(o)[0]}</small></span>${steps(o).map(s => { const a = num(s.on[0]) - T0, z = num(s.on.at(-1)) - T0; let lane = ends.findIndex(e => e < a); if (lane < 0) lane = ends.length; ends[lane] = z;
    return `<span class="bar${z + T0 === T1 ? ' cur' : ''}" style="grid-column:${a + 2}/${z + 3};grid-row:${lane + 1}"><small>${both(s.when)}</small><span>${both(s.what)}</span></span>`; }).join('')}</a>`; }).join('');

$('#certs').innerHTML = `<h2>${L('Certifications', 'Certifications')}</h2><p>${L('I’m taking foundational courses in quantum computing. In fall 2026, I was accepted into IBM’s Qiskit Advocate program.', 'Je suis des cours fondamentaux en informatique quantique. À l’automne 2026, j’ai été accepté dans le programme Qiskit Advocate d’IBM.')}</p><div class="badges">${certs.map(q => `<a href="${q.link}"><img src="${q.img}" alt="" width="220" height="220"><span><b>${q.name}</b><small>IBM, ${both(q.when)}</small></span></a>`).join('')}</div>`;

/* ---------- one page per project, and per row of the timetable ---------- */
$('#nav').innerHTML = `<a href="#home">← ${L('Home', 'Accueil')}</a>${[projects, roles].map(l => `<div class="names">${l.map(o => `<a href="#${o.id}">${both(o.name)}</a>`).join('')}</div>`).join('')}<button class="lang" type="button"></button>`;
$('#pages').innerHTML = projects.map((o, i) => { const c = words(o), next = projects[(i + 1) % projects.length];
  return `<article class="page" id="${o.id}" hidden><h1 tabindex="-1">${both(o.name)}</h1><p class="lead">${c.lead}</p>${START[o.id] ? '<div class="demo"></div>' : ''}
<dl class="facts">${[...(c.mine ? [[L('My part', 'Ma part'), c.mine]] : []), ...c.facts].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
<div class="go2">${[...(c.links ?? []), ...(o.code ? [[L('Code on GitHub', 'Code sur GitHub'), o.code]] : [])].map(([k, u]) => `<a class="btn" href="${u}">${k}</a>`).join('')}</div>
<details class="tech"><summary>${L('Technical details', 'Détails techniques')}</summary><dl>${[...(o.tools ? [[L('Built with', 'Technologies'), o.tools]] : []), ...c.tech].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>
<a class="next" href="#${next.id}">${L('Next project:', 'Projet suivant :')} ${both(next.name)} →</a></article>`; }).join('') + roles.map((o, i) => { const next = roles[(i + 1) % roles.length], said = ABOUT[o.id]?.slice(1) ?? [];
  return `<article class="page" id="${o.id}" hidden><h1 tabindex="-1">${both(o.name)}</h1><p class="lead">${about(o)[1]}</p><ol class="path">${steps(o).map((s, i) => `<li><time>${both(s.when)}</time><div><h2>${both(s.what)}</h2><div>${said[i] ?? (s.more ? both(s.more) : '')}</div></div></li>`).reverse().join('')}</ol><a class="next" href="#${next.id}">${L('Next:', 'Suivant :')} ${both(next.name)} →</a></article>`; }).join('');

let from = null, y = 0; const started = new Set();
const route = () => { // the address says which project is open, so the browser's back button works
  const o = [...projects, ...roles].find(p => `#${p.id}` === location.hash); leave.forEach(f => f());
  if (o && !from) y = scrollY;
  $('#home').hidden = !!o; $('#inside').hidden = !o; for (const p of $$('.page')) p.hidden = p.id !== o?.id;
  for (const n of $$('.names')) n.hidden = !o || !$(`[href="#${o.id}"]`, n);
  for (const a of $$('.names a')) a.hash === `#${o?.id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  document.title = o ? `${typeof o.name === 'string' ? o.name : t(o.name.en, o.name.fr)} · Joe Makhoul` : 'Joe Makhoul';
  if (o) { const el = document.getElementById(o.id); if (START[o.id] && !started.has(o.id)) { started.add(o.id); START[o.id]($('.demo', el)); } scrollTo(0, 0); $('h1', el).focus({ preventScroll: true }); }
  else if (from) { scrollTo(0, y); $(`#home a[href="#${from}"]`)?.focus({ preventScroll: true }); }
  else if (location.hash === '#experience') $('#experience').scrollIntoView();
  from = o?.id ?? null;
};
history.scrollRestoration = 'manual'; addEventListener('hashchange', route); route();
for (const b of $$('.lang')) b.onclick = () => { root.lang = fr() ? 'en' : 'fr'; try { localStorage.lang = root.lang; } catch {} redraw.forEach(f => f()); };
onLang(() => { for (const b of $$('.lang')) b.textContent = t('Français', 'English'); });
}
