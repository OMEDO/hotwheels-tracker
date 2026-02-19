const API = 'http://localhost:3000/api/hotwheels';

let currentEstado = '';
let deleteId = null;
let searchTimer = null;

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  loadCards();
  bindEvents();
});

function bindEvents() {
  document.getElementById('btn-add').addEventListener('click', openCreateModal);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('btn-cancel').addEventListener('click', closeModal);
  document.getElementById('confirm-close').addEventListener('click', closeConfirm);
  document.getElementById('confirm-cancel').addEventListener('click', closeConfirm);
  document.getElementById('confirm-ok').addEventListener('click', confirmDelete);
  document.getElementById('form').addEventListener('submit', handleSubmit);

  document.getElementById('search').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => loadCards(), 350);
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentEstado = btn.dataset.estado;
      loadCards();
    });
  });

  // Close modal on overlay click
  document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.getElementById('confirm-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeConfirm();
  });
}

// ─── DATA ──────────────────────────────────────────────────────────────────────
async function loadStats() {
  try {
    const res = await fetch(`${API}/stats`);
    const data = await res.json();
    document.getElementById('stat-total').textContent = data.total;
    document.getElementById('stat-tengo').textContent = data.tengo;
    document.getElementById('stat-buscando').textContent = data.buscando;
    document.getElementById('stat-vendido').textContent = data.vendido;
    document.getElementById('stat-valor').textContent = `$${Number(data.valorTotal).toFixed(2)}`;
  } catch {
    // silently fail on stats
  }
}

async function loadCards() {
  const grid = document.getElementById('cards-grid');
  const search = document.getElementById('search').value.trim();

  grid.innerHTML = '<div class="loading">Cargando colección...</div>';

  try {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (currentEstado) params.set('estado', currentEstado);

    const res = await fetch(`${API}?${params}`);
    if (!res.ok) throw new Error('Error al cargar');
    const items = await res.json();

    grid.innerHTML = '';

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">🏎️</span>
          <p>${search || currentEstado ? 'No se encontraron resultados.' : '¡Agrega tu primer Hot Wheel!'}</p>
        </div>`;
      return;
    }

    items.forEach((item) => grid.appendChild(createCard(item)));
  } catch (err) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">⚠️</span>
        <p>Error al conectar con el servidor. ¿Está corriendo el backend?</p>
      </div>`;
  }
}

// ─── CARD ──────────────────────────────────────────────────────────────────────
function createCard(item) {
  const card = document.createElement('div');
  card.className = 'card';

  const imageHTML = item.imagen
    ? `<div class="card-image"><img src="${escHtml(item.imagen)}" alt="${escHtml(item.nombre)}" onerror="this.parentElement.innerHTML='🚗'" /></div>`
    : `<div class="card-image-placeholder">🚗</div>`;

  const notasHTML = item.notas
    ? `<p class="card-notas">${escHtml(item.notas)}</p>`
    : '';

  card.innerHTML = `
    ${imageHTML}
    <div class="card-body">
      <div class="card-header">
        <div class="card-name">${escHtml(item.nombre)}</div>
        <span class="badge badge-${item.estado}">${estadoLabel(item.estado)}</span>
      </div>
      <div class="card-serie">${escHtml(item.serie)}</div>
      <div class="card-meta">
        <span class="card-meta-item">📅 <span>${item.anio}</span></span>
        <span class="card-meta-item">🎨 <span>${escHtml(item.color)}</span></span>
      </div>
      <div class="card-price">$${Number(item.precio).toFixed(2)}</div>
      ${notasHTML}
      <div class="card-actions">
        <button class="card-btn edit">Editar</button>
        <button class="card-btn delete">Eliminar</button>
      </div>
    </div>`;

  card.querySelector('.edit').addEventListener('click', () => openEditModal(item));
  card.querySelector('.delete').addEventListener('click', () => askDelete(item.id));

  return card;
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function openCreateModal() {
  document.getElementById('modal-title').textContent = 'Agregar Hot Wheel';
  document.getElementById('form').reset();
  document.getElementById('field-id').value = '';
  document.getElementById('modal').hidden = false;
}

function openEditModal(item) {
  document.getElementById('modal-title').textContent = 'Editar Hot Wheel';
  document.getElementById('field-id').value = item.id;
  document.getElementById('field-nombre').value = item.nombre;
  document.getElementById('field-serie').value = item.serie;
  document.getElementById('field-anio').value = item.anio;
  document.getElementById('field-color').value = item.color;
  document.getElementById('field-precio').value = item.precio;
  document.getElementById('field-estado').value = item.estado;
  document.getElementById('field-imagen').value = item.imagen ?? '';
  document.getElementById('field-notas').value = item.notas ?? '';
  document.getElementById('modal').hidden = false;
}

function closeModal() {
  document.getElementById('modal').hidden = true;
}

// ─── FORM SUBMIT ──────────────────────────────────────────────────────────────
async function handleSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('field-id').value;
  const payload = {
    nombre: document.getElementById('field-nombre').value.trim(),
    serie: document.getElementById('field-serie').value.trim(),
    anio: parseInt(document.getElementById('field-anio').value),
    color: document.getElementById('field-color').value.trim(),
    precio: parseFloat(document.getElementById('field-precio').value),
    estado: document.getElementById('field-estado').value,
    imagen: document.getElementById('field-imagen').value.trim() || undefined,
    notas: document.getElementById('field-notas').value.trim() || undefined,
  };

  if (!payload.nombre || !payload.serie || !payload.anio || !payload.color || isNaN(payload.precio)) {
    toast('Completa todos los campos requeridos.', true);
    return;
  }

  const btn = document.getElementById('btn-submit');
  btn.disabled = true;
  btn.textContent = 'Guardando...';

  try {
    const url = id ? `${API}/${id}` : API;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Error al guardar');

    closeModal();
    toast(id ? 'Hot Wheel actualizado.' : 'Hot Wheel agregado.');
    loadCards();
    loadStats();
  } catch {
    toast('Error al guardar. Intenta de nuevo.', true);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar';
  }
}

// ─── DELETE ───────────────────────────────────────────────────────────────────
function askDelete(id) {
  deleteId = id;
  document.getElementById('confirm-modal').hidden = false;
}

function closeConfirm() {
  deleteId = null;
  document.getElementById('confirm-modal').hidden = true;
}

async function confirmDelete() {
  if (!deleteId) return;
  try {
    await fetch(`${API}/${deleteId}`, { method: 'DELETE' });
    toast('Hot Wheel eliminado.');
    loadCards();
    loadStats();
  } catch {
    toast('Error al eliminar.', true);
  } finally {
    closeConfirm();
  }
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function estadoLabel(e) {
  return { TENGO: 'Tengo', BUSCANDO: 'Buscando', VENDIDO: 'Vendido' }[e] ?? e;
}

function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toast(msg, isError = false) {
  const t = document.createElement('div');
  t.className = `toast${isError ? ' error' : ''}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}
