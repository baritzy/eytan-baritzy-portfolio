/* ============================================
   EYTAN BARITZY — PORTFOLIO SCRIPT
   ============================================ */

'use strict';

/* ---------- DATA ---------- */
const VIDEOS = [
  // וידאו קליפים
  { id: 'mOM1nqNq_bs', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'x6ezbFpkGlw', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'KeYHzuJ7cHg', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'NHT6CxNF188', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'HIhGMmj2d3s', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'lazm960XcSk', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  { id: 'nTMyCeLop2E', platform: 'youtube', category: 'music-video', label: 'קליפ' },
  // פרסומות
  { id: 'QlwSvlwniJs', platform: 'youtube', category: 'commercial', label: 'פרסומת' },
  { id: 'XagNjRLeMHk', platform: 'youtube', category: 'commercial', label: 'פרסומת' },
  { id: 'UvOedbKKF1o', platform: 'youtube', category: 'commercial', label: 'פרסומת' },
  // מערכונים
  { id: 'FWHsQWinmXI', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: 'Rs9-EeD4dgE', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: '_QyP1SWP3lM', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: 'Xg4YMhO7Z4Q', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: '55p66__x2cs', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: 'g47FZMSQkmY', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  { id: '78p714WZ5x8', platform: 'youtube', category: 'sketch', label: 'מערכון' },
  // שימוש עצמי
  {
    id: '220352634',
    platform: 'vimeo',
    category: 'personal',
    label: 'שימוש עצמי',
    title: 'שימוש עצמי - פיילוט לסדרה קומית מאת איתן בריצי',
  },
  // AI
  { id: 'urClZGZenJ4', platform: 'youtube', category: 'ai', label: 'AI', short: true },
  { id: 'p74TE_2YSvI', platform: 'youtube', category: 'ai', label: 'AI', short: true },
  { id: 'sHMjyhogTnI', platform: 'youtube', category: 'ai', label: 'AI', short: true },
  { id: '3wTpFRefHg4', platform: 'youtube', category: 'ai', label: 'AI' },
  { id: 'MLsqDdDuCLg', platform: 'youtube', category: 'ai', label: 'AI' },
];

/* Cache for fetched titles */
const titleCache = {};

/* ---------- HELPERS ---------- */
function thumbUrl(video) {
  if (video.platform === 'vimeo') {
    return `https://vumbnail.com/${video.id}.jpg`;
  }
  return `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
}

function thumbFallback(video) {
  if (video.platform === 'vimeo') return '';
  return `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`;
}

function embedUrl(video) {
  if (video.platform === 'vimeo') {
    return `https://player.vimeo.com/video/${video.id}?autoplay=1&title=0&byline=0`;
  }
  return `https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;
}

function watchUrl(video) {
  if (video.platform === 'vimeo') return `https://vimeo.com/${video.id}`;
  return `https://www.youtube.com/watch?v=${video.id}`;
}

/* ---------- GRID ---------- */
function buildGrid(filter) {
  const grid = document.getElementById('grid');

  if (filter === 'personal') {
    grid.className = 'grid';
    buildPersonalView(grid);
    return;
  }

  const visible = filter === 'all'
    ? VIDEOS.filter(v => v.category !== 'personal')
    : VIDEOS.filter(v => v.category === filter);

  grid.className = filter === 'ai' ? 'grid grid--ai' : 'grid';
  grid.innerHTML = '';

  if (visible.length === 0) {
    grid.innerHTML = `<p class="empty-state">בקרוב...</p>`;
    return;
  }

  visible.forEach((video, i) => {
    const card = createCard(video, i);
    grid.appendChild(card);
    if (!video.title) fetchAndSetTitle(video);
  });
}

function buildPersonalView(grid) {
  const video = VIDEOS.find(v => v.category === 'personal');
  if (!video) return;

  grid.innerHTML = `
    <div class="featured-view">
      <h2 class="featured-title">${video.title}</h2>
      <div class="featured-player">
        <iframe
          src="https://player.vimeo.com/video/${video.id}?title=0&byline=0&portrait=0&color=d4a853"
          allowfullscreen
          allow="autoplay; fullscreen; picture-in-picture"
          title="${video.title}"
        ></iframe>
      </div>
      <div class="featured-awards">
        <div class="award-item">
          <span class="award-star">★</span>
          <p>זוכה פרס הפיילוט הטוב ביותר בפסטיבל קולנוע דרום 2017</p>
        </div>
        <div class="award-item">
          <span class="award-star">★</span>
          <p>בחירה רשמית של פסטיבל Itvfest 2017 בורמונט, ארה&quot;ב</p>
        </div>
      </div>
    </div>
  `;
}

function createCard(video, index) {
  const card = document.createElement('article');
  card.className = video.short ? 'card card--short' : 'card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.style.animationDelay = `${Math.min(index * 55, 400)}ms`;

  const cachedTitle = video.title || titleCache[video.id] || '';
  const thumb = thumbUrl(video);
  const fb    = thumbFallback(video);

  card.innerHTML = `
    <img
      class="card-thumb"
      src="${thumb}"
      alt="${cachedTitle || video.label}"
      loading="lazy"
    >
    <div class="card-badge">${video.label}</div>
    <div class="card-play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><polygon points="6,3 20,12 6,21"/></svg>
    </div>
    <div class="card-overlay">
      <div class="card-category">${video.label}</div>
      <div class="card-title" data-title="${video.id}">
        ${cachedTitle}
      </div>
    </div>
  `;

  /* Thumbnail fallback */
  const img = card.querySelector('.card-thumb');
  img.addEventListener('error', () => {
    if (fb && img.src !== fb) img.src = fb;
  });

  /* Open lightbox */
  const open = () => openLightbox(video);
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });

  return card;
}

/* ---------- TITLE FETCH ---------- */
async function fetchAndSetTitle(video) {
  const { id, platform } = video;
  if (titleCache[id]) return updateTitleEls(id, titleCache[id]);

  try {
    const oEmbedUrl = platform === 'vimeo'
      ? `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}`
      : `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;

    const res = await fetch(oEmbedUrl);
    if (!res.ok) return;
    const { title } = await res.json();
    titleCache[id] = title;
    updateTitleEls(id, title);
  } catch (_) { /* silent */ }
}

function updateTitleEls(id, title) {
  document.querySelectorAll(`[data-title="${id}"]`).forEach(el => {
    el.textContent = title;
  });
}

/* ---------- LIGHTBOX ---------- */
const lightbox  = document.getElementById('lightbox');
const iframe    = document.getElementById('lightboxIframe');
const titleEl   = document.getElementById('lightboxTitle');
const closeBtn  = document.getElementById('lightboxClose');
const backdrop  = document.getElementById('lightboxBackdrop');
const fallbackLink = document.getElementById('lightboxFallback');

let currentVideo = null;

function openLightbox(video) {
  currentVideo = video;
  const title = video.title || titleCache[video.id] || '';
  iframe.src = embedUrl(video);
  titleEl.textContent = title;
  fallbackLink.href = watchUrl(video);
  fallbackLink.textContent = video.platform === 'vimeo'
    ? 'פתח ב-Vimeo'
    : 'פתח ב-YouTube';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  iframe.src = '';
  currentVideo = null;
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeLightbox);
backdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});

/* ---------- FILTERS ---------- */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    buildGrid(btn.dataset.filter);
  });
});

/* ---------- NAV SCROLL ---------- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ---------- INIT ---------- */
buildGrid('ai');
