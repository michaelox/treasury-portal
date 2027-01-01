const STORAGE_KEYS = {
  USER: 'fiscaldata_user_v1',
  ACCOUNT: 'tns_account_v1',
  TXS: 'tns_transactions_v1',
  DOWNLOADS: 'tns_downloads_v1'
};

/* Default Screenshot 3 Account State */
const DEFAULT_ACCOUNT = {
  fullName: 'HELUSHKA CHEVEYO',
  email: 'helushkacheveyo@gmail.com',
  phone: '+1 (202) 555-0147',
  country: 'United States',
  accountNumber: '****0427',
  accountType: 'Treasury Notes',
  status: 'Active',
  interestRate: '4.33%',
  maturityDate: '11 Oct 2026',
  walletBalance: 20970.20,
  investmentPlanAmount: 10000.00,
  securitiesValue: 10000.00,
  monthlyEarnings: 0.00,
  securitiesOwned: 1,
  walletId: '0x71f3...a902c',
  walletStatus: 'Connected',
  lastLogin: '23 Sep 2026, 23:18:32',
  depositToast: true,
  planName: 'Growth Plan'
};

const DEFAULT_TXS = [
  {
    date: 'Sep 23, 2026',
    type: 'Deposit',
    description: 'Wallet Funding',
    amount: '+$10,000.00',
    status: 'Successful'
  }
];

/* Initialize LocalStorage State */
function initStore() {
  if (!localStorage.getItem(STORAGE_KEYS.ACCOUNT)) {
    localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(DEFAULT_ACCOUNT));
  }
  if (!localStorage.getItem(STORAGE_KEYS.TXS)) {
    localStorage.setItem(STORAGE_KEYS.TXS, JSON.stringify(DEFAULT_TXS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.DOWNLOADS)) {
    localStorage.setItem(STORAGE_KEYS.DOWNLOADS, '4');
  }
}

function getAccount() {
  initStore();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNT));
}

function saveAccount(acc) {
  localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(acc));
}

function getTransactions() {
  initStore();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.TXS));
}

function saveTransactions(txs) {
  localStorage.setItem(STORAGE_KEYS.TXS, JSON.stringify(txs));
}

function getUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
}

function setUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
  updateHeaderAuthUI();
}

/* ==========================================================================
   GLOBAL HEADER, DRAWER, CHAT WIDGET & FOOTER INJECTION
   ========================================================================== */
function updateHeaderAuthUI() {
  const user = getUser();
  document.querySelectorAll('[data-auth-link]').forEach(el => {
    if (user) {
      el.textContent = 'Dashboard';
      el.setAttribute('href', 'dashboard.html');
    } else {
      el.textContent = 'Sign In';
      el.setAttribute('href', 'login.html');
    }
  });
}

function injectChatWidget() {
  if (document.getElementById('chatWidgetRoot')) return;
  const root = document.createElement('div');
  root.id = 'chatWidgetRoot';
  root.className = 'chat-widget-root';
  root.innerHTML = `
    <div class="chat-bubble" id="chatBubble">
    <div class="chat-bubble-head">
      <span><i class="fa-solid fa-hand-sparkles"></i> Hi! How can we help?</span>
      <button class="drawer-close" style="font-size:1.1rem" onclick="toggleChatBubble(false)">×</button>
    </div>
      <p style="font-size:0.83rem;color:#475569">Ask about Fiscal Data datasets, API keys, or Treasury Notes Security investment plans.</p>
      <div class="chat-replies">
        <button class="chat-reply-btn" onclick="sendQuickReply('I have a question')">I have a question</button>
        <button class="chat-reply-btn" onclick="sendQuickReply('Tell me more')">Tell me more</button>
      </div>
      <div id="chatReplyOutput" style="font-size:0.8rem;margin-top:8px;color:#0b3d91;font-weight:600"></div>
    </div>
  <div class="chat-fab-row">
    <button class="chat-fab chat-fab-whatsapp" title="WhatsApp Support" onclick="toggleChatBubble(true)">
      <i class="fa-brands fa-whatsapp"></i>
    </button>
    <button class="chat-fab chat-fab-purple" title="Live Chat" onclick="toggleChatBubble(true)">
      <i class="fa-solid fa-comments"></i><span class="chat-fab-badge">1</span>
    </button>
  </div>
  `;
  document.body.appendChild(root);
  setTimeout(() => toggleChatBubble(true), 900);
}

function toggleChatBubble(open) {
  const b = document.getElementById('chatBubble');
  if (b) b.classList.toggle('open', open);
}

function sendQuickReply(text) {
  const out = document.getElementById('chatReplyOutput');
  if (!out) return;
  out.textContent = `Agent: Thanks for selecting "${text}". A specialist will assist you shortly.`;
}

/* ==========================================================================
   MOBILE DRAWER (Matches Screenshot 1)
   ========================================================================== */
function injectMobileDrawer() {
  if (document.getElementById('mobileDrawer')) return;
  const drawer = document.createElement('aside');
  drawer.id = 'mobileDrawer';
  drawer.className = 'mobile-drawer';
  drawer.innerHTML = `
    <div class="drawer-header">
      <div class="brand-logo">
        <svg width="38" height="38" viewBox="0 0 48 48"><polygon points="24,2 44,12 24,22 4,12" fill="#005ea2"/><polygon points="4,12 24,22 24,46 4,34" fill="#1a6fb5"/><polygon points="44,12 24,22 24,46 44,34" fill="#0b3d91"/></svg>
        <div class="brand-logo-text"><strong>FiscalData</strong><span>.Treasury.gov</span></div>
      </div>
      <div style="text-align:right">
        <div style="font-size:0.75rem;color:#555">Menu</div>
        <button class="drawer-close" onclick="closeMobileDrawer()">✕</button>
      </div>
    </div>
    <div style="color:#005ea2;font-weight:700;padding:8px 0;border-bottom:1px solid #eee">Topics ▾</div>
    <div class="drawer-section-title">Featured Topics</div>
    <ul class="drawer-links">
      <li><a href="datasets.html?topic=Interest%20Expense">Interest Expense</a></li>
      <li><a href="datasets.html?topic=Savings%20Bonds">Savings Bonds</a></li>
      <li><a href="datasets.html?topic=SLGS">State and Local Government Series</a></li>
    </ul>
    <div class="drawer-section-title">America's Finance Guide</div>
    <ul class="drawer-links">
      <li><a href="americas-finance-guide.html#overview">Overview</a></li>
      <li><a href="americas-finance-guide.html#revenue">Revenue</a></li>
      <li><a href="americas-finance-guide.html#spending">Spending</a></li>
      <li><a href="americas-finance-guide.html#deficit">Deficit</a></li>
      <li><a href="americas-finance-guide.html#debt">Debt</a></li>
    </ul>
    <div class="drawer-section-title">Featured Content</div>
    <ul class="drawer-links">
      <li><a href="dataset-detail.html">Historic Data Now Available</a></li>
      <li><a href="about-us.html">The Story of Data Transparency</a></li>
      <li><a href="datasets.html">See Historic Government Spending</a></li>
    </ul>
    <div class="drawer-section-title">Portal Pages</div>
    <ul class="drawer-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="datasets.html">Datasets</a></li>
      <li><a href="api-documentation.html">API Documentation</a></li>
      <li><a href="investments.html">Investment Plans</a></li>
      <li><a href="signup.html">Create Account</a></li>
      <li><a href="dashboard.html">Treasury Notes Dashboard</a></li>
    </ul>
  `;
  document.body.appendChild(drawer);
}

function openMobileDrawer() {
  document.getElementById('mobileDrawer')?.classList.add('open');
}
function closeMobileDrawer() {
  document.getElementById('mobileDrawer')?.classList.remove('open');
}

/* ==========================================================================
   SIGNUP & LOGIN VALIDATION + OTP MODAL
   ========================================================================== */
function checkPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score += 35;
  if (/[A-Z]/.test(pw)) score += 20;
  if (/[0-9]/.test(pw)) score += 25;
  if (/[^A-Za-z0-9]/.test(pw)) score += 20;
  return Math.min(100, score);
}

function initSignupPage() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  const pw = document.getElementById('signupPassword');
  const confirmPw = document.getElementById('signupConfirm');
  const bar = document.getElementById('strengthBar');
  const strengthTxt = document.getElementById('strengthText');

  pw?.addEventListener('input', () => {
    const s = checkPasswordStrength(pw.value);
    bar.style.width = s + '%';
    bar.style.background = s < 40 ? '#dc2626' : s < 75 ? '#d97706' : '#16a34a';
    strengthTxt.textContent = s < 40 ? 'Weak' : s < 75 ? 'Medium' : 'Strong';
  });

  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      target.type = target.type === 'password' ? 'text' : 'password';
      btn.textContent = target.type === 'password' ? 'Show' : 'Hide';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const country = document.getElementById('country').value;
    const pass = pw.value;
    const conf = confirmPw.value;
    const terms = document.getElementById('termsCheck').checked;

    const showErr = (id, msg) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
    };
    const clearErr = id => document.getElementById(id)?.classList.remove('show');

    ['errFullName','errEmail','errPhone','errPass','errConfirm','errTerms'].forEach(clearErr);

    if (name.length < 2) { showErr('errFullName', 'Please enter your full name.'); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('errEmail', 'Enter a valid email address.'); valid = false; }
    if (phone.length < 7) { showErr('errPhone', 'Enter a valid phone number.'); valid = false; }
    if (checkPasswordStrength(pass) < 50) { showErr('errPass', 'Password too weak (use 8+ chars, upper & numbers).'); valid = false; }
    if (pass !== conf) { showErr('errConfirm', 'Passwords do not match.'); valid = false; }
    if (!terms) { showErr('errTerms', 'You must agree to the Open Data Policy and Terms.'); valid = false; }

    if (!valid) return;

    const pendingUser = { fullName: name, email, phone, country };
    const modal = document.getElementById('otpModal');
    modal.classList.add('open');

    document.getElementById('otpForm').onsubmit = ev => {
      ev.preventDefault();
      const code = document.getElementById('otpInput').value.trim();
      if (code.length < 4) {
        alert('Enter the 4-digit verification code (e.g., 2026).');
        return;
      }
      setUser(pendingUser);
      const acc = getAccount();
      acc.fullName = name.toUpperCase();
      acc.email = email;
      acc.phone = phone;
      acc.country = country;
      saveAccount(acc);
      modal.classList.remove('open');
      window.location.href = 'dashboard.html';
    };
  });
}

function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    const err = document.getElementById('loginError');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pass.length < 4) {
      err.textContent = 'Please enter a valid email and password (min 4 chars).';
      err.classList.add('show');
      return;
    }
    err.classList.remove('show');

    const acc = getAccount();
    if (email.toLowerCase() === acc.email.toLowerCase()) {
      // keep Helushka Cheveyo demo profile
    } else {
      acc.email = email;
      acc.fullName = email.split('@')[0].toUpperCase();
      saveAccount(acc);
    }
    setUser({ email, fullName: acc.fullName });
    window.location.href = 'dashboard.html';
  });
}

/* ==========================================================================
   DATASET CATALOG & DETAIL TABLE
   ========================================================================== */
const MOCK_DATASETS = [
  {
    id: 'mts',
    title: 'Monthly Treasury Statement (MTS)',
    topic: 'Spending',
    updated: 'Sep 2026',
    freq: 'Monthly',
    desc: 'Provides information on the flow of money into and out of the U.S. Department of the Treasury and summarizes the financial activities of federal entities.'
  },
  {
    id: 'dts',
    title: 'Daily Treasury Statement (DTS)',
    topic: 'Revenue',
    updated: 'Sep 2026',
    freq: 'Daily',
    desc: 'Summarizes the U.S. Treasury cash and debt operations of the United States government based on daily reports from Federal Reserve Banks.'
  },
  {
    id: 'debt',
    title: 'Debt to the Penny',
    topic: 'Debt',
    updated: 'Sep 2026',
    freq: 'Daily',
    desc: 'Shows the daily total public debt outstanding and intragovernmental holdings calculated to the exact penny.'
  },
  {
    id: 'auctions',
    title: 'Treasury Auctions Data Updates',
    topic: 'Auctions',
    updated: 'Sep 2026',
    freq: 'Weekly',
    desc: 'Overview of enhancements and changes made to Treasury Securities Auctions datasets and bid-to-cover metrics.'
  },
  {
    id: 'slgs',
    title: 'State and Local Government Series (SLGS)',
    topic: 'SLGS',
    updated: 'Sep 2026',
    freq: 'Monthly',
    desc: 'Non-marketable securities that help state and local governments meet their financing needs.'
  },
  {
    id: 'interest',
    title: 'Interest Expense on the Public Debt',
    topic: 'Interest Expense',
    updated: 'Sep 2026',
    freq: 'Monthly',
    desc: 'Reports interest expense incurred on Treasury marketable and non-marketable securities.'
  }
];

function initDatasetsPage() {
  const listEl = document.getElementById('datasetsList');
  if (!listEl) return;

  const params = new URLSearchParams(window.location.search);
  let activeTopic = params.get('topic') || 'All';
  let searchQuery = (params.get('q') || '').toLowerCase();
  let currentPage = 1;
  const perPage = 4;

  const searchInput = document.getElementById('datasetSearchInput');
  if (searchInput && searchQuery) searchInput.value = params.get('q') || '';

  function render() {
    const filtered = MOCK_DATASETS.filter(d => {
      const matchTopic = activeTopic === 'All' || d.topic.toLowerCase().includes(activeTopic.toLowerCase());
      const matchQ = !searchQuery || d.title.toLowerCase().includes(searchQuery) || d.desc.toLowerCase().includes(searchQuery);
      return matchTopic && matchQ;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    currentPage = Math.min(currentPage, totalPages);
    const slice = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

    if (!slice.length) {
      listEl.innerHTML = `<p style="color:#64748b">No datasets match your filter. Try another topic.</p>`;
    } else {
      listEl.innerHTML = slice.map(d => `
        <article class="dataset-card">
          <div class="dataset-card-top">
            <h3><a href="dataset-detail.html?id=${d.id}">${d.title}</a></h3>
            <span class="badge">${d.topic}</span>
          </div>
          <p>${d.desc}</p>
          <div class="dataset-meta">
            <span class="badge badge-green">API Available</span>
            <span class="badge">Downloadable</span>
            <span>Last Updated: <strong>${d.updated}</strong></span>
            <span>• ${d.freq}</span>
          </div>
          <a class="btn btn-primary btn-sm" href="dataset-detail.html?id=${d.id}">View Dataset</a>
        </article>
      `).join('');
    }

    const pag = document.getElementById('paginationUI');
    if (pag) {
      pag.innerHTML = `
        <button class="btn btn-outline btn-sm" ${currentPage === 1 ? 'disabled' : ''} onclick="window.changeDatasetPage(${currentPage - 1})">Previous</button>
        <span style="font-size:0.88rem;color:#475569">Page <strong>${currentPage}</strong> of ${totalPages}</span>
        <button class="btn btn-outline btn-sm" ${currentPage === totalPages ? 'disabled' : ''} onclick="window.changeDatasetPage(${currentPage + 1})">Next</button>
      `;
    }
  }

  window.changeDatasetPage = p => {
    currentPage = p;
    render();
  };

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.topic === activeTopic);
    btn.addEventListener('click', () => {
      activeTopic = btn.dataset.topic;
      currentPage = 1;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  document.getElementById('datasetSearchForm')?.addEventListener('submit', e => {
    e.preventDefault();
    searchQuery = searchInput.value.trim().toLowerCase();
    currentPage = 1;
    render();
  });

  render();
}

/* Dataset Detail Interactive Table */
const MTS_ROWS = [
  { record_date: '2026-08-31', classification_desc: 'Individual Income Taxes', current_month: '245,810', fy_to_date: '2,110,450', prior_year: '2,045,120' },
  { record_date: '2026-08-31', classification_desc: 'Corporation Income Taxes', current_month: '92,340', fy_to_date: '680,120', prior_year: '641,900' },
  { record_date: '2026-08-31', classification_desc: 'Social Insurance and Retirement', current_month: '131,200', fy_to_date: '1,150,400', prior_year: '1,102,330' },
  { record_date: '2026-08-31', classification_desc: 'Excise Taxes', current_month: '7,450', fy_to_date: '64,200', prior_year: '61,880' },
  { record_date: '2026-08-31', classification_desc: 'Customs Duties', current_month: '8,920', fy_to_date: '72,110', prior_year: '66,410' },
  { record_date: '2026-08-31', classification_desc: 'Federal Reserve Earnings', current_month: '1,100', fy_to_date: '12,430', prior_year: '38,900' },
  { record_date: '2026-07-31', classification_desc: 'Individual Income Taxes', current_month: '210,450', fy_to_date: '1,864,640', prior_year: '1,801,230' },
  { record_date: '2026-07-31', classification_desc: 'Corporation Income Taxes', current_month: '84,110', fy_to_date: '587,780', prior_year: '552,100' }
];

function initDatasetDetailPage() {
  const tbody = document.getElementById('mtsTableBody');
  if (!tbody) return;

  let rows = [...MTS_ROWS];
  let sortKey = 'record_date';
  let sortAsc = false;
  let rowsPerPage = 5;
  let filterText = '';
  let filterMonth = '';

  function renderTable() {
    let data = rows.filter(r => {
      const matchText = !filterText || r.classification_desc.toLowerCase().includes(filterText.toLowerCase());
      const matchMonth = !filterMonth || r.record_date.startsWith(filterMonth);
      return matchText && matchMonth;
    });

    data.sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      const na = Number(String(va).replace(/,/g, ''));
      const nb = Number(String(vb).replace(/,/g, ''));
      if (!isNaN(na) && !isNaN(nb)) return sortAsc ? na - nb : nb - na;
      return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    });

    const sliced = data.slice(0, rowsPerPage);
    tbody.innerHTML = sliced.map(r => `
      <tr>
        <td>${r.record_date}</td>
        <td>${r.classification_desc}</td>
        <td>$${r.current_month}M</td>
        <td>$${r.fy_to_date}M</td>
        <td>$${r.prior_year}M</td>
      </tr>
    `).join('') || `<tr><td colspan="5">No matching records found.</td></tr>`;

    const count = localStorage.getItem(STORAGE_KEYS.DOWNLOADS) || '4';
    localStorage.setItem(STORAGE_KEYS.DOWNLOADS, String(Number(count)));
  }

  document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortAsc = !sortAsc;
      else { sortKey = key; sortAsc = true; }
      renderTable();
    });
  });

  document.getElementById('rowsPerPageSelect')?.addEventListener('change', e => {
    rowsPerPage = Number(e.target.value);
    renderTable();
  });

  document.getElementById('tableSearchFilter')?.addEventListener('input', e => {
    filterText = e.target.value;
    renderTable();
  });

  document.getElementById('dateRangeFilter')?.addEventListener('change', e => {
    filterMonth = e.target.value;
    renderTable();
  });

  renderTable();
}

/* ==========================================================================
   SCREENSHOT 3: DASHBOARD RENDERING & MODALS
   ========================================================================== */
function initDashboardPage() {
  if (!document.getElementById('tnsDashboard')) return;

  function renderDashboard() {
    const acc = getAccount();
    const txs = getTransactions();

    document.getElementById('tnsWelcomeName').textContent = acc.fullName;
    document.getElementById('tnsLastLogin').textContent = acc.lastLogin;
    document.getElementById('tnsWalletBalance').textContent = `$${Number(acc.walletBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    document.getElementById('tnsPlanAmount').textContent = `$${Number(acc.investmentPlanAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    document.getElementById('tnsPlanName').textContent = acc.planName || 'Growth Plan';
    document.getElementById('tnsSecValue').textContent = `$${Number(acc.securitiesValue).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    document.getElementById('tnsPortfolioTotal').textContent = `$${Number(acc.securitiesValue).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    document.getElementById('tnsAccountNumber').textContent = acc.accountNumber;
    document.getElementById('tnsAccountStatus').textContent = acc.status;
    document.getElementById('tnsInterestRate').textContent = acc.interestRate;
    document.getElementById('tnsMaturityDate').textContent = acc.maturityDate;
    document.getElementById('tnsWalletId').textContent = acc.walletId;
    document.getElementById('tnsProfileEmail').textContent = acc.email;
    document.getElementById('tnsDownloadsCount').textContent = localStorage.getItem(STORAGE_KEYS.DOWNLOADS) || '4';

    const toast = document.getElementById('depositToast');
    if (toast && !acc.depositToast) toast.style.display = 'none';

    const txBody = document.getElementById('tnsTxBody');
    txBody.innerHTML = txs.map(t => `
      <tr>
        <td>${t.date}</td>
        <td>${t.type}</td>
        <td>${t.description}</td>
        <td style="color:#15803d;font-weight:700">${t.amount}</td>
        <td><span class="tns-pill-active">${t.status}</span></td>
      </tr>
    `).join('');
  }

  window.dismissDepositToast = () => {
    const acc = getAccount();
    acc.depositToast = false;
    saveAccount(acc);
    document.getElementById('depositToast').style.display = 'none';
  };

  window.openTnsModal = type => {
    const modal = document.getElementById('tnsActionModal');
    const title = document.getElementById('tnsModalTitle');
    const body = document.getElementById('tnsModalBody');
    modal.classList.add('open');

    if (type === 'deposit') {
      title.textContent = 'Deposit Funds';
      body.innerHTML = `
        <div class="form-group">
          <label>Amount (USD)</label>
          <input type="number" id="modalAmount" class="form-control" value="5000" min="100" step="100">
        </div>
        <div class="form-group">
          <label>Source Wallet</label>
          <input type="text" class="form-control" value="Grey Wallet (0x71f3...a902c)" readonly>
        </div>
        <button class="btn btn-primary" style="width:100%" onclick="submitTnsAction('deposit')">Confirm Deposit</button>
      `;
    } else if (type === 'withdraw') {
      title.textContent = 'Withdraw Funds';
      body.innerHTML = `
        <div class="form-group">
          <label>Withdrawal Amount (USD)</label>
          <input type="number" id="modalAmount" class="form-control" value="1000" min="100" step="100">
        </div>
        <button class="btn btn-primary" style="width:100%" onclick="submitTnsAction('withdraw')">Request Withdrawal</button>
      `;
    } else {
      title.textContent = 'Upgrade Investment Plan';
      body.innerHTML = `
        <div class="form-group">
          <label>Select Tier</label>
          <select id="modalPlan" class="form-control">
            <option value="Starter Plan|1000|5">Starter Plan (5%)</option>
            <option value="Growth Plan|10000|12" selected>Growth Plan (12%)</option>
            <option value="Advanced Plan|25000|20">Advanced Plan (20%)</option>
            <option value="Institutional Plan|100000|25">Institutional Plan (Custom)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Allocation Amount (USD)</label>
          <input type="number" id="modalAmount" class="form-control" value="10000" min="100" step="100">
        </div>
        <button class="btn btn-gold" style="width:100%" onclick="submitTnsAction('upgrade')">Activate Plan</button>
      `;
    }
  };

  window.closeTnsModal = () => {
    document.getElementById('tnsActionModal').classList.remove('open');
  };

  window.submitTnsAction = action => {
    const acc = getAccount();
    const txs = getTransactions();
    const amount = Number(document.getElementById('modalAmount')?.value || 0);
    if (!amount || amount <= 0) return alert('Enter a valid amount.');

    const nowStr = 'Sep 23, 2026';
    if (action === 'deposit') {
      acc.walletBalance += amount;
      txs.unshift({ date: nowStr, type: 'Deposit', description: 'Wallet Funding', amount: `+$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, status: 'Successful' });
    } else if (action === 'withdraw') {
      if (amount > acc.walletBalance) return alert('Insufficient wallet balance.');
      acc.walletBalance -= amount;
      txs.unshift({ date: nowStr, type: 'Withdrawal', description: 'Bank Transfer', amount: `-$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, status: 'Successful' });
    } else if (action === 'upgrade') {
      const val = document.getElementById('modalPlan').value.split('|');
      acc.planName = val[0];
      acc.investmentPlanAmount = amount;
      acc.securitiesValue = amount;
      txs.unshift({ date: nowStr, type: 'Investment', description: `${val[0]} Activated`, amount: `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, status: 'Successful' });
    }

    saveAccount(acc);
    saveTransactions(txs);
    closeTnsModal();
    renderDashboard();
  };

  window.logoutTns = () => {
    setUser(null);
    window.location.href = 'login.html';
  };

  renderDashboard();
}

/* ==========================================================================
   INVESTMENTS PROFIT CALCULATOR
   ========================================================================== */
function initInvestmentsCalculator() {
  const amtInput = document.getElementById('calcAmount');
  const tierSelect = document.getElementById('calcTier');
  const outReturn = document.getElementById('calcReturn');
  const outTotal = document.getElementById('calcTotal');
  if (!amtInput || !tierSelect) return;

  function calc() {
    const amt = Number(amtInput.value || 0);
    const rate = Number(tierSelect.value || 5) / 100;
    const profit = amt * rate;
    outReturn.textContent = `$${profit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    outTotal.textContent = `$${(amt + profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  amtInput.addEventListener('input', calc);
  tierSelect.addEventListener('change', calc);
  calc();
}

/* ==========================================================================
   GLOBAL BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initStore();
  injectMobileDrawer();
  injectChatWidget();
  updateHeaderAuthUI();
  initSignupPage();
  initLoginPage();
  initDatasetsPage();
  initDatasetDetailPage();
  initDashboardPage();
  initInvestmentsCalculator();

  document.querySelectorAll('[data-toggle-gov]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('govDetails')?.classList.toggle('open');
    });
  });
  document.querySelectorAll('[data-open-drawer]').forEach(btn => {
    btn.addEventListener('click', openMobileDrawer);
  });
});
