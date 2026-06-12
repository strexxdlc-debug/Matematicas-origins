// nav.js - Shared navigation injector
const NAV_ITEMS = [
  { href: 'index.html',       icon: '🏠', label: 'Inicio'          },
  { href: 'bigbang.html',     icon: '💥', label: 'Big Bang'        },
  { href: 'oparin.html',      icon: '🧪', label: 'Caldo de Oparin' },
  { href: 'miller.html',      icon: '⚗️', label: 'Miller & Urey'   },
  { href: 'creacionismo.html',icon: '✝️', label: 'Creacionismo'    },
  { href: 'matematicas.html', icon: '🧬', label: 'Matemáticas & ADN'},
];

function buildNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';

  const html = `
    <nav class="navbar" id="navbar">
      <a href="index.html" class="navbar-brand">
        <div class="brand-icon">🌌</div>
        <div>
          <div class="brand-text">Origen de la Vida</div>
          <div class="brand-sub">Biología & Cosmología</div>
        </div>
      </a>

      <ul class="navbar-links" id="navLinks">
        ${NAV_ITEMS.map(item => `
          <li>
            <a href="${item.href}" class="${page === item.href ? 'active' : ''}">
              <span class="nav-icon">${item.icon}</span>
              ${item.label}
            </a>
          </li>
        `).join('')}
      </ul>

      <div class="navbar-cta">
        <a href="matematicas.html">
          <span>🧬</span> Genoma Humano
        </a>
      </div>

      <div class="hamburger" id="hamburger" onclick="toggleNav()" aria-label="Menú">
        <span></span><span></span><span></span>
      </div>
    </nav>
  `;

  document.body.insertAdjacentHTML('afterbegin', html);
}

function toggleNav() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close nav on link click (mobile)
document.addEventListener('click', e => {
  if (e.target.closest('.navbar-links a')) {
    document.getElementById('navLinks')?.classList.remove('open');
  }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar');
  if (nb) nb.style.background = window.scrollY > 40
    ? 'rgba(3,5,8,0.97)'
    : 'rgba(3,5,8,0.85)';
});

buildNav();
