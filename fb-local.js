// Mode essai : mêmes fonctions que la version Firebase, mais les comptes
// (pseudo + mot de passe chiffré) et les parties restent sur cet appareil.
(function () {
  const K_USERS = 'mjb_test_users', K_SESSION = 'mjb_test_session', K_DATA = 'mjb_test_data_';
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function pseudoId(p) {
    return String(p || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9._-]/g, '');
  }
  async function hash(id, pw) {
    const data = new TextEncoder().encode('mjb|' + id + '|' + pw);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  const err = code => { const e = new Error(code); e.code = code; return e; };
  const MSG = {
    'auth/invalid-credential': 'Pseudo ou mot de passe incorrect.',
    'auth/user-not-found': 'Aucun compte avec ce pseudo. Crée-le avec « Créer un compte ».',
    'auth/email-already-in-use': 'Ce pseudo est déjà pris. Choisis-en un autre.',
  };
  window.FB = {
    configured: true,
    testMode: true,
    pseudoId,
    niceError: e => MSG[e && e.code] || 'Oups, ça n’a pas marché. Réessaie.',
    onUser(cb) { setTimeout(() => cb(get(K_SESSION)), 0); },
    async signUp(pseudo, pw) {
      const id = pseudoId(pseudo), users = get(K_USERS) || {};
      if (users[id]) throw err('auth/email-already-in-use');
      const u = { uid: 'local_' + id, pseudo: String(pseudo).trim() };
      users[id] = { h: await hash(id, pw), uid: u.uid, pseudo: u.pseudo };
      put(K_USERS, users); put(K_SESSION, u); return u;
    },
    async signIn(pseudo, pw) {
      const id = pseudoId(pseudo), users = get(K_USERS) || {}, r = users[id];
      if (!r) throw err('auth/user-not-found');
      if (r.h !== await hash(id, pw)) throw err('auth/invalid-credential');
      const u = { uid: r.uid, pseudo: r.pseudo }; put(K_SESSION, u); return u;
    },
    async signOut() { try { localStorage.removeItem(K_SESSION); } catch (e) {} },
    async load(uid) { const d = get(K_DATA + uid); return d ? { state: d, updated: d.updated || 0 } : null; },
    async save(uid, state) { put(K_DATA + uid, state); },
  };
})();
