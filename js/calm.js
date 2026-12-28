'use strict';
{
/* One home page with still pictures, and one page per project. Technical details stay closed until asked for.
   A new project goes in js/items.js; its words here (COPY), its still picture (PIC) and its demo (START) are optional. */
const both = x => (typeof x === 'string' ? x : `<span lang="en">${x.en}</span><span lang="fr">${nb(x.fr)}</span>`), L = (en, f) => both({ en, fr: f });
const projects = ITEMS.filter(o => o.tray === 'projects'), roles = ITEMS.filter(o => o.tray === 'experience' && !o.badges), certs = ITEMS.flatMap(o => o.badges ?? []);

/* ---------- words. one: the card. lead: the project's page. tech: only inside Technical details ---------- */
const TEAM = L('Team', 'Équipe'), WHEN = L('Date', 'Date');
const COPY = {
  oncompanion: {
    one: L('An app for people in cancer therapy and their families', 'Une appli pour les personnes en traitement contre le cancer et leurs proches'),
    lead: L('An app that helps people in cancer therapy follow their medicines, symptoms and appointments, with their family’s help.', 'Une appli qui aide les personnes en traitement contre le cancer à suivre leurs médicaments, symptômes et rendez-vous, avec l’aide de leurs proches.'),
    mine: L('The prescriptions, and the messages that tell patients what their relatives changed.', 'Les ordonnances, et les messages qui informent les patient·e·s de ce que leurs proches ont modifié.'),
    facts: [[L('Result', 'Résultat'), L('2nd place in the <a href="https://github.com/swent-epfl/public/blob/main/project/BOTA.md">Battle of the Apps</a>, an EPFL course competition. Tested with patients through the Geneva Cancer League.', '2e place à la <a href="https://github.com/swent-epfl/public/blob/main/project/BOTA.md">Battle of the Apps</a>, une compétition organisée dans un cours de l’EPFL. Testée avec des patient·e·s grâce à la Ligue genevoise contre le cancer.')],
      [TEAM, L('7 people', '7 personnes')], [WHEN, L('September to December 2026', 'De septembre à décembre 2026')]],
    tech: [
      [L('How prescriptions are stored', 'Le stockage des ordonnances'), L('One Firestore document holds a prescription and all its medications. A phone that is offline has the whole prescription or none of it, so deleting it never leaves a medication behind.', 'Un document Firestore contient l’ordonnance et tous ses médicaments. Un téléphone hors ligne a soit toute l’ordonnance, soit rien : quand on la supprime, aucun médicament n’est oublié.')],
      [L('The trade-off', 'Le compromis'), L('If two people edit the same prescription at once, the last save wins. In exchange, no offline edit is ever refused for a conflict.', 'Si deux personnes modifient la même ordonnance en même temps, le dernier enregistrement l’emporte. En échange, aucune modification hors ligne n’est refusée à cause d’un conflit.')]],
    links: [[L('Download for Android (APK)', 'Télécharger pour Android (APK)'), 'https://github.com/Oncompanion/Oncompanion/releases/latest/download/oncompanion.apk']],
  },
  voices: {
    one: L('A computer voice for people who can’t speak', 'Une voix de synthèse pour les personnes qui ne peuvent pas parler'),
    lead: L('Turns written sentences into speech. The goal: a voice for people who can’t speak.', 'Un programme qui lit des phrases à voix haute. Le but : une voix pour les personnes qui ne peuvent pas parler.'),
    mine: L('The first version of the model that decides how a sentence should sound, and most of the code that prepares the recordings it learns from. Teammates then improved it: the sound on this page comes from the final version.', 'La première version du modèle qui décide comment une phrase doit sonner, et la majorité du code qui prépare les enregistrements dont il apprend. Des coéquipier·e·s l’ont ensuite amélioré : le son de cette page vient de la version finale.'),
    facts: [[TEAM, 'EPFL AI Team'], [WHEN, L('Spring 2026', 'Printemps 2026')]],
    tech: [
      [L('The model I wrote', 'Le modèle que j’ai écrit'), L('A FastSpeech-style acoustic model: it reads phonemes, predicts their duration, pitch and energy, and draws the whole spectrogram in one pass.', 'Un modèle acoustique de type FastSpeech : il lit les phonèmes, prédit leur durée, leur hauteur et leur énergie, et dessine tout le spectrogramme en une passe.')],
      [L('What the team added', 'Ce que l’équipe a ajouté'), L('An extended, trained version of it, and a HiFi-GAN that turns the spectrogram into sound. Nothing is pre-trained: the models learned from the public LJSpeech recordings.', 'Une version étendue et entraînée, et un HiFi-GAN qui transforme le spectrogramme en son. Rien n’est pré-entraîné : les modèles ont appris à partir des enregistrements publics LJSpeech.')],
      [L('The sound on this page', 'Le son de cette page'), L('It comes from the final model’s spectrogram, rebuilt with Griffin-Lim instead of HiFi-GAN.', 'Il vient du spectrogramme du modèle final, reconstruit avec Griffin-Lim au lieu de HiFi-GAN.')]],
  },
  match: {
    one: L('Scores your dancing against the original video', 'Compare votre danse à la vidéo d’origine et vous note'),
    lead: L('Film yourself dancing, and it scores how close you are to the original.', 'Filmez-vous en train de danser : l’appli note à quel point vous êtes proche de l’original.'),
    mine: L('The app’s first screens, the demo for a high-school visit day, and the step shown here: making two different bodies comparable. Teammates then improved it.', 'Les premiers écrans de l’appli, la démo pour la Journée des gymnasien·ne·s, et l’étape montrée ici : rendre comparables deux corps différents. Des coéquipier·e·s l’ont ensuite améliorée.'),
    facts: [[TEAM, 'EPFL AI Team'], [WHEN, L('September to December 2025', 'De septembre à décembre 2025')]],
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
  s4s: [[L('EPFL’s preparation week, for 750 new students', 'La semaine de pré-&#8288;rentrée de l’EPFL, pour 750 étudiant·e·s de première année'), L('The commission of <a href="https://agepoly.ch/">AGEPoly</a>, EPFL’s general student association, that runs the preparation week for 750 first-year students, starting a Bachelor’s or the CMS (preparatory year): <a href="https://students4students.ch">students4students.ch</a>', 'La commission de l’<a href="https://agepoly.ch/">AGEPoly</a>, l’association générale des étudiant·e·s de l’EPFL, qui organise la semaine de pré-&#8288;rentrée pour 750 étudiant·e·s de première année, en Bachelor ou au CMS (année préparatoire) : <a href="https://students4students.ch">students4students.ch</a>')], L('I taught a lecture to around 200 students, in a math course I helped design.', 'J’ai enseigné devant environ 200 étudiant·e·s, dans un cours de maths que j’ai aidé à concevoir.'), L('I hired and managed the coordinators of every course, and reviewed what they prepared.', 'J’ai recruté et encadré l’ensemble des responsables de cours, et relu leur travail.'), L('I co-lead a committee of 23 people, including 17 team leads. I oversee the organization of all our events, and coordinate with other EPFL associations, the school’s management and its administration.<ul><li><b>Students 4 Students week</b></li><li><b>Philip’s Exam Boost:</b> Q&amp;A sessions for first-year students before their first exams at EPFL</li><li><b>IntBee:</b> EPFL’s integral bee, inspired by MIT’s</li></ul>', 'Je codirige un comité de 23 personnes, dont 17 responsables de pôle. Je supervise l’organisation de tous nos événements, en coordination avec d’autres associations, la direction et l’administration de l’EPFL.<ul><li><b>La semaine Students 4 Students</b></li><li><b>Philip’s Exam Boost :</b> des séances de questions-réponses pour les étudiant·e·s de première année, avant leurs premiers examens à l’EPFL</li><li><b>IntBee :</b> le concours d’intégrales de l’EPFL, inspiré de celui du MIT</li></ul>')],
  teaching: [[L('Every semester since my second year', 'Chaque semestre depuis ma deuxième année'), L('Every semester since my second year, I help other students with their courses.', 'Chaque semestre depuis ma deuxième année, j’aide d’autres étudiant·e·s dans leurs cours.')], L('I guided first-semester students on time, study methods and pressure.', 'J’ai accompagné des étudiant·e·s de premier semestre : gestion du temps et du stress, méthodes de travail.'), L('I helped students learn object-oriented programming in Java, in class and online.', 'J’ai aidé les étudiant·e·s à apprendre la programmation orientée objet en Java, en classe et en ligne.'), L('I help students learn functional programming in Scala, and software engineering tools such as Git, in class and online.', 'J’aide les étudiant·e·s à apprendre la programmation fonctionnelle en Scala, et des outils de génie logiciel comme Git, en classe et en ligne.')],
};

/* ---------- pictures: still, one per card ---------- */
window.LOOK = { calm: true, queens: { A: '#f3b8a2', B: '#b9d7ea', C: '#f6dd8f', D: '#b8dcb4', E: '#d3b8e6', F: '#a9dcd6', G: '#f2b5cf', H: '#d9cdb8' } }; // close to the colors of the Java app
const lines = p => { // joints: nose, then left and right: shoulders, elbows, wrists, hips, knees, ankles, toes
  const go = (...js) => `M${js.map(j => `${p[j * 2]} ${p[j * 2 + 1]}`).join('L')}`; return go(5, 3, 1, 2, 4, 6) + go(1, 7, 8, 2) + go(7, 9, 11, 13) + go(8, 10, 12, 14); };
const body = (cls, p, w, r) => `<g class="${cls}"><path stroke-width="${w}" d="${lines(p)}"/><circle r="${r}" cx="${p[0]}" cy="${p[1]}"/></g>`;
const RAW = '0 110 370 480', NORM = '-159 -282 357 614', STILL = 50, FROM = 36; // the clip starts after the dancers turn sideways
const mine = p => { const x = (p[14] + p[16]) / 2, y = (p[15] + p[17]) / 2, w = Math.hypot(p[2] - p[4], p[3] - p[5]); return p.map((v, k) => (v - (k % 2 ? y : x)) / w * 100); }; // the step Joe wrote: center on the hips, divide by the shoulder width
const POSE = [[181,153,228,192,134,201,278,224,105,261,278,241,117,293,208,339,156,340,206,445,162,445,207,543,174,530,216,572,170,558],[187,180,223,220,154,221,253,255,133,264,287,280,107,300,204,324,166,324,211,395,161,393,207,460,161,458,214,483,157,484]]; // frame STILL of js/dance.js, so the home page doesn't load the whole dance
const two = (set, i, w) => (i === STILL ? POSE : DANCE.raw.map(d => d[i])).map((p, k) => body('ab'[k], set === 'norm' ? mine(p) : p, w[k * 2], w[k * 2 + 1])).join(''), THICK = { raw: [13, 18, 6, 11], norm: [16, 21, 7, 12] };
const PIC = {
  oncompanion: () => '<img class="shot" src="assets/work/onc-form.webp" alt="" width="540" height="1080">',
  voices: () => '<img class="wave" src="assets/work/voices-card.webp" alt="" width="800" height="600">',
  match: () => `<svg class="duo" viewBox="-135 -252 304 530" aria-hidden="true">${two('norm', STILL, THICK.norm)}</svg>`,
  queens: () => { const R = 'AABBBBBCAABBBBCAAABBBCAAADDDCAEADFFCAEADGGAAEAGGG', Q = [1, 10, 14, 25, 34, 37, 47]; // one of the app's puzzles, solved
    return `<svg class="mini" viewBox="-.1 -.1 7.2 7.2" aria-hidden="true"><rect x="-.1" y="-.1" width="7.2" height="7.2" rx=".15"/>${[...R].map((c, i) => `<rect x="${i % 7 + .03}" y="${(i / 7 | 0) + .03}" width=".94" height=".94" fill="${LOOK.queens[c]}"/>`).join('')}${Q.map(i => `<path transform="translate(${i % 7 + .2} ${(i / 7 | 0) + .2}) scale(.01875)" d="M3 9l7 7 6-12 6 12 7-7-3 18H6z"/>`).join('')}</svg>`; },
};

/* ---------- demos: one per project, started when its page is opened ---------- */
const START = {}, leave = []; // leave: what must stop when the visitor moves on
START.oncompanion = el => DEMOS.oncompanion(el);
START.queens = el => { DEMOS.queens(el); for (let i = 0; i < 2; i++) $('[data-a=next]', el).click(); };
const SAID = [['Hello', 0], ['ladies', .32], ['and', .84], ['gentlemen,', 1.04], ['how', 1.62], ['is', 1.95], ['everyone', 2.27], ['doing', 2.76], ['today?', 3.02]];
START.voices = el => {
  el.innerHTML = `<div class="mel"><img src="assets/work/voices-mel.webp" width="2210" height="902" alt=""><i class="at"></i></div><p class="cap">${L('A picture of the sound of this sentence, from left to right', 'Une image du son de cette phrase, de gauche à droite')}</p><p class="said" lang="en-US">“${SAID.map(w => `<span>${w[0]}</span>`).join(' ')}”</p><p class="note" lang="fr">${nb('« Bonjour mesdames et messieurs, comment allez-vous aujourd’hui ? »')}</p><button class="btn solid" type="button"></button><p class="oops" role="status"></p>`;
  const a = new Audio('assets/work/voices.m4a'), b = $('button', el), at = $('.at', el), w = $$('.said span', el), LEN = 3.715, oops = $('.oops', el); a.preload = 'none'; let run = 0, slow = 0, heard = false, sounding = false;
  const show = () => { const s = a.currentTime; at.style.left = `${Math.min(100, s / LEN * 100)}%`; w.forEach((e, i) => e.classList.toggle('on', sounding && s >= SAID[i][1] && s < (SAID[i + 1]?.[1] ?? 9))); };
  const loop = () => { show(); run = a.paused ? 0 : requestAnimationFrame(loop); };
  const rest = () => { clearTimeout(slow); sounding = false; b.innerHTML = a.error ? L('Try again', 'Réessayer') : heard ? L('Hear it again', 'Réécouter') : L('Hear it speak', 'Écouter la voix'); oops.innerHTML = a.error ? L('The sound didn’t load.', 'Le son n’a pas pu être chargé.') : ''; };
  a.onplay = a.onwaiting = () => { sounding = false; clearTimeout(slow); slow = setTimeout(() => { if (!a.paused && !a.error) b.innerHTML = L('Loading…', 'Chargement…'); }, 250); }; // only said when the wait is long enough to notice
  a.onplaying = () => { clearTimeout(slow); heard = sounding = true; b.innerHTML = L('Stop', 'Arrêter'); if (!run) loop(); };
  a.onpause = () => { rest(); a.currentTime = 0; show(); };
  a.onerror = () => { rest(); show(); };
  b.onclick = () => { if (a.error) { a.load(); oops.innerHTML = ''; } a.paused ? a.play().catch(() => {}) : a.pause(); }; rest(); leave.push(() => a.pause()); // after a failure, the next press loads it again
};
START.match = el => {
  el.innerHTML = `<div class="dance"><p class="big">${L('<b class="r">Red</b> and <b class="t">teal</b> are two people doing the same dance, filmed separately. The app gives them the same size, so only their moves differ.', 'Le <b class="r">rouge</b> et le <b class="t">bleu-vert</b> sont deux personnes qui font la même danse, filmées séparément. L’appli leur donne la même taille : seuls leurs mouvements diffèrent.')}</p><div class="duos"><figure><svg viewBox="${RAW}" aria-hidden="true"></svg><figcaption>${L('As filmed', 'Telles que filmées')}</figcaption></figure><figure><svg viewBox="${NORM}" aria-hidden="true"></svg><figcaption>${L('Same size', 'Même taille')}</figcaption></figure></div><button class="btn solid" type="button"></button></div>`;
  const [l, r] = $$('.duos svg', el), b = $('button', el); let run = 0, ready;
  const draw = i => { l.innerHTML = two('raw', i, THICK.raw); r.innerHTML = two('norm', i, THICK.norm); };
  const end = () => { cancelAnimationFrame(run); run = 0; draw(STILL); b.innerHTML = L('Play the dance', 'Lancer la danse'); };
  const load = () => ready ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/dance.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const play = () => { if (run || el.closest('[hidden]')) return; b.innerHTML = L('Stop', 'Arrêter'); const N = DANCE.raw[0].length, t0 = performance.now(), go = now => { const i = FROM + Math.floor((now - t0) / 1000 * 15); if (i >= N) return end(); draw(Math.max(FROM, i)); run = requestAnimationFrame(go); }; run = requestAnimationFrame(go); };
  b.onclick = () => (run ? end() : load().then(play, () => { ready = null; b.innerHTML = L('Didn’t load. Try again', 'Échec. Réessayer'); }));
  end(); load().catch(() => { ready = null; }); leave.push(end);
};

/* a picture or a demo that fails to load is left out, and the rest of the site still shows */
for (const k in PIC) { const f = PIC[k]; PIC[k] = () => { try { return f(); } catch { return ''; } }; }
for (const k in START) { const f = START[k]; START[k] = el => { try { f(el); } catch { el.remove(); } }; }

/* ---------- home ---------- */
const words = o => COPY[o.id] ?? { one: both(o.what), lead: both({ en: o.text.en[0], fr: o.text.fr[0] }), mine: o.mine && both(o.mine), facts: o.when ? [[WHEN, both(o.when)]] : [], tech: [] };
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
$('#nav').innerHTML = `<a href="#home">← Joe Makhoul<span class="sr">, ${L('home', 'accueil')}</span></a>${[projects, roles].map(l => `<div class="names">${l.map(o => `<a href="#${o.id}">${both(o.name)}</a>`).join('')}</div>`).join('')}<button class="lang" type="button"></button>`;
const goTo = (o, label = L('Next:', 'Suivant :')) => (o ? `<a class="next" href="#${o.id}">${label} ${both(o.name)}&nbsp;→</a>` : `<a class="next" href="#home">${L('Back to home', 'Retour à l’accueil')}&nbsp;→</a>`); // projects, then experience, then home
$('#pages').innerHTML = projects.map((o, i) => { const c = words(o), next = projects[i + 1];
  return `<article class="page" id="${o.id}" hidden><h1 tabindex="-1">${both(o.name)}</h1><p class="lead">${c.lead}</p>${c.mine ? `<dl class="facts mine"><dt>${L('My part', 'Ma part')}</dt><dd>${c.mine}</dd></dl>` : ''}${START[o.id] ? '<div class="demo"></div>' : ''}
<dl class="facts">${[...c.facts, ...(o.tools ? [[L('Built with', 'Technologies'), o.tools]] : [])].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
<div class="go2">${[...(c.links ?? []), ...(o.code ? [[L('Code on GitHub', 'Code sur GitHub'), o.code]] : [])].map(([k, u]) => `<a class="btn" href="${u}">${k}</a>`).join('')}</div>
${c.tech.length ? `<details class="tech"><summary>${L('Technical details', 'Détails techniques')}</summary><dl>${c.tech.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>` : ''}
${next ? goTo(next, L('Next project:', 'Projet suivant :')) : goTo(roles[0])}</article>`; }).join('') + roles.map((o, i) => { const said = ABOUT[o.id]?.slice(1) ?? [];
  return `<article class="page" id="${o.id}" hidden><h1 tabindex="-1">${both(o.name)}</h1><p class="lead">${about(o)[1]}</p><ol class="path">${steps(o).map((s, i) => `<li><time>${both(s.when)}</time><div><h2>${both(s.what)}</h2><div>${said[i] ?? (s.more ? both(s.more) : '')}</div></div></li>`).reverse().join('')}</ol>${goTo(roles[i + 1])}</article>`; }).join('');

let from = null, y = 0; const started = new Set();
const title = () => { const n = [...projects, ...roles].find(p => `#${p.id}` === location.hash)?.name; document.title = n ? `${typeof n === 'string' ? n : t(n.en, n.fr)} · Joe Makhoul` : 'Joe Makhoul'; };
const route = () => { // the address says which project is open, so the browser's back button works
  const o = [...projects, ...roles].find(p => `#${p.id}` === location.hash); leave.forEach(f => f());
  if (o && !from) y = scrollY;
  $('#home').hidden = !!o; $('#inside').hidden = !o; for (const p of $$('.page')) p.hidden = p.id !== o?.id;
  for (const n of $$('.names')) n.hidden = !o || !$(`[href="#${o.id}"]`, n);
  for (const a of $$('.names a')) a.hash === `#${o?.id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  $('.names:not([hidden]) [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' }); // on phones the names scroll sideways
  title();
  if (o) { const el = document.getElementById(o.id); if (START[o.id] && !started.has(o.id)) { started.add(o.id); START[o.id]($('.demo', el)); } scrollTo(0, 0); $('h1', el).focus({ preventScroll: true }); }
  else if (from) { scrollTo(0, y); $(`#home a[href="#${from}"]`)?.focus({ preventScroll: true }); }
  else if (location.hash === '#experience') $('#experience').scrollIntoView();
  from = o?.id ?? null;
};
history.scrollRestoration = 'manual'; addEventListener('hashchange', route); route(); root.classList.remove('wait', 'inner');
for (const b of $$('.lang')) b.onclick = () => { root.lang = fr() ? 'en' : 'fr'; try { localStorage.lang = root.lang; } catch {} const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', root.lang); history.replaceState(null, '', u); } redraw.forEach(f => f()); };
onLang(() => { title(); for (const b of $$('.lang')) { b.textContent = t('Français', 'English'); b.lang = t('fr-CH', 'en-GB'); } }); // the regional codes are not hidden by the language rule in the stylesheet
}
