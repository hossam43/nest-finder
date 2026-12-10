// =============================================
// NESTFINDER — data.js
// Mock property data (replace with API calls)
// =============================================

const PROPERTIES = [
  {
    id: 1,
    title: "Bright Modern Apartment in Downtown Cairo",
    type: "Apartment",
    city: "Cairo",
    district: "Downtown",
    address: "12 Tahrir Square, Downtown Cairo",
    lat: 30.0444,
    lng: 31.2357,
    price: 85,
    priceMonth: 1800,
    bedrooms: 2,
    bathrooms: 1,
    sqm: 75,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Kitchen", "Washing Machine"],
    description: "A stunning modern apartment with panoramic city views, located steps from Tahrir Square. Fully furnished with high-speed WiFi, smart TV, and a fully equipped kitchen.",
    owner: { name: "Ahmed Hassan", superhost: true },
    badge: "featured",
    featured: true,
  },
  {
    id: 2,
    title: "Luxury Villa with Private Pool",
    type: "Villa",
    city: "Cairo",
    district: "New Cairo",
    address: "5th Settlement, New Cairo",
    lat: 30.0131,
    lng: 31.4717,
    price: 320,
    priceMonth: 5500,
    bedrooms: 5,
    bathrooms: 4,
    sqm: 480,
    rating: 4.9,
    reviews: 87,
    image: "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=800&q=80",
    ],
    amenities: ["WiFi", "Pool", "Parking", "AC", "Gym", "Kitchen"],
    description: "An extraordinary private villa in the heart of New Cairo with a stunning pool, lush gardens, and world-class amenities. Perfect for families or long-term executive stays.",
    owner: { name: "Laila Mansour", superhost: true },
    badge: "new",
    featured: false,
  },
  {
    id: 3,
    title: "Cozy Studio Near Cairo University",
    type: "Studio",
    city: "Cairo",
    district: "Giza",
    address: "Al-Orman, Giza",
    lat: 30.0131,
    lng: 31.2089,
    price: 45,
    priceMonth: 750,
    bedrooms: 1,
    bathrooms: 1,
    sqm: 35,
    rating: 4.5,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Kitchen"],
    description: "Minimalist and clean studio apartment perfect for students and solo travelers. Just 5 minutes from Cairo University and close to all public transit.",
    owner: { name: "Omar El-Sayed", superhost: false },
    badge: null,
    featured: false,
  },
  {
    id: 4,
    title: "Sea View Penthouse in Alexandria",
    type: "Penthouse",
    city: "Alexandria",
    district: "Corniche",
    address: "El Corniche Road, Alexandria",
    lat: 31.2001,
    lng: 29.9187,
    price: 195,
    priceMonth: 3200,
    bedrooms: 3,
    bathrooms: 2,
    sqm: 210,
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Parking", "Kitchen"],
    description: "Breathtaking penthouse perched above the Mediterranean, offering unobstructed 270-degree sea views. Fully air-conditioned with a private terrace, jacuzzi, and premium furnishings.",
    owner: { name: "Mona Khalil", superhost: true },
    badge: "featured",
    featured: true,
  },
  {
    id: 5,
    title: "Charming Cabin in Ain Sokhna",
    type: "Cabin",
    city: "Ain Sokhna",
    district: "Mountain View",
    address: "Mountain View Resort, Ain Sokhna",
    lat: 29.5927,
    lng: 32.3444,
    price: 110,
    priceMonth: 1900,
    bedrooms: 2,
    bathrooms: 1,
    sqm: 90,
    rating: 4.6,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80",
    ],
    amenities: ["WiFi", "Pool", "AC", "Kitchen", "Parking"],
    description: "Escape to this cozy mountain cabin steps from the Red Sea. Surrounded by nature with private beach access, a sparkling pool, and stunning views of the Suez Gulf.",
    owner: { name: "Youssef Nasser", superhost: false },
    badge: "new",
    featured: false,
  },
  {
    id: 6,
    title: "Nasr City Executive Apartment",
    type: "Apartment",
    city: "Cairo",
    district: "Nasr City",
    address: "Abbas El-Akkad Street, Nasr City",
    lat: 30.0626,
    lng: 31.3342,
    price: 65,
    priceMonth: 1100,
    bedrooms: 3,
    bathrooms: 2,
    sqm: 130,
    rating: 4.4,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Parking", "Kitchen", "Gym"],
    description: "Spacious executive apartment in the heart of Nasr City with easy access to metro, shopping malls, and the business district. Ideal for corporate tenants.",
    owner: { name: "Hend Ibrahim", superhost: false },
    badge: null,
    featured: false,
  },
  {
    id: 7,
    title: "Zamalek Garden Apartment",
    type: "Apartment",
    city: "Cairo",
    district: "Zamalek",
    address: "26 July Street, Zamalek",
    lat: 30.0626,
    lng: 31.2186,
    price: 120,
    priceMonth: 2200,
    bedrooms: 2,
    bathrooms: 2,
    sqm: 110,
    rating: 4.9,
    reviews: 99,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Kitchen", "Gym"],
    description: "A graceful apartment on Zamalek Island with Nile-adjacent garden views. Period architecture meets contemporary design — an intimate and luxurious city retreat.",
    owner: { name: "Sara Mostafa", superhost: true },
    badge: "featured",
    featured: true,
  },
  {
    id: 8,
    title: "Sharm El Sheikh Beach Bungalow",
    type: "Villa",
    city: "Sharm El Sheikh",
    district: "Naama Bay",
    address: "Naama Bay Road, Sharm El Sheikh",
    lat: 27.9158,
    lng: 34.3300,
    price: 155,
    priceMonth: 2700,
    bedrooms: 3,
    bathrooms: 2,
    sqm: 140,
    rating: 4.7,
    reviews: 63,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    ],
    amenities: ["WiFi", "Pool", "AC", "Parking", "Kitchen"],
    description: "Directly on the shores of Naama Bay — wake up to turquoise waters and world-class coral reefs. Fully equipped beachfront bungalow with private pool and outdoor dining.",
    owner: { name: "Rania Fouad", superhost: true },
    badge: null,
    featured: false,
  },
  {
    id: 9,
    title: "Heliopolis Heritage Flat",
    type: "Apartment",
    city: "Cairo",
    district: "Heliopolis",
    address: "Baghdad Street, Heliopolis",
    lat: 30.0922,
    lng: 31.3220,
    price: 70,
    priceMonth: 1250,
    bedrooms: 2,
    bathrooms: 1,
    sqm: 95,
    rating: 4.3,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Kitchen"],
    description: "Beautiful heritage apartment in the leafy Heliopolis district, featuring original wood floors, high ceilings, and a charming balcony overlooking tree-lined streets.",
    owner: { name: "Karim Badr", superhost: false },
    badge: null,
    featured: false,
  },
  {
    id: 10,
    title: "Smart Studio in Maadi",
    type: "Studio",
    city: "Cairo",
    district: "Maadi",
    address: "Road 9, Maadi",
    lat: 29.9602,
    lng: 31.2569,
    price: 55,
    priceMonth: 900,
    bedrooms: 1,
    bathrooms: 1,
    sqm: 42,
    rating: 4.6,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Kitchen", "Gym"],
    description: "A sleek and smart studio in the beloved expat neighbourhood of Maadi, close to metro, international schools, and Cairo's best cafes. Ideal for young professionals.",
    owner: { name: "Dina Wahba", superhost: true },
    badge: "new",
    featured: false,
  },
  {
    id: 11,
    title: "El Gouna Lagoon Villa",
    type: "Villa",
    city: "El Gouna",
    district: "Abu Tig Marina",
    address: "Abu Tig Marina, El Gouna",
    lat: 27.3893,
    lng: 33.6758,
    price: 280,
    priceMonth: 4800,
    bedrooms: 4,
    bathrooms: 3,
    sqm: 320,
    rating: 4.9,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    ],
    amenities: ["WiFi", "Pool", "Parking", "AC", "Kitchen", "Gym"],
    description: "Stunning lagoon-front villa in El Gouna's exclusive marina district. Direct water access with a private boat dock, designer interiors, and all amenities of a 5-star resort.",
    owner: { name: "Tarek El-Masry", superhost: true },
    badge: "featured",
    featured: true,
  },
  {
    id: 12,
    title: "Mohandessin Classic Apartment",
    type: "Apartment",
    city: "Cairo",
    district: "Mohandessin",
    address: "Gamaet El-Dowal, Mohandessin",
    lat: 30.0610,
    lng: 31.1996,
    price: 78,
    priceMonth: 1350,
    bedrooms: 3,
    bathrooms: 2,
    sqm: 120,
    rating: 4.2,
    reviews: 211,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    ],
    amenities: ["WiFi", "AC", "Parking", "Kitchen"],
    description: "Classic apartment in the vibrant Mohandessin district with easy access to restaurants, cafes, and shopping. Spacious rooms, modern kitchen, and secure building.",
    owner: { name: "Nadia Saleh", superhost: false },
    badge: null,
    featured: false,
  },
];

// Export for module use if needed
if (typeof window !== 'undefined') {
  window.PROPERTIES = PROPERTIES;
}
// =============================================
// NESTFINDER — app.js
// Full application logic
// =============================================

'use strict';

// ===== STATE =====
const state = {
  all: [...PROPERTIES],
  filtered: [...PROPERTIES],
  visible: [],
  saved: JSON.parse(localStorage.getItem('nestfinder_saved') || '[]'),
  recentlyViewed: JSON.parse(localStorage.getItem('nestfinder_recent') || '[]'),
  filters: {
    city: '',
    type: 'all',
    priceMin: 0,
    priceMax: 2000,
    beds: 0,
    baths: 0,
    rating: 0,
    amenities: [],
    bounds: null, // L.LatLngBounds when "Search this area" is active
  },
  sort: 'recommended',
  page: 0,
  perPage: 6,
  view: 'split', // split | map | list
  activeCardId: null,
  modalMapInstance: null,
};

// ===== DOM ELEMENTS =====
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

const els = {
  navbar: $('navbar'),
  navSearchBtn: $('navSearchBtn'),
  navCityInput: $('navCityInput'),
  heroSearchBtn: $('heroSearchBtn'),
  heroCityInput: $('heroCity'),
  cardsGrid: $('cardsGrid'),
  resultCount: $('resultCount'),
  activeLocationLabel: $('activeLocationLabel'),
  loadMoreBtn: $('loadMoreBtn'),
  loadMoreWrap: $('loadMoreWrap'),
  emptyState: $('emptyState'),
  filterToggleBtn: $('filterToggleBtn'),
  filterSidebar: $('filterSidebar'),
  sidebarClose: $('sidebarClose'),
  applyFiltersBtn: $('applyFiltersBtn'),
  resetFiltersBtn: $('resetFiltersBtn'),
  clearFiltersEmpty: $('clearFiltersEmpty'),
  filterBadge: $('filterBadge'),
  priceRangeMin: $('priceRangeMin'),
  priceRangeMax: $('priceRangeMax'),
  priceMin: $('priceMin'),
  priceMax: $('priceMax'),
  bedFilter: $('bedFilter'),
  bathFilter: $('bathFilter'),
  sortSelect: $('sortSelect'),
  propertyModal: $('propertyModal'),
  modalClose: $('modalClose'),
  toast: $('toast'),
  toastMsg: $('toastMsg'),
  savedBtn: $('savedBtn'),
  savedCount: $('savedCount'),
  savedDrawer: $('savedDrawer'),
  closeDrawerBtn: $('closeDrawerBtn'),
  drawerBackdrop: $('drawerBackdrop'),
  savedList: $('savedList'),
  savedEmpty: $('savedEmpty'),
  splitViewBtn: $('splitViewBtn'),
  listViewBtn: $('listViewBtn'),
  mapViewBtn: $('mapViewBtn'),
  appLayout: $('appLayout'),
  mapPanel: $('mapPanel'),
  listingsPanel: $('listingsPanel'),
  recentlyViewed: $('recentlyViewed'),
  recentlyViewedList: $('recentlyViewedList'),
  modalSaveBtn: $('modalSaveBtn'),
  modalHeartIcon: $('modalHeartIcon'),
  modalSaveText: $('modalSaveText'),
  shareBtn: $('shareBtn'),
  bookingCheckin: $('bookingCheckin'),
  bookingCheckout: $('bookingCheckout'),
};

// ===== ICONS INIT =====
const initIcons = () => {
  if (window.lucide) window.lucide.createIcons();
};

// ===== MAP =====
let map;
let mapMarkers = [];

const initMap = () => {
  map = L.map('map', {
    center: [30.0444, 31.2357],
    zoom: 11,
    zoomControl: false,
  });

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // Dark tile layer — Stadia Alidade Smooth Dark
  L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a>, &copy; <a href="https://openstreetmap.org">OpenStreetMap</a>',
    maxZoom: 20,
  }).addTo(map);

  // Fallback: if Stadia fails, fall back to OSM
  map.on('tileerror', () => {
    if (!map._osmFallback) {
      map._osmFallback = true;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors', maxZoom: 19,
      }).addTo(map);
    }
  });

  // FIX: force Leaflet to recalculate container size after layout renders
  setTimeout(() => map.invalidateSize(), 400);
};

const renderMapMarkers = () => {
  // Clear existing
  mapMarkers.forEach(m => map.removeLayer(m));
  mapMarkers = [];

  state.filtered.forEach(property => {
    const icon = L.divIcon({
      className: '',
      html: `<div class="map-pin-bubble" data-id="${property.id}">$${property.price}</div>`,
      iconSize: [null, null],
      iconAnchor: [0, 0],
    });

    const marker = L.marker([property.lat, property.lng], { icon })
      .addTo(map)
      .bindPopup(createPopupHTML(property), { maxWidth: 240, className: 'nest-popup' });

    marker.on('click', () => {
      // Highlight card
      highlightCard(property.id);
    });

    mapMarkers.push(marker);
  });
};

const createPopupHTML = (p) => `
  <div class="map-popup">
    <img class="map-popup-img" src="${p.image}" alt="${p.title}" loading="lazy" />
    <div class="map-popup-body">
      <div class="map-popup-title">${p.title}</div>
      <div class="map-popup-price">$${p.price}<span> / night</span></div>
      <div class="map-popup-meta">
        <span>🛏 ${p.bedrooms}</span>
        <span>🚿 ${p.bathrooms}</span>
        <span>⭐ ${p.rating}</span>
      </div>
    </div>
  </div>
`;

const highlightCard = (id) => {
  state.activeCardId = id;
  $$('.property-card').forEach(card => {
    card.classList.toggle('highlighted', card.dataset.id === String(id));
  });
  // Scroll card into view
  const card = document.querySelector(`.property-card[data-id="${id}"]`);
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

// Center map on filtered results
const fitMapToResults = () => {
  if (!map || state.filtered.length === 0) return;
  const bounds = L.latLngBounds(state.filtered.map(p => [p.lat, p.lng]));
  map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
};

// ===== SEARCH THIS AREA =====
// After the user pans or zooms the map, offer to filter listings
// to the visible map extent (bounding-box query on lat/lng).
const initAreaSearch = () => {
  const btn = $('searchAreaBtn');
  if (!map || !btn) return;

  // Only react to moves the user made (drag, wheel, pinch, zoom buttons),
  // not to fitBounds() or invalidateSize()
  let userMoved = false;
  const container = map.getContainer();
  ['pointerdown', 'wheel', 'touchstart'].forEach(evt =>
    container.addEventListener(evt, () => { userMoved = true; }, { passive: true })
  );
  map.on('moveend', () => {
    if (!userMoved) return;
    userMoved = false;
    btn.hidden = false;
  });

  btn.addEventListener('click', () => {
    state.filters.bounds = map.getBounds();
    btn.hidden = true;
    applyFilters();
    els.activeLocationLabel.textContent = 'in this map area';
    showToast(`${state.filtered.length} propert${state.filtered.length === 1 ? 'y' : 'ies'} in this area`);
  });
};

// ===== CARD RENDERING =====
const createStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '★'.repeat(full);
  if (half) s += '⭑';
  return s;
};

const isSaved = (id) => state.saved.includes(id);

const createCardHTML = (p) => `
  <div class="property-card" data-id="${p.id}" role="button" tabindex="0" aria-label="View ${p.title}">
    <div class="card-img-wrap">
      <img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy" />
      ${p.badge ? `<span class="card-badge ${p.badge}">${p.badge}</span>` : ''}
      <button class="card-save-btn ${isSaved(p.id) ? 'saved' : ''}" data-save-id="${p.id}" aria-label="Save property">
        <i data-lucide="heart"></i>
      </button>
      <button class="compare-checkbox ${window.isInCompare && window.isInCompare(p.id) ? 'checked' : ''}"
        data-compare-id="${p.id}" title="Add to compare" aria-label="Compare">
        <i data-lucide="git-compare"></i>
      </button>
    </div>
    <div class="card-body">
      <span class="card-type">${p.type}</span>
      <h3 class="card-title">${p.title}</h3>
      <div class="card-address">
        <i data-lucide="map-pin"></i>
        ${p.district}, ${p.city}
      </div>
      <div class="card-meta">
        <span class="card-meta-item">
          <i data-lucide="bed-double"></i>
          ${p.bedrooms} bed
        </span>
        <span class="card-meta-item">
          <i data-lucide="bath"></i>
          ${p.bathrooms} bath
        </span>
        <span class="card-meta-item">
          <i data-lucide="ruler"></i>
          ${p.sqm}m²
        </span>
      </div>
      <div class="card-footer">
        <div class="card-price">$${p.price}<span>/night</span></div>
        <div class="card-rating">
          <i data-lucide="star"></i>
          ${p.rating}
        </div>
      </div>
    </div>
  </div>
`;

const renderCards = (reset = false) => {
  if (reset) {
    state.page = 0;
    els.cardsGrid.innerHTML = '';
  }

  const start = state.page * state.perPage;
  const end = start + state.perPage;
  const toShow = state.filtered.slice(start, end);

  if (state.filtered.length === 0) {
    els.cardsGrid.innerHTML = '';
    els.emptyState.classList.remove('hidden');
    els.loadMoreWrap.classList.add('hidden');
    return;
  }

  els.emptyState.classList.add('hidden');
  toShow.forEach(p => {
    els.cardsGrid.insertAdjacentHTML('beforeend', createCardHTML(p));
  });

  initIcons();
  attachCardEvents();

  // Load more visibility
  els.loadMoreWrap.classList.toggle('hidden', end >= state.filtered.length);

  // Update count
  els.resultCount.textContent = state.filtered.length;
};

const attachCardEvents = () => {
  // Card click → open modal
  $$('.property-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-save-btn')) return;
      const id = parseInt(card.dataset.id);
      const prop = PROPERTIES.find(p => p.id === id);
      if (prop) openModal(prop);
    });

    card.addEventListener('mouseenter', () => {
      const id = parseInt(card.dataset.id);
      state.activeCardId = id;
      // Highlight map marker
      document.querySelectorAll('.map-pin-bubble').forEach(pin => {
        pin.classList.toggle('active', parseInt(pin.dataset.id) === id);
      });
    });

    card.addEventListener('mouseleave', () => {
      document.querySelectorAll('.map-pin-bubble').forEach(pin => {
        pin.classList.remove('active');
      });
    });
  });

  // Compare checkbox buttons
  $$('.compare-checkbox').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.compareId);
      if (window.toggleCompare) {
        window.toggleCompare(id);
        btn.classList.toggle('checked', window.isInCompare(id));
      }
    });
  });

  // Save button
  $$('.card-save-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.saveId);
      toggleSave(id);
      btn.classList.toggle('saved', isSaved(id));
      const icon = btn.querySelector('[data-lucide]');
      if (icon) {
        if (isSaved(id)) {
          icon.setAttribute('fill', 'currentColor');
          icon.style.color = 'var(--clr-error)';
        } else {
          icon.setAttribute('fill', 'none');
          icon.style.color = '';
        }
      } 
    });
  });
};

// ===== FILTERING =====
const applyFilters = () => {
  const f = state.filters;

  state.filtered = state.all.filter(p => {
    if (f.city && !p.city.toLowerCase().includes(f.city.toLowerCase()) &&
        !p.district.toLowerCase().includes(f.city.toLowerCase())) return false;
    if (f.type !== 'all' && p.type !== f.type) return false;
    if (p.price < f.priceMin || p.price > f.priceMax) return false;
    if (f.beds > 0 && p.bedrooms < f.beds) return false;
    if (f.baths > 0 && p.bathrooms < f.baths) return false;
    if (f.rating > 0 && p.rating < f.rating) return false;
    if (f.amenities.length > 0 && !f.amenities.every(a => p.amenities.includes(a))) return false;
    // Capacity: assume 2 guests per bedroom (studios sleep 2)
    if (f.guests > 0 && Math.max(2, p.bedrooms * 2) < f.guests) return false;
    if (f.bounds && !f.bounds.contains([p.lat, p.lng])) return false;
    return true;
  });

  applySort();
  renderCards(true);
  renderMapMarkers();
  // When filtering by the visible map area, keep the user's view as it is
  if (!f.bounds) fitMapToResults();
  updateFilterBadge();

  // Update active label
  if (f.city) {
    els.activeLocationLabel.textContent = `in "${f.city}"`;
  } else {
    els.activeLocationLabel.textContent = '';
  }
};

const applySort = () => {
  const s = state.sort;
  state.filtered = [...state.filtered].sort((a, b) => {
    if (s === 'price-asc') return a.price - b.price;
    if (s === 'price-desc') return b.price - a.price;
    if (s === 'rating') return b.rating - a.rating;
    if (s === 'newest') return b.id - a.id;
    // recommended: featured first, then rating
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return b.rating - a.rating;
  });
};

const updateFilterBadge = () => {
  const f = state.filters;
  let count = 0;
  if (f.city) count++;
  if (f.type !== 'all') count++;
  if (f.priceMin > 0 || f.priceMax < 2000) count++;
  if (f.beds > 0) count++;
  if (f.baths > 0) count++;
  if (f.rating > 0) count++;
  count += f.amenities.length;

  els.filterBadge.textContent = count;
  els.filterBadge.classList.toggle('hidden', count === 0);
};

const resetFilters = () => {
  state.filters = { city: '', type: 'all', priceMin: 0, priceMax: 2000, beds: 0, baths: 0, rating: 0, amenities: [], bounds: null };
  els.priceRangeMin.value = 0;
  els.priceRangeMax.value = 2000;
  els.priceMin.textContent = '$0';
  els.priceMax.textContent = '$2,000';
  els.bedFilter.textContent = 'Any';
  els.bathFilter.textContent = 'Any';
  els.navCityInput.value = '';
  els.heroCityInput.value = '';
  $$('.type-filter').forEach(cb => cb.checked = false);
  $$('.amenity-filter').forEach(cb => cb.checked = false);
  $$('.star-filter-btn').forEach(btn => btn.classList.remove('active'));
  $$('.quick-filter').forEach(btn => btn.classList.remove('active'));
  document.querySelector('.quick-filter[data-type="all"]').classList.add('active');
  $('searchAreaBtn').hidden = true;
  applyFilters();
};

// ===== MODAL =====
let currentProperty = null;
let modalMapInstance = null;

const openModal = (property) => {
  currentProperty = property;

  // Gallery
  $('modalMainImg').src = property.image;
  $('modalMainImg').alt = property.title;
  $('modalBadge').textContent = `${property.type} · ${property.city}`;

  // Header
  $('modalTags').innerHTML = `
    <span class="modal-tag">${property.type}</span>
    ${property.featured ? '<span class="modal-tag">Featured</span>' : ''}
    ${property.badge === 'new' ? '<span class="modal-tag">New</span>' : ''}
  `;
  $('modalTitle').textContent = property.title;
  $('modalAddress').textContent = property.address;

  // Rating
  $('modalStars').textContent = createStars(property.rating);
  $('modalRating').textContent = property.rating.toFixed(1);
  $('modalReviews').textContent = `${property.reviews} reviews`;

  // Quick stats
  $('modalQuickStats').innerHTML = `
    <div class="modal-stat">
      <div class="modal-stat-icon"><i data-lucide="bed-double"></i></div>
      <div class="modal-stat-info"><strong>${property.bedrooms}</strong><span>Bedrooms</span></div>
    </div>
    <div class="modal-stat">
      <div class="modal-stat-icon"><i data-lucide="bath"></i></div>
      <div class="modal-stat-info"><strong>${property.bathrooms}</strong><span>Bathrooms</span></div>
    </div>
    <div class="modal-stat">
      <div class="modal-stat-icon"><i data-lucide="ruler"></i></div>
      <div class="modal-stat-info"><strong>${property.sqm}m²</strong><span>Area</span></div>
    </div>
    <div class="modal-stat">
      <div class="modal-stat-icon"><i data-lucide="calendar"></i></div>
      <div class="modal-stat-info"><strong>30 days</strong><span>Min. stay</span></div>
    </div>
  `;

  // Description
  $('modalDescription').textContent = property.description;

  // Amenities
  const amenityIcons = {
    WiFi: 'wifi', AC: 'wind', Parking: 'car', Pool: 'waves',
    Kitchen: 'utensils', Gym: 'dumbbell', 'Washing Machine': 'washing-machine',
  };
  $('modalAmenities').innerHTML = property.amenities.map(a => `
    <div class="modal-amenity">
      <i data-lucide="${amenityIcons[a] || 'check'}"></i>
      <span>${a}</span>
    </div>
  `).join('');

  // Booking
  $('bookingPrice').textContent = `$${property.price}`;
  $('bookingRating').innerHTML = `⭐ <strong>${property.rating}</strong> · ${property.reviews} reviews`;

  updateBookingBreakdown();

  // Owner
  $('bookingOwner').innerHTML = `
    <div class="owner-info">
      <strong>Hosted by ${property.owner.name}</strong>
      <span>${property.owner.superhost ? '⭐ Superhost' : 'Host'}</span>
    </div>
  `;

  // Save button state
  updateModalSaveBtn();

  // Show modal
  els.propertyModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  initIcons();

  // Init modal map (after modal shows)
  setTimeout(() => {
    initModalMap(property);
  }, 100);

  // Add to recently viewed
  addToRecentlyViewed(property);
};

const initModalMap = (property) => {
  const mapEl = $('modalMap');
  if (!mapEl) return;

  if (modalMapInstance) {
    modalMapInstance.remove();
    modalMapInstance = null;
  }

  modalMapInstance = L.map('modalMap', { zoomControl: true, scrollWheelZoom: false });

  L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
    attribution: '',
    maxZoom: 20,
  }).addTo(modalMapInstance);

  setTimeout(() => modalMapInstance.invalidateSize(), 200);

  const icon = L.divIcon({
    className: '',
    html: `<div class="map-pin-bubble active">$${property.price}</div>`,
    iconSize: [null, null],
  });

  L.marker([property.lat, property.lng], { icon }).addTo(modalMapInstance);
  modalMapInstance.setView([property.lat, property.lng], 14);
};

const closeModal = () => {
  els.propertyModal.classList.add('hidden');
  document.body.style.overflow = '';
  if (modalMapInstance) {
    modalMapInstance.remove();
    modalMapInstance = null;
  }
};

const updateBookingBreakdown = () => {
  const checkin = els.bookingCheckin.value;
  const checkout = els.bookingCheckout.value;
  const breakdownEl = $('bookingBreakdown');

  if (!checkin || !checkout || !currentProperty) {
    breakdownEl.innerHTML = '<p style="font-size:1.3rem;color:var(--clr-ink-40);text-align:center">Select dates to see pricing</p>';
    return;
  }

  const nights = Math.round((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24));
  if (nights < 1) {
    breakdownEl.innerHTML = '<p style="font-size:1.3rem;color:var(--clr-primary);text-align:center">Check-out must be after check-in</p>';
    return;
  }
  const subtotal = currentProperty.price * nights;
  const serviceFee = Math.round(subtotal * 0.12);
  const total = subtotal + serviceFee;

  breakdownEl.innerHTML = `
    <div class="breakdown-row">
      <span>$${currentProperty.price} × ${nights} night${nights === 1 ? '' : 's'}</span>
      <span>$${subtotal}</span>
    </div>
    <div class="breakdown-row">
      <span>Service fee</span>
      <span>$${serviceFee}</span>
    </div>
    <div class="breakdown-row total">
      <span>Total</span>
      <span>$${total}</span>
    </div>
  `;
};

// ===== SAVE SYSTEM =====
const toggleSave = (id) => {
  const idx = state.saved.indexOf(id);
  if (idx === -1) {
    state.saved.push(id);
    showToast('❤️ Property saved!');
  } else {
    state.saved.splice(idx, 1);
    showToast('Property removed from saved');
  }
  localStorage.setItem('nestfinder_saved', JSON.stringify(state.saved));
  els.savedCount.textContent = state.saved.length;
  renderSavedDrawer();
};

const updateModalSaveBtn = () => {
  if (!currentProperty) return;
  const saved = isSaved(currentProperty.id);
  els.modalSaveBtn.classList.toggle('saved', saved);
  els.modalSaveText.textContent = saved ? 'Saved ❤️' : 'Save';
};

const renderSavedDrawer = () => {
  const saved = state.saved.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);

  if (saved.length === 0) {
    els.savedList.innerHTML = `
      <div class="saved-empty">
        <span>💔</span>
        <p>No saved properties yet</p>
      </div>
    `;
    return;
  }

  els.savedList.innerHTML = saved.map(p => `
    <div class="saved-card-mini" data-saved-id="${p.id}">
      <img class="saved-card-img" src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="saved-card-info">
        <div class="saved-card-title">${p.title}</div>
        <div class="saved-card-price">$${p.price}/night</div>
      </div>
      <button class="saved-card-remove" data-remove-id="${p.id}" title="Remove">
        <i data-lucide="x"></i>
      </button>
    </div>
  `).join('');

  initIcons();

  // Events
  $$('.saved-card-mini').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.saved-card-remove')) return;
      const id = parseInt(card.dataset.savedId);
      const prop = PROPERTIES.find(p => p.id === id);
      if (prop) {
        closeSavedDrawer();
        openModal(prop);
      }
    });
  });

  $$('.saved-card-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.removeId);
      toggleSave(id);
    });
  });
};

// ===== SAVED DRAWER =====
const openSavedDrawer = () => {
  renderSavedDrawer();
  els.savedDrawer.classList.remove('hidden');
  setTimeout(() => {
    els.savedDrawer.classList.add('open');
    els.drawerBackdrop.classList.remove('hidden');
    els.drawerBackdrop.classList.add('open');
  }, 10);
};

const closeSavedDrawer = () => {
  els.savedDrawer.classList.remove('open');
  els.drawerBackdrop.classList.remove('open');
  setTimeout(() => {
    els.savedDrawer.classList.add('hidden');
    els.drawerBackdrop.classList.add('hidden');
  }, 400);
};

// ===== RECENTLY VIEWED =====
const addToRecentlyViewed = (property) => {
  state.recentlyViewed = [property.id, ...state.recentlyViewed.filter(id => id !== property.id)].slice(0, 5);
  localStorage.setItem('nestfinder_recent', JSON.stringify(state.recentlyViewed));
  renderRecentlyViewed();
};

const renderRecentlyViewed = () => {
  const recent = state.recentlyViewed.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);
  if (recent.length === 0) {
    els.recentlyViewed.style.display = 'none';
    return;
  }

  els.recentlyViewed.style.display = 'block';
  els.recentlyViewedList.innerHTML = recent.map(p => `
    <div class="saved-card-mini" data-recent-id="${p.id}" style="min-width:22rem;flex-shrink:0">
      <img class="saved-card-img" src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="saved-card-info">
        <div class="saved-card-title">${p.title}</div>
        <div class="saved-card-price">$${p.price}/night</div>
      </div>
    </div>
  `).join('');

  $$('[data-recent-id]').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.recentId);
      const prop = PROPERTIES.find(p => p.id === id);
      if (prop) openModal(prop);
    });
  });
};

// ===== TOAST =====
let toastTimer;
const showToast = (msg) => {
  els.toastMsg.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  setTimeout(() => els.toast.classList.add('show'), 10);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
    setTimeout(() => els.toast.classList.add('hidden'), 300);
  }, 2500);
};

// ===== VIEW MODES =====
const setView = (mode) => {
  state.view = mode;

  // Reset all classes and inline styles
  els.appLayout.className = 'app-layout';
  els.mapPanel.style.display = '';
  els.listingsPanel.style.display = '';
  els.splitViewBtn.classList.remove('active');
  els.listViewBtn.classList.remove('active');
  els.mapViewBtn.classList.remove('active');

  if (mode === 'split') {
    els.splitViewBtn.classList.add('active');
    // Default grid: map + listings side by side
    els.appLayout.style.gridTemplateColumns = '1fr 1fr';
    els.mapPanel.style.display = '';
    els.listingsPanel.style.display = '';
  } else if (mode === 'map') {
    els.mapViewBtn.classList.add('active');
    els.appLayout.style.gridTemplateColumns = '1fr';
    els.mapPanel.style.display = '';
    els.listingsPanel.style.display = 'none';
  } else if (mode === 'list') {
    els.listViewBtn.classList.add('active');
    els.appLayout.style.gridTemplateColumns = '1fr';
    els.appLayout.style.height = 'auto';
    els.appLayout.style.overflow = 'visible';
    els.mapPanel.style.display = 'none';
    els.listingsPanel.style.display = '';
    els.listingsPanel.style.height = 'auto';
    els.listingsPanel.style.overflow = 'visible';
  }

  // Refresh map size whenever map is visible
  if (map && mode !== 'list') {
    setTimeout(() => map.invalidateSize(), 250);
  }
};

// ===== COUNTER FILTER =====
const counterValues = { bedFilter: 0, bathFilter: 0 };

const updateCounter = (target, action) => {
  if (action === 'inc') counterValues[target]++;
  if (action === 'dec' && counterValues[target] > 0) counterValues[target]--;
  $(target).textContent = counterValues[target] === 0 ? 'Any' : `${counterValues[target]}+`;

  if (target === 'bedFilter') state.filters.beds = counterValues[target];
  if (target === 'bathFilter') state.filters.baths = counterValues[target];
};

// ===== PRICE RANGE SLIDER =====
const initPriceRange = () => {
  const container = els.priceRangeMin.parentNode;

  // Create track fill element
  const trackBg = document.createElement('div');
  trackBg.className = 'range-track-bg';
  const trackFill = document.createElement('div');
  trackFill.className = 'range-slider-track';
  container.appendChild(trackBg);
  container.appendChild(trackFill);

  const update = () => {
    let min = parseInt(els.priceRangeMin.value);
    let max = parseInt(els.priceRangeMax.value);

    // Prevent thumbs from crossing — enforce 10 gap
    if (min >= max - 10) {
      if (document.activeElement === els.priceRangeMin) {
        min = max - 10;
        els.priceRangeMin.value = min;
      } else {
        max = min + 10;
        els.priceRangeMax.value = max;
      }
    }

    els.priceMin.textContent = `$${min}`;
    els.priceMax.textContent = max >= 2000 ? '$2,000+' : `$${max}`;
    state.filters.priceMin = min;
    state.filters.priceMax = max >= 2000 ? 99999 : max;

    const pct1 = (min / 2000) * 100;
    const pct2 = (max / 2000) * 100;
    trackFill.style.left = `${pct1}%`;
    trackFill.style.width = `${pct2 - pct1}%`;

    // Raise whichever thumb is on top (higher value = on top when near each other)
    els.priceRangeMin.style.zIndex = min > 1900 ? 5 : 3;
    els.priceRangeMax.style.zIndex = 4;
  };

  els.priceRangeMin.addEventListener('input', update);
  els.priceRangeMax.addEventListener('input', update);
  update();
};

// ===== SEARCH =====
const doSearch = (city) => {
  // Pull ALL search fields from both hero and nav
  const checkin = $('heroCheckin')?.value || $('navCheckin')?.value || '';
  const checkout = $('heroCheckout')?.value || $('navCheckout')?.value || '';
  const guests = parseInt($('heroGuests')?.value || $('navGuests')?.value || 0);

  state.filters.city = city;
  state.filters.bounds = null;
  state.filters.checkin = checkin;
  state.filters.checkout = checkout;
  state.filters.guests = guests;

  applyFilters();

  // Build feedback label
  let label = city ? `in "${city}"` : '';
  if (checkin && checkout) label += ` · ${checkin} → ${checkout}`;
  if (guests > 0) label += ` · ${guests} guest${guests > 1 ? 's' : ''}`;
  els.activeLocationLabel.textContent = label;

  // Smooth scroll to explore section
  document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' });

  if (state.filtered.length === 0) {
    showToast('No properties found — try a different search');
  } else {
    showToast(`Found ${state.filtered.length} propert${state.filtered.length === 1 ? 'y' : 'ies'}`);
  }
};

// ===== EVENTS =====
const initEvents = () => {
  // Navbar scroll
  window.addEventListener('scroll', () => {
    els.navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hero search
  els.heroSearchBtn.addEventListener('click', () => {
    doSearch(els.heroCityInput.value.trim());
  });
  els.heroCityInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') doSearch(els.heroCityInput.value.trim());
  });

  // Nav search
  els.navSearchBtn.addEventListener('click', () => {
    doSearch(els.navCityInput.value.trim());
  });

  // Quick type filters
  $$('.quick-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.quick-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.filters.type = btn.dataset.type;
      applyFilters();
    });
  });

  // Search tabs
  $$('.search-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.search-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Filter sidebar toggle
  const sidebarBackdrop = document.createElement('div');
  sidebarBackdrop.className = 'sidebar-backdrop';
  document.body.appendChild(sidebarBackdrop);

  const openSidebar = () => {
    els.filterSidebar.classList.add('open');
    sidebarBackdrop.classList.add('open');
  };
  const closeSidebar = () => {
    els.filterSidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
  };

  els.filterToggleBtn.addEventListener('click', openSidebar);
  els.sidebarClose.addEventListener('click', closeSidebar);
  sidebarBackdrop.addEventListener('click', closeSidebar);

  // Apply / Reset filters
  els.applyFiltersBtn.addEventListener('click', () => {
    applyFilters();
    closeSidebar();
  });
  els.resetFiltersBtn.addEventListener('click', resetFilters);
  els.clearFiltersEmpty.addEventListener('click', resetFilters);

  // Type filters
  $$('.type-filter').forEach(cb => {
    cb.addEventListener('change', () => {
      const checked = [...$$('.type-filter')].filter(c => c.checked).map(c => c.value);
      state.filters.type = checked.length === 0 ? 'all' : checked[0];
    });
  });

  // Amenity filters
  $$('.amenity-filter').forEach(cb => {
    cb.addEventListener('change', () => {
      state.filters.amenities = [...$$('.amenity-filter')].filter(c => c.checked).map(c => c.value);
    });
  });

  // Counter buttons
  $$('.counter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateCounter(btn.dataset.target, btn.dataset.action);
    });
  });

  // Star filter
  $$('.star-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.star-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.filters.rating = parseFloat(btn.dataset.rating);
    });
  });

  // Sort
  els.sortSelect.addEventListener('change', () => {
    state.sort = els.sortSelect.value;
    applySort();
    renderCards(true);
  });

  // Load more
  els.loadMoreBtn.addEventListener('click', () => {
    state.page++;
    renderCards(false);
  });

  // Modal close
  els.modalClose.addEventListener('click', closeModal);
  els.propertyModal.addEventListener('click', (e) => {
    if (e.target === els.propertyModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.propertyModal.classList.contains('hidden')) closeModal();
  });

  // Modal save
  els.modalSaveBtn.addEventListener('click', () => {
    if (!currentProperty) return;
    toggleSave(currentProperty.id);
    updateModalSaveBtn();
  });

  // Share button
  els.shareBtn.addEventListener('click', () => {
    if (navigator.share && currentProperty) {
      navigator.share({ title: currentProperty.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('🔗 Link copied!');
    }
  });

  // Booking dates
  els.bookingCheckin.addEventListener('change', updateBookingBreakdown);
  els.bookingCheckout.addEventListener('change', updateBookingBreakdown);

  // Booking CTA
  $('bookingCta').addEventListener('click', () => {
    showToast('🎉 Booking request sent!');
    closeModal();
  });

  // Saved drawer
  els.savedBtn.addEventListener('click', openSavedDrawer);
  els.closeDrawerBtn.addEventListener('click', closeSavedDrawer);
  els.drawerBackdrop.addEventListener('click', closeSavedDrawer);

  // View mode buttons
  els.splitViewBtn.addEventListener('click', () => setView('split'));
  els.listViewBtn.addEventListener('click', () => setView('list'));
  els.mapViewBtn.addEventListener('click', () => setView('map'));

  // Map controls
  $('locateBtn').addEventListener('click', () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      pos => map.setView([pos.coords.latitude, pos.coords.longitude], 13),
      () => showToast('📍 Could not get location')
    );
  });

  // Scroll → show nav search
  window.addEventListener('scroll', () => {
    const heroBottom = document.querySelector('.hero-section').getBoundingClientRect().bottom;
    document.querySelector('.nav-search-bar').style.opacity = heroBottom < 80 ? '1' : '0.5';
  });
};

// ===== PARTICLES =====
const initParticles = () => {
  const container = $('heroParticles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.05});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: float-particle ${Math.random() * 10 + 8}s ease-in-out infinite;
      animation-delay: ${Math.random() * -10}s;
    `;
    container.appendChild(dot);
  }

  // Add keyframes
  if (!document.querySelector('#particle-style')) {
    const style = document.createElement('style');
    style.id = 'particle-style';
    style.textContent = `
      @keyframes float-particle {
        0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
        25% { transform: translateY(-30px) translateX(10px); opacity: 0.6; }
        50% { transform: translateY(-15px) translateX(-15px); opacity: 0.4; }
        75% { transform: translateY(-40px) translateX(5px); opacity: 0.7; }
      }
    `;
    document.head.appendChild(style);
  }
};

// ===== INIT =====
const init = () => {
  initIcons();
  initParticles();
  initMap();
  initAreaSearch();
  initPriceRange();
  initEvents();
  applyFilters();
  renderRecentlyViewed();

  // Expose globals for designer.js and compare.js
  window.openModal        = openModal;
  window.showToast        = showToast;
  window.applyDesignerSearch = (designerFilters) => {
    if (!designerFilters) return;
    state.filters.beds  = designerFilters.minBeds;
    state.filters.baths = designerFilters.minBaths;
    applyFilters();
    document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' });
  };

  // Init compare
  if (window.initCompare)  window.initCompare();
  if (window.toggleCompare) {
    // already loaded
  }

  // Init designer
  if (window.initDesigner) window.initDesigner();

  // Update saved count
  els.savedCount.textContent = state.saved.length;

  // Set default dates for hero search
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  // Local YYYY-MM-DD (toISOString() is UTC and can be off by a day)
  const fmt = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  document.querySelectorAll('input[type="date"]').forEach(inp => {
    if (inp.id.includes('checkin') || inp.id.includes('Checkin')) {
      inp.value = fmt(tomorrow);
      inp.min = fmt(today);
    }
    if (inp.id.includes('checkout') || inp.id.includes('Checkout')) {
      inp.value = fmt(nextWeek);
      inp.min = fmt(tomorrow);
    }
  });

  // Keep every check-out at least one night after its check-in
  // (hero, navbar and booking widget each have a pair)
  [['heroCheckin', 'heroCheckout'], ['navCheckin', 'navCheckout'], ['bookingCheckin', 'bookingCheckout']]
    .forEach(([inId, outId]) => {
      const inEl = $(inId);
      const outEl = $(outId);
      if (!inEl || !outEl) return;
      inEl.addEventListener('change', () => {
        if (!inEl.value) return;
        const next = new Date(inEl.value + 'T00:00');
        next.setDate(next.getDate() + 1);
        outEl.min = fmt(next);
        if (!outEl.value || outEl.value <= inEl.value) {
          outEl.value = fmt(next);
          outEl.dispatchEvent(new Event('change'));
        }
      });
    });
};

document.addEventListener('DOMContentLoaded', init);
