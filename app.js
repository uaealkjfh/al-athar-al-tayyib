
    const FIXED_IBAN = 'AE560500000000029034364';
    const STORAGE_KEY = 'al_athar_al_tayyib_v5';

    const HISTORICAL_EXPENSES = [
      { id: 1, date: '2021-02-09', desc: 'زكاة المال *', amount: 1515.00, type: 'expense' },
      { id: 2, date: '2024-08-04', desc: 'صيانة المساجد *', amount: 12949.13, type: 'expense' },
      { id: 3, date: '2024-12-07', desc: 'حفر الآبار *', amount: 11000.00, type: 'expense' },
      { id: 4, date: '2019-04-22', desc: 'بناء مساجد *', amount: 143616.96, type: 'expense' },
      { id: 5, date: '2025-10-09', desc: 'دعم الأسر المتعففة *', amount: 41126.25, type: 'expense' },
      { id: 6, date: '2021-08-23', desc: 'مباني رعاية الأيتام *', amount: 4700.00, type: 'expense' },
      { id: 7, date: '2020-12-04', desc: 'كفالة أيتام *', amount: 20484.00, type: 'expense' },
      { id: 8, date: '2020-09-03', desc: 'تفريج كربة *', amount: 28431.00, type: 'expense' },
      { id: 9, date: '2022-08-08', desc: 'وقف خيري *', amount: 26344.99, type: 'expense' },
      { id: 10, date: '2022-01-19', desc: 'بر الوالدين *', amount: 7800.00, type: 'expense' },
      { id: 11, date: '2025-04-27', desc: 'الصدقات الجارية *', amount: 26242.00, type: 'expense' },
      { id: 12, date: '2023-07-20', desc: 'دعم ذوي الاحتياجات الخاصة *', amount: 1600.00, type: 'expense' },
      { id: 13, date: '2021-08-30', desc: 'الصدقات العامة *', amount: 24194.79, type: 'expense' },
      { id: 14, date: '2019-04-01', desc: 'علاج المرضى *', amount: 27950.00, type: 'expense' },
      { id: 15, date: '2022-05-16', desc: 'تسهيل الحج والعمرة *', amount: 2900.00, type: 'expense' },
      { id: 16, date: '2024-11-21', desc: 'إفطار صائم *', amount: 29561.00, type: 'expense' },
      { id: 17, date: '2026-12-18', desc: 'السلة الغذائية *', amount: 2500.00, type: 'expense' },
      { id: 18, date: '2026-08-10', desc: 'مشروع الخير *', amount: 7500.00, type: 'expense' },
      { id: 19, date: '2022-05-24', desc: 'حملة برداً وسلاماً *', amount: 700.00, type: 'expense' },
      { id: 20, date: '2020-02-03', desc: 'درهم الحمد لشهر رمضان *', amount: 600.00, type: 'expense' },
      { id: 21, date: '2022-01-15', desc: 'دعم الأيتام والأرامل والفقراء *', amount: 600.00, type: 'expense' },
      { id: 22, date: '2025-10-07', desc: 'سقيا الماء *', amount: 13224.55, type: 'expense' },
      { id: 23, date: '2019-05-02', desc: 'بيوت ومساكن *', amount: 200.00, type: 'expense' },
      { id: 24, date: '2019-01-01', desc: 'حملة شتاء دافئ *', amount: 300.00, type: 'expense' },
      { id: 25, date: '2020-11-09', desc: 'كسوة العيد *', amount: 1900.00, type: 'expense' },
      { id: 26, date: '2026-10-31', desc: 'مشروع الصدقة اليومية *', amount: 3901.70, type: 'expense' },
      { id: 27, date: '2022-09-09', desc: 'مشروع لنكفيهم *', amount: 500.00, type: 'expense' },
      { id: 28, date: '2026-02-15', desc: 'حملة المليار وجبة *', amount: 3000.00, type: 'expense' },
      { id: 29, date: '2021-03-16', desc: 'دفع البلاء *', amount: 5700.00, type: 'expense' },
      { id: 30, date: '2019-02-27', desc: 'تحجيج الفقراء *', amount: 2100.00, type: 'expense' },
      { id: 31, date: '2025-12-19', desc: 'عقائق ونذور *', amount: 2000.00, type: 'expense' },
      { id: 32, date: '2019-01-22', desc: 'بناء منازل وقرى للفقراء *', amount: 300.00, type: 'expense' },
      { id: 33, date: '2019-08-12', desc: 'الكفارات *', amount: 500.00, type: 'expense' },
      { id: 34, date: '2022-07-06', desc: 'منكوبي الكوارث *', amount: 1000.00, type: 'expense' },
      { id: 35, date: '2025-04-24', desc: 'سلة العطاء *', amount: 500.00, type: 'expense' },
      { id: 36, date: '2026-08-14', desc: 'المير الرمضاني *', amount: 500.00, type: 'expense' },
      { id: 37, date: '2020-06-05', desc: 'كل يوم صدقة *', amount: 900.00, type: 'expense' },
      { id: 38, date: '2025-03-16', desc: 'غنائم العشر الأواخر من رمضان *', amount: 300.00, type: 'expense' },
      { id: 39, date: '2026-09-08', desc: 'مراكز تحفيظ القرآن *', amount: 1500.00, type: 'expense' },
      { id: 40, date: '2026-04-08', desc: 'غنائم العشر من ذو الحجة *', amount: 3000.00, type: 'expense' },
      { id: 41, date: '2022-05-30', desc: 'طباعة مصاحف *', amount: 1300.00, type: 'expense' },
      { id: 42, date: '2023-02-11', desc: 'مشروع ورث مصحفاً *', amount: 400.00, type: 'expense' },
      { id: 43, date: '2024-01-05', desc: 'إفطار صائم بالحرم المكي *', amount: 5600.00, type: 'expense' },
      { id: 44, date: '2025-05-27', desc: 'مشروع مساجد وآبار التقوى *', amount: 900.00, type: 'expense' },
      { id: 45, date: '2025-11-03', desc: 'كل يوم حسنة بمكة *', amount: 500.00, type: 'expense' },
      { id: 46, date: '2019-09-24', desc: 'إفطار صائم ليوم عرفة بالحرم *', amount: 600.00, type: 'expense' },
      { id: 47, date: '2019-06-24', desc: 'أضاحي *', amount: 350.00, type: 'expense' },
      { id: 48, date: '2022-07-07', desc: 'حقائب مدرسية للأيتام والفقراء *', amount: 300.00, type: 'expense' },
      { id: 49, date: '2024-07-13', desc: 'دعم الأيتام *', amount: 2400.00, type: 'expense' },
      { id: 50, date: '2022-04-06', desc: 'توزيع تمور للمساجد *', amount: 540.00, type: 'expense' },
      { id: 51, date: '2021-10-13', desc: 'إطعام المساكين *', amount: 500.00, type: 'expense' },
      { id: 52, date: '2025-09-13', desc: 'وقف الأب *', amount: 500.00, type: 'expense' },
      { id: 53, date: '2024-11-14', desc: 'وقف الأيتام *', amount: 500.00, type: 'expense' },
      { id: 54, date: '2026-09-07', desc: 'الحج والعمرة *', amount: 400.00, type: 'expense' }
    ];

    const DEFAULT_STATE = {
      iban: FIXED_IBAN,
      transactions: [
        { id: 1000, date: '2027-01-01', desc: 'إجمالي المساهمات والرصيد الافتتاحي', amount: 483844.30, type: 'contribution', note: 'معتمد' },
        ...HISTORICAL_EXPENSES
      ],
      categories: [
        'الصدقة الجارية', 'الصدقة العامة', 'بر الوالدين', 'كفالة يتيم', 'بناء مسجد', 'حفر بئر',
        'كفارة يمين', 'زكاة المال', 'دعم الأسر', 'تفريج كربة', 'سقيا الماء', 'إفطار صائم',
        'سلة رمضان', 'كسوة العيد', 'زكاة الفطر', 'الحج والعمرة'
      ],
      members: [
        { id: 1, name: 'أحمد', phone: '0529997700', role: 'مدير الجمعية', status: 'نشط' },
        { id: 2, name: 'فاطمه', phone: '0529994040', role: 'أمين صندوق / مراجع', status: 'نشط' },
        { id: 3, name: 'حمدان', phone: '+971502255554', role: 'عضو مساهم', status: 'نشط' }
      ],
      charities: [
        'هيئة الهلال الأحمر الإماراتي', 'مؤسسة محمد بن راشد آل مكتوم للأعمال الخيرية والإنسانية',
        'جمعية دار البر', 'مؤسسة زايد بن سلطان آل نهيان للأعمال الخيرية والإنسانية',
        'مؤسسة خليفة بن زايد آل نهيان للأعمال الإنسانية', 'جمعية الشارقة الخيرية',
        'مؤسسة دبي العطاء', 'هيئة الأعمال الخيرية العالمية (عجمان)',
        'جمعية بيت الخير', 'جمعية الفجيرة الخيرية'
      ],
      messages: [
        { id: 1, title: 'مشروع سقيا الماء لشهر رمضان', body: 'نقترح تخصيص دفعة من الرصيد لبناء براد ماء عام أو سقيا مساجد.', votes: 3 }
      ],
      gdriveLink: '',
      dropboxLink: '',
      lastBackup: new Date().toLocaleString('ar-AE')
    };

    let state = loadState();
    let pieChart = null, barChart = null;
    let txFilter = 'all';

    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved) {
          saved.iban = FIXED_IBAN;
          return saved;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }

    function saveState() {
      state.iban = FIXED_IBAN;
      state.lastBackup = new Date().toLocaleString('ar-AE');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(STORAGE_KEY + '_daily_backup', JSON.stringify(state));
      const el = document.getElementById('lastBackupInfo');
      if (el) el.textContent = 'آخر نسخة احتياطية تلقائية: ' + state.lastBackup;
    }

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

    function openMoreSheet() {
      // highlight none? keep current nav state
      openModal('moreSheet');
    }

    function showTab(tabId, el) {
      document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
      const target = document.getElementById('tab-' + tabId);
      if (target) target.classList.add('active');

      // update bottom nav active state
      document.querySelectorAll('.bn-item').forEach(n => n.classList.remove('active'));
      if (el && el.classList.contains('bn-item')) {
        el.classList.add('active');
      } else {
        const nav = document.querySelector(`.bn-item[data-tab="${tabId}"]`);
        if (nav) nav.classList.add('active');
      }

      // scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (tabId === 'dashboard') updateCharts();
    }

    function setTxFilter(filter, el) {
      txFilter = filter;
      document.querySelectorAll('.chip[data-filter]').forEach(c => c.classList.remove('active'));
      if (el) el.classList.add('active');
      renderTransactions();
    }

    function openTxModal(type) {
      document.getElementById('txType').value = type;
      document.getElementById('txModalTitle').textContent = type === 'contribution' ? 'تسجيل مساهمة جديدة' : 'تسجيل صرف / صدقة';
      document.getElementById('txDate').value = new Date().toISOString().split('T')[0];
      const sel = document.getElementById('txCat');
      sel.innerHTML = state.categories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');
      if (type === 'contribution') sel.innerHTML = `<option value="مساهمة في الجمعية">مساهمة في الجمعية</option>` + sel.innerHTML;
      openModal('txModal');
    }

    function saveTransaction() {
      const type = document.getElementById('txType').value;
      const cat = document.getElementById('txCat').value;
      const amount = parseFloat(document.getElementById('txAmount').value);
      const date = document.getElementById('txDate').value;
      const note = document.getElementById('txNote').value.trim();
      if (!amount || amount <= 0) return alert('يرجى إدخال مبلغ صحيح');
      state.transactions.unshift({ id: Date.now(), date, desc: cat + (note ? ' - ' + note : ''), amount, type });
      saveState();
      closeModal('txModal');
      document.getElementById('txAmount').value = '';
      document.getElementById('txNote').value = '';
      renderAll();
    }

    function deleteTx(id) {
      if (!confirm('هل أنت متأكد من حذف هذه العملية؟')) return;
      state.transactions = state.transactions.filter(t => t.id !== id);
      saveState();
      renderAll();
    }

    function addCategory() {
      const val = document.getElementById('newCatInput').value.trim();
      if (!val) return;
      state.categories.push(val);
      document.getElementById('newCatInput').value = '';
      saveState();
      renderCategories();
    }

    function deleteCategory(idx) {
      if (!confirm('حذف وجه الخير؟')) return;
      state.categories.splice(idx, 1);
      saveState();
      renderCategories();
    }

    function addMember() {
      const name = document.getElementById('memName').value.trim();
      const phone = document.getElementById('memPhone').value.trim();
      const role = document.getElementById('memRole').value;
      if (!name || !phone) return alert('يرجى إدخال الاسم ورقم الهاتف');
      state.members.push({ id: Date.now(), name, phone, role, status: 'نشط' });
      saveState();
      closeModal('memberModal');
      document.getElementById('memName').value = '';
      document.getElementById('memPhone').value = '';
      renderMembers();
    }

    function withdrawMember(id) {
      const m = state.members.find(x => x.id === id);
      if (m) { m.status = 'منسحب'; saveState(); renderMembers(); }
    }

    function removeMember(id) {
      if (!confirm('هل تريد استبعاد هذا العضو من الجمعية نهائياً؟')) return;
      state.members = state.members.filter(x => x.id !== id);
      saveState();
      renderMembers();
    }

    function addCharity() {
      const val = document.getElementById('newCharityInput').value.trim();
      if (!val) return;
      state.charities.push(val);
      document.getElementById('newCharityInput').value = '';
      saveState();
      renderCharities();
    }

    function addMessage() {
      const title = document.getElementById('msgTitle').value.trim();
      const body = document.getElementById('msgBody').value.trim();
      if (!title || !body) return;
      state.messages.unshift({ id: Date.now(), title, body, votes: 1 });
      document.getElementById('msgTitle').value = '';
      document.getElementById('msgBody').value = '';
      saveState();
      renderMessages();
    }

    function voteMessage(id) {
      const m = state.messages.find(x => x.id === id);
      if (m) { m.votes++; saveState(); renderMessages(); }
    }

    function copyIban() {
      navigator.clipboard.writeText(FIXED_IBAN);
      alert('تم نسخ رقم الآيبان: ' + FIXED_IBAN);
    }

    function sendReminder(kind) {
      const txt = kind === 'monthly'
        ? 'تذكير نهاية الشهر: نسأل الله أن يتقبل مساهماتكم في جمعية الأثر الطيب. رقم الآيبان: ' + FIXED_IBAN
        : 'تذكير نهاية السنة: شاركونا الأثر الطيب مع ختام العام. رقم الآيبان: ' + FIXED_IBAN;
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    }

    function getTotals() {
      const contrib = state.transactions.filter(t => t.type === 'contribution').reduce((s, t) => s + t.amount, 0);
      const expense = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      return { contrib, expense, balance: contrib - expense };
    }

    function escapeHTML(value) {
      return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    function fmt(n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

    function renderKPIs() {
      const { contrib, expense, balance } = getTotals();
      document.getElementById('kpiContrib').innerHTML = `${fmt(contrib)} <span class="text-[10px] font-normal">د.إ</span>`;
      document.getElementById('kpiExpense').innerHTML = `${fmt(expense)} <span class="text-[10px] font-normal">د.إ</span>`;
      document.getElementById('kpiBalance').innerHTML = `${fmt(balance)} <span class="text-[10px] font-normal">د.إ</span>`;
      document.getElementById('kpiCount').textContent = state.transactions.length;
    }

    function renderTransactions() {
      const q = document.getElementById('txSearch').value.trim().toLowerCase();
      const list = state.transactions.filter(t => {
        if (txFilter !== 'all' && t.type !== txFilter) return false;
        if (q && !t.desc.toLowerCase().includes(q)) return false;
        return true;
      });
      const container = document.getElementById('txList');
      if (!list.length) {
        container.innerHTML = `<div class="p-8 text-center text-gray-400 text-sm">لا توجد عمليات مطابقة</div>`;
        return;
      }
      container.innerHTML = list.map((t, i) => `
        <div class="tx-row flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${t.type === 'contribution' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
            ${t.type === 'contribution' ? '↓' : '↑'}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-bold text-[13px] truncate">${escapeHTML(t.desc)}</div>
            <div class="text-[11px] text-gray-500 flex items-center gap-2 mt-0.5">
              <span>${escapeHTML(t.date)}</span>
              <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${t.type === 'contribution' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${t.type === 'contribution' ? 'مساهمة' : 'صرف'}</span>
            </div>
          </div>
          <div class="text-left shrink-0">
            <div class="font-extrabold text-sm ${t.type === 'contribution' ? 'text-emerald-700' : 'text-amber-700'}">${fmt(t.amount)}</div>
            <button onclick="deleteTx(${Number(t.id)})" class="text-red-500 text-[10px] font-bold mt-0.5">حذف</button>
          </div>
        </div>
      `).join('');
    }

    function renderCategories() {
      document.getElementById('catGrid').innerHTML = state.categories.map((c, i) => `
        <div class="card p-3 flex items-center justify-between text-[13px] font-bold text-[#0f4c3a]">
          <span class="truncate">🌿 ${escapeHTML(c)}</span>
          <button onclick="deleteCategory(${i})" class="text-red-500 text-sm w-6 h-6 flex items-center justify-center shrink-0">×</button>
        </div>
      `).join('');
    }

    function renderMembers() {
      document.getElementById('membersList').innerHTML = state.members.map(m => `
        <div class="card p-3.5 flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-[#0f4c3a]/10 text-[#0f4c3a] flex items-center justify-center font-extrabold text-sm shrink-0">
            ${escapeHTML(m.name.charAt(0))}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-bold text-sm">${escapeHTML(m.name)}</div>
            <div class="text-[11px] text-gray-500 font-mono">${escapeHTML(m.phone)}</div>
            <div class="mt-1 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">${escapeHTML(m.role)}</span>
              <span class="text-[10px] font-bold ${m.status === 'نشط' ? 'text-emerald-700' : 'text-gray-400'}">${escapeHTML(m.status)}</span>
            </div>
          </div>
          <div class="flex flex-col gap-1 shrink-0">
            ${m.status === 'نشط' ? `<button onclick="withdrawMember(${Number(m.id)})" class="px-2 py-1 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-bold">انسحاب</button>` : ''}
            <button onclick="removeMember(${Number(m.id)})" class="px-2 py-1 rounded-lg bg-red-50 text-red-700 text-[10px] font-bold">استبعاد</button>
          </div>
        </div>
      `).join('');
    }

    function renderCharities() {
      document.getElementById('charitiesGrid').innerHTML = state.charities.map(c => `
        <div class="card p-3.5 text-[13px] font-bold text-[#0f4c3a] flex items-center gap-2">🏛️ <span>${escapeHTML(c)}</span></div>
      `).join('');
    }

    function renderMessages() {
      document.getElementById('messagesList').innerHTML = state.messages.map(m => `
        <div class="card p-3.5">
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1 min-w-0">
              <h4 class="font-bold text-[#0f4c3a] text-sm">${escapeHTML(m.title)}</h4>
              <p class="text-[13px] text-gray-600 mt-1">${escapeHTML(m.body)}</p>
            </div>
            <button onclick="voteMessage(${Number(m.id)})" class="px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition">👍 (${Number(m.votes)})</button>
          </div>
        </div>
      `).join('');
    }

    function updateCharts() {
      const { contrib, expense } = getTotals();
      const map = {};
      state.transactions.filter(t => t.type === 'expense').forEach(t => {
        const k = t.desc.replace(' *', '');
        map[k] = (map[k] || 0) + t.amount;
      });
      const top = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 8);

      if (pieChart) pieChart.destroy();
      pieChart = new Chart(document.getElementById('catPieChart'), {
        type: 'doughnut',
        data: {
          labels: top.map(x => x[0]),
          datasets: [{ data: top.map(x => x[1]), backgroundColor: ['#0f4c3a','#1e7a5d','#c59b27','#d9b650','#3b82f6','#6366f1','#ec4899','#94a3b8'], borderWidth: 2, borderColor: '#fff' }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '62%',
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 10, padding: 8, font: { size: 10, family: 'Tajawal' } } }
          }
        }
      });

      if (barChart) barChart.destroy();
      barChart = new Chart(document.getElementById('summaryBarChart'), {
        type: 'bar',
        data: {
          labels: ['المساهمات', 'المصروفات'],
          datasets: [{ label: 'د.إ', data: [contrib, expense], backgroundColor: ['#0f4c3a', '#c59b27'], borderRadius: 10 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { ticks: { font: { size: 10, family: 'Tajawal' } } },
            x: { ticks: { font: { size: 11, family: 'Tajawal', weight: 'bold' } } }
          }
        }
      });
    }

    function buildReportHTML() {
      const from = document.getElementById('repFrom').value, to = document.getElementById('repTo').value;
      if (!from || !to || from > to) throw Error('يرجى تحديد فترة صحيحة.');
      const rows = state.transactions.filter(t => t.date >= from && t.date <= to).slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
      const total = type => rows.filter(t=>t.type===type).reduce((s,t)=>s+t.amount,0);
      const contrib=total('contribution'), expense=total('expense');
      const date=s=>s.split('-').reverse().join('/');
      return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير الأثر الطيب</title>
      <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
      <style>
      *{box-sizing:border-box}body{font-family:Tajawal,Arial,sans-serif;color:#254238;font-size:11px;line-height:1.6;margin:0;background:white}
      main{max-width:190mm;margin:24px auto;padding:0 6mm}.brand{width:100%;border-bottom:2px solid #195a48;padding-bottom:15px;display:table}.brand>div{display:table-cell;vertical-align:middle}.identity{text-align:center}h1{font-size:32px;color:#195a48;margin:0;line-height:1.4}.motto{color:#a38438;font-size:12px}.meta{width:120px;text-align:left;color:#6d7d72;font-size:10px}.meta b{display:block;color:#195a48}.logo{width:64px}.logo svg{width:58px;height:58px}h2{text-align:center;font-size:22px;color:#195a48;margin:18px 0 3px}.period{text-align:center;margin:0 0 14px;font-size:12px}.strip{border-block:1px solid #c9d7cf;padding:7px 0;display:flex;justify-content:space-between;color:#6d7d72}h3{font-size:14px;color:#195a48;margin:16px 0 7px}.unit{display:inline-block;margin-right:12px;font-size:10px;font-weight:normal;color:#6d7d72}
      .summary{width:100%;table-layout:fixed;border-collapse:collapse;border-top:2px solid #195a48}.summary td{border:1px solid #c9d7cf;text-align:center;padding:10px 4px}.summary span{display:block;color:#6d7d72}.summary strong{font-size:23px;display:block;color:#195a48}.num{direction:ltr;unicode-bidi:isolate;white-space:nowrap;font-variant-numeric:tabular-nums}.note{font-size:10px;color:#6d7d72;margin:5px 0 12px}.history{border:1px solid #d8c69f;border-right:3px solid #b18b35;padding:8px 10px;font-size:10px;color:#7a643c;margin:12px 0;break-inside:avoid}
      .ledger{border-collapse:collapse;width:100%;table-layout:fixed}.ledger th{background:#f0f5f1;border:1px solid #9fbaac;color:#195a48;padding:7px 5px;font-size:11px}.ledger td{border:1px solid #c9d7cf;padding:8px 6px;vertical-align:middle;overflow-wrap:anywhere}.ledger .repeat th{border:0;border-bottom:2px solid #195a48;background:white;text-align:right;padding:12px 0 6px;font-size:12px}.repeat small{display:inline-block;margin-right:14px;color:#6d7d72;font-weight:normal}thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}.center{text-align:center}.amount{text-align:left;font-size:12px;font-weight:700;color:#195a48}.kind{color:#6d7d72;font-size:10px}.end{border-top:1px solid #195a48;margin-top:14px;padding:9px 0;font-size:10px;color:#6d7d72;break-inside:avoid}
      @page{size:A4;margin:13mm 12mm 16mm;@bottom-center{content:"الأثر الطيب | سجل عائلي خاص | صفحة " counter(page) " من " counter(pages);font-family:Arial,sans-serif;font-size:9px;color:#6d7d72}}
      @media print{main{margin:0;padding:0;max-width:none}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}.brand,.summary,.strip{break-inside:avoid}.ledger td{padding:7px 6px}}
      </style></head><body><main>
      <header class="brand"><div class="logo"><svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="15" fill="#195a48"/><path d="M32 50V29M32 37C14 38 13 23 13 23c16-2 20 11 19 14ZM32 29c-1-14 13-17 20-17-1 13-10 19-20 17Z" stroke="#d6b75d" stroke-width="2.5" fill="#d6b75d"/></svg></div><div class="identity"><h1>الأثر الطيب</h1><div class="motto">خيرٌ يجمعنا، وأثر يبقى</div><strong>جمعية العائلة</strong></div><div class="meta">تاريخ إصدار التقرير<b>${new Date().toLocaleDateString('en-GB',{timeZone:'Asia/Dubai'})}</b>سجل عائلي خاص</div></header>
      <h2>تقرير المساهمات والمصروفات</h2><p class="period">الفترة من <bdi class="num">${date(from)}</bdi> إلى <bdi class="num">${date(to)}</bdi></p>
      <div class="strip"><span>جميع العمليات ضمن الفترة المحددة</span><span>عدد العمليات: <b>${rows.length}</b></span></div>
      <h3>الملخص المالي <span class="unit">بالدرهم الإماراتي</span></h3>
      <table class="summary"><tr><td><span>إجمالي المساهمات</span><strong class="num">${fmt(contrib)}</strong></td><td><span>إجمالي المصروفات</span><strong class="num">${fmt(expense)}</strong></td><td><span>صافي حركة الفترة</span><strong class="num">${fmt(contrib-expense)}</strong></td></tr></table>
      <p class="note">الملخص محسوب من عمليات الفترة المحددة فقط؛ صافي الحركة لا يمثل بالضرورة رصيد الحساب البنكي.</p>
      ${rows.some(t=>t.desc.includes('*'))?'<div class="history"><strong>إيضاح السجلات التاريخية:</strong> العمليات المميزة بعلامة (*) مصروفات تاريخية مجمعة؛ تواريخها موزعة لأغراض التنظيم وليست بالضرورة تواريخ الدفع الأصلية.</div>':''}
      <table class="ledger"><colgroup><col style="width:6%"><col style="width:16%"><col style="width:42%"><col style="width:14%"><col style="width:22%"></colgroup><thead><tr class="repeat"><th colspan="5">الأثر الطيب — تفاصيل العمليات <small>بالدرهم الإماراتي</small></th></tr><tr><th>م</th><th>التاريخ</th><th>البيان / وجه الخير</th><th>نوع العملية</th><th>المبلغ (درهم)</th></tr></thead><tbody>
      ${rows.length?rows.map((r,i)=>`<tr><td class="center num">${i+1}</td><td class="center"><bdi class="num">${date(r.date)}</bdi></td><td>${escapeHTML(r.desc)}</td><td class="center kind">${r.type==='contribution'?'مساهمة':'صرف'}</td><td class="amount"><bdi class="num">${fmt(r.amount)}</bdi></td></tr>`).join(''):'<tr><td colspan="5" class="center">لا توجد عمليات ضمن الفترة المحددة.</td></tr>'}
      </tbody></table><footer class="end"><strong>الأثر الطيب — خيرٌ يجمعنا، وأثر يبقى</strong><br>الآيبان: <bdi class="num">${FIXED_IBAN}</bdi><br>أُعد التقرير من سجلات الجمعية بتاريخ الإصدار الموضح أعلاه.</footer>
      </main></body></html>`;
    }

    async function printReport() {
      let html;
      try { html=buildReportHTML(); } catch(error) {return alert(error.message);}
      const w=window.open('','_blank');
      if(!w)return downloadReportHTML();
      w.document.write(html);w.document.close();
      try {
        await Promise.race([w.document.fonts.ready,new Promise(resolve=>setTimeout(resolve,3500))]);
        await new Promise(resolve=>setTimeout(resolve,150));
        if(!w.closed){w.focus();w.print();}
      }catch(error){if(!w.closed)w.print();}
    }

    function downloadReportHTML() {
      const blob = new Blob([buildReportHTML()], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'تقرير_الأثر_الطيب.html';
      a.click();
    }

    function shareReportWhatsApp() {
      const { contrib, expense, balance } = getTotals();
      const txt = `تقرير جمعية الأثر الطيب\nالمساهمات: ${fmt(contrib)} د.إ\nالمصروفات: ${fmt(expense)} د.إ\nالرصيد: ${fmt(balance)} د.إ\nالآيبان: ${FIXED_IBAN}`;
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    }

    function exportBackupJSON() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'al_athar_al_tayyib_backup.json';
      a.click();
    }

    function importBackupJSON(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          state = data;
          state.iban = FIXED_IBAN;
          saveState();
          renderAll();
          alert('تم استيراد النسخة الاحتياطية بنجاح ✓');
        } catch (err) { alert('ملف النسخة الاحتياطية غير صالح'); }
      };
      reader.readAsText(file);
    }

    function saveCloudLinks() {
      state.gdriveLink = document.getElementById('gdriveLink').value.trim();
      state.dropboxLink = document.getElementById('dropboxLink').value.trim();
      saveState();
      alert('تم حفظ الروابط ✓ — حفظ الرابط لا ينشئ نسخة احتياطية في Drive أو Dropbox');
    }

    function downloadStandaloneApp() {
      const blob = new Blob([document.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'al_athar_al_tayyib_app.html';
      a.click();
    }

    function renderAll() {
      document.getElementById('gdriveLink').value = state.gdriveLink || '';
      document.getElementById('dropboxLink').value = state.dropboxLink || '';
      document.getElementById('lastBackupInfo').textContent = 'آخر نسخة احتياطية: ' + (state.lastBackup || 'الآن');
      renderKPIs();
      renderTransactions();
      renderCategories();
      renderMembers();
      renderCharities();
      renderMessages();
      updateCharts();
    }

    if (!window.ATHAR_CLOUD?.url) renderAll();
  