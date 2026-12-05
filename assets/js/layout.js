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

function logout() {
  localStorage.removeItem('simrs_user');
  window.location.href = '../index.html';
}

renderSidebar();
