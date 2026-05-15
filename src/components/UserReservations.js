import { getFromStorage, saveToStorage } from '../services/StorageService.js';

export const initUserReservations = () => {
  const container = document.getElementById('user-reservations-list');
  if (!container) return;

  const user = getFromStorage('user_session') || {};
  const todas = getFromStorage('reservas') || [];

  const mias = user.username
    ? todas.filter(r => r.usuario === user.username)
    : todas;

  if (mias.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✦</span>
        <h3>Sin reservas aún</h3>
        <p>Explora nuestras habitaciones y vive una experiencia única.</p>
        <a href="index.html" class="btn-gold">Ver Habitaciones</a>
      </div>
    `;
    return;
  }

  container.innerHTML = mias.map((r, i) => `
    <article class="reservation-card fade-in-up" style="animation-delay:${i*0.1}s">
      <div class="res-img-wrap">
        <img src="${r.img || 'https://via.placeholder.com/300x200/1a1a1a/c9a84c?text=Hotel'}"
             alt="${r.name}" loading="lazy">
      </div>
      <div class="res-body">
        <span class="res-badge">Confirmada ✦</span>
        <h3>${r.hotel || r.name}</h3>
        <div class="res-details">
          <p>📅 Reservado: <strong>${r.fechaReserva}</strong></p>
          <p>✅ Check-in: <strong>${r.checkIn}</strong></p>
          <p>🏁 Check-out: <strong>${r.checkOut}</strong></p>
        </div>
        <p class="res-price">$${r.precio || r.price} <span>/ noche</span></p>
      </div>
    </article>
  `).join('');
};
