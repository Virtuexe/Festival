/**
 * Festivalový webový skript (Client-side)
 * Spravuje:
 *  1. Mobilní menu (hamburger toggle)
 *  2. Načtení a zobrazení dat z data.json
 *  3. Filtrování programu podle dne a scény
 *  4. Fulltextové vyhledávání v účinkujících a programu
 *  5. Osobní program (Můj program) přes localStorage
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Globální stav aplikace ---
  let festivalData = {
    festival: {},
    stages: [],
    artists: [],
    program: [],
    highlights: []
  };

  const STORAGE_KEY = 'aetheria_fav_programs';
  let userFavorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  // --- Elementy DOM ---
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const favCountBadge = document.getElementById('favCountBadge');
  const programTimeline = document.getElementById('programTimeline');
  const artistsGrid = document.getElementById('artistsGrid');
  const stagesList = document.getElementById('stagesList');
  const daysFilter = document.getElementById('daysFilter');
  const stageSelect = document.getElementById('stageSelect');
  const globalSearch = document.getElementById('globalSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const searchResults = document.getElementById('searchResults');
  const navFavoritesBtn = document.getElementById('navFavoritesBtn');

  // Aktivní filtry
  let activeDay = 'all';
  let activeStage = 'all';
  let showOnlyFavorites = false;

  // --- 1. Mobilní navigace ---
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Zavřít menu při kliknutí na odkaz
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 2. Načtení dat ---
  async function loadFestivalData() {
    // 1. Přednostně použijeme globální data z data.js (funguje i při přímém otevření dvojklikem na file://)
    if (window.FESTIVAL_DATA && window.FESTIVAL_DATA.festival) {
      festivalData = window.FESTIVAL_DATA;
      initApp();
      return;
    }

    // 2. Pokud data.js není, zkusíme načíst přes fetch z ../data.json
    try {
      const response = await fetch('../data.json');
      if (!response.ok) {
        throw new Error(`HTTP chyba: ${response.status}`);
      }
      festivalData = await response.json();
      initApp();
    } catch (err) {
      console.warn('Nepodařilo se načíst ../data.json přes fetch.', err);
      renderFallbackNotice();
    }
  }

  function renderFallbackNotice() {
    if (programTimeline) {
      programTimeline.innerHTML = `
        <div class="info-card" style="border-left: 4px solid var(--color-accent);">
          <p><strong>💡 Tip pro spuštění:</strong> Prohlížeče z bezpečnostních důvodů blokují <code>fetch()</code> na lokálním protokolu <code>file:///</code>.</p>
          <p>Spusťte prosím jednoduchý lokální server (např. <code>python -m http.server</code> nebo VS Code Live Server) pro plné dynamické načtení z <code>data.json</code>.</p>
        </div>
      `;
    }
  }

  // --- 3. Inicializace rozhraní ---
  function initApp() {
    updateFavBadge();
    renderStages();
    renderArtists();
    renderProgram();
    setupEventListeners();
  }

  function updateFavBadge() {
    if (favCountBadge) {
      favCountBadge.textContent = userFavorites.length;
    }
  }

  // --- 4. Renderování scén ---
  function renderStages() {
    if (!stagesList || !festivalData.stages) return;
    stagesList.innerHTML = festivalData.stages.map(st => `
      <article class="stage-card">
        <h3>${escapeHtml(st.name)}</h3>
        <p><strong>Kapacita:</strong> ${st.capacity.toLocaleString()} návštěvníků (${escapeHtml(st.type)})</p>
        <p style="margin-top: 0.5rem;">${escapeHtml(st.description)}</p>
        <p style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--color-accent);">📍 ${escapeHtml(st.location_hint)}</p>
      </article>
    `).join('');
  }

  // --- 5. Renderování účinkujících ---
  function renderArtists(artistsToRender = festivalData.artists) {
    if (!artistsGrid || !artistsToRender) return;
    
    // Zobrazíme prvních 12 nebo filtrované
    const displayArtists = artistsToRender.slice(0, 24);
    
    artistsGrid.innerHTML = displayArtists.map(a => `
      <article class="artist-card" id="artist-${a.id}">
        <h3 class="artist-name">${escapeHtml(a.name)}</h3>
        <div class="artist-genre">${escapeHtml(a.genre)} • ${escapeHtml(a.country)}</div>
        <p class="artist-bio">${escapeHtml(a.bio)}</p>
      </article>
    `).join('');
  }

  // --- 6. Renderování programu s filtry ---
  function renderProgram() {
    if (!programTimeline || !festivalData.program) return;

    let filtered = festivalData.program;

    // Filtr dne
    if (activeDay !== 'all') {
      filtered = filtered.filter(item => item.day === activeDay);
    }

    // Filtr scény
    if (activeStage !== 'all') {
      filtered = filtered.filter(item => item.stage_id === activeStage);
    }

    // Filtr oblíbených
    if (showOnlyFavorites) {
      filtered = filtered.filter(item => userFavorites.includes(item.id));
    }

    if (filtered.length === 0) {
      programTimeline.innerHTML = `
        <div class="info-card" style="text-align: center; padding: 2rem;">
          <p>Pro vybrané filtry nebyla nalezena žádná vystoupení.</p>
          ${showOnlyFavorites ? '<p><small>Zatím nemáte v oblíbených žádné položky. Přidejte si je kliknutím na hvězdičku ⭐.</small></p>' : ''}
        </div>
      `;
      return;
    }

    programTimeline.innerHTML = filtered.map(item => {
      const isFav = userFavorites.includes(item.id);
      const stage = festivalData.stages.find(s => s.id === item.stage_id) || { name: item.stage_id };
      const artist = festivalData.artists.find(a => a.id === item.artist_id) || { name: 'Účinkující', genre: '' };
      const dayObj = (festivalData.festival.days || []).find(d => d.id === item.day) || { label: item.day };
      const isHighlight = (festivalData.highlights || []).includes(item.id);

      return `
        <article class="program-card ${isHighlight ? 'highlight' : ''}" data-id="${item.id}">
          <div class="card-header-line">
            <time class="program-time">${item.start_time} – ${item.end_time}</time>
            <button class="fav-btn" data-prog-id="${item.id}" aria-label="${isFav ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}">
              ${isFav ? '⭐' : '☆'}
            </button>
          </div>
          <div class="program-artist">${escapeHtml(artist.name)}</div>
          <div class="program-meta">
            <span class="meta-pill">🎪 ${escapeHtml(stage.name)}</span>
            <span class="meta-pill">📅 ${escapeHtml(dayObj.label || dayObj.name)}</span>
            <span class="meta-pill">🎵 ${escapeHtml(artist.genre)}</span>
          </div>
        </article>
      `;
    }).join('');

    // Navěšení posluchačů na tlačítka hvězdiček
    programTimeline.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-prog-id');
        toggleFavorite(id);
      });
    });
  }

  // --- 7. Oblíbené položky (Můj program) ---
  function toggleFavorite(id) {
    if (userFavorites.includes(id)) {
      userFavorites = userFavorites.filter(favId => favId !== id);
    } else {
      userFavorites.push(id);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userFavorites));
    updateFavBadge();
    renderProgram();
  }

  // --- 8. Vyhledávání ---
  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      return;
    }

    if (clearSearchBtn) clearSearchBtn.hidden = false;

    // Hledání v účinkujících
    const matchedArtists = festivalData.artists.filter(a => 
      a.name.toLowerCase().includes(q) || 
      a.genre.toLowerCase().includes(q) ||
      a.bio.toLowerCase().includes(q)
    );

    // Hledání v programu
    const matchedPrograms = festivalData.program.filter(p => {
      const art = festivalData.artists.find(a => a.id === p.artist_id);
      const st = festivalData.stages.find(s => s.id === p.stage_id);
      return (
        (art && art.name.toLowerCase().includes(q)) ||
        (st && st.name.toLowerCase().includes(q)) ||
        (art && art.genre.toLowerCase().includes(q))
      );
    });

    if (matchedArtists.length === 0 && matchedPrograms.length === 0) {
      searchResults.innerHTML = `
        <div class="info-card">
          <p>Pro výraz „<strong>${escapeHtml(query)}</strong>“ nebyly nalezeny žádné výsledky.</p>
        </div>
      `;
      return;
    }

    searchResults.innerHTML = `
      <div class="info-card" style="border: 1px solid var(--color-accent);">
        <p><strong>Nalezeno:</strong> ${matchedArtists.length} interpretů, ${matchedPrograms.length} vystoupení</p>
        <ul style="margin-top: 0.5rem; padding-left: 1.25rem;">
          ${matchedArtists.slice(0, 5).map(a => `
            <li><strong>${escapeHtml(a.name)}</strong> (${escapeHtml(a.genre)})</li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  // --- 9. Event Listeners ---
  function setupEventListeners() {
    // Filtry dnů
    if (daysFilter) {
      daysFilter.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          daysFilter.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
          activeDay = btn.getAttribute('data-day');
          showOnlyFavorites = false;
          renderProgram();
        });
      });
    }

    // Filtr scén
    if (stageSelect) {
      stageSelect.addEventListener('change', (e) => {
        activeStage = e.target.value;
        renderProgram();
      });
    }

    // Tlačítko "Můj program" v navigaci
    if (navFavoritesBtn) {
      navFavoritesBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showOnlyFavorites = !showOnlyFavorites;
        renderProgram();
        document.getElementById('program').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Vyhledávání
    if (globalSearch) {
      globalSearch.addEventListener('input', (e) => {
        handleSearch(e.target.value);
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        globalSearch.value = '';
        handleSearch('');
        globalSearch.focus();
      });
    }
  }

  // Pomocná funkce proti XSS
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Spuštění
  loadFestivalData();
});
