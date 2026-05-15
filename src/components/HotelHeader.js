import { getFromStorage, removeFromStorage } from '../services/StorageService.js';

export const initHotelHeader = () => {
  const el = document.getElementById('main-header');
  if (!el) return;

  const render = () => {
    const user = getFromStorage('user_session') || {};
    const reservas = getFromStorage('reservas') || [];
    const count = Array.isArray(reservas) ? reservas.length : 0;
    const name = user.username || null;

    el.innerHTML = `
      <nav class="navbar">
        <div class="nav-logo">
          <a href="index.html">
            <span class="logo-icon">✦</span>
            <span class="logo-text">El Rincón<em>del Carmen</em></span>
          </a>
        </div>

        <button class="nav-toggle" id="nav-toggle" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>

        <ul class="nav-links" id="nav-links">
          <li><a href="index.html">Inicio</a></li>
          <li><a href="reservas.html">Mis Reservas
            ${count > 0 ? `<span class="nav-badge">${count}</span>` : ''}
          </a></li>
          <li><a href="contacto.html">Contacto</a></li>
          ${user.isAdmin ? '<li><a href="admin.html" class="nav-admin">Admin ✦</a></li>' : ''}
        </ul>

        <div class="nav-user">
          ${name
            ? `<span class="nav-greeting">Hola, <strong>${name}</strong></span>
               <button id="btn-logout" class="btn-ghost">Salir</button>`
            : `<a href="login.html" class="btn-gold">Ingresar</a>`
          }
        </div>
      </nav>
    `;

    // Logout
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        removeFromStorage('user_session');
        window.location.href = 'login.html';
      });
    }

    // Mobile toggle
    const toggle = document.getElementById('nav-toggle');
    const links  = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        toggle.classList.toggle('active');
      });
    }
  };

  render();
};

export const updateHeaderBadge = () => {
  const badge = document.querySelector('.nav-badge');
  const reservas = getFromStorage('reservas') || [];
  if (badge) badge.textContent = reservas.length;
};
