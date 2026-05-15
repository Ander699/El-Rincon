import { saveToStorage } from '../services/StorageService.js';

export const initLogin = () => {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || !password) {
      showError('Por favor, completa todos los campos.');
      return;
    }

    // Verificar si existe en users registrados
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find(u => u.username === username && u.password === password);

    // Permitir admin especial y usuarios registrados
    const isAdmin = username.toLowerCase() === 'admin' && password === 'admin';

    if (!found && !isAdmin) {
      showError('Usuario o contraseña incorrectos.');
      return;
    }

    const session = {
      username,
      isAdmin,
      loginDate: new Date().toLocaleString('es-CO')
    };

    saveToStorage('user_session', session);

    // Animación de éxito
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✦ Bienvenido';
    btn.classList.add('btn-success');

    setTimeout(() => {
      window.location.href = isAdmin ? 'admin.html' : 'index.html';
    }, 800);
  });
};

const showError = (msg) => {
  let err = document.getElementById('login-error');
  if (!err) {
    err = document.createElement('p');
    err.id = 'login-error';
    err.className = 'form-error';
    document.getElementById('login-form').prepend(err);
  }
  err.textContent = msg;
  err.style.animation = 'none';
  requestAnimationFrame(() => { err.style.animation = ''; });
};
