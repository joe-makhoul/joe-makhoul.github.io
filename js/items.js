'use strict';
/* Everything on the table. This is the only file to edit when something new happens.
   The order here is the order on the page: newest first. The grid, the links between items, the printed
   version and the French page follow by themselves. To add something, copy this, fill it in, save:

  {
    id: 'myproject', tray: 'projects', name: 'My project', what: { en: 'What it is', fr: 'Ce que c’est' },
    text: { en: ['One or two sentences.'], fr: ['Une ou deux phrases.'] },
    mine: { en: 'What I did.', fr: 'Ce que j’ai fait.' },
    when: { en: 'Spring 2027', fr: 'Printemps 2027' }, tools: 'Python', code: 'https://github.com/...',
  },

   id      short name, also the link: yoursite.com/#match
   tray    'projects' or 'experience'
   name    text, or { en, fr } if it is translated
   what    the only line under the name on the home page: what it is, and its best result if there is one.
           Up to 60 letters. Everything else belongs inside the item
   text    paragraphs: what it is, who made it
   All the rest is optional:
   mine    what you did yourself, shown after a "My part" label
   award   a prize: { link, name, en, fr }, with {link} where the linked name goes in the sentence
   when    dates and team, in small type        tools   what it's built with        code   link to the repository
   demo    name of a file in js/demos/, containing DEMOS.name = el => { ...put things in el... };
   path    the steps of a role, oldest first: { on, when, what, more }. on: where it goes on the timeline of
           the home page, as ['F26'] or ['F25', 'U26'] for a longer one (S spring, U summer, F fall)
   hint    two or three words under the name on the timeline, when the name alone says nothing
   track   the same without more, for an item that is on the timeline but has no path
   badges  { name, when, img, link }

   The longer texts, the still picture and the demo of a project are in js/calm.js (COPY, PIC, START), under the same id. */
const INTRO = {
  en: 'I’m a third-year computer science student at EPFL.',
  fr: 'Je suis étudiant en troisième année d’informatique à l’EPFL.',
};

const ITEMS = [
  {
    id: 'oncompanion', tray: 'projects', name: 'oncompanion', what: { en: 'Android app for cancer care in Kotlin, 2nd place in Battle of the Apps', fr: 'Appli Android de suivi du cancer en Kotlin, 2e place à la Battle of the Apps' },
    text: {
      en: ['An Android app that helps people in cancer therapy keep track of symptoms, medications and appointments, and share their care with relatives.'],
      fr: ['Une application Android qui aide les personnes en traitement contre le cancer à suivre leurs symptômes, médicaments et rendez-vous, et à partager leurs soins avec leurs proches.'],
    },
    award: {
      link: 'https://github.com/swent-epfl/public/blob/main/project/BOTA.md', name: 'Battle of the Apps',
      en: 'Our team of seven won second place in the {link}, the Fall 2026 competition of EPFL’s Software Enterprise course, judged by industry professionals. We tested the app with patients, reviewed all our code and kept test coverage above 95%. I was Scrum Master for two sprints and Product Owner for one.',
      fr: 'Notre équipe de sept a remporté la deuxième place de la {link}, la compétition du cours Software Enterprise de l’EPFL, édition d’automne 2026, devant un jury de professionnel·le·s du secteur. Nous avons testé l’appli avec des patient·e·s, relu tout notre code et gardé une couverture de tests supérieure à 95 %. J’ai été Scrum Master pendant deux sprints et Product Owner pendant un.',
    },
    mine: {
      en: 'The prescriptions, from the data rules to the screens, and the notifications that tell patients what their relatives changed.',
      fr: 'Les ordonnances, des règles de données jusqu’aux écrans, et les notifications qui informent les patient·e·s de ce que leurs proches ont modifié.',
    },
    when: { en: 'September to December 2026', fr: 'De septembre à décembre 2026' }, tools: 'Kotlin, Jetpack Compose, Firebase', code: 'https://github.com/Oncompanion/oncompanion', demo: 'oncompanion',
  },
  {
    id: 'voices', tray: 'projects', name: 'VOICES', what: { en: 'Text to speech from scratch, in PyTorch', fr: 'Synthèse vocale créée de zéro, en PyTorch' },
    text: {
      en: ['A text-to-speech system the EPFL AI Team built from scratch, meant to give people who can’t speak a natural voice.'],
      fr: ['Un système de synthèse vocale créé de zéro par l’EPFL AI Team, pour donner une voix naturelle aux personnes qui ne peuvent pas parler.'],
    },
    mine: {
      en: 'Audio preprocessing, and the first version of the model that turns sounds into a spectrogram. Teammates then extended and trained it.',
      fr: 'Le prétraitement audio, et la première version du modèle qui transforme les sons en spectrogramme. Des coéquipier·e·s l’ont ensuite étendu et entraîné.',
    },
    when: { en: 'Spring 2026', fr: 'Printemps 2026' }, tools: 'Python, PyTorch', code: 'https://github.com/EPFL-AI-Team/VOICES', demo: 'voices',
  },
  {
    id: 'match', tray: 'projects', name: 'MATCH', what: { en: 'Compares your dancing to a video, in Python', fr: 'Compare votre danse à une vidéo, en Python' },
    text: {
      en: ['A project of the EPFL AI Team. It compares a video of you dancing with a reference, and reports how close you were.'],
      fr: ['Un projet de l’EPFL AI Team. Il compare une vidéo de vous en train de danser à une référence, et mesure à quel point vous vous en approchez.'],
    },
    mine: {
      en: 'The first interface, and the demo for a high-school visit day at EPFL. Also the first step that makes a tall dancer and a short one comparable: center the body on the hips, then measure everything in shoulder widths.',
      fr: 'La première interface, et la démo pour la Journée des gymnasien·ne·s à l’EPFL. Aussi la première étape qui rend comparables une personne grande et une petite : centrer le corps sur les hanches, puis tout mesurer en largeurs d’épaules.',
    },
    when: { en: 'September to December 2025', fr: 'De septembre à décembre 2025' }, tools: 'Python, MediaPipe', code: 'https://github.com/EPFL-AI-Team/MATCH', demo: 'match',
  },
  {
    id: 'queens', tray: 'projects', name: 'Queens & Tango', what: { en: 'Solves two LinkedIn puzzles, in Java', fr: 'Résout deux jeux de LinkedIn, en Java' },
    text: {
      en: ['A desktop app that solves two of LinkedIn’s daily puzzles. Try one first, then watch it work.'],
      fr: ['Une application de bureau qui résout deux des casse-tête quotidiens de LinkedIn. Essayez d’abord, puis regardez-la faire.'],
    },
    mine: {
      en: 'All of it, on my own. The solver places a queen, moves to the next color, and backs up whenever it gets stuck. Tango works the same way, one square at a time.',
      fr: 'Tout, en solo. Le solveur place une reine, passe à la couleur suivante et revient en arrière dès qu’il est bloqué. Pour Tango, il procède de même, case par case.',
    },
    when: { en: 'April 2025', fr: 'Avril 2025' }, tools: 'Java, JavaFX', code: 'https://github.com/joe-makhoul/LinkedInGameSolver', demo: 'queens',
  },
  {
    id: 's4s', tray: 'experience', name: 'Students 4 Students', what: { en: 'Co-president of EPFL’s preparation week', fr: 'Coprésident de la pré-rentrée de l’EPFL' }, hint: { en: 'EPFL’s preparation week', fr: 'La pré-rentrée de l’EPFL' },
    text: { en: ['EPFL’s preparation week. It welcomes 750 new students and prepares them for their first courses. I went from being one of them to helping run it.'], fr: ['La pré-rentrée de l’EPFL. Elle accueille 750 nouveaux·elles étudiant·e·s et les prépare à leurs premiers cours. J’étais l’un d’eux, j’aide maintenant à l’organiser.'] },
    path: [
      { on: ['F25'], when: { en: 'Fall 2025', fr: 'Automne 2025' }, what: { en: 'Course designer and lecturer', fr: 'Concepteur et speaker' }, more: { en: 'I helped design the Analysis course, then taught a lecture to around 200 students.', fr: 'J’ai participé à la conception du cours d’analyse, puis enseigné devant environ 200 étudiant·e·s.' } },
      { on: ['F25', 'U26'], when: { en: '2025–2026', fr: '2025–2026' }, what: { en: 'Co-head of pedagogy', fr: 'Coresponsable de la pédagogie' }, more: { en: 'I hired and managed the coordinators of every course, and reviewed what they prepared.', fr: 'J’ai recruté et encadré l’ensemble des responsables de cours, et relu leur travail.' } },
      { on: ['F26'], when: { en: 'Since fall 2026', fr: 'Depuis l’automne 2026' }, what: { en: 'Co-president', fr: 'Coprésident' }, more: { en: 'I co-lead a committee of 17 team leads and 6 team members, and oversee all our events.', fr: 'Je codirige un comité de 17 responsables de pôle et 6 équipier·e·s, et supervise tous nos événements.' } },
    ],
  },
  {
    id: 'teaching', tray: 'experience', name: { en: 'Student assistant at EPFL', fr: 'Assistanat à l’EPFL' }, what: { en: 'Assistant for two programming courses', fr: 'Assistant pour deux cours de programmation' },
    text: { en: ['Every semester since my second year, I’ve helped other students with theirs.'], fr: ['Depuis ma deuxième année, j’aide d’autres étudiant·e·s chaque semestre.'] },
    path: [
      { on: ['F25'], when: { en: 'Fall 2025', fr: 'Automne 2025' }, what: { en: 'Student mentor', fr: 'Mentor' }, more: { en: 'Guided first-semester students on time, study methods and pressure.', fr: 'J’ai accompagné des étudiant·e·s de premier semestre : temps, méthodes de travail et pression.' } },
      { on: ['S26'], when: { en: 'Spring 2026', fr: 'Printemps 2026' }, what: { en: 'Assistant, Object-Oriented Programming', fr: 'Assistant, programmation orientée objet' }, more: { en: 'CS-108. Weekly help sessions and the course forum.', fr: 'CS-108. Séances d’aide hebdomadaires et forum du cours.' } },
      { on: ['F26'], when: { en: 'Fall 2026', fr: 'Automne 2026' }, what: { en: 'Assistant, Software Construction', fr: 'Assistant, Software Construction' }, more: { en: 'CS-214. Weekly help sessions and the course forum.', fr: 'CS-214. Séances d’aide hebdomadaires et forum du cours.' } },
    ],
  },
  {
    id: 'quantum', tray: 'experience', name: { en: 'Quantum computing', fr: 'Informatique quantique' }, what: { en: 'IBM summer school, two badges', fr: 'École d’été d’IBM, deux badges' },
    text: {
      en: ['At IBM’s Qiskit Global Summer School, I tried ways to suppress and mitigate errors on real quantum hardware. In September 2026, I was accepted into IBM’s Qiskit Advocate program. I want to go further, into error correction.'],
      fr: ['À la Qiskit Global Summer School d’IBM, j’ai essayé des techniques pour réduire et atténuer les erreurs sur du vrai matériel quantique. En septembre 2026, j’ai été accepté dans le programme Qiskit Advocate d’IBM. Je veux aller plus loin, vers la correction d’erreurs.'],
    },
    track: [
      { on: ['U26'], when: { en: 'Summer 2026', fr: 'Été 2026' }, what: { en: 'IBM summer school, two badges', fr: 'École d’été d’IBM, deux badges' } },
      { on: ['F26'], when: { en: 'Fall 2026', fr: 'Automne 2026' }, what: { en: 'Accepted into Qiskit Advocate', fr: 'Accepté au programme Qiskit Advocate' } },
    ],
    badges: [ // official IBM artwork; each links to the badge issued to Joe
      { name: 'Quantum Excellence', when: { en: 'August 2026', fr: 'août 2026' }, img: 'assets/badges/quantum-excellence.webp', link: 'https://www.credly.com/badges/20e10627-8478-447f-89cd-35d05ce011d6' },
      { name: 'Basics of Quantum Information', when: { en: 'July 2026', fr: 'juillet 2026' }, img: 'assets/badges/basics-of-quantum-information.webp', link: 'https://www.credly.com/badges/ce2085e4-8716-4efc-af3c-5e47e0c56783' },
    ],
  },
];
