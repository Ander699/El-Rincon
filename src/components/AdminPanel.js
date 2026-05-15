import { getFromStorage, saveToStorage } from '../services/StorageService.js';

export const initAdminPanel = () => {
  const user = getFromStorage('user_session') || {};

  // Protección de ruta
  if (!user.isAdmin) {
    document.querySelector('main').innerHTML = `
      <div class="access-denied">
        <span class="denied-icon">✦</span>
        <h2>Acceso Restringido</h2>
        <p>Solo administradores pueden ver esta página.</p>
        <a href="login.html" class="btn-gold">Iniciar Sesión</a>
      </div>
    `;
    return;
  }

  renderAdmin();
};

const renderAdmin = () => {
  const tbody  = document.getElementById('admin-table-body');
  const stats  = document.getElementById('admin-stats');

  const refresh = () => {
    const reservas = getFromStorage('reservas') || [];

    // Stats
    if (stats) {
      const total    = reservas.length;
      const ingresos = reservas.reduce((s, r) => s + (Number(r.precio) || 0), 0);
      const usuarios = [...new Set(reservas.map(r => r.usuario))].length;

      stats.innerHTML = `
        <div class="stat-card">
          <span class="stat-num">${total}</span>
          <span class="stat-label">Reservas totales</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">$${ingresos.toLocaleString()}</span>
          <span class="stat-label">Ingresos estimados</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">${usuarios}</span>
          <span class="stat-label">Huéspedes únicos</span>
        </div>
      `;
    }

    // Tabla
    if (!tbody) return;

    if (reservas.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-row">No hay reservas en el sistema.</td></tr>';
      return;
    }

    tbody.innerHTML = reservas.map((r, i) => `
      <tr class="fade-in-up" style="animation-delay:${i*0.05}s">
        <td>${i + 1}</td>
        <td><strong>${r.hotel || r.name || 'N/A'}</strong></td>
        <td>${r.usuario || 'Invitado'}</td>
        <td>${r.checkIn  || r.fechaReserva || '—'}</td>
        <td>${r.checkOut || '—'}</td>
        <td>
          <button class="btn-danger btn-cancel" data-index="${i}">Cancelar</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.btn-cancel').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (confirm('¿Cancelar esta reserva?')) {
          const idx = parseInt(e.target.dataset.index);
          const actuales = getFromStorage('reservas') || [];
          actuales.splice(idx, 1);
          saveToStorage('reservas', actuales);
          refresh();
        }
      });
    });
  };

  refresh();
};
