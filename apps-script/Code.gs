/**
 * Mia Avis : serveur Google Apps Script.
 * Enregistre les avis dans ce Google Sheet, gère les réglages et envoie les alertes.
 * Installation : voir INSTALLATION.md. Après toute modification : Déployer > Gérer les déploiements > Modifier > Nouvelle version.
 */

var SHEET_RESP = 'Réponses';
var SHEET_SET = 'Réglages';
var HEAD = ['ID', 'Date', 'Table', 'Source', 'Note', 'Raisons', 'Commentaire', 'Prénom', 'Téléphone', 'Contact souhaité', 'Consentement', 'Statut', 'Note interne', 'Alerte envoyée', 'Mis à jour'];
var COL = {}; HEAD.forEach(function (h, i) { COL[h] = i + 1; });
var STATUSES = ['Nouveau', 'Contacté', 'Résolu', 'OK'];
var CONTACT_LABEL = { call: 'Appel', whatsapp: 'WhatsApp', none: '' };
var SOURCES = ['table', 'addition', 'comptoir', 'menu', 'autre', ''];

/* Mêmes valeurs par défaut que core.js. */
var DEFAULTS = {
  name: 'Mia Thé & Jardin', logo: '', primary: '#50362B', background: '#F5EFED', googleUrl: '',
  style: 'stars', threshold: 3, askCommentPositive: true, contactCall: true, contactWhatsapp: true,
  labels: ['Très déçu', 'Déçu', 'Moyen', 'Bien', 'Excellent'],
  reasons: ['Attente', 'Service', 'Qualité des plats', 'Boissons', 'Prix', 'Propreté', 'Ambiance', 'Autre'],
  texts: {
    question: 'Comment s’est passé votre moment chez Mia ?', questionHint: 'Touchez une note, cela prend 30 secondes.',
    posTitle: 'Merci, cela nous fait très plaisir !', googleHint: 'Votre avis sur Google aide beaucoup notre maison. Cela prend moins d’une minute.',
    googleButton: 'Laisser un avis sur Google', posComment: 'Un petit mot pour l’équipe ? (facultatif)',
    negTitle: 'Nous sommes désolés que votre visite n’ait pas été parfaite.', negText: 'Aidez-nous à comprendre ce qui n’a pas été.',
    reasonsLabel: 'Ce qui n’a pas été', negComment: 'Racontez-nous (facultatif)',
    contactQuestion: 'Souhaitez-vous qu’un responsable vous contacte ?',
    consent: 'J’accepte d’être contacté(e) au sujet de ma visite. Mon numéro ne sera utilisé que pour cela.',
    thanksTitle: 'Merci pour votre avis', thanksText: 'Votre retour aide toute l’équipe à s’améliorer.',
    thanksContact: 'Notre responsable vous contactera très bientôt.', googleSmall: 'Vous pouvez aussi partager votre avis sur Google.'
  },
  alertEmails: '', alertOnContact: true, weeklySummary: true
};
var PRIVATE_KEYS = ['alertEmails', 'alertOnContact', 'weeklySummary'];

/* ================= Installation ================= */

/** À exécuter une fois depuis l'éditeur : crée les onglets, le code PIN et le résumé hebdomadaire. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Africa/Casablanca');
  var r = ss.getSheetByName(SHEET_RESP) || ss.insertSheet(SHEET_RESP);
  r.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  r.setFrozenRows(1);
  r.getRange('B:B').setNumberFormat('dd/MM/yyyy HH:mm');
  r.getRange('N:O').setNumberFormat('dd/MM/yyyy HH:mm');
  r.getRange('I:I').setNumberFormat('@');
  var s = ss.getSheetByName(SHEET_SET) || ss.insertSheet(SHEET_SET);
  if (s.getLastRow() === 0) s.getRange(1, 1, 1, 2).setValues([['Réglage', 'Valeur (modifiez plutôt depuis admin.html)']]).setFontWeight('bold');
  var props = PropertiesService.getScriptProperties();
  var pin = null;
  if (!props.getProperty('PIN_HASH')) {
    pin = String(Math.floor(100000 + Math.random() * 900000));
    setPin_(pin);
  }
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'weeklySummary') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('weeklySummary').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(9).create();
  var me = Session.getEffectiveUser().getEmail();
  if (pin) {
    Logger.log('Code PIN de l’espace gérant : ' + pin);
    if (me) MailApp.sendEmail(me, 'Mia Avis : votre code PIN', 'Code PIN de l’espace gérant (admin.html) : ' + pin + '\nVous pourrez le changer dans Réglages > Sécurité.');
  } else {
    Logger.log('Installation vérifiée. Le code PIN existant est conservé.');
  }
}

/* ================= Points d'entrée web ================= */

function doGet(e) {
  var a = e && e.parameter && e.parameter.action;
  if (a === 'settings') return json_({ ok: true, settings: publicSettings_() });
  return json_({ ok: true, service: 'Mia Avis' });
}

function doPost(e) {
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (b.action === 'rate') return json_(rate_(b));
    if (b.action === 'finish') return json_(finish_(b));
    if (b.action === 'admin') return json_(admin_(b));
    return json_({ ok: false, error: 'Action inconnue.' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Erreur serveur : ' + (err && err.message ? err.message : err) });
  }
}

/* ================= Avis clients ================= */

function rate_(b) {
  var d = cleanSubmission_(b, false);
  var s = getSettings_();
  return withLock_(function () {
    var sh = respSheet_(), row = findRow_(sh, d.id), now = new Date();
    var status = d.rating <= s.threshold ? 'Nouveau' : 'OK';
    if (!row) {
      sh.appendRow([d.id, now, safe_(d.table), d.source, d.rating, '', '', '', '', '', '', status, '', '', now]);
    } else {
      var cur = sh.getRange(row, COL['Statut']).getValue();
      sh.getRange(row, COL['Note']).setValue(d.rating);
      if (cur !== 'Contacté' && cur !== 'Résolu') sh.getRange(row, COL['Statut']).setValue(status);
      sh.getRange(row, COL['Mis à jour']).setValue(now);
    }
    return { ok: true };
  });
}

function finish_(b) {
  var d = cleanSubmission_(b, true);
  var s = getSettings_();
  var toAlert = null;
  var res = withLock_(function () {
    var sh = respSheet_(), row = findRow_(sh, d.id), now = new Date();
    if (!row) { sh.appendRow([d.id, now, safe_(d.table), d.source, d.rating, '', '', '', '', '', '', '', '', '', now]); row = sh.getLastRow(); }
    var vals = sh.getRange(row, 1, 1, HEAD.length).getValues()[0];
    var wantsContact = d.contact !== 'none' || vals[COL['Consentement'] - 1] === 'Oui';
    var needs = d.rating <= s.threshold || (wantsContact && s.alertOnContact);
    var status = vals[COL['Statut'] - 1];
    if (status !== 'Contacté' && status !== 'Résolu') status = needs ? 'Nouveau' : 'OK';
    var keep = function (h, v) { return v ? v : vals[COL[h] - 1]; }; // un envoi tardif n'efface jamais une info déjà reçue
    var out = [d.rating, keep('Raisons', d.reasons.join(', ')), keep('Commentaire', safe_(d.comment)), keep('Prénom', safe_(d.name)), keep('Téléphone', d.phone ? "'" + d.phone : ''), keep('Contact souhaité', CONTACT_LABEL[d.contact]), keep('Consentement', wantsContact ? 'Oui' : ''), status];
    sh.getRange(row, COL['Note'], 1, out.length).setValues([out]);
    sh.getRange(row, COL['Mis à jour']).setValue(now);
    if (needs && !vals[COL['Alerte envoyée'] - 1]) {
      sh.getRange(row, COL['Alerte envoyée']).setValue(now);
      toAlert = { date: vals[COL['Date'] - 1] || now, table: d.table, source: d.source, rating: d.rating, reasons: d.reasons, comment: d.comment, name: d.name, phone: d.phone, contact: d.contact };
    }
    return { ok: true };
  });
  if (toAlert) sendAlert_(toAlert, s);
  return res;
}

function cleanSubmission_(b, full) {
  var id = String(b.id || '');
  if (!/^[\w-]{6,64}$/.test(id)) throw new Error('Identifiant invalide.');
  var rating = Number(b.rating);
  if (!(rating >= 1 && rating <= 5 && Math.round(rating) === rating)) throw new Error('Note invalide.');
  var d = {
    id: id, rating: rating,
    table: String(b.table || '').replace(/[^\w-]/g, '').slice(0, 10),
    source: SOURCES.indexOf(String(b.source || '')) >= 0 ? String(b.source || '') : 'autre'
  };
  if (!full) return d;
  var allowed = getSettings_().reasons;
  d.reasons = (Array.isArray(b.reasons) ? b.reasons : []).map(String).filter(function (r) { return allowed.indexOf(r) >= 0; }).slice(0, 12);
  d.comment = String(b.comment || '').slice(0, 1000);
  d.contact = ['call', 'whatsapp'].indexOf(b.contact) >= 0 ? b.contact : 'none';
  var phone = String(b.phone || '').replace(/[^\d+ ().-]/g, '').slice(0, 20);
  if (d.contact !== 'none' && b.consent === true && /^\+?\d{8,15}$/.test(phone.replace(/[^\d+]/g, ''))) {
    d.phone = phone; d.name = String(b.name || '').slice(0, 60);
  } else { d.contact = 'none'; d.phone = ''; d.name = ''; }
  return d;
}

/* ================= Alertes ================= */

function sendAlert_(a, s) {
  var stars = '★★★★★'.slice(0, a.rating) + '☆☆☆☆☆'.slice(0, 5 - a.rating);
  var lines = [
    (a.rating <= s.threshold ? '⚠️ Avis ' : 'Demande de contact, avis ') + a.rating + '/5 ' + stars + (a.table ? ' · Table ' + a.table : ''),
    Utilities.formatDate(new Date(a.date), 'Africa/Casablanca', 'dd/MM/yyyy HH:mm') + (a.source ? ' · ' + a.source : '')
  ];
  if (a.reasons.length) lines.push('Raisons : ' + a.reasons.join(', '));
  if (a.comment) lines.push('Commentaire : « ' + a.comment + ' »');
  if (a.phone) {
    lines.push('À contacter (' + CONTACT_LABEL[a.contact] + ') : ' + (a.name ? a.name + ', ' : '') + a.phone);
    if (a.contact === 'whatsapp') lines.push('WhatsApp : ' + waLink_(a.phone));
  } else lines.push('Client anonyme (pas de numéro laissé).');
  lines.push('', 'Tableau : ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  deliver_(lines[0], lines.join('\n'), s);
}

function deliver_(subject, text, s) {
  var sent = [];
  var emails = String(s.alertEmails || '').split(/[,;\s]+/).filter(function (m) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m); });
  if (emails.length) {
    try { MailApp.sendEmail(emails.join(','), subject, text); sent.push('e-mail'); } catch (err) { console.error('Email', err); }
  }
  var p = PropertiesService.getScriptProperties(), token = p.getProperty('TG_TOKEN'), chat = p.getProperty('TG_CHAT');
  if (token && chat) {
    try {
      var r = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', { method: 'post', payload: { chat_id: chat, text: text, disable_web_page_preview: 'true' }, muteHttpExceptions: true });
      if (r.getResponseCode() === 200) sent.push('Telegram'); else console.error('Telegram', r.getContentText());
    } catch (err) { console.error('Telegram', err); }
  }
  return sent;
}

function waLink_(phone) {
  var d = String(phone).replace(/[^\d+]/g, '');
  if (d.indexOf('+') === 0) d = d.slice(1); else if (d.indexOf('00') === 0) d = d.slice(2); else if (/^0[5-7]\d{8}$/.test(d)) d = '212' + d.slice(1);
  return 'https://wa.me/' + d;
}

/** Déclenché chaque lundi à 9h (installé par setup). */
function weeklySummary() {
  var s = getSettings_();
  if (!s.weeklySummary) return;
  var since = Date.now() - 7 * 864e5;
  var rows = readResponses_(2000).filter(function (r) { return new Date(r.date).getTime() >= since; });
  if (!rows.length) return;
  var sum = 0, neg = 0, open = 0, reasons = {};
  rows.forEach(function (r) {
    sum += r.rating; if (r.rating <= s.threshold) neg++; if (r.status === 'Nouveau') open++;
    r.reasons.forEach(function (x) { reasons[x] = (reasons[x] || 0) + 1; });
  });
  var top = Object.keys(reasons).sort(function (a, b) { return reasons[b] - reasons[a]; }).slice(0, 3).map(function (k) { return k + ' (' + reasons[k] + ')'; });
  var text = [
    'Résumé de la semaine : ' + s.name,
    rows.length + ' avis · note moyenne ' + (sum / rows.length).toFixed(1) + '/5',
    neg + ' avis négatifs · ' + open + ' encore à traiter',
    top.length ? 'Raisons les plus citées : ' + top.join(', ') : '',
    '', 'Tableau : ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  ].filter(function (l, i) { return l !== '' || i > 3; }).join('\n');
  deliver_('Mia Avis : résumé de la semaine', text, s);
}

/* ================= Espace gérant ================= */

function admin_(b) {
  var cache = CacheService.getScriptCache(), fails = Number(cache.get('pin_fails') || 0);
  if (fails >= 10) return { ok: false, code: 'locked', error: 'Trop de tentatives. Réessayez dans 15 minutes.' };
  if (!checkPin_(b.pin)) {
    cache.put('pin_fails', String(fails + 1), 900);
    return { ok: false, code: 'pin', error: 'Code PIN incorrect.' };
  }
  cache.remove('pin_fails');
  var props = PropertiesService.getScriptProperties();
  switch (b.op) {
    case 'load':
      return { ok: true, settings: getSettings_(), telegram: { configured: !!props.getProperty('TG_TOKEN'), chatId: props.getProperty('TG_CHAT') || '' }, responses: readResponses_(500), sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl() };
    case 'saveSettings':
      var clean = cleanSettings_(b.settings || {});
      saveSettings_(clean);
      if (b.telegram) {
        if (b.telegram.clear) { props.deleteProperty('TG_TOKEN'); props.deleteProperty('TG_CHAT'); }
        else {
          if (b.telegram.token && /^\d+:[\w-]{20,}$/.test(b.telegram.token)) props.setProperty('TG_TOKEN', b.telegram.token);
          if (typeof b.telegram.chatId === 'string') props.setProperty('TG_CHAT', b.telegram.chatId.replace(/[^\d-]/g, '').slice(0, 20));
        }
      }
      return { ok: true, settings: getSettings_() };
    case 'setStatus':
      return withLock_(function () {
        var sh = respSheet_(), row = findRow_(sh, String(b.id || ''));
        if (!row) return { ok: false, error: 'Avis introuvable.' };
        if (STATUSES.indexOf(b.status) >= 0) sh.getRange(row, COL['Statut']).setValue(b.status);
        if (typeof b.note === 'string') sh.getRange(row, COL['Note interne']).setValue(safe_(b.note.slice(0, 500)));
        sh.getRange(row, COL['Mis à jour']).setValue(new Date());
        return { ok: true };
      });
    case 'changePin':
      if (!/^\d{4,8}$/.test(String(b.newPin || ''))) return { ok: false, error: 'Le code PIN doit contenir 4 à 8 chiffres.' };
      setPin_(String(b.newPin));
      return { ok: true };
    case 'testAlert':
      var sent = deliver_('Mia Avis : alerte de test', 'Ceci est une alerte de test. Si vous la recevez, les alertes fonctionnent.\n\nTableau : ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(), getSettings_());
      return { ok: true, sent: sent };
  }
  return { ok: false, error: 'Opération inconnue.' };
}

function cleanSettings_(x) {
  var s = getSettings_(), str = function (v, n) { return String(v === undefined || v === null ? '' : v).slice(0, n); };
  if ('name' in x) s.name = str(x.name, 80) || DEFAULTS.name;
  if ('logo' in x) s.logo = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(x.logo || '') && x.logo.length < 45000 ? x.logo : '';
  ['primary', 'background'].forEach(function (k) { if (k in x && /^#[0-9a-fA-F]{6}$/.test(x[k])) s[k] = x[k]; });
  if ('googleUrl' in x) s.googleUrl = /^https:\/\/\S{6,500}$/.test(x.googleUrl || '') ? x.googleUrl : '';
  if ('style' in x) s.style = x.style === 'faces' ? 'faces' : 'stars';
  if ('threshold' in x) s.threshold = Math.min(4, Math.max(1, Math.round(Number(x.threshold) || 3)));
  ['askCommentPositive', 'contactCall', 'contactWhatsapp', 'alertOnContact', 'weeklySummary'].forEach(function (k) { if (k in x) s[k] = x[k] === true; });
  if (Array.isArray(x.labels) && x.labels.length === 5) s.labels = x.labels.map(function (l, i) { return str(l, 30) || DEFAULTS.labels[i]; });
  if (Array.isArray(x.reasons)) s.reasons = x.reasons.map(function (r) { return str(r, 40).trim(); }).filter(String).slice(0, 12);
  if (x.texts && typeof x.texts === 'object') Object.keys(DEFAULTS.texts).forEach(function (k) { if (k in x.texts) s.texts[k] = str(x.texts[k], 300) || DEFAULTS.texts[k]; });
  if ('alertEmails' in x) s.alertEmails = str(x.alertEmails, 300);
  return s;
}

/* ================= Stockage ================= */

function respSheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_RESP);
  if (!sh) throw new Error('Onglet « ' + SHEET_RESP + ' » introuvable : exécutez setup() une fois.');
  return sh;
}

function findRow_(sh, id) {
  if (!id || sh.getLastRow() < 2) return 0;
  var f = sh.getRange(2, 1, sh.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return f ? f.getRow() : 0;
}

function readResponses_(limit) {
  var sh = respSheet_(), n = sh.getLastRow() - 1;
  if (n < 1) return [];
  var start = Math.max(2, sh.getLastRow() - limit + 1);
  var vals = sh.getRange(start, 1, sh.getLastRow() - start + 1, HEAD.length).getValues();
  var inv = { 'Appel': 'call', 'WhatsApp': 'whatsapp' };
  return vals.reverse().filter(function (v) { return v[0]; }).map(function (v) {
    var g = function (h) { return v[COL[h] - 1]; };
    return {
      id: String(g('ID')), date: g('Date') instanceof Date ? g('Date').toISOString() : String(g('Date')),
      table: String(g('Table')), source: String(g('Source')), rating: Number(g('Note')),
      reasons: String(g('Raisons') || '').split(', ').filter(String), comment: String(g('Commentaire')),
      name: String(g('Prénom')), phone: String(g('Téléphone')), contact: inv[g('Contact souhaité')] || 'none',
      consent: g('Consentement') === 'Oui', status: String(g('Statut')), note: String(g('Note interne')),
      alerted: g('Alerte envoyée') instanceof Date ? g('Alerte envoyée').toISOString() : String(g('Alerte envoyée') || '')
    };
  });
}

function getSettings_() {
  var cache = CacheService.getScriptCache(), c = cache.get('settings');
  if (c) return JSON.parse(c);
  var s = JSON.parse(JSON.stringify(DEFAULTS));
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_SET);
  if (sh && sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(function (r) {
      if (!(r[0] in DEFAULTS)) return;
      try {
        var v = JSON.parse(r[1]);
        if (r[0] === 'texts') Object.keys(DEFAULTS.texts).forEach(function (k) { if (typeof v[k] === 'string') s.texts[k] = v[k]; });
        else s[r[0]] = v;
      } catch (e) { }
    });
  }
  try { cache.put('settings', JSON.stringify(s), 600); } catch (e) { }
  return s;
}

function saveSettings_(s) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_SET);
  if (!sh) throw new Error('Onglet « ' + SHEET_SET + ' » introuvable : exécutez setup() une fois.');
  var rows = Object.keys(DEFAULTS).map(function (k) { return [k, JSON.stringify(s[k])]; });
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 2).clearContent();
  sh.getRange(2, 1, rows.length, 2).setValues(rows);
  CacheService.getScriptCache().remove('settings');
}

function publicSettings_() {
  var s = getSettings_();
  PRIVATE_KEYS.forEach(function (k) { delete s[k]; });
  return s;
}

/* ================= Outils ================= */

function setPin_(pin) {
  var p = PropertiesService.getScriptProperties(), salt = Utilities.getUuid();
  p.setProperty('PIN_SALT', salt);
  p.setProperty('PIN_HASH', hash_(salt + pin));
}
function checkPin_(pin) {
  var p = PropertiesService.getScriptProperties(), h = p.getProperty('PIN_HASH');
  return !!h && hash_(p.getProperty('PIN_SALT') + String(pin || '')) === h;
}
function hash_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
/* Empêche qu'un texte client soit interprété comme une formule dans le Sheet. */
function safe_(v) { v = String(v || ''); return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
