/* ============================================================
   MUPENZIFILMS – script.js  (Premium Edition)
   ============================================================ */

'use strict';

/* ===================================================================
   MOVIES / SERIES DATA
   - type: "movie"  → uses video_url + downloads[]
   - type: "series" → uses seasons[].episodes[].video_url + downloads[]
   =================================================================== */
const MOVIES = [
  /* ---- MOVIES ---- */
  {
    id: 1,
    type: "movie",
    title: "fan india movie",
    year: 2023,
    genre: "Horror",
    category: ["Action", "india ", "Hollywood", "Trending", "New Releases"],
    poster: "https://www.hollywoodreporter.com/wp-content/uploads/2016/04/film_still_fan_credit_yash_raj_films-h_2016.jpg",
    backdrop: "https://www.hollywoodreporter.com/wp-content/uploads/2016/04/film_still_fan_credit_yash_raj_films-h_2016.jpg",
    rating: 7.3, duration: "1h 43m", quality: "4K", isNew: true,
    desc: "Father Gabriele Amorth, the Vatican's leading exorcist, investigates a young boy's possession and uncovers a centuries-old conspiracy.",
    video_url: "https://drive.google.com/file/d/1FlyuIj6TvDxrHNAArNNnfek7BT6klwgW/view?usp=drive_link",
    trailer: "https://www.youtube.com/embed/9M6PaFxHijk",
    downloads: [
      { q: "4K UHD", size: "12.4 GB", url: "#" },
      { q: "1080p HD", size: "4.2 GB", url: "#" },
      { q: "720p HD", size: "2.1 GB", url: "#" }
    ]
  },
  {
    id: 2,
    type: "movie",
    title: "The Mother B",
    year: 2023,
    genre: "Action",
    category: ["Action", "Hollywood", "Trending"],
    poster: "https://i.pinimg.com/736x/5a/27/79/5a27792e2fd1fc1658c7099004b611f6.jpg",
    backdrop: "https://i.pinimg.com/736x/5a/27/79/5a27792e2fd1fc1658c7099004b611f6.jpg",
    rating: 6.9, duration: "1h 55m", quality: "4K", isNew: false,
    desc: "A deadly assassin comes out of hiding to protect the daughter she gave up years ago, while on the run from dangerous men.",
    video_url: "https://drive.google.com/file/d/1dKTw-OpnYslfFBWqKCPsVw4KWMaUtYeX/view?usp=drive_link",
    trailer: "https://www.youtube.com/embed/GibiNy4d4gc",
    downloads: [
      { q: "4K UHD", size: "9.8 GB", url: "#" },
      { q: "1080p HD", size: "3.8 GB", url: "#" },
      { q: "720p HD", size: "1.9 GB", url: "#" }
    ]
  },
  {
    id: 3,
    type: "movie",
    title: "The Pope's Exorcist",
    year: 2021,
    genre: "horror",
    category: ["Horror", "Hollywood", "Trending", "New Releases"],
    poster: "https://i.pinimg.com/1200x/0e/eb/bb/0eebbbf0f3f4855aa53cd63a9ca86c3f.jpg",
    backdrop: "https://i.pinimg.com/1200x/0e/eb/bb/0eebbbf0f3f4855aa53cd63a9ca86c3f.jpg",
    rating: 5.3, duration: "1h 50m", quality: "HD", isNew: false,
    desc: "African prince Akeem discovers he has an American son and must return to America to fulfil his royal duties.",
    video_url: "https://drive.google.com/file/d/1dKTw-OpnYslfFBWqKCPsVw4KWMaUtYeX/view?usp=drive_link",
    trailer: "https://www.youtube.com/embed/Q3y3Qn4hbgQ",
    downloads: [
      { q: "1080p HD", size: "3.5 GB", url: "#" },
      { q: "720p HD", size: "1.8 GB", url: "#" },
      { q: "480p SD", size: "900 MB", url: "#" }
    ]
  },
  {
    id: 4,
    type: "movie",
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    category: ["Action", "Hollywood", "Trending"],
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    rating: 8.4, duration: "3h 2m", quality: "4K", isNew: false,
    desc: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore the universe.",
    video_url: null,
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
    downloads: [
      { q: "4K UHD", size: "14.2 GB", url: "#" },
      { q: "1080p HD", size: "5.1 GB", url: "#" },
      { q: "720p HD", size: "2.5 GB", url: "#" }
    ]
  },

  /* ---- TV SERIES ---- */
  {
    id: 10,
    type: "series",
    title: "Fate Chooses You",
    year: 2025,
    genre: "Drama",
    category: ["Crime", "Trending", "Series", "TV Shows"],
    poster: "https://i.pinimg.com/1200x/c1/0e/6c/c10e6c36d430641b029a2755a852f8c7.jpg",
    backdrop: "https://i.pinimg.com/1200x/c1/0e/6c/c10e6c36d430641b029a2755a852f8c7.jpg",
    rating: 9.5, duration: "47m / ep", quality: "4K", isNew: false, isSeries: true,
    desc: "When destiny reshapes two lives across continents, a tale of sacrifice, love, and redemption unfolds in ways nobody could have predicted.",
    trailer: "https://www.youtube.com/embed/HhesaQXLuRY",
    downloads: [
      { q: "4K UHD", size: "~6 GB/ep", url: "#" },
      { q: "1080p HD", size: "~2 GB/ep", url: "#" },
      { q: "720p HD", size: "~900 MB/ep", url: "#" }
    ],
    seasons: [
      {
        season_number: 1,
        episodes: [
          { episode_number: 1, title: "Pilot – Where It Begins", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "850 MB", url: "#" }, { q: "720p HD", size: "450 MB", url: "#" }] },
          { episode_number: 2, title: "The Meeting", video_url: "https://drive.google.com/file/d/17V1vOK-7035MYt-zcHW2bC0LAccYJTzM/view?usp=sharing", downloads: [{ q: "1080p HD", size: "870 MB", url: "#" }, { q: "720p HD", size: "460 MB", url: "#" }] },
          { episode_number: 3, title: "No Turning Back", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "900 MB", url: "#" }] }
        ]
      },
      {
        season_number: 2,
        episodes: [
          { episode_number: 1, title: "New Horizons", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "920 MB", url: "#" }, { q: "720p HD", size: "480 MB", url: "#" }] },
          { episode_number: 2, title: "Broken Promises", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "880 MB", url: "#" }] },
          { episode_number: 3, title: "The Reckoning", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "910 MB", url: "#" }] },
          { episode_number: 4, title: "Full Circle", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "940 MB", url: "#" }] }
        ]
      }
    ]
  },
  {
    id: 11,
    type: "series",
    title: "Money Heist",
    year: 2017,
    genre: "Thriller",
    category: ["Thriller", "Trending", "Series", "TV Shows"],
    poster: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/gFk9lCgfuqKLqCRDmm95hbDqAoJ.jpg",
    rating: 8.3, duration: "70m / ep", quality: "HD", isNew: true, isSeries: true,
    desc: "A criminal mastermind who goes by 'The Professor' plans to pull off the biggest heist in recorded history — to print billions of euros in the Royal Mint of Spain.",
    trailer: "https://www.youtube.com/embed/QGCbQcS7uDU",
    downloads: [
      { q: "1080p HD", size: "~2.5 GB/ep", url: "#" },
      { q: "720p HD", size: "~1 GB/ep", url: "#" }
    ],
    seasons: [
      {
        season_number: 1,
        episodes: [
          { episode_number: 1, title: "Efectúa lo acordado", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "2.1 GB", url: "#" }, { q: "720p HD", size: "1 GB", url: "#" }] },
          { episode_number: 2, title: "Pistoleros", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "1.8 GB", url: "#" }] },
          { episode_number: 3, title: "Esto es Yakarta", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "1.9 GB", url: "#" }] },
          { episode_number: 4, title: "El fin del mundo", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "2.0 GB", url: "#" }] },
          { episode_number: 5, title: "Berlin", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "1.7 GB", url: "#" }] }
        ]
      },
      {
        season_number: 2,
        episodes: [
          { episode_number: 1, title: "No hay marcha atrás", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "2.2 GB", url: "#" }] },
          { episode_number: 2, title: "Al otro lado", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "2.0 GB", url: "#" }] },
          { episode_number: 3, title: "Cuando la orquesta para", video_url: "video/veil_of_shadows.mp4", downloads: [{ q: "1080p HD", size: "1.9 GB", url: "#" }] }
        ]
      }
    ]
  }
];

const CATEGORIES = [
  { name: "Action",        icon: "fa-solid fa-explosion",              color: "#e50914" },
  { name: "Horror",        icon: "fa-solid fa-skull",                  color: "#7c3aed" },
  { name: "Comedy",        icon: "fa-solid fa-face-laugh-beam",        color: "#f59e0b" },
  { name: "Romance",       icon: "fa-solid fa-heart",                  color: "#ec4899" },
  { name: "Adventure",     icon: "fa-solid fa-compass",                color: "#10b981" },
  { name: "Sci-Fi",        icon: "fa-solid fa-rocket",                 color: "#00d4ff" },
  { name: "Animation",     icon: "fa-solid fa-wand-magic-sparkles",    color: "#8b5cf6" },
  { name: "Thriller",      icon: "fa-solid fa-bolt",                   color: "#f97316" },
  { name: "Crime",         icon: "fa-solid fa-handcuffs",              color: "#64748b" },
  { name: "African Movies",icon: "fa-solid fa-globe-africa",           color: "#16a34a" },
  { name: "Nollywood",     icon: "fa-solid fa-film",                   color: "#22c55e" },
  { name: "Hollywood",     icon: "fa-solid fa-star",                   color: "#f5c518" },
  { name: "Bollywood",     icon: "fa-solid fa-music",                  color: "#f43f5e" },
  { name: "Korean Drama",  icon: "fa-solid fa-dragon",                 color: "#06b6d4" },
  { name: "Anime",         icon: "fa-solid fa-ghost",                  color: "#a855f7" },
  { name: "Documentary",   icon: "fa-solid fa-camera-retro",           color: "#0ea5e9" },
  { name: "Family",        icon: "fa-solid fa-house-chimney-user",     color: "#84cc16" },
  { name: "War",           icon: "fa-solid fa-shield-halved",          color: "#78716c" },
  { name: "Fantasy",       icon: "fa-solid fa-hat-wizard",             color: "#6366f1" },
  { name: "Mystery",       icon: "fa-solid fa-magnifying-glass",       color: "#14b8a6" },
  { name: "Series",        icon: "fa-solid fa-tv",                     color: "#e879f9" },
  { name: "TV Shows",      icon: "fa-solid fa-display",                color: "#38bdf8" },
  { name: "Trending",      icon: "fa-solid fa-fire",                   color: "#ff4500" },
  { name: "New Releases",  icon: "fa-solid fa-certificate",            color: "#00d4ff" }
];

/* ===== STATE ===== */
let favorites       = JSON.parse(localStorage.getItem('mf_favorites') || '[]');
let continueWatching= JSON.parse(localStorage.getItem('mf_continue')  || '[]');
let loadMoreCount   = 0;
let currentModal    = null;
let heroIndex       = 0;
let heroMovies      = MOVIES.filter(m => m.category.includes('Trending')).slice(0, 5);
let typingPhrases   = ["Stream in 4K Ultra HD","Download & Watch Offline","New Movies Every Week","Your Premium African Platform","Hollywood • Nollywood • Bollywood"];
let typingIdx = 0, charIdx = 0, isDeleting = false;
let currentCatFilter = '';
let currentEpisode  = null; // tracks active episode for download hub

/* ===================================================================
   HELPER – Convert any Google Drive / YouTube URL → embed-friendly URL
   =================================================================== */
function getDriveEmbedUrl(url) {
  if (!url) return null;

  // Google Drive: extract file ID, return /preview link
  if (url.includes('drive.google.com')) {
    let fileId = null;
    const patterns = [/\/file\/d\/([^\/]+)/, /id=([^&]+)/, /\/d\/([^\/]+)/];
    for (const p of patterns) {
      const m = url.match(p);
      if (m) { fileId = m[1].replace(/\/(view|preview|edit).*$/, ''); break; }
    }
    if (fileId) return `https://drive.google.com/file/d/${fileId}/preview`;
  }

  // YouTube: normalise to embed
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    if (url.includes('/embed/')) return url;
    const yt = [/youtube\.com\/watch\?v=([\w-]+)/, /youtu\.be\/([\w-]+)/];
    for (const p of yt) {
      const m = url.match(p);
      if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1`;
    }
  }

  // Local or other direct link — return as-is (used in <video>)
  return url;
}

/* Converts any Google Drive share/view link → direct download link
   e.g. https://drive.google.com/file/d/FILE_ID/view?usp=sharing
     → https://drive.google.com/uc?export=download&id=FILE_ID
   Non-Drive URLs are returned unchanged. */
function getDirectDownloadUrl(url) {
  if (!url || url === '#') return null;
  if (url.includes('drive.google.com')) {
    let fileId = null;
    const patterns = [/\/file\/d\/([^\/]+)/, /id=([^&]+)/, /\/d\/([^\/]+)/];
    for (const p of patterns) {
      const m = url.match(p);
      if (m) { fileId = m[1].replace(/\/(view|preview|edit).*$/, ''); break; }
    }
    if (fileId) return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }
  return url; // non-Drive: use as-is
}

/* Resolve the best download URL for a given entry:
   priority: entry.url → currentEpisode.video_url → currentModal.video_url */
function resolveDownloadUrl(entryUrl) {
  // If entry already has a real URL, use it
  const fromEntry = getDirectDownloadUrl(entryUrl);
  if (fromEntry) return fromEntry;
  // Fall back to current episode's video_url
  if (currentEpisode?.video_url) {
    const fromEp = getDirectDownloadUrl(currentEpisode.video_url);
    if (fromEp) return fromEp;
  }
  // Fall back to current movie's video_url
  if (currentModal?.video_url) {
    const fromMovie = getDirectDownloadUrl(currentModal.video_url);
    if (fromMovie) return fromMovie;
  }
  return null;
}


/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  buildNavDropdown();
  buildSidebarLinks();
  buildCatPills();
  buildHero();
  buildTrending();
  buildNewReleases();
  buildPopular();
  buildSeries();
  buildCategories();
  buildContinue();
  buildFavorites();
  buildFilterYears();
  startTyping();
  initParticles();
  startScrollWatcher();
  showNotifDelayed();
});

/* ===== NAVBAR DROPDOWN ===== */
function buildNavDropdown() {
  const el = document.getElementById('catDropdown');
  if (!el) return;
  CATEGORIES.forEach(c => {
    el.innerHTML += `<a href="#" onclick="filterCategory('${c.name}');event.preventDefault()">${c.name}</a>`;
  });
}

/* ===== SIDEBAR ===== */
function buildSidebarLinks() {
  const el = document.getElementById('sidebarLinks');
  if (!el) return;
  const links = [
    { label: 'Home',             icon: 'fa-solid fa-house',        href: '#home' },
    { label: 'Trending',         icon: 'fa-solid fa-fire',         href: '#trending' },
    { label: 'New Releases',     icon: 'fa-solid fa-star',         href: '#new-releases' },
    { label: 'Series',           icon: 'fa-solid fa-tv',           href: '#series' },
    { label: 'My Favorites',     icon: 'fa-solid fa-heart',        onclick: "showSection('favorites')" },
    { label: 'Continue Watching',icon: 'fa-solid fa-rotate-right', onclick: "showSection('continue')" },
    ...CATEGORIES.map(c => ({ label: c.name, icon: c.icon, onclick: `filterCategory('${c.name}')` }))
  ];
  el.innerHTML = links.map(l =>
    `<li><a href="${l.href || '#'}" ${l.onclick ? `onclick="${l.onclick};toggleSidebar()"` : ''}>
      <i class="${l.icon}"></i>${l.label}</a></li>`
  ).join('');
}

function toggleSidebar() {
  document.getElementById('sidebar')?.classList.toggle('open');
  document.getElementById('sidebarOverlay')?.classList.toggle('open');
}

/* ===== CAT PILLS ===== */
function buildCatPills() {
  const el = document.getElementById('catPills');
  if (!el) return;
  const pills = ['All', ...CATEGORIES.map(c => c.name)];
  el.innerHTML = pills.map(p =>
    `<button class="cat-pill ${p === 'All' ? 'active' : ''}" onclick="filterCategory('${p}')">${p}</button>`
  ).join('');
}

/* ===== HERO ===== */
function buildHero() {
  const slider = document.getElementById('heroSlider');
  const dots   = document.getElementById('heroDots');
  if (!slider || !dots) return;
  slider.innerHTML = heroMovies.map((m, i) =>
    `<div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${m.backdrop}')"></div>`
  ).join('');
  dots.innerHTML = heroMovies.map((_, i) =>
    `<div class="hero-dot ${i === 0 ? 'active' : ''}" onclick="goToHero(${i})"></div>`
  ).join('');
  updateHeroContent();
  if (heroMovies.length > 1) {
    if (window.heroInterval) clearInterval(window.heroInterval);
    window.heroInterval = setInterval(nextHero, 5500);
  }
}

function updateHeroContent() {
  const m = heroMovies[heroIndex];
  if (!m) return;
  const titleEl   = document.getElementById('heroTitle');
  const descEl    = document.getElementById('heroDesc');
  const metaEl    = document.getElementById('heroMeta');
  const watchBtn  = document.getElementById('heroWatch');
  const trailerBtn= document.getElementById('heroTrailer');
  const dlBtn     = document.getElementById('heroDl');
  if (titleEl) titleEl.textContent = m.title;
  if (descEl)  descEl.textContent  = m.desc;
  if (metaEl) metaEl.innerHTML = `
    <span class="meta-item"><i class="fa-solid fa-star"></i> ${m.rating}/10</span>
    <span class="meta-sep">•</span><span class="meta-item">${m.year}</span>
    <span class="meta-sep">•</span><span class="meta-item">${m.duration}</span>
    <span class="meta-sep">•</span><span class="meta-item">${m.genre}</span>`;
  if (watchBtn)   watchBtn.onclick   = () => openModal(m);
  if (trailerBtn) trailerBtn.onclick = () => openTrailerDirect(m);
  if (dlBtn)      dlBtn.onclick      = () => openDownload(m);
}

function nextHero() {
  if (!heroMovies.length) return;
  heroIndex = (heroIndex + 1) % heroMovies.length;
  goToHero(heroIndex);
}
function goToHero(i) {
  heroIndex = i;
  document.querySelectorAll('.hero-slide').forEach((s, idx) => s.classList.toggle('active', idx === i));
  document.querySelectorAll('.hero-dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
  updateHeroContent();
}

/* ===== MOVIE CARD ===== */
function createCard(m) {
  const isFav = favorites.includes(m.id);
  const typeTag = m.type === 'series'
    ? `<span class="card-new" style="top:58px;background:#7c3aed">SERIES</span>` : '';
  return `
  <div class="movie-card fade-in" onclick="openModal(MOVIES.find(x=>x.id===${m.id}))">
    <div class="card-poster">
      <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x450/111827/ffffff?text=${encodeURIComponent(m.title)}'"/>
      <span class="card-quality ${m.quality === '4K' ? 'k' : ''}">${m.quality}</span>
      <span class="card-rating"><i class="fa-solid fa-star"></i> ${m.rating}</span>
      ${m.isNew ? '<span class="card-new">NEW</span>' : ''}
      ${typeTag}
      <div class="card-overlay">
        <div class="card-actions">
          <button class="card-btn watch" onclick="event.stopPropagation();openModal(MOVIES.find(x=>x.id===${m.id}))">
            <i class="fa-solid fa-play"></i> Watch
          </button>
          <button class="card-btn download" onclick="event.stopPropagation();openDownload(MOVIES.find(x=>x.id===${m.id}))">
            <i class="fa-solid fa-download"></i>
          </button>
          <button class="card-fav ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFav(${m.id},this)">
            <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
    <div class="card-info">
      <div class="card-title">${m.title}</div>
      <div class="card-meta"><span>${m.year}</span><span class="genre">${m.genre}</span></div>
    </div>
  </div>`;
}

/* ===== SECTIONS ===== */
function buildTrending() {
  const grid = document.getElementById('trendingGrid');
  if (!grid) return;
  grid.innerHTML = MOVIES.filter(m => m.category.includes('Trending')).slice(0, 8).map(createCard).join('');
}
function buildNewReleases() {
  const grid = document.getElementById('newGrid');
  if (!grid) return;
  grid.innerHTML = MOVIES.filter(m => m.isNew).slice(0, 8).map(createCard).join('');
}
function buildPopular() {
  const grid = document.getElementById('popularGrid');
  if (!grid) return;
  const movies = [...MOVIES].sort((a, b) => b.rating - a.rating).slice(0, 8 + loadMoreCount * 8);
  grid.innerHTML = movies.map(createCard).join('');
  const btn = document.getElementById('loadMoreBtn');
  if (btn) btn.style.display = (loadMoreCount * 8 + 8 >= MOVIES.length) ? 'none' : 'flex';
}
function loadMore() {
  loadMoreCount++;
  buildPopular();
  showNotif('More movies loaded! 🎬');
}
function buildSeries() {
  const grid = document.getElementById('seriesGrid');
  if (!grid) return;
  grid.innerHTML = MOVIES.filter(m => m.isSeries).slice(0, 10).map(createCard).join('');
}
function buildCategories() {
  const el = document.getElementById('categoryGrid');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c => {
    const count = MOVIES.filter(m => m.category.includes(c.name)).length;
    return `
    <div class="cat-card" onclick="filterCategory('${c.name}')" style="border-color:${c.color}22">
      <i class="${c.icon}" style="color:${c.color}"></i>
      <span>${c.name}</span>
      <div class="cat-count">${count} title${count !== 1 ? 's' : ''}</div>
    </div>`;
  }).join('');
}
function buildContinue() {
  const grid = document.getElementById('continueGrid');
  const section = document.getElementById('continue-section');
  if (!grid || !section) return;
  if (!continueWatching.length) { section.classList.add('hidden'); return; }
  section.classList.remove('hidden');
  grid.innerHTML = continueWatching.map(id => MOVIES.find(m => m.id === id)).filter(Boolean).map(createCard).join('');
}
function buildFavorites() {
  const grid  = document.getElementById('favGrid');
  const empty = document.getElementById('favEmpty');
  if (!grid || !empty) return;
  const movies = favorites.map(id => MOVIES.find(m => m.id === id)).filter(Boolean);
  grid.innerHTML = movies.map(createCard).join('');
  empty.classList.toggle('hidden', movies.length > 0);
}
function buildFilterYears() {
  const sel = document.getElementById('filterYear');
  if (!sel) return;
  [...new Set(MOVIES.map(m => m.year))].sort((a, b) => b - a)
    .forEach(y => sel.innerHTML += `<option value="${y}">${y}</option>`);
}

/* ===== FILTER ===== */
function filterCategory(cat) {
  currentCatFilter = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.textContent === cat));
  if (cat === 'All') { backToHome(); return; }
  document.getElementById('cat-results')?.classList.remove('hidden');
  const catTitle = document.getElementById('catResultTitle');
  if (catTitle) catTitle.innerHTML = `<i class="fa-solid fa-filter"></i> ${cat}`;
  ['trending','new-releases','popular','series','categories','search-section'].forEach(id => {
    const s = document.getElementById(id) || document.getElementById(id + '-section');
    if (s) s.classList.add('hidden');
  });
  applyFilters();
  document.getElementById('cat-results')?.scrollIntoView({ behavior: 'smooth' });
  toggleSidebar();
}
function applyFilters() {
  let movies = MOVIES.filter(m => m.category.includes(currentCatFilter));
  const year    = document.getElementById('filterYear')?.value;
  const rating  = document.getElementById('filterRating')?.value;
  const quality = document.getElementById('filterQuality')?.value;
  if (year)    movies = movies.filter(m => m.year == year);
  if (rating)  movies = movies.filter(m => m.rating >= +rating);
  if (quality) movies = movies.filter(m => m.quality === quality);
  const grid = document.getElementById('catResultGrid');
  if (grid) grid.innerHTML = movies.length
    ? movies.map(createCard).join('')
    : `<p class="empty-msg">No movies found for this filter.</p>`;
}
function backToHome() {
  document.getElementById('cat-results')?.classList.add('hidden');
  document.getElementById('search-section')?.classList.add('hidden');
  ['trending','new-releases','popular','series','categories'].forEach(id => {
    const s = document.getElementById(id);
    if (s) s.classList.remove('hidden');
  });
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.textContent === 'All'));
  currentCatFilter = '';
}

/* ===== SEARCH ===== */
function liveSearch(q) {
  const dropdown = document.getElementById('search-results');
  if (!dropdown) return;
  if (!q.trim()) { dropdown.classList.remove('open'); return; }
  const results = MOVIES.filter(m => m.title.toLowerCase().includes(q.toLowerCase())).slice(0, 6);
  if (!results.length) {
    dropdown.innerHTML = '<div class="search-item"><div class="search-item-info"><strong>No results found</strong></div></div>';
    dropdown.classList.add('open'); return;
  }
  dropdown.innerHTML = results.map(m => `
    <div class="search-item" onclick="openModal(MOVIES.find(x=>x.id===${m.id}));document.getElementById('search-results').classList.remove('open')">
      <img src="${m.poster}" alt="${m.title}" onerror="this.style.display='none'"/>
      <div class="search-item-info">
        <strong>${m.title}</strong>
        <span>${m.year} • ${m.genre} • ${m.quality}</span>
      </div>
    </div>`).join('');
  dropdown.classList.add('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrap'))   document.getElementById('search-results')?.classList.remove('open');
  if (!e.target.closest('.profile-wrap'))  document.getElementById('profileDrop')?.classList.remove('open');
});

/* ===================================================================
   MODAL – Open & Populate
   =================================================================== */
function openModal(m) {
  if (!m) return;
  currentModal = m;
  currentEpisode = null;
  stopAllMedia();

  document.getElementById('modalHero')?.style.setProperty('background-image', `url('${m.backdrop}')`);
  const el = id => document.getElementById(id);
  if (el('modalPoster'))  el('modalPoster').src = m.poster;
  if (el('modalTitle'))   el('modalTitle').textContent = m.title;
  if (el('modalDesc'))    el('modalDesc').textContent  = m.desc;
  if (el('modalMeta')) el('modalMeta').innerHTML = `
    <span class="rating"><i class="fa-solid fa-star"></i> ${m.rating}/10</span>
    <span>${m.year}</span><span>•</span><span>${m.duration}</span>
    <span>•</span><span>${m.genre}</span>`;
  if (el('modalBadges')) el('modalBadges').innerHTML = `
    <span class="modal-badge quality">${m.quality}</span>
    <span class="modal-badge genre">${m.genre}</span>
    <span class="modal-badge year">${m.year}</span>
    ${m.isSeries ? '<span class="modal-badge quality" style="background:#7c3aed">SERIES</span>' : ''}`;

  const isFav = favorites.includes(m.id);
  if (el('modalFav')) {
    el('modalFav').innerHTML = `<i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>`;
    el('modalFav').className = `btn-fav ${isFav ? 'active' : ''}`;
  }

  /* ---- Rating stars ---- */
  if (el('ratingStars')) el('ratingStars').innerHTML = [1,2,3,4,5].map(i =>
    `<button class="star-btn" onclick="rateMovie(${i},this.parentElement)"><i class="fa-solid fa-star"></i></button>`
  ).join('');

  /* ---- Watch Now / Series branching ---- */
  const watchBtn = el('modalWatch');
  if (m.type === 'series' && m.seasons?.length) {
    if (watchBtn) watchBtn.style.display = 'none';
    buildSeriesPanel(m);
    buildDownloadHub(m.downloads, null); // show series-level downloads initially
  } else {
    if (watchBtn) {
      watchBtn.style.display = '';
      watchBtn.innerHTML = '<i class="fa-solid fa-play"></i> Watch Now';
      watchBtn.onclick = () => { addContinue(m.id); playVideo(m.video_url); };
    }
    removeSeriesPanel();
    buildDownloadHub(m.downloads, null);
  }

  /* ---- Trailer button ---- */
  const trailerBtn = el('modalTrailer');
  if (trailerBtn) trailerBtn.onclick = () => playVideo(m.trailer);

  /* ---- Stand-alone Download button (opens hub, scrolls) ---- */
  const dlBtn = el('modalDl');
  if (dlBtn) dlBtn.onclick = () => el('downloadHub')?.scrollIntoView({ behavior: 'smooth' });

  el('movieModal')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ===================================================================
   UNIFIED VIDEO PLAYER
   Plays any URL (Drive, YouTube, local) in the iframe player inside modal
   =================================================================== */
function playVideo(url) {
  if (!url) { showNotif('Video not available. 🎥'); return; }

  stopAllMedia();

  const playerWrap  = document.getElementById('modalPlayerWrap');
  const playerFrame = document.getElementById('modalPlayerFrame');
  const heroEl      = document.getElementById('modalHero');

  if (!playerWrap || !playerFrame) return;

  const embedUrl = getDriveEmbedUrl(url);
  if (!embedUrl) { showNotif('Unable to load this video.'); return; }

  playerFrame.src = embedUrl;
  playerWrap.classList.remove('hidden');

  if (heroEl) heroEl.style.opacity = '0.15';
  playerWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showNotif('▶ Loading player… 🎬');
}

function stopAllMedia() {
  const playerWrap  = document.getElementById('modalPlayerWrap');
  const playerFrame = document.getElementById('modalPlayerFrame');
  const heroEl      = document.getElementById('modalHero');
  if (playerFrame) playerFrame.src = '';
  if (playerWrap)  playerWrap.classList.add('hidden');
  if (heroEl)      heroEl.style.opacity = '1';
}

/* ===================================================================
   SERIES PANEL – Seasons & Episodes grid inside modal
   =================================================================== */
function buildSeriesPanel(series) {
  removeSeriesPanel();
  const anchor = document.getElementById('modalWatch');
  if (!anchor) return;

  const panel = document.createElement('div');
  panel.id = 'seriesPanel';

  const seasonsHtml = series.seasons.map((season, sIdx) => {
    const epCount = season.episodes.length;
    const episodesHtml = season.episodes.map((ep) => `
      <div class="episode-row" onclick="playEpisode(${series.id}, ${season.season_number}, ${ep.episode_number})" title="${ep.title}">
        <div class="ep-num">${ep.episode_number}</div>
        <div class="ep-info">
          <div class="ep-title">${ep.title}</div>
        </div>
        <i class="fa-solid fa-circle-play ep-play-icon"></i>
      </div>`).join('');

    return `
      <div class="season-block">
        <div class="season-header" onclick="toggleSeason(this)">
          <span>Season ${season.season_number}</span>
          <span class="ep-count">${epCount} episode${epCount !== 1 ? 's' : ''}</span>
          <i class="fa-solid fa-chevron-down chevron"></i>
        </div>
        <div class="season-body ${sIdx === 0 ? 'open' : ''}">
          ${episodesHtml}
        </div>
      </div>`;
  }).join('');

  panel.innerHTML = `
    <div class="series-label"><i class="fa-solid fa-tv"></i> <span>Seasons &amp; Episodes</span></div>
    ${seasonsHtml}`;

  anchor.parentNode.insertBefore(panel, anchor);
}

function removeSeriesPanel() {
  document.getElementById('seriesPanel')?.remove();
}

function toggleSeason(headerEl) {
  const body    = headerEl.nextElementSibling;
  const chevron = headerEl.querySelector('.chevron');
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  if (chevron) chevron.style.transform = isOpen ? 'rotate(180deg)' : '';
}

/* Play an episode: look up its data, play video, update download hub */
function playEpisode(seriesId, seasonNum, epNum) {
  const series = MOVIES.find(m => m.id === seriesId);
  if (!series) return;
  const season  = series.seasons.find(s => s.season_number === seasonNum);
  if (!season) return;
  const ep = season.episodes.find(e => e.episode_number === epNum);
  if (!ep) return;

  currentEpisode = ep;
  addContinue(seriesId);
  playVideo(ep.video_url);

  // Highlight active episode row
  document.querySelectorAll('.episode-row').forEach(r => r.classList.remove('ep-active'));
  const rows = document.querySelectorAll('.episode-row');
  rows.forEach(r => {
    if (r.title === ep.title) r.classList.add('ep-active');
  });

  // Update download hub for this episode
  buildDownloadHub(ep.downloads, ep);
  document.getElementById('downloadHub')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showNotif(`▶ S${seasonNum}E${epNum} – ${ep.title}`);
}

/* ===================================================================
   GLOW DOWNLOAD HUB
   =================================================================== */
function buildDownloadHub(downloads, episode) {
  const hub = document.getElementById('downloadHub');
  if (!hub) return;

  const label = episode
    ? `<div class="hub-ep-label"><i class="fa-solid fa-clapperboard"></i> Episode: ${episode.title}</div>`
    : '';

  const qualityColors = { '4K UHD':'#a855f7', '2160p':'#a855f7', '1080p HD':'#00d4ff', '1080p':'#00d4ff', '720p HD':'#10b981', '720p':'#10b981', '480p SD':'#f59e0b', '480p':'#f59e0b' };
  const getColor = q => {
    for (const [key, val] of Object.entries(qualityColors)) {
      if (q.toLowerCase().includes(key.toLowerCase().split(' ')[0])) return val;
    }
    return '#00d4ff';
  };

  const buttons = (downloads || []).map(d => {
    const color = getColor(d.q);
    return `
    <button class="hub-dl-btn" onclick="triggerDownload('${d.url || '#'}','${d.q}','${(d.size||'').replace(/'/g,"\\'")}',this)"
            style="--hub-color:${color}">
      <span class="hub-badge" style="background:${color};color:${color === '#f59e0b' ? '#000':'#000'}">${d.q}</span>
      <span class="hub-info">
        <span class="hub-title">Download</span>
        <span class="hub-size">${d.size || ''}</span>
      </span>
      <span class="hub-arrow"><i class="fa-solid fa-arrow-down"></i></span>
    </button>`;
  }).join('');

  hub.innerHTML = `
    <div class="hub-header">
      <i class="fa-solid fa-satellite-dish hub-header-icon"></i>
      <span>Download Hub</span>
    </div>
    ${label}
    <div class="hub-grid">${buttons || '<p class="hub-empty">No downloads available.</p>'}</div>
    <div class="hub-spinner hidden" id="hubSpinner">
      <div class="hub-spin-ring"></div>
      <span>Preparing link…</span>
    </div>`;
}

function triggerDownload(url, quality, size, btnEl) {
  const spinner = document.getElementById('hubSpinner');
  const allBtns = document.querySelectorAll('.hub-dl-btn');

  if (spinner) spinner.classList.remove('hidden');
  allBtns.forEach(b => b.disabled = true);

  setTimeout(() => {
    if (spinner) spinner.classList.add('hidden');
    allBtns.forEach(b => b.disabled = false);

    const realUrl = resolveDownloadUrl(url);
    if (realUrl) {
      window.open(realUrl, '_blank');
      showNotif(`✅ Download started: ${quality} (${size}) 📥`);
    } else {
      showNotif(`⚠️ No direct link available yet for ${quality}. Add a Drive URL to the data.`);
    }
  }, 1100);

  showNotif(`⏳ Preparing ${quality} download… please wait.`);
}

/* ===== CLOSE MODAL ===== */
function closeModal(e) {
  if (e.target.id === 'movieModal') closeModalDirect();
}
function closeModalDirect() {
  stopAllMedia();
  document.getElementById('movieModal')?.classList.remove('active');
  document.body.style.overflow = '';
  removeSeriesPanel();
}

/* ===== OPEN TRAILER DIRECT (from hero) ===== */
function openTrailerDirect(m) {
  openModal(m);
  setTimeout(() => playVideo(m.trailer), 120);
}

/* ===== DOWNLOAD MODAL (Card button) ===== */
function openDownload(m) {
  const titleEl    = document.getElementById('dlMovieTitle');
  const listEl     = document.getElementById('dlQualityList');
  const progressEl = document.getElementById('dlProgress');
  const modalEl    = document.getElementById('dlModal');
  if (!titleEl || !listEl || !modalEl) return;

  titleEl.textContent = m.title;
  const qualityColors = { '4K UHD':'#a855f7', '1080p HD':'#00d4ff', '720p HD':'#10b981', '480p SD':'#f59e0b' };
  const getColor = q => {
    for (const [key, val] of Object.entries(qualityColors)) {
      if (q.toLowerCase().includes(key.toLowerCase().split(' ')[0])) return val;
    }
    return '#00d4ff';
  };
  listEl.innerHTML = (m.downloads || []).map(d => {
    const c = getColor(d.q);
    return `
    <button class="dl-quality-btn" onclick="startDownload('${d.url || '#'}','${d.q}','${m.title}')">
      <span class="q-label">
        <span class="q-badge" style="background:${c};color:#000">${d.q}</span>
        <span>${m.title}</span>
      </span>
      <span class="q-size">${d.size}</span>
    </button>`;
  }).join('');

  if (progressEl) progressEl.classList.add('hidden');
  modalEl.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDlModal(e) {
  if (e.target.id === 'dlModal') {
    document.getElementById('dlModal')?.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function startDownload(url, quality, title) {
  const prog   = document.getElementById('dlProgress');
  const fill   = document.getElementById('dlFill');
  const status = document.getElementById('dlStatus');
  if (!prog || !fill || !status) return;
  prog.classList.remove('hidden');
  fill.style.width = '0%';
  status.textContent = 'Preparing download…';
  let pct = 0;
  const realUrl = resolveDownloadUrl(url);
  const iv = setInterval(() => {
    pct += Math.random() * 8 + 2;
    fill.style.width = Math.min(pct, 100) + '%';
    if (pct < 30) status.textContent = 'Connecting to server…';
    else if (pct < 60) status.textContent = `Downloading ${quality}…`;
    else if (pct < 90) status.textContent = 'Almost done…';
    else {
      clearInterval(iv);
      if (realUrl) {
        status.textContent = `✅ Opening download: ${title} [${quality}]`;
        setTimeout(() => {
          window.open(realUrl, '_blank');
          if (prog) prog.classList.add('hidden');
        }, 500);
      } else {
        status.textContent = `⚠️ No link for ${title} [${quality}] – add a Drive URL to the data.`;
        setTimeout(() => { if (prog) prog.classList.add('hidden'); }, 2500);
      }
    }
  }, 180);
  showNotif(`Downloading ${title} in ${quality}… 📥`);
}

/* ===== FAVORITES ===== */
function toggleFavModal() {
  if (!currentModal) return;
  toggleFav(currentModal.id, document.getElementById('modalFav'));
}
function toggleFav(id, btn) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    if (btn) { btn.classList.add('active'); btn.innerHTML = '<i class="fa-solid fa-heart"></i>'; }
    showNotif('Added to favorites ❤️');
  } else {
    favorites.splice(idx, 1);
    if (btn) { btn.classList.remove('active'); btn.innerHTML = '<i class="fa-regular fa-heart"></i>'; }
    showNotif('Removed from favorites');
  }
  localStorage.setItem('mf_favorites', JSON.stringify(favorites));
  buildFavorites();
}

function addContinue(id) {
  if (!continueWatching.includes(id)) {
    continueWatching.unshift(id);
    if (continueWatching.length > 10) continueWatching.pop();
    localStorage.setItem('mf_continue', JSON.stringify(continueWatching));
    buildContinue();
    document.getElementById('continue-section')?.classList.remove('hidden');
  }
}

function rateMovie(n, container) {
  if (!container) return;
  container.querySelectorAll('.star-btn').forEach((b, i) => b.classList.toggle('active', i < n));
  showNotif(`You rated this ${n}/5 ⭐`);
}

/* ===== AUTH ===== */
function openAuth(tab) {
  document.getElementById('authModal')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  switchTab(tab);
}
function closeAuth(e) {
  if (e.target.id === 'authModal') {
    document.getElementById('authModal')?.classList.remove('active');
    document.body.style.overflow = '';
  }
}
function switchTab(tab) {
  document.getElementById('loginTab')?.classList.toggle('active', tab === 'login');
  document.getElementById('registerTab')?.classList.toggle('active', tab === 'register');
  document.getElementById('loginForm')?.classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm')?.classList.toggle('hidden', tab !== 'register');
}
function fakeLogin() {
  document.getElementById('authModal')?.classList.remove('active');
  document.body.style.overflow = '';
  showNotif('Welcome to MupenziFilms! 🎉');
}

/* ===== PROFILE / SECTION ===== */
function toggleProfile() { document.getElementById('profileDrop')?.classList.toggle('open'); }
function showSection(section) {
  const map = { favorites: 'favorites-section', continue: 'continue-section' };
  const el = document.getElementById(map[section]);
  if (el) { el.classList.remove('hidden'); el.scrollIntoView({ behavior: 'smooth' }); }
}

/* ===== NOTIFICATIONS ===== */
let notifTimeout;
function showNotif(msg) {
  const el = document.getElementById('notification');
  const textEl = document.getElementById('notif-text');
  if (!el || !textEl) return;
  textEl.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(notifTimeout);
  notifTimeout = setTimeout(() => el.classList.add('hidden'), 4000);
}
function closeNotif() { document.getElementById('notification')?.classList.add('hidden'); }
function showNotifDelayed() { setTimeout(() => showNotif('Welcome to MupenziFilms! 🎬'), 1500); }

/* ===== TYPING ANIMATION ===== */
function startTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;
  function type() {
    const phrase = typingPhrases[typingIdx];
    el.textContent = isDeleting ? phrase.slice(0, charIdx--) : phrase.slice(0, charIdx++);
    if (!isDeleting && charIdx > phrase.length) { isDeleting = true; setTimeout(type, 1800); return; }
    if (isDeleting && charIdx < 0) { isDeleting = false; typingIdx = (typingIdx + 1) % typingPhrases.length; charIdx = 0; }
    setTimeout(type, isDeleting ? 50 : 80);
  }
  type();
}

/* ===== SCROLL WATCHER ===== */
function startScrollWatcher() {
  const nav    = document.getElementById('navbar');
  const topBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    if (nav)    nav.classList.toggle('scrolled', window.scrollY > 50);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

/* ===== PARTICLES ===== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [], W, H, animId;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W; this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.dx = (Math.random() - 0.5) * 0.3; this.dy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.7 ? '#e50914' : Math.random() > 0.5 ? '#00d4ff' : '#ffffff';
    }
    update() {
      this.x += this.dx; this.y += this.dy;
      if (this.x < -10 || this.x > W+10 || this.y < -10 || this.y > H+10) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
      ctx.fillStyle = this.color; ctx.globalAlpha = this.alpha; ctx.fill();
    }
  }
  for (let i = 0; i < 80; i++) particles.push(new Particle());
  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    ctx.globalAlpha = 1;
    animId = requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('beforeunload', () => {
    if (animId) cancelAnimationFrame(animId);
    if (window.heroInterval) clearInterval(window.heroInterval);
  });
}

/* ===== GLOBAL EXPORTS ===== */
window.openModal        = openModal;
window.openDownload     = openDownload;
window.toggleFav        = toggleFav;
window.toggleFavModal   = toggleFavModal;
window.filterCategory   = filterCategory;
window.showSection      = showSection;
window.toggleSidebar    = toggleSidebar;
window.goToHero         = goToHero;
window.loadMore         = loadMore;
window.startDownload    = startDownload;
window.rateMovie        = rateMovie;
window.openAuth         = openAuth;
window.closeAuth        = closeAuth;
window.switchTab        = switchTab;
window.fakeLogin        = fakeLogin;
window.toggleProfile    = toggleProfile;
window.closeModal       = closeModal;
window.closeModalDirect = closeModalDirect;
window.closeDlModal     = closeDlModal;
window.closeNotif       = closeNotif;
window.liveSearch       = liveSearch;
window.backToHome       = backToHome;
window.applyFilters     = applyFilters;
window.playEpisode      = playEpisode;
window.toggleSeason     = toggleSeason;
window.triggerDownload  = triggerDownload;
window.stopAllMedia     = stopAllMedia;