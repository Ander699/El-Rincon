import { initHotelHeader }      from './src/components/HotelHeader.js';
import { initBookingSystem }    from './src/components/BookingSystem.js';
import { initAdminPanel }       from './src/components/AdminPanel.js';
import { initLogin }            from './src/components/UserLogin.js';
import { initRegister }         from './src/components/UserRegister.js';
import { initUserReservations } from './src/components/UserReservations.js';

const app = () => {
  initHotelHeader();

  const path = window.location.pathname;

  if (path.includes('index.html') || path === '/' || path.endsWith('/hotel/')) {
    initBookingSystem();
  } else if (path.includes('admin.html')) {
    initAdminPanel();
  } else if (path.includes('login.html')) {
    initLogin();
  } else if (path.includes('registro.html')) {
    initRegister();
  } else if (path.includes('reservas.html')) {
    initUserReservations();
  } else if (path.includes('contacto.html')) {
    initContacto();
  }
};

const initContacto = () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✦ Mensaje enviado';
    btn.classList.add('btn-success');
    setTimeout(() => {
      btn.textContent = 'Enviar Mensaje';
      btn.classList.remove('btn-success');
      form.reset();
    }, 2500);
  });
};

document.addEventListener('DOMContentLoaded', app);
