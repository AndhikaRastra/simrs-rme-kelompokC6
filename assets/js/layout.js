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
    { icon: '🏠', text: 'Dashboard',           href: 'dashboard.html' },
    { icon: '👤', text: 'Data Pasien',         href: 'pasien.html' },
    { icon: '📋', text: 'Registrasi Kunjungan',href: 'kunjungan.html' },
    { label: 'REKAM MEDIS', type: 'label' },
    { icon: '🩺', text: 'Pemeriksaan',         href: 'pemeriksaan.html' },
    { icon: '🔬', text: 'Diagnosis',           href: 'diagnosis.html' },
    { icon: '💊', text: 'Tindakan Medis',      href: 'tindakan.html' },
    { icon: '📝', text: 'Resep Obat',          href: 'resep.html' },
    { icon: '📜', text: 'Riwayat Medis',       href: 'riwayat.html' },
    { icon: '📄', text: 'Resume Medis',        href: 'resume.html' },
    { label: 'LAINNYA', type: 'label' },
    { icon: '🔍', text: 'Pencarian',           href: 'pencarian.html' },
    { icon: '📊', text: 'Laporan',             href: 'laporan.html' },
  ];

  const user = JSON.parse(localStorage.getItem('simrs_user') || '{}');
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const navHTML = navItems.map(item => {
    if (item.type === 'label') return `<div class="nav-label">${item.label}</div>`;
    const isActive = activeFile === item.href;
    return `<a class="nav-item ${isActive ? 'active' : ''}" href="${item.href}">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.text}</span>
    </a>`;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-icon">🏥</div>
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
      <button onclick="logout()" style="margin-top:12px;width:100%" class="btn btn-secondary btn-sm">🚪 Keluar</button>
    </div>
  `;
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
