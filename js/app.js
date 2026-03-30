/* ============================================
   History Hunt — App Logic
   ============================================ */

const CATEGORY_CONFIG = {
  'museum': { label: 'Museum', color: '#2f4f6e' },
  'command-centre': { label: 'Command Centre', color: '#8b4513' },
  'intelligence': { label: 'Intelligence', color: '#6b5b73' },
  'military-site': { label: 'Military Site', color: '#556b2f' },
  'bombing-site': { label: 'Bombing Site', color: '#a0522d' },
  'memorial': { label: 'Memorial', color: '#8b8b6b' },
};

let map;
let markers = [];
let allFeatures = [];
let activeFilter = 'all';
let activeCard = null;

// ---------- Initialise ----------
document.addEventListener('DOMContentLoaded', async () => {
  initMap();
  const data = await loadLocations();
  allFeatures = data.features;
  renderFilters();
  renderLocations(allFeatures);
  plotMarkers(allFeatures);
  initSidebarToggle();
});

// ---------- Map ----------
function initMap() {
  map = L.map('map', {
    center: [53.5, -2.5],
    zoom: 6,
    zoomControl: false,
    attributionControl: true,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);
}

// ---------- Data ----------
async function loadLocations() {
  const res = await fetch('data/locations.json');
  return res.json();
}

// ---------- Filters ----------
function renderFilters() {
  const container = document.getElementById('filters');
  container.innerHTML = '';

  const allBtn = createFilterBtn('all', 'All Sites');
  container.appendChild(allBtn);

  Object.entries(CATEGORY_CONFIG).forEach(([key, cfg]) => {
    container.appendChild(createFilterBtn(key, cfg.label));
  });
}

function createFilterBtn(key, label) {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (key === activeFilter ? ' active' : '');
  btn.textContent = label;
  btn.addEventListener('click', () => {
    activeFilter = key;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtered = key === 'all'
      ? allFeatures
      : allFeatures.filter(f => f.properties.category === key);

    renderLocations(filtered);
    plotMarkers(filtered);
    closeDetail();
  });
  return btn;
}

// ---------- Location List ----------
function renderLocations(features) {
  const list = document.getElementById('location-list');
  list.innerHTML = '';

  features.forEach((feature, idx) => {
    const p = feature.properties;
    const cat = CATEGORY_CONFIG[p.category] || {};

    const card = document.createElement('div');
    card.className = 'location-card';
    card.dataset.index = idx;
    card.innerHTML = `
      <h3>${p.name}</h3>
      <div class="meta">
        <span><span class="category-dot dot-${p.category}"></span> ${cat.label || p.category}</span>
        <span>${p.city}</span>
        <span>${p.year}</span>
      </div>
      <div class="description">${p.description}</div>
    `;

    card.addEventListener('click', () => {
      flyToFeature(feature);
      showDetail(feature);
      setActiveCard(card);
      if (window.innerWidth <= 860 && window._closeSidebar) {
        window._closeSidebar();
      }
    });

    list.appendChild(card);
  });

  // Update stats
  document.getElementById('stats-count').textContent = `${features.length} site${features.length !== 1 ? 's' : ''}`;
}

function setActiveCard(card) {
  if (activeCard) activeCard.classList.remove('active');
  card.classList.add('active');
  activeCard = card;
}

// ---------- Markers ----------
function plotMarkers(features) {
  // Clear existing
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  features.forEach(feature => {
    const p = feature.properties;
    const coords = feature.geometry.coordinates;
    const cat = CATEGORY_CONFIG[p.category] || {};

    const icon = L.divIcon({
      className: '',
      html: `<div class="circle-marker marker-${p.category}"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
      popupAnchor: [0, -8],
    });

    const marker = L.marker([coords[1], coords[0]], { icon })
      .addTo(map)
      .bindPopup(`
        <div class="popup-title">${p.name}</div>
        <div class="popup-city">${p.city} · ${p.year}</div>
        <span class="popup-link" onclick="showDetailByName('${p.name.replace(/'/g, "\\'")}')">View details</span>
      `);

    marker.on('click', () => {
      showDetail(feature);
      highlightCardByName(p.name);
    });

    markers.push(marker);
  });
}

// ---------- Detail Panel ----------
function showDetail(feature) {
  const p = feature.properties;
  const cat = CATEGORY_CONFIG[p.category] || {};
  const panel = document.getElementById('detail-panel');

  const imageHtml = p.image
    ? `<img class="detail-image" src="${p.image}" alt="${p.name}" onerror="this.outerHTML='<div class=\\'detail-image-placeholder\\'>No image available</div>'">`
    : `<div class="detail-image-placeholder">No image available</div>`;

  const websiteHtml = p.website
    ? `<a href="${p.website}" target="_blank" rel="noopener" class="visit-btn">Visit Website</a>`
    : '';

  panel.innerHTML = `
    <button class="close-btn" onclick="closeDetail()">✕</button>
    ${imageHtml}
    <div class="detail-content">
      <h2>${p.name}</h2>
      <div class="detail-meta">
        <span class="cat-tag">${cat.label || p.category}</span>
        <span>${p.city}</span>
        <span>${p.year}</span>
      </div>
      <p class="detail-description">${p.description}</p>
      ${websiteHtml}
    </div>
  `;

  panel.classList.add('visible');
}

function closeDetail() {
  document.getElementById('detail-panel').classList.remove('visible');
  if (activeCard) {
    activeCard.classList.remove('active');
    activeCard = null;
  }
}

function showDetailByName(name) {
  const feature = allFeatures.find(f => f.properties.name === name);
  if (feature) {
    showDetail(feature);
    highlightCardByName(name);
  }
}

// ---------- Map helpers ----------
function flyToFeature(feature) {
  const coords = feature.geometry.coordinates;
  map.flyTo([coords[1], coords[0]], 12, { duration: 0.8 });
}

function highlightCardByName(name) {
  const cards = document.querySelectorAll('.location-card');
  cards.forEach(card => {
    const title = card.querySelector('h3').textContent;
    if (title === name) {
      setActiveCard(card);
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

// ---------- Mobile sidebar toggle ----------
function initSidebarToggle() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const closeBtn = document.getElementById('sidebar-close');

  function openSidebar() {
    sidebar.classList.add('open');
    backdrop.classList.add('visible');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('visible');
  }

  toggle.addEventListener('click', openSidebar);
  closeBtn.addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  window._closeSidebar = closeSidebar;
}
