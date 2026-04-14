// ════════════════════════════════════════
// EMPLOI360 - MAIN JAVASCRIPT FILE
// ════════════════════════════════════════

// ────────────────────────────────────────
// INITIALIZATION
// ────────────────────────────────────────

let appInitialized = false;

document.addEventListener('DOMContentLoaded', function() {
  if (!appInitialized) {
    appInitialized = true;
    initializeApp();
  }
});

function initializeApp() {
  try {
    // Load saved preferences
    loadTheme();
    loadLanguage();
    loadSettings();
    
    // Initialize components
    initializeHeader();
    initializeSidebar();
    initializeThemeToggle();
    initializeScrollToTop();
    initializeSearch();
    initializeAnimations();
    
    // Add fade-in animation to page
    document.body.classList.add('page-enter');
  } catch (error) {
    console.error('Error initializing app:', error);
  }
}

// ────────────────────────────────────────
// THEME MANAGEMENT
// ────────────────────────────────────────

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);
}

function setTheme(theme) {
  const html = document.documentElement;
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    html.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
  updateThemeToggleIcon();
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function updateThemeToggleIcon() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  
  const currentTheme = document.documentElement.getAttribute('data-theme');
  toggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

// ────────────────────────────────────────
// LANGUAGE MANAGEMENT
// ────────────────────────────────────────

let currentLanguage = 'fr';

function loadLanguage() {
  const savedLanguage = localStorage.getItem('language') || 'fr';
  applyLanguage(savedLanguage);
}

function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  const html = document.documentElement;
  if (lang === 'ar') {
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    document.body.style.direction = 'rtl';
  } else {
    html.setAttribute('lang', 'fr');
    html.removeAttribute('dir');
    document.body.style.direction = 'ltr';
  }
}

function setLanguage(lang) {
  applyLanguage(lang);
  // No page reload - just apply the language changes
  // If you need to update text, you can do it here
}

function t(key) {
  return translations[currentLanguage]?.[key] || translations.fr[key] || key;
}

// ────────────────────────────────────────
// HEADER INITIALIZATION
// ────────────────────────────────────────

function initializeHeader() {
  const header = document.querySelector('header');
  if (!header) {
    createHeader();
  }
}

function createHeader() {
  const header = document.createElement('header');
  header.innerHTML = `
    <div class="header-container">
      <button class="hamburger-btn" id="hamburgerBtn">☰</button>
      <div class="logo">
        <span class="logo-text">Emploi</span>
        <span class="logo-number">360</span>
      </div>
      <div class="header-controls">
        <button class="theme-toggle" id="themeToggle">🌙</button>
      </div>
    </div>
  `;
  
  document.body.insertBefore(header, document.body.firstChild);
  
  // Add event listeners
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const themeToggle = document.getElementById('themeToggle');
  
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar);
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

// ────────────────────────────────────────
// SIDEBAR MANAGEMENT
// ────────────────────────────────────────

function initializeSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) {
    createSidebar();
  }
}

function createSidebar() {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.innerHTML = `
    <button class="sidebar-close" id="sidebarClose">✕</button>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">Secteur Public</h3>
      <ul class="sidebar-menu">
        <li><a href="pages/secteur-public.html">Concours</a></li>
        <li><a href="pages/emplois-superieurs.html">Emplois Supérieurs</a></li>
        <li><a href="pages/postes-responsabilite.html">Postes de Responsabilité</a></li>
        <li><a href="pages/salaires.html">Salaires 2026</a></li>
        <li><a href="pages/calendrier.html">Calendrier 2026</a></li>
      </ul>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">Secteur Privé</h3>
      <ul class="sidebar-menu">
        <li><a href="pages/secteur-prive.html">Offres d'Emploi</a></li>
      </ul>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">Informations</h3>
      <ul class="sidebar-menu">
        <li><a href="pages/a-propos.html">Qui sommes-nous</a></li>
        <li><a href="pages/contact.html">Contact</a></li>
        <li><a href="pages/faq.html">FAQ</a></li>
        <li><a href="pages/confidentialite.html">Confidentialité</a></li>
      </ul>
    </div>
    
    <div class="settings-section">
      <h3 class="sidebar-title">Paramètres</h3>
      
      <div class="setting-item">
        <label class="setting-label">Langue</label>
        <div class="toggle-group">
          <button class="toggle-btn ${currentLanguage === 'fr' ? 'active' : ''}" onclick="setLanguage('fr')">Français</button>
          <button class="toggle-btn ${currentLanguage === 'ar' ? 'active' : ''}" onclick="setLanguage('ar')">العربية</button>
        </div>
      </div>
      
      <div class="setting-item">
        <label class="setting-label">Taille du texte</label>
        <div class="toggle-group">
          <button class="toggle-btn" onclick="setFontSize('small')">Petit</button>
          <button class="toggle-btn active" onclick="setFontSize('medium')">Moyen</button>
          <button class="toggle-btn" onclick="setFontSize('large')">Grand</button>
        </div>
      </div>
      
      <div class="setting-item">
        <label class="setting-label">Région préférée</label>
        <select class="setting-select" id="regionSelect" onchange="setPreferredRegion(this.value)">
          <option value="">Toutes régions</option>
          ${regions ? regions.map(region => `<option value="${region}">${region}</option>`).join('') : ''}
        </select>
      </div>
      
      <div class="setting-item">
        <label class="setting-label">Affichage salaires</label>
        <div class="toggle-group">
          <button class="toggle-btn" onclick="setSalaryDisplay('net')">Net</button>
          <button class="toggle-btn active" onclick="setSalaryDisplay('both')">Les deux</button>
          <button class="toggle-btn" onclick="setSalaryDisplay('gross')">Brut</button>
        </div>
      </div>
      
      <div class="setting-item">
        <label class="setting-label">Notifications</label>
        <div class="toggle-group">
          <button class="toggle-btn active" onclick="setNotifications('enabled')">Activées</button>
          <button class="toggle-btn" onclick="setNotifications('disabled')">Désactivées</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(sidebar);
  
  // Add event listeners
  const sidebarClose = document.getElementById('sidebarClose');
  if (sidebarClose) {
    sidebarClose.addEventListener('click', closeSidebar);
  }
  
  document.addEventListener('click', function(event) {
    const sidebar = document.querySelector('.sidebar');
    const hamburger = document.querySelector('.hamburger-btn');
    if (sidebar && hamburger && !sidebar.contains(event.target) && !hamburger.contains(event.target) && sidebar.classList.contains('active')) {
      closeSidebar();
    }
  });
}

function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.toggle('active');
  }
}

function closeSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.remove('active');
  }
}

// ────────────────────────────────────────
// SETTINGS MANAGEMENT
// ────────────────────────────────────────

function loadSettings() {
  const fontSize = localStorage.getItem('fontSize') || 'medium';
  const salaryDisplay = localStorage.getItem('salaryDisplay') || 'both';
  const preferredRegion = localStorage.getItem('preferredRegion') || '';
  const notifications = localStorage.getItem('notifications') || 'enabled';
  
  setFontSize(fontSize);
  setSalaryDisplay(salaryDisplay);
  setPreferredRegion(preferredRegion);
  setNotifications(notifications);
}

function setFontSize(size) {
  const multipliers = {
    small: 0.85,
    medium: 1,
    large: 1.15
  };
  
  document.documentElement.style.setProperty('--font-multiplier', multipliers[size] || 1);
  localStorage.setItem('fontSize', size);
}

function setSalaryDisplay(type) {
  localStorage.setItem('salaryDisplay', type);
}

function setPreferredRegion(region) {
  localStorage.setItem('preferredRegion', region);
  const regionSelect = document.getElementById('regionSelect');
  if (regionSelect) {
    regionSelect.value = region;
  }
}

function setNotifications(status) {
  localStorage.setItem('notifications', status);
}

// ────────────────────────────────────────
// THEME TOGGLE
// ────────────────────────────────────────

function initializeThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', toggleTheme);
  }
}

// ────────────────────────────────────────
// SCROLL TO TOP
// ────────────────────────────────────────

function initializeScrollToTop() {
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.innerHTML = '↑';
  scrollBtn.id = 'scrollToTop';
  document.body.appendChild(scrollBtn);
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add('show');
    } else {
      scrollBtn.classList.remove('show');
    }
  });
  
  scrollBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ────────────────────────────────────────
// SEARCH INITIALIZATION
// ────────────────────────────────────────

function initializeSearch() {
  // Search functionality can be added here
}

// ────────────────────────────────────────
// ANIMATIONS INITIALIZATION
// ────────────────────────────────────────

function initializeAnimations() {
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.card, .stagger-item').forEach(el => {
    observer.observe(el);
  });
}

// ────────────────────────────────────────
// UTILITY FUNCTIONS
// ────────────────────────────────────────

function daysUntil(dateString) {
  const deadline = new Date(dateString);
  const today = new Date();
  const timeDiff = deadline - today;
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
  return daysDiff;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getUrgencyColor(daysLeft) {
  if (daysLeft <= 3) return 'danger';
  if (daysLeft <= 7) return 'warning';
  return 'success';
}

function getUrgencyPercentage(daysLeft) {
  if (daysLeft <= 0) return 100;
  if (daysLeft >= 30) return 0;
  return (30 - daysLeft) / 30 * 100;
}

function isBadgeNew(dateString) {
  const postedDate = new Date(dateString);
  const today = new Date();
  const daysDiff = Math.floor((today - postedDate) / (1000 * 3600 * 24));
  return daysDiff <= 7;
}

function isBadgeTrending(views) {
  return views > 500;
}

// ────────────────────────────────────────
// FAVORITES MANAGEMENT
// ────────────────────────────────────────

function saveFavorite(id, type) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
  if (!favorites[type]) {
    favorites[type] = [];
  }
  if (!favorites[type].includes(id)) {
    favorites[type].push(id);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function removeFavorite(id, type) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
  if (favorites[type]) {
    favorites[type] = favorites[type].filter(fav => fav !== id);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function isFavorite(id, type) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
  return favorites[type] && favorites[type].includes(id);
}

function getFavorites(type) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
  return favorites[type] || [];
}

// ────────────────────────────────────────
// NOTIFICATIONS
// ────────────────────────────────────────

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background-color: var(--color-${type === 'error' ? 'danger' : 'success'});
    color: white;
    border-radius: var(--radius-md);
    z-index: 1000;
    animation: slideInRight 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ────────────────────────────────────────
// CLIPBOARD FUNCTIONS
// ────────────────────────────────────────

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('Copié au presse-papiers');
  }).catch(() => {
    showNotification('Erreur lors de la copie', 'error');
  });
}

// ────────────────────────────────────────
// SHARE FUNCTIONS
// ────────────────────────────────────────

function shareWhatsApp(text, url) {
  const message = `${text}\n${url}`;
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
}

function shareFacebook(url) {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
}

// ────────────────────────────────────────
// PRINT & PDF
// ────────────────────────────────────────

function printPage() {
  window.print();
}

function downloadPDF(filename) {
  printPage();
}

// ────────────────────────────────────────
// URL PARAMETERS
// ────────────────────────────────────────

function getUrlParameter(name) {
  const url = new URL(window.location);
  return url.searchParams.get(name);
}

function setUrlParameter(name, value) {
  const url = new URL(window.location);
  url.searchParams.set(name, value);
  window.history.replaceState({}, '', url);
}

// ────────────────────────────────────────
// FILTERS & SEARCH
// ────────────────────────────────────────

function filterConcours(filters) {
  let results = publicConcours || [];
  
  if (filters.scale) {
    results = results.filter(c => c.scale == filters.scale);
  }
  
  if (filters.region && filters.region !== 'Toutes régions') {
    results = results.filter(c => c.region === filters.region);
  }
  
  if (filters.ministry) {
    results = results.filter(c => c.ministry.toLowerCase().includes(filters.ministry.toLowerCase()));
  }
  
  if (filters.search) {
    results = results.filter(c => c.title.toLowerCase().includes(filters.search.toLowerCase()));
  }
  
  return results;
}

function filterPrivateOffers(filters) {
  let results = privateOffers || [];
  
  if (filters.sector) {
    results = results.filter(o => o.sector === filters.sector);
  }
  
  if (filters.region && filters.region !== 'Toutes régions') {
    results = results.filter(o => o.region === filters.region);
  }
  
  if (filters.contractType) {
    results = results.filter(o => o.contractType === filters.contractType);
  }
  
  if (filters.experience) {
    results = results.filter(o => o.experience === filters.experience);
  }
  
  if (filters.search) {
    results = results.filter(o => o.title.toLowerCase().includes(filters.search.toLowerCase()));
  }
  
  return results;
}
