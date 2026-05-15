import { getFromStorage, saveToStorage } from '../services/StorageService.js';
import { renderRoomCard } from './RoomCard.js';
import { updateHeaderBadge } from './HotelHeader.js';

export const initBookingSystem = async () => {
  const container = document.getElementById('rooms-container');
  if (!container) return;

  // Cargamos habitaciones desde el JSON local
  let rooms = [];
  try {
    const res = await fetch('./src/data/rooms.json');
    rooms = await res.json();
  } catch (e) {
    // Fallback si fetch falla (ej: abrir el HTML directo sin servidor)
    rooms = [
      { id: 101, name: "Suite Presidencial",    price: 250, description: "El máximo nivel de confort.", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600", badge: "Top Pick", amenities: ["Jacuzzi","Vista panorámica","Mayordomo"] },
      { id: 102, name: "Habitación Doble Deluxe", price: 120, description: "Espaciosa y luminosa, ideal para parejas.", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600", badge: "Popular", amenities: ["Cama King","Baño mármol","Smart TV"] },
      { id: 103, name: "Estándar Single",        price: 80,  description: "Funcional y acogedora.", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600", badge: null, amenities: ["Cama Queen","WiFi","Desayuno"] },
      { id: 104, name: "Suite Junior",           price: 175, description: "Sofisticación compacta.", img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600", badge: "Nuevo", amenities: ["Terraza","Sala de estar","Nespresso"] }
    ];
  }

  // Renderizar
  container.innerHTML = rooms.map(r => renderRoomCard(r)).join('');

  // Animar cards al entrar
  container.querySelectorAll('.room-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
    card.classList.add('fade-in-up');
  });

  // Eventos de reserva
  container.querySelectorAll('.btn-reserve').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      confirmarReserva(id, rooms);
    });
  });
};

const confirmarReserva = (id, rooms) => {
  const room = rooms.find(r => r.id === id);
  if (!room) return;

  const user = getFromStorage('user_session') || {};
  const reservas = getFromStorage('reservas') || [];

  const nueva = {
    ...room,
    hotel: room.name,
    precio: room.price,
    fechaReserva: new Date().toLocaleDateString('es-CO'),
    checkIn:  new Date().toLocaleDateString('es-CO'),
    checkOut: new Date(Date.now() + 86400000).toLocaleDateString('es-CO'),
    usuario: user.username || 'Invitado'
  };

  reservas.push(nueva);
  saveToStorage('reservas', reservas);
  updateHeaderBadge();

  showToast(`✦ Reserva confirmada para ${room.name}`);
};

const showToast = (msg) => {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('toast-show'));
  setTimeout(() => {
    t.classList.remove('toast-show');
    setTimeout(() => t.remove(), 400);
  }, 3000);
};
