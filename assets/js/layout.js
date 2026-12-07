// ============================================================
//  SIMRS RME – Shared Layout (Sidebar + Auth Guard)
//  File: assets/js/layout.js
// ============================================================

// Auth guard
(function() {
  if (!localStorage.getItem('simrs_user') && !window.location.pathname.endsWith('index.html')) {
    window.location.href = '../index.html';
  }
})();

function renderSidebar() {
  const activeFile = window.location.pathname.split('/').pop();
  const navItems = [
    { label: 'MENU UTAMA', type: 'label' },
    { icon: 'dashboard', text: 'Dashboard',           href: 'dashboard.html' },
    { icon: 'patient', text: 'Data Pasien',         href: 'pasien.html' },
    { icon: 'clipboard', text: 'Registrasi Kunjungan',href: 'kunjungan.html' },
    { label: 'REKAM MEDIS', type: 'label' },
    { icon: 'stethoscope', text: 'Pemeriksaan',         href: 'pemeriksaan.html' },
    { icon: 'diagnosis', text: 'Diagnosis',           href: 'diagnosis.html' },
    { icon: 'bandage', text: 'Tindakan Medis',      href: 'tindakan.html' },
    { icon: 'prescription', text: 'Resep Obat',          href: 'resep.html' },
    { icon: 'history', text: 'Riwayat Medis',       href: 'riwayat.html' },
    { icon: 'document', text: 'Resume Medis',        href: 'resume.html' },
    { label: 'LAINNYA', type: 'label' },
    { icon: 'search', text: 'Pencarian',           href: 'pencarian.html' },
    { icon: 'chart', text: 'Laporan',             href: 'laporan.html' },
  ];

  const user = JSON.parse(localStorage.getItem('simrs_user') || '{}');
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const navHTML = navItems.map(item => {
    if (item.type === 'label') return `<div class="nav-label">${item.label}</div>`;
    const isActive = activeFile === item.href;
    return `<a class="nav-item ${isActive ? 'active' : ''}" href="${item.href}">
      <span class="nav-icon">${iconSvg(item.icon)}</span>
      <span>${item.text}</span>
    </a>`;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-icon">${iconSvg('hospital')}</div>
      <h2>SIMRS – RME</h2>
      <p>Rekam Medis Elektronik</p>
    </div>
    <nav class="sidebar-nav">${navHTML}</nav>
    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar">${getInitials(user.name || 'U')}</div>
        <div>
          <div class="user-name">${user.name || 'Pengguna'}</div>
          <div class="user-role">${user.role || '-'}</div>
        </div>
      </div>
      <button onclick="logout()" style="margin-top:12px;width:100%" class="btn btn-secondary btn-sm">${iconSvg('logout')} Keluar</button>
    </div>
  `;
}

function iconSvg(name) {
  const paths = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    patient: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0M19 8h3m-1.5-1.5v3"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1.5 1.5 1.5 0 0 0-3 1.5ZM9 11h6m-6 4h6"/>',
    stethoscope: '<path d="M6 3v5a4 4 0 0 0 8 0V3M4 3h4m4 0h4m-6 9v2a6 6 0 0 0 12 0v-1"/><circle cx="20" cy="11" r="2"/><circle cx="18" cy="20" r="2"/>',
    diagnosis: '<path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5M8 8h5m-5 4h3"/><circle cx="17" cy="7" r="4"/><path d="m20 10 2 2"/>',
    bandage: '<path d="m4 14 10-10a4 4 0 0 1 6 6L10 20a4 4 0 0 1-6-6Z"/><path d="m8 10 6 6m-3-3h.01"/>',
    prescription: '<path d="M8 3h8l4 4v14H4V3h4Zm8 0v5h4M8 12h8m-8 4h5"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5m4-1v5l4 2"/>',
    document: '<path d="M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm8 0v5h5M8 13h8m-8 4h8"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    chart: '<path d="M4 20V10m6 10V4m6 16v-7m6 7H2"/>',
    hospital: '<path d="M4 21V5l8-3 8 3v16M2 21h20M9 21v-5h6v5M9 8h.01M15 8h.01M9 12h.01M15 12h.01M12 5v5m-2.5-2.5h5"/>',
    logout: '<path d="M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>'
  };
  return `<svg class="app-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.document}</svg>`;
}

function initMobileNav() {
  const sidebar = document.getElementById('sidebar');
  const topbar = document.querySelector('.topbar');
  if (!sidebar || !topbar) return;

  let backdrop = document.querySelector('.sidebar-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    backdrop.onclick = toggleSidebar;
    document.body.appendChild(backdrop);
  }

  if (!topbar.querySelector('.menu-toggle')) {
    const btn = document.createElement('button');
    btn.className = 'menu-toggle';
    btn.type = 'button';
    btn.textContent = '☰';
    btn.title = 'Menu';
    btn.onclick = toggleSidebar;
    const leftGroup = document.createElement('div');
    leftGroup.style.cssText = 'display:flex;align-items:center;';
    const firstChild = topbar.firstElementChild;
    if (firstChild) {
      topbar.insertBefore(leftGroup, firstChild);
      leftGroup.appendChild(btn);
      leftGroup.appendChild(firstChild);
    }
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.querySelector('.sidebar-backdrop');
  if (sidebar) sidebar.classList.toggle('open');
  if (backdrop) backdrop.classList.toggle('show');
}

function logout() {
  localStorage.removeItem('simrs_user');
  window.location.href = '../index.html';
}

renderSidebar();
initMobileNav();
