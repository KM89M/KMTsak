"use strict";
// Connects the page to Firebase: sign-in, Firestore, EmailJS and downloads.
{
const C = window.KM_CONFIG || {}, E = C.emailjs || {};
const T = (a, e) => document.documentElement.lang === 'en' ? e : a;
const low = s => String(s || '').trim().toLowerCase();
let S, auth, fs, me = null, isAdmin = false;

const css = document.createElement('style');
css.textContent = `#gate{position:fixed;inset:0;z-index:50;background:var(--bg);display:grid;place-items:center;padding:20px;overflow:auto}#gate form{width:min(400px,100%);display:grid;gap:14px}#gate svg{width:120px;margin:auto}#gate circle{fill:none;stroke-width:11}#gate h1{text-align:center;font-size:28px}#gate p{text-align:center;color:var(--mute)}#gate .err{color:var(--red)}#gate .alt{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px}`;
document.head.append(css);

// ---- sign-in screen. view: in | up | verify | denied | setup | wait
let gate, view = 'wait', msg = '';
function show(v = view, m = '') {
  view = v; msg = m;
  if (!gate) { gate = document.createElement('div'); gate.id = 'gate'; gate.onclick = act; gate.onsubmit = submit; document.body.append(gate); }
  const old = document.getElementById('gE')?.value || '';
  const b = (k, a, e, c = 'link') => `<button type="button" class="${c}" data-g="${k}">${T(a, e)}</button>`;
  const body = {
    wait: `<p>${T('جار التحميل', 'Loading')}</p>`,
    setup: `<p>${T('ضع بيانات مشروع Firebase في ملف config.js ثم حدّث الصفحة.', 'Put your Firebase project details in config.js, then reload.')}</p>`,
    verify: `<p>${T('أرسلنا رابط تأكيد إلى بريدك. افتحه ثم اضغط متابعة. راجع البريد غير المرغوب إن لم يصل.', 'We sent a confirmation link to your email. Open it, then press Continue. Check your spam folder if it is missing.')}</p>${b('recheck', 'متابعة', 'Continue', 'btn')}<div class="alt">${b('resend', 'إعادة الإرسال', 'Resend')}${b('out', 'تسجيل الخروج', 'Sign out')}</div>`,
    denied: `<p>${T('هذا البريد غير مضاف إلى القسم. اطلب من مدير الموقع إضافته، ثم حاول مجددًا.', 'This email has not been added to the department. Ask the site manager to add it, then try again.')}</p><p id="gM" dir="ltr"></p>${b('recheck', 'حاول مجددًا', 'Try again', 'btn')}<div class="alt">${b('out', 'تسجيل الخروج', 'Sign out')}</div>`,
    form: `${C.google === false ? '' : b('google', 'الدخول بحساب Google', 'Continue with Google', 'btn')}<label class="f">${T('البريد الإلكتروني', 'Email')}<input class="field" id="gE" type="email" dir="ltr" autocomplete="email" required></label><label class="f">${T('كلمة المرور', 'Password')}<input class="field" id="gP" type="password" dir="ltr" minlength="6" autocomplete="${v === 'up' ? 'new-password' : 'current-password'}" required></label><button class="btn s">${v === 'up' ? T('إنشاء الحساب', 'Create account') : T('الدخول بالبريد', 'Sign in with email')}</button><div class="alt">${v === 'up' ? b('in', 'لدي حساب', 'I have an account') : b('up', 'إنشاء حساب', 'Create an account') + b('reset', 'نسيت كلمة المرور', 'Forgot password')}</div>`
  };
  gate.innerHTML = `<form><svg viewBox="0 0 170 170" aria-hidden="true">${['d', 'w', 'm'].map((c, i) => `<circle cx="85" cy="85" r="${74 - i * 15}" style="stroke:var(--${c})"/>`).join('')}</svg><h1>${T('مهام إدارة المعرفة', 'KM tasks')}</h1>${body[v] || body.form}<p class="err" role="alert"></p>${`<button type="button" class="link" data-g="lang">${T('English', 'العربية')}</button>`}</form>`;
  gate.querySelector('.err').textContent = m;
  if (document.getElementById('gE')) document.getElementById('gE').value = old;
  if (document.getElementById('gM')) document.getElementById('gM').textContent = me?.email || '';
}
const why = e => ({
  'auth/invalid-credential': T('البريد أو كلمة المرور غير صحيحة.', 'The email or password is wrong.'),
  'auth/email-already-in-use': T('لهذا البريد حساب. سجّل الدخول.', 'This email already has an account. Sign in instead.'),
  'auth/weak-password': T('اختر كلمة مرور من 6 أحرف أو أكثر.', 'Choose a password of at least 6 characters.'),
  'auth/too-many-requests': T('محاولات كثيرة. انتظر قليلًا.', 'Too many attempts. Wait a little.'),
  'auth/popup-blocked': T('منع المتصفح نافذة الدخول. اسمح بها ثم أعد المحاولة.', 'The browser blocked the sign-in window. Allow it and try again.'),
  'auth/popup-closed-by-user': '', 'auth/cancelled-popup-request': '',
  'auth/operation-not-allowed': T('طريقة الدخول هذه غير مفعلة في Firebase.', 'This sign-in method is not enabled in Firebase.'),
  'auth/unauthorized-domain': T('أضف نطاق الموقع إلى النطاقات المسموحة في Firebase.', 'Add this site to the authorised domains in Firebase.')
}[e?.code] ?? T('تعذر الدخول. تحقق من الاتصال وأعد المحاولة.', 'Could not sign in. Check your connection and try again.'));
async function act(ev) {
  const k = ev.target.closest('[data-g]')?.dataset.g; if (!k) return;
  try {
    if (k === 'in' || k === 'up') show(k);
    else if (k === 'lang') { const l = T('en', 'ar'); try { localStorage.setItem('km-lang', l); } catch {} location.reload(); }
    else if (k === 'google') await S.signInWithPopup(auth, new S.GoogleAuthProvider());
    else if (k === 'reset') { const e = document.getElementById('gE').value.trim(); if (!e) return show('in', T('اكتب بريدك أولًا.', 'Enter your email first.')); await S.sendPasswordResetEmail(auth, e); show('in', T('إن كان لهذا البريد حساب فسيصله رابط.', 'If this email has an account, a link is on its way.')); }
    else if (k === 'resend') { await S.sendEmailVerification(auth.currentUser); show('verify', T('أعيد الإرسال.', 'Sent again.')); }
    else if (k === 'recheck') { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); await enter(auth.currentUser); }
    else if (k === 'out') await S.signOut(auth);
  } catch (e) { show(view, why(e)); }
}
async function submit(ev) {
  ev.preventDefault();
  const e = document.getElementById('gE')?.value.trim(), p = document.getElementById('gP')?.value; if (!e) return;
  try {
    if (view === 'up') { const c = await S.createUserWithEmailAndPassword(auth, e, p); await S.sendEmailVerification(c.user); }
    else await S.signInWithEmailAndPassword(auth, e, p);
  } catch (x) { show(view, why(x)); }
}
let opened; const isOpen = new Promise(r => opened = r);
async function enter(u) {
  me = u;
  if (!u) { if (window.KM.in) return location.reload(); return show('in'); }
  if (!u.emailVerified) return show('verify');
  try { await S.getDoc(S.doc(fs, 'settings/main')); }
  catch (e) { return e?.code === 'permission-denied' ? show('denied') : show('wait', T('تعذر الوصول إلى قاعدة البيانات. تحقق من الاتصال ثم حدّث الصفحة.', 'Could not reach the database. Check your connection and reload.')); }
  // Only the manager may read this path, so the rules decide who is a manager.
  try { await S.getDoc(S.doc(fs, 'access/_manager')); isAdmin = true; } catch { isAdmin = false; }
  window.KM.in = true; gate?.remove(); gate = null; opened();
}
const boot = (async () => {
  show('wait');
  if (!C.firebase?.apiKey || /^YOUR/.test(C.firebase.apiKey)) { show('setup'); return new Promise(() => {}); }
  S = await import('./firebase-sdk.js');
  const app = S.initializeApp(C.firebase);
  auth = S.getAuth(app); auth.languageCode = document.documentElement.lang;
  fs = S.initializeFirestore(app, { ignoreUndefinedProperties: true, localCache: S.persistentLocalCache({ tabManager: S.persistentMultipleTabManager() }) });
  if (C.emulator) { S.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); S.connectFirestoreEmulator(fs, '127.0.0.1', 8085); }
  S.onAuthStateChanged(auth, enter);
  await isOpen;
})().catch(e => { console.error(e); show('wait', T('تعذر تشغيل الموقع. تحقق من config.js.', 'The site could not start. Check config.js.')); return new Promise(() => {}); });

// ---- Firestore
const one = s => ({ id: s.id, exists: s.exists(), data: () => s.data(), metadata: s.metadata });
const META = { includeMetadataChanges: true };
const accessOf = async id => low((await S.getDoc(S.doc(fs, 'members', id))).data()?.email);
// Each team member's email gets an access document, which the security rules check.
async function member(id, data) {
  const before = await accessOf(id), now = low(data?.email), b = S.writeBatch(fs), ref = S.doc(fs, 'members', id);
  data ? b.set(ref, data) : b.delete(ref);
  if (before && before !== now) b.delete(S.doc(fs, 'access', before));
  if (now) b.set(S.doc(fs, 'access', now), { member: id });
  return b.commit();
}
const doc = p => {
  const ref = S.doc(fs, p), m = /^members\/([^/]+)$/.exec(p);
  return {
    id: ref.id, get: async () => one(await S.getDoc(ref)),
    set: d => m ? member(m[1], d) : S.setDoc(ref, d),
    update: d => S.setDoc(ref, d, { merge: true }),
    delete: () => m ? member(m[1], null) : S.deleteDoc(ref),
    onSnapshot: (n, e) => S.onSnapshot(ref, META, s => n(one(s)), e)
  };
};
const query = (c, parts = []) => ({
  orderBy: (f, d) => query(c, [...parts, S.orderBy(f, d)]), limit: n => query(c, [...parts, S.limit(n)]),
  onSnapshot: (n, e) => S.onSnapshot(S.query(S.collection(fs, c), ...parts), META, s => n({ docs: s.docs.map(one), size: s.size, empty: s.empty, metadata: s.metadata, docChanges: () => s.docChanges().map(x => ({ type: x.type, doc: one(x.doc) })) }), e)
});
const db = {
  doc, collection: c => ({ ...query(c), doc: id => doc(c + '/' + (id || S.doc(S.collection(fs, c)).id)), add: async d => { const r = doc(c + '/' + S.doc(S.collection(fs, c)).id); await r.set(d); return r; } })
};

// ---- email, one request per second as EmailJS allows
let last = 0;
async function callTool(_s, _t, { to, subject, body }) {
  if (!E.serviceId || !E.templateId || !E.publicKey) throw { code: 'mail_not_set' };
  const gap = last + 1200 - Date.now(); if (gap > 0) await new Promise(r => setTimeout(r, gap));
  last = Date.now();
  const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service_id: E.serviceId, template_id: E.templateId, user_id: E.publicKey, template_params: { to_email: to.join(','), subject, message_html: body } })
  });
  if (!r.ok) throw { code: 'tool_error', message: await r.text() };
  return {};
}
const save = async ({ filename, data }) => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000); return { status: 'saved' };
};
const user = { id: async () => me.uid, email: async () => me.email, canEdit: async () => isAdmin, isOwner: async () => isAdmin, can: async () => true };

const N = 'Notification' in window;
window.KM = {
  signOut: () => S.signOut(auth),
  canNotify: () => N && Notification.permission === 'default',
  allow: async () => { await Notification.requestPermission(); },
  notify: m => { try { if (N && Notification.permission === 'granted' && document.hidden) new Notification(m, { icon: 'icon-192.png' }); } catch {} }
};
window.claude = { use: async n => { await boot; return { db, user, mcp: { callTool }, downloads: { save } }[n] || null; } };
}
