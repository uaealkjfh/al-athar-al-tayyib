/* Shared state with authenticated access, realtime refresh, and optimistic locking. */
(() => {
  'use strict';
  const config = window.ATHAR_CLOUD || {};
  if (!config.url || !config.publicKey) return;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config.url)
      || config.publicKey.startsWith('sb_secret_')) {
    document.body.textContent = 'إعدادات الربط غير صحيحة؛ استخدم رابط المشروع والمفتاح العام فقط.';
    return;
  }
  const clone = value => JSON.parse(JSON.stringify(value));
  const localBeforeSync = clone(state);
  let client, user = null, role = null, version = null;
  let busy = false, refreshing = false, refreshAgain = false, channel, epoch = 0;
  let initialized = false, touched = false;

  const panel = document.createElement('section');
  panel.id = 'syncGate';
  panel.className = 'card p-4 m-4 space-y-3';
  panel.setAttribute('aria-live', 'polite');
  panel.innerHTML = '<h2 class="font-bold text-lg">دخول أعضاء الأثر الطيب</h2>' +
    '<p id="syncStatus">جاري الاتصال…</p>' +
    '<form id="syncLogin" hidden><label for="syncEmail">البريد الإلكتروني للعضو</label>' +
    '<input id="syncEmail" type="email" autocomplete="email" required class="w-full border rounded-xl p-3 my-2" />' +
    '<button class="bg-emerald-800 text-white rounded-xl p-3 w-full">إرسال رابط الدخول</button></form>' +
    '<div id="syncInitialize" hidden><p>لم تُنقل بيانات الجمعية إلى السحابة بعد. اختر نسخة واحدة لبدء السجل المشترك.</p>' +
    '<button id="syncImportLocal" class="border rounded-xl p-3 m-1">نقل بيانات هذا الجهاز</button>' +
    '<button id="syncImportDefault" class="border rounded-xl p-3 m-1">نقل البيانات الأصلية المعتمدة</button></div>' +
    '<button id="syncRetry" class="border rounded-xl p-2">إعادة الاتصال</button>' +
    '<button id="syncLogout" hidden class="border rounded-xl p-2">تسجيل الخروج</button>';
  document.querySelector('header').after(panel);
  const status = document.getElementById('syncStatus');
  const login = document.getElementById('syncLogin');
  const setup = document.getElementById('syncInitialize');
  const logout = document.getElementById('syncLogout');
  const report = text => { status.textContent = text; };
  function unlock(value) {
    document.documentElement.classList.toggle('sync-authorized', value);
  }
  function validate(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('بيانات غير صالحة');
    for (const key of ['transactions','categories','members','charities','messages']) {
      if (!Array.isArray(data[key]) || data[key].length > 20000) throw Error('بيانات غير صالحة: ' + key);
    }
    const string = v => typeof v === 'string' && v.length <= 10000;
    const id = v => Number.isSafeInteger(v) && v >= 0;
    for (const tx of data.transactions) {
      if (!id(tx.id) || !string(tx.desc) || !/^\d{4}-\d{2}-\d{2}$/.test(tx.date)
          || !['expense','contribution'].includes(tx.type) || typeof tx.amount !== 'number'
          || !Number.isFinite(tx.amount) || tx.amount <= 0) throw Error('سجل مالي غير صالح');
    }
    if (new Set(data.transactions.map(t => t.id)).size !== data.transactions.length) throw Error('أرقام عمليات مكررة');
    if (!data.categories.every(string) || !data.charities.every(string)) throw Error('فئات غير صالحة');
    for (const m of data.members) {
      if (!id(m.id) || ![m.name,m.phone,m.role,m.status].every(string)) throw Error('سجل عضو غير صالح');
    }
    for (const m of data.messages) {
      if (!id(m.id) || ![m.title,m.body].every(string) || !Number.isSafeInteger(m.votes) || m.votes < 0) throw Error('مقترح غير صالح');
    }
    for (const k of ['gdriveLink','dropboxLink']) if (data[k] != null && !string(data[k])) throw Error('رابط غير صالح');
    return data;
  }
  // Cloud mode never writes shared financial data into the legacy device cache.
  saveState = function () { touched = true; };
  async function refresh() {
    if (!client || !user) return;
    if (busy || refreshing) { refreshAgain = true; return; }
    refreshing = true;
    const requestEpoch = epoch;
    try {
      const [doc, access] = await Promise.all([
        client.from('athar_state').select('*').eq('group_id', config.groupId).maybeSingle(),
        client.from('athar_access').select('role').eq('group_id', config.groupId).eq('email', user.email.toLowerCase()).maybeSingle()
      ]);
      if (requestEpoch !== epoch) return;
      if (doc.error || access.error) throw doc.error || access.error;
      role = access.data?.role || null;
      if (!doc.data || !role) {
        initialized = false; version = null; state = clone(DEFAULT_STATE); unlock(false);
        setup.hidden = true;
        report('هذا البريد غير مخوّل لدخول الجمعية. اطلب من المدير إضافتك.');
        return;
      }
      version = doc.data.version;
      initialized = !!doc.data.payload;
      setup.hidden = initialized || role !== 'owner';
      unlock(initialized);
      if (initialized) {
        state = clone(validate(doc.data.payload));
        state.iban = FIXED_IBAN;
        state.lastBackup = new Date(doc.data.updated_at).toLocaleString('ar-AE');
        renderAll();
        report('متصل — ' + user.email + ' — ' + (role === 'viewer' ? 'عرض فقط' : 'الحفظ المشترك مفعل'));
      } else {
        report(role === 'owner' ? 'اتصال ناجح. انقل بيانات البداية مرة واحدة.' : 'بانتظار نقل بيانات الجمعية بواسطة المدير.');
      }
      document.getElementById('syncManageAccess').hidden = role !== 'owner' || !initialized;
    } catch (error) {
      report('تعذر تحديث البيانات. تحقق من الاتصال وإعداد قاعدة البيانات ثم أعد الاتصال.');
    } finally {
      refreshing = false;
      if (refreshAgain && !busy) { refreshAgain = false; setTimeout(refresh, 0); }
    }
  }
  async function commit(next) {
    validate(next);
    const clean = clone(next);
    clean.iban = FIXED_IBAN;
    delete clean.lastBackup;
    const { data, error } = await client.from('athar_state')
      .update({ payload: clean, version: version + 1 })
      .eq('group_id', config.groupId).eq('version', version)
      .select('version,updated_at').maybeSingle();
    if (error) throw error;
    if (!data) throw Error('عدّل عضو آخر السجل أو تغيرت صلاحيتك. أعد الاتصال ثم أعد العملية.');
    version = data.version;
    state = clean;
    state.lastBackup = new Date(data.updated_at).toLocaleString('ar-AE');
  }
  async function mutate(action, initializing = false) {
    if (busy || refreshing) return alert('انتظر اكتمال المزامنة ثم أعد المحاولة.');
    if (!user || version === null || !['owner','editor'].includes(role)
        || (!initialized && !initializing)) return alert('لا توجد صلاحية للتعديل.');
    if (!navigator.onLine) return alert('يلزم اتصال بالإنترنت لحفظ التعديلات المشتركة.');
    busy = true;
    touched = false;
    const before = clone(state);
    report('جاري حفظ التعديل للجميع…');
    try {
      await action();
      if (touched) { await commit(state); initialized = true; }
    } catch (error) {
      state = before;
      alert('لم يُحفظ التعديل في السحابة. ' + (error.message || 'أعد الاتصال ثم حاول مجددًا.'));
    } finally {
      busy = false;
      await refresh();
    }
  }
  for (const name of ['saveTransaction','deleteTx','addCategory','deleteCategory','addMember',
    'withdrawMember','removeMember','addCharity','addMessage','voteMessage','saveCloudLinks']) {
    const original = window[name];
    window[name] = (...args) => mutate(() => original(...args));
  }
  importBackupJSON = async function (event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (role !== 'owner') return alert('استيراد نسخة كاملة متاح لمدير الجمعية فقط.');
    try {
      if (file.size > 2097152) throw Error('حجم النسخة أكبر من الحد المسموح.');
      const data = validate(JSON.parse(await file.text()));
      if (!confirm('سيستبدل هذا الملف السجل المشترك لجميع الأعضاء. هل تريد المتابعة؟')) return;
      await mutate(() => { state = clone(data); saveState(); });
    } catch (error) { alert(error.message || 'ملف غير صالح'); }
  };
  for (const [id, source] of [['syncImportLocal',localBeforeSync],['syncImportDefault',DEFAULT_STATE]]) {
    document.getElementById(id).onclick = () => {
      if (role !== 'owner' || initialized) return;
      if (!confirm('هل تعتمد هذه البيانات كبداية للسجل المشترك لجميع الأعضاء؟')) return;
      mutate(() => { state = clone(validate(source)); saveState(); }, true);
    };
  }

  const management = document.createElement('div');
  management.id = 'syncManageAccess';
  management.hidden = true;
  management.className = 'card p-4 space-y-2';
  management.innerHTML = '<h3 class="font-bold">صلاحيات الدخول والمزامنة</h3>' +
    '<p>أضف بريد العضو هنا للسماح له بالدخول. سجل الأسماء وأرقام الهواتف منفصل عن صلاحيات الدخول.</p>' +
    '<input id="accessEmail" type="email" placeholder="بريد العضو" class="border rounded-xl p-2 w-full" />' +
    '<select id="accessRole" class="border rounded-xl p-2 w-full"><option value="viewer">عرض فقط</option><option value="editor">إضافة وتعديل السجل</option></select>' +
    '<button id="accessSave" class="border rounded-xl p-2">حفظ صلاحية الدخول</button>' +
    '<button id="accessRemove" class="border rounded-xl p-2">إلغاء صلاحية الدخول</button>' +
    '<p id="accessStatus" role="status"></p>';
  document.getElementById('tab-members').prepend(management);
  async function manageAccess(remove) {
    if (role !== 'owner') return;
    const email = document.getElementById('accessEmail').value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert('أدخل بريدًا صحيحًا');
    if (remove && !confirm('إلغاء دخول هذا البريد إلى الجمعية؟')) return;
    const params = { gid: config.groupId, member_email: email };
    if (!remove) params.member_role = document.getElementById('accessRole').value;
    const { error } = await client.rpc(remove ? 'athar_revoke_access' : 'athar_grant_access', params);
    document.getElementById('accessStatus').textContent = error
      ? 'تعذر تغيير الصلاحية. تحقق من اتصالك وصلاحية المدير.'
      : remove ? 'أُلغيت صلاحية الدخول.' : 'حُفظت الصلاحية. أرسل رابط التطبيق للعضو ليسجل الدخول ببريده.';
  }
  document.getElementById('accessSave').onclick = () => manageAccess(false);
  document.getElementById('accessRemove').onclick = () => manageAccess(true);
  login.onsubmit = async event => {
    event.preventDefault();
    const button = login.querySelector('button');
    button.disabled = true;
    try {
      const { error } = await client.auth.signInWithOtp({
        email: document.getElementById('syncEmail').value.trim(),
        options: { emailRedirectTo: location.origin + location.pathname }
      });
      if (error) throw error;
      report('أرسلنا رابط الدخول إلى بريدك. افتحه على الجهاز الذي تستخدمه للتطبيق.');
    } catch (error) { report('تعذر إرسال رابط الدخول. تحقق من البريد وإعدادات خدمة البريد ثم حاول لاحقًا.'); }
    finally { button.disabled = false; }
  };
  logout.onclick = async () => {
    if (busy) return alert('انتظر اكتمال الحفظ.');
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) report('تعذر تسجيل الخروج. حاول مجددًا.');
  };
  async function connect(session) {
    epoch++;
    if (channel) { await client.removeChannel(channel); channel = null; }
    user = session?.user || null;
    role = null; version = null; initialized = false;
    unlock(false); setup.hidden = true; management.hidden = true;
    login.hidden = !!user; logout.hidden = !user;
    if (!user) {
      state = clone(DEFAULT_STATE);
      document.getElementById('membersList').textContent = '';
      document.getElementById('txList').textContent = '';
      report('سجل الدخول ببريدك للوصول إلى بيانات الجمعية المشتركة.');
      return;
    }
    report('جاري تحميل السجل المشترك…');
    await refresh();
    channel = client.channel('athar-' + config.groupId)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'athar_state', filter: 'group_id=eq.' + config.groupId }, refresh)
      .subscribe();
  }
  document.getElementById('syncRetry').onclick = refresh;
  window.addEventListener('online', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  // Poll as a fallback if a websocket disconnects, and to enforce access revocation.
  setInterval(() => { if (!document.hidden) refresh(); }, 15000);
  const sdk = document.createElement('script');
  sdk.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  sdk.onerror = () => report('تعذر تحميل خدمة المزامنة. تحقق من الإنترنت ثم أعد تحميل الصفحة.');
  sdk.onload = async () => {
    client = window.supabase.createClient(config.url, config.publicKey);
    let activeToken;
    client.auth.onAuthStateChange((event, session) => {
      const token = session?.access_token || '';
      if (activeToken === token) return;
      activeToken = token;
      setTimeout(() => connect(session), 0);
    });
  };
  document.head.appendChild(sdk);
})();
