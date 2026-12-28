'use strict';
/* ---------- oncompanion: the parts I built, along one prescription going from a relative's phone to the patient's ---------- */
DEMOS.oncompanion = el => {
  let step = 0; // 0 Sam adds it, 1 Anne sees the dot, 2 her circle is open, 3 confirmed, 4 rejected
  let at = '';
  const PEOPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.500" r="3"/><circle cx="5" cy="10" r="2.200"/><circle cx="19" cy="10" r="2.200"/><path d="M6.500 18c0-3 2.300-4.500 5.500-4.500s5.500 1.500 5.500 4.500zM1 17c0-2.300 1.400-3.700 4-3.700.6 0 1.100.1 1.500.2-1 .9-1.600 2-1.700 3.500zM23 17c0-2.300-1.400-3.700-4-3.700-.6 0-1.100.1-1.500.2 1 .9 1.600 2 1.700 3.500z"/></svg>';
  const LAKE = '<svg class="lake" viewBox="0 0 270 104" preserveAspectRatio="none" aria-hidden="true"><path d="M0 74L46 52L88 70L142 40L196 68L236 50L270 66V104H0Z" fill="#a9cfd8"/><path d="M0 88H270V104H0Z" fill="#2f6f7e"/></svg>';
  el.innerHTML = '<div class="onc"></div><p class="sr" role="status"></p>'; const body = $('.onc', el);
  let typed = null; // the medication's name, once the visitor edits it
  const clean = x => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;'), name = () => typed ?? t('Paracetamol', 'Paracétamol'), meds = () => `${clean(name().trim())} 500 mg`;
  const lines = () => [ // what happens, then what I built of it (checked against the repository's history)
    [t('Try it: Sam has a new prescription for his mother. Save it for her.', 'Essayez : Sam a une nouvelle ordonnance pour sa mère. Enregistrez-la pour elle.'),
      t('this form. It can’t be saved without the medication’s name.', 'ce formulaire. Impossible d’enregistrer sans le nom du médicament.')],
    [t('A dot appears on Anne’s home screen, on her circle button. Tap it.', 'Un point apparaît sur l’accueil d’Anne, sur le bouton de son cercle. Touchez-le.'),
      t('this notification, and the status Sam sees.', 'cette notification, et le statut que voit Sam.')],
    [t('Her circle shows what Sam did. It only counts once she confirms it.', 'Son cercle montre ce que Sam a fait. Rien n’est pris en compte tant qu’elle n’a pas confirmé.'),
      t('this sheet. It shows everything relatives add, change or delete.', 'ce volet. Il montre tout ce que les proches ajoutent, modifient ou suppriment.')],
    [t('Confirmed. It joins Anne’s prescriptions.', 'Confirmée. Elle rejoint les ordonnances d’Anne.'),
      t('the list of prescriptions, and the page behind each one.', 'la liste des ordonnances, et la page de chacune.')],
    [t('Rejected. It never joins Anne’s prescriptions.', 'Refusée. Elle ne rejoint pas les ordonnances d’Anne.'),
      t('the list of prescriptions. Only Sam still sees this one, marked as rejected.', 'la liste des ordonnances. Seul Sam y voit encore celle-ci, marquée comme refusée.')]];
  const check = () => { const f = $('[data-name]', el); if (!f) return; const bad = !f.value.trim(), go = $('[data-a=add]', el); // same rule and words as the app
    f.setAttribute('aria-invalid', bad); $('#onc-e').textContent = bad ? t('Name missing', 'Nom manquant') : t('*Required', '*Obligatoire'); go.disabled = bad; go.classList.toggle('pulse', !bad); };
  const field = (name, value) => `<div class="fld set"><small>${name}</small>${value}</div>`;
  const drug = (doctor, name, state, extra = '') => `<div class="cd ${extra}"><small>${doctor}</small><b>${name}</b><i class="on">${state}</i></div>`;
  const draw = () => {
    const anne = step > 0, [what, mine] = lines()[step];
    body.innerHTML = `<h3 aria-level="2">${t('Anne is being treated for cancer. Her son Sam helps her with her medications.', 'Anne est traitée pour un cancer. Son fils Sam l’aide à gérer ses médicaments.')}</h3>
    <div class="now"><b>${step < 3 ? step + 1 : step === 3 ? '✓' : '✕'}</b><p>${what}${window.LOOK?.calm ? '' : `<br><mark>${t('I built', 'J’ai développé')}</mark> ${mine}`}</p></div>
    <div class="phones ${anne ? 'anne' : 'sam'}">
      <figure class="${anne ? '' : 'on'}"><figcaption><b>${t('Sam’s phone,', 'Téléphone de Sam,')}</b> ${t('her son', 'son fils')}</figcaption><div class="ph">
        ${step ? `<div class="hd">${LAKE}<b>${t('Anne’s prescriptions', 'Ordonnances d’Anne')}</b></div>
        ${step === 3 ? '' : `<div class="cd new"><small>${t('Added by you', 'Ajoutée par vous')}</small><b>${meds()}</b><i class="${step === 4 ? '' : 'wait'}">${step === 4 ? t('Rejected by Anne', 'Refusée par Anne') : t('Waiting for Anne to check it', 'À vérifier par Anne')}</i></div>`}
        ${step === 3 ? drug(t('Dr. Keller', 'Dr Keller'), meds(), t('Active', 'Active'), 'new') : ''}${drug(t('Dr. Martin', 'Dr Martin'), t('Dexamethasone 4 mg', 'Dexaméthasone 4 mg'), t('Active', 'Active'))}`
      : `<div class="hd">${LAKE}<b>${t('Add a prescription for Anne', 'Ajouter une ordonnance pour Anne')}</b></div>
        <div class="cd form">${field(t('Prescribed by', 'Prescrit par'), t('Dr. Keller', 'Dr Keller'))}<label class="fld"><small>${t('Medication name', 'Nom du médicament')}</small><input data-name enterkeyhint="done" maxlength="24" autocomplete="off" spellcheck="false" value="${clean(name())}" aria-describedby="onc-e"><em id="onc-e" aria-live="polite"></em></label><div class="pair">${field(t('Dosage', 'Posologie'), '500 mg')}${field(t('Frequency', 'Fréquence'), t('If in pain', 'En cas de douleur'))}</div></div>
        <button type="button" class="go pulse" data-a="add">${t('Save prescription', 'Enregistrer l’ordonnance')}</button>`}
      </div></figure>
      <svg class="to" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12H36M27 3L36 12L27 21"/></svg>
      <figure class="${anne ? 'on' : ''}"><figcaption><b>${t('Anne’s phone,', 'Téléphone d’Anne,')}</b> ${t('the patient', 'la patiente')}</figcaption><div class="ph">
        ${step < 3 ? `<div class="hd">${LAKE}<b>${t('Good morning, Anne', 'Bonjour, Anne')}</b><button type="button" class="ring ${step === 1 ? 'pulse' : ''}" data-a="open" ${step === 1 ? '' : 'disabled'} aria-label="${step === 1 ? t('Your circle, something new', 'Votre cercle, du nouveau') : t('Your circle', 'Votre cercle')}">${PEOPLE}${step === 1 ? '<em></em>' : ''}</button></div>
        <div class="cd"><small>${t('Next up', 'À venir')}</small><b>${t('Blood test', 'Prise de sang')}</b><span>${t('Tomorrow, 8:30 AM', 'Demain, 8h30')}</span></div>
        <div class="cd"><small>${t('Today’s medications', 'Médicaments du jour')}</small><b>${t('Dexamethasone 4 mg', 'Dexaméthasone 4 mg')}</b><span>${t('Every morning', 'Chaque matin')}</span></div>`
      : `<div class="hd">${LAKE}<b>${t('My prescriptions', 'Mes ordonnances')}</b></div>${step === 3 ? drug(t('Dr. Keller', 'Dr Keller'), meds(), t('Active', 'Active'), 'new') : ''}${drug(t('Dr. Martin', 'Dr Martin'), t('Dexamethasone 4 mg', 'Dexaméthasone 4 mg'), t('Active', 'Active'))}`}
        <div class="tab">${step < 3 ? t('Overview', 'Aperçu') : t('Prescriptions', 'Ordonnances')}</div>
        ${step === 2 ? `<div class="veil"></div><div class="up" role="group" aria-label="${t('Your circle', 'Votre cercle')}"><b class="tt">${t('Your circle', 'Votre cercle')}</b><div class="cd"><small>Sam · ${at} · ${t('added', 'ajoutée')}</small><b>${meds()}</b><i class="wait">${t('To confirm', 'À confirmer')}</i><div class="two"><button type="button" class="go pulse" data-a="yes">${t('Confirm', 'Confirmer')}</button><button type="button" class="go alt" data-a="no">${t('Reject', 'Refuser')}</button></div></div></div>` : ''}
      </div></figure>
    </div>
    <div class="row"><button type="button" class="btn alt" data-a="again" ${step < 3 ? 'style="visibility:hidden"' : ''}>${t('Start again', 'Recommencer')}</button>${window.LOOK?.calm ? `<p class="note">${t('Simplified, with fictional people. oncompanion isn’t a medical device.', 'Version simplifiée, avec des personnes fictives. oncompanion n’est pas un dispositif médical.')}</p>` : `<p class="note">${t('A first-time tester didn’t understand why a prescription was still waiting, so I made the app explain it.', 'Une personne qui testait l’appli pour la première fois ne comprenait pas pourquoi une ordonnance était encore en attente : l’appli l’explique maintenant.')}</p><p class="note">${t('A simplified version, with fictional people. The design and the rest of the app are the team’s work. oncompanion isn’t a medical device.', 'Version simplifiée, avec des personnes fictives. Le design et le reste de l’application sont le travail de l’équipe. oncompanion n’est pas un dispositif médical.')}</p>`}</div>`;
    check();
  };
  const next = { add: 1, open: 2, yes: 3, no: 4, again: 0 };
  el.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'add') at = new Date().toLocaleTimeString(fr() ? 'fr-CH' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    step = next[a]; if (a === 'again') typed = null; draw(); if (a === 'add' || a === 'again') $('.phones', el).classList.add('turn'); $('[role=status]', el).textContent = lines()[step][0]; // outside what draw() replaces, so screen readers hear each step
    $(step < 3 ? '.pulse' : '[data-a=again]', el)?.focus({ preventScroll: true });
    const now = $('.now', el), d = el.closest('dialog'); if (d && now.getBoundingClientRect().top < $('.top', d).getBoundingClientRect().bottom) now.scrollIntoView(); }); // the instruction is never left behind the header
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && 'name' in e.target.dataset) { e.preventDefault(); $('[data-a=add]', el).click(); } }); // a disabled button ignores this
  el.addEventListener('input', e => { if ('name' in e.target.dataset) { typed = e.target.value; check(); } });
  onLang(draw);
};
