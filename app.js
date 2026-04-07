// Datos de prueba (Mocks)
const MOCK_DATA = {
  socios: [
    { id: 142, nombre: 'Juan Pérez', estado: 'Al día', pagado: true },
    { id: 143, nombre: 'Ana Gómez', estado: 'Pendiente', pagado: false },
    { id: 144, nombre: 'Carlos Silva', estado: 'Al día', pagado: true },
  ],
  feed: [
    {
      id: 1,
      autor: 'Directiva Green Roots',
      fecha: 'Hace 2 horas',
      contenido: '¡Hola socios! Les recordamos que este viernes tendremos una charla interna sobre técnicas de poda LST y defoliación avanzada impartida por el agrónomo del club.',
      imagen: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      likes: 12,
      comentarios: 3
    },
    {
      id: 2,
      autor: 'Directiva Green Roots',
      fecha: 'Ayer',
      contenido: 'Aviso administrativo: Ya están cargadas las cuotas del presente mes. Recuerden que estar al día es necesario para retirar.',
      imagen: null,
      likes: 4,
      comentarios: 0
    }
  ]
};

// Router básico
function handleRouting() {
  const hash = window.location.hash || '#landing';
  
  // Ocultar todas las vistas
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });

  // Mostrar la vista que corresponde
  let activeViewId = 'view-landing';
  if (hash === '#admin') activeViewId = 'view-admin';
  if (hash === '#socio') activeViewId = 'view-socio';
  
  document.getElementById(activeViewId).classList.add('active');
}

// Renderizado de Mocks en el panel admin
function renderAdminMocks() {
  const tbody = document.getElementById('tabla-socios-admin');
  tbody.innerHTML = '';
  
  MOCK_DATA.socios.forEach(socio => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--border-color)';
    tr.innerHTML = `
      <td style="padding: 16px 0;"><strong>${socio.nombre}</strong><br><small class="text-muted">#${socio.id}</small></td>
      <td style="padding: 16px 0;">
        <span class="badge ${socio.pagado ? 'badge-success' : 'badge-danger'}">${socio.estado}</span>
      </td>
      <td style="padding: 16px 0;">
        ${!socio.pagado ? '<button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.8rem" onclick="alert(\'Pago registrado\')">Registrar Pago</button>' : '<span style="color:var(--text-muted); font-size:0.8rem">Sin deudas</span>'}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Renderizado de Mocks en el Feed de la App del Socio
function renderSocioMocks() {
  const feedContainer = document.getElementById('feed-container');
  feedContainer.innerHTML = '';

  MOCK_DATA.feed.forEach(post => {
    let imgHTML = '';
    if (post.imagen) {
      imgHTML = `<img src="${post.imagen}" alt="Post imagen" class="post-image">`;
    }

    const postHTML = `
      <div class="post-card">
        <div class="post-header">
           <div class="club-avatar">GR</div>
           <div>
              <div style="font-weight: 600; font-size: 0.95rem;">${post.autor}</div>
              <div style="color: var(--text-muted); font-size: 0.8rem;">${post.fecha}</div>
           </div>
        </div>
        ${imgHTML}
        <div class="post-content pt-3">
          <p style="${imgHTML ? 'margin-top: 12px;' : ''}">${post.contenido}</p>
        </div>
        <div class="post-actions">
           <span style="color:var(--text-muted); cursor:pointer;" onclick="this.style.color='var(--primary)'; this.innerHTML='<i class=\\'fa-solid fa-heart\\'></i> ${post.likes + 1}'">
              <i class="fa-regular fa-heart"></i> ${post.likes}
           </span>
           <span style="color:var(--text-muted); cursor:pointer;" onclick="alert('Funcionalidad de comentarios')">
              <i class="fa-regular fa-comment"></i> ${post.comentarios}
           </span>
        </div>
      </div>
    `;

    feedContainer.innerHTML += postHTML;
  });
}

// Inicialización
window.addEventListener('hashchange', handleRouting);
document.addEventListener('DOMContentLoaded', () => {
    handleRouting();
    renderAdminMocks();
    renderSocioMocks();
});
