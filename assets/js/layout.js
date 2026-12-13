// ============================================================
//  SIMRS-RME – Shared Layout (Sidebar + Auth Guard + UI Helpers)
//  File: assets/js/layout.js
// ============================================================

// Auth guard
(function() {
  // Cloudflare serves clean URLs (for example /pages/dashboard) for .html files.
  // Normalize the route before checking permissions so the guard does not treat
  // an allowed clean URL as forbidden and redirect back to the same route.
  let filename = window.location.pathname.split('/').pop();
  if (filename && !filename.includes('.')) filename += '.html';
  if (!sessionStorage.getItem('simrs_user') && filename !== 'index.html') {
    window.location.replace('../index.html');
    return;
  }
  if (sessionStorage.getItem('simrs_user') && filename !== 'index.html' && !DB.canAccessPage(filename)) {
    const fallback = DB.canAccessPage('dashboard.html') ? 'dashboard.html' : '../index.html';
    window.location.replace(fallback);
  }
})();

function renderSidebar() {
  const activeFile = window.location.pathname.split('/').pop();
  const navItems = [
    { label: 'MENU UTAMA', type: 'label' },
    { icon: 'dashboard',    tone: 'tone-sky',    text: 'Dashboard',            href: 'dashboard.html' },
    { icon: 'patient',      tone: 'tone-cream',  text: 'Data Pasien',          href: 'pasien.html' },
    { icon: 'clipboard',    tone: 'tone-mint',   text: 'Registrasi Kunjungan', href: 'kunjungan.html' },
    { label: 'REKAM MEDIS', type: 'label' },
    { icon: 'stethoscope',  tone: 'tone-sky',    text: 'Pemeriksaan',          href: 'pemeriksaan.html' },
    { icon: 'diagnosis',    tone: 'tone-violet', text: 'Diagnosis',            href: 'diagnosis.html' },
    { icon: 'bandage',      tone: 'tone-amber',  text: 'Tindakan Medis',       href: 'tindakan.html' },
    { icon: 'prescription', tone: 'tone-coral',  text: 'Resep Obat',           href: 'resep.html' },
    { icon: 'history',      tone: 'tone-cream',  text: 'Riwayat Medis',        href: 'riwayat.html' },
    { icon: 'document',     tone: 'tone-mint',   text: 'Resume Medis',         href: 'resume.html' },
    { label: 'LAINNYA', type: 'label' },
    { icon: 'search',       tone: 'tone-sky',    text: 'Pencarian',            href: 'pencarian.html' },
    { icon: 'chart',        tone: 'tone-amber',  text: 'Laporan',              href: 'laporan.html' },
  ].filter(item => !item.href || DB.canAccessPage(item.href));

  const user = DB.currentUser();
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const navHTML = navItems.map(item => {
    if (item.type === 'label') return `<div class="nav-label">${item.label}</div>`;
    const isActive = activeFile === item.href;
    return `<a class="nav-item ${isActive ? 'active' : ''}" href="${item.href}">
      <span class="nav-icon ${item.tone || 'tone-sky'}">${iconSvg(item.icon)}</span>
      <span>${item.text}</span>
    </a>`;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-icon">${brandLogoSvg('sidebar')}</div>
      <div class="logo-text">
        <h2>SIMRS-RME</h2>
        <p>Rekam Medis Elektronik</p>
      </div>
    </div>
    <nav class="sidebar-nav">${navHTML}</nav>
    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar">${getInitials(user.name || 'U')}</div>
        <div>
          <div class="user-name">${user.name || 'Pengguna'}</div>
          <div class="user-role">${user.role || '-'}${user.poli ? ` · ${user.poli}` : ''}</div>
        </div>
      </div>
      <button onclick="logout()" class="btn btn-secondary btn-sm sidebar-logout-btn">${iconSvg('logout')} Keluar</button>
    </div>
  `;
}

function brandLogoSvg(uid = 'brand') {
  return `<svg class="brand-logo-svg" viewBox="0 0 64 64" role="img" aria-label="Logo SIMRS-RME">
    <defs>
      <linearGradient id="simrsBgGrad-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F8F3EA"/>
        <stop offset="55%" stop-color="#EAF4FF"/>
        <stop offset="100%" stop-color="#D1E8FF"/>
      </linearGradient>
      <linearGradient id="simrsTowerGrad-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#13297A"/>
        <stop offset="100%" stop-color="#0B1957"/>
      </linearGradient>
      <linearGradient id="simrsWingGrad-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#9ECCFA"/>
        <stop offset="100%" stop-color="#7EB9F5"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#simrsBgGrad-${uid})" stroke="#9ECCFA" stroke-width="2"/>
    <circle cx="32" cy="33" r="21" fill="#D1E8FF" opacity="0.55"/>
    <rect x="13" y="27" width="10" height="21" rx="2.5" fill="url(#simrsWingGrad-${uid})"/>
    <rect x="15" y="30.5" width="4.5" height="2.6" rx="1.2" fill="#F8F3EA"/>
    <rect x="15" y="35.5" width="4.5" height="2.6" rx="1.2" fill="#D1E8FF"/>
    <rect x="15" y="40.5" width="4.5" height="2.6" rx="1.2" fill="#F8F3EA"/>
    <rect x="41" y="27" width="10" height="21" rx="2.5" fill="url(#simrsWingGrad-${uid})"/>
    <rect x="44.5" y="30.5" width="4.5" height="2.6" rx="1.2" fill="#F8F3EA"/>
    <rect x="44.5" y="35.5" width="4.5" height="2.6" rx="1.2" fill="#D1E8FF"/>
    <rect x="44.5" y="40.5" width="4.5" height="2.6" rx="1.2" fill="#F8F3EA"/>
    <rect x="21" y="13" width="22" height="35" rx="4.5" fill="url(#simrsTowerGrad-${uid})"/>
    <rect x="25" y="16" width="14" height="2.8" rx="1.4" fill="#9ECCFA"/>
    <rect x="29.75" y="21.5" width="4.5" height="12.5" rx="1.4" fill="#F8F3EA"/>
    <rect x="25.75" y="25.5" width="12.5" height="4.5" rx="1.4" fill="#F8F3EA"/>
    <rect x="24.5" y="36.8" width="15" height="8.4" rx="2" fill="#D1E8FF"/>
    <path d="M 25.8 41.2 H 28.2 L 29.7 38.4 L 31.6 43.8 L 33.4 39.6 L 34.7 41.2 H 38.2" fill="none" stroke="#0B1957" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="11" y="47" width="42" height="4" rx="2" fill="#0B1957"/>
    <rect x="22" y="47.8" width="20" height="1.6" rx="0.8" fill="#9ECCFA" opacity="0.85"/>
  </svg>`;
}

function iconSvg(name) {
  const paths = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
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
    logout: '<path d="M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  return `<svg class="app-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.document}</svg>`;
}

function sv(name) {
  return iconSvg(name);
}

function emptyStateHtml(iconName, title, subtitle = '') {
  return `<div class="empty-state">
    <div class="empty-illustration" aria-hidden="true">
      <svg viewBox="0 0 88 88" width="88" height="88">
        <rect x="6" y="6" width="76" height="76" rx="22" fill="#F8F3EA" stroke="#D1E8FF" stroke-width="2"/>
        <circle cx="44" cy="44" r="28" fill="#D1E8FF" opacity="0.65"/>
        <circle cx="67" cy="22" r="5" fill="#9ECCFA" opacity="0.75"/>
        <circle cx="20" cy="65" r="4" fill="#9ECCFA" opacity="0.55"/>
        <rect x="26" y="24" width="36" height="40" rx="8" fill="#FFFFFF" stroke="#9ECCFA" stroke-width="1.8"/>
        <rect x="33" y="20" width="22" height="7" rx="3.5" fill="#0B1957"/>
        <g transform="translate(32, 33)" stroke="#0B1957" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round">
          ${{
            patient: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
            clipboard: '<path d="M7 7h10M7 12h10M7 17h6"/>',
            stethoscope: '<path d="M6 4v4a4 4 0 0 0 8 0V4M10 12v3a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/>',
            diagnosis: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4M8.5 10.5h4M10.5 8.5v4"/>',
            bandage: '<path d="m5 14 9-9a3.5 3.5 0 0 1 5 5l-9 9a3.5 3.5 0 0 1-5-5Z"/><path d="m9 10 5 5"/>',
            prescription: '<path d="M7 6h10M7 11h10M7 16h6"/>',
            history: '<circle cx="12" cy="12" r="7"/><path d="M12 8v4l3 2"/>',
            document: '<path d="M7 7h10M7 12h10M7 17h7"/>',
            search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
            chart: '<path d="M5 18v-5m5 5V7m5 11v-8m5 8V10"/>'
          }[iconName] || '<path d="M7 7h10M7 12h10M7 17h6"/>'}
        </g>
      </svg>
    </div>
    <h3>${title}</h3>
    ${subtitle ? `<p>${subtitle}</p>` : ''}
  </div>`;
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
  sessionStorage.removeItem('simrs_user');
  window.location.href = '../index.html';
}

renderSidebar();
initMobileNav();

// Hide editing controls when a role can read a module but cannot change it.
(function applyReadOnlyMode() {
  const filename = window.location.pathname.split('/').pop();
  if (filename === 'kunjungan.html' && DB.currentUser().role !== 'Admin') {
    document.querySelectorAll('button[onclick*="openModal"], .topbar-right > button, button[onclick*="editKunjungan"], button[onclick*="hapusKunjungan"]').forEach(button => button.style.display = 'none');
  }
  const pageKey = {
    'pasien.html':'pasien', 'kunjungan.html':'kunjungan', 'pemeriksaan.html':'pemeriksaan',
    'diagnosis.html':'diagnosis', 'tindakan.html':'tindakan', 'resep.html':'resep', 'resume.html':'resume',
  }[filename];
  if (!pageKey || DB.canWrite(pageKey)) return;
  document.body.classList.add('role-readonly');
  document.querySelectorAll('button[onclick*="openModal"], button[onclick*="save"], button[onclick*="edit"], button[onclick*="hapus"], button[onclick*="delete"], button[onclick*="reset"], button[onclick*="restore"], .topbar-right > button, .btn-warning, .btn-danger')
    .forEach(button => button.style.display = 'none');
})();

// Dashboard shortcuts follow the same role rules as the sidebar.
document.querySelectorAll('a[href$=".html"]').forEach(link => {
  const target = link.getAttribute('href').split('/').pop();
  if (DB.ROLE_RULES[DB.currentUser().role] && !DB.canAccessPage(target)) link.style.display = 'none';
});
