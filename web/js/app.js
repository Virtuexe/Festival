/**
 * Festivalový webový skript (Client-side) – Aetheria Festival 2027
 * Spravuje:
 *  1. Vždy viditelnou hlavičku a aktivní stav sekcí (Harmonogram / Účinkující / Scény)
 *  2. Načtení dat z data.js / data.json
 *  3. Řádkový harmonogram s filtry dne, scény, zvýrazněním vybraného koncertu a řazením po půlnoci
 *  4. Okamžité vyhledávání s přímým zobrazením dne, času a scény
 *  5. Osobní program (Můj program) v localStorage s aktivním dialogem pro řešení kolizí
 *  6. Kontextové okýnko (<dialog>) s fotkou a infem po kliknutí na libovolný koncert nebo interpreta
 *  7. Filtrování 62 účinkujících podle žánru/kategorie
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
  let userFavorites = [];
  try {
    userFavorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) {
    userFavorites = [];
  }

  // --- Elementy DOM ---
  const mainNav = document.getElementById('main-nav');
  const favCountBadge = document.getElementById('favCountBadge');
  const programFavCount = document.getElementById('programFavCount');
  const programFavFilterBtn = document.getElementById('programFavFilterBtn');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const programStatusBar = document.getElementById('programStatusBar');
  const collisionBanner = document.getElementById('collisionBanner');
  const programTimeline = document.getElementById('programTimeline');
  const stageFilterWrapper = document.getElementById('stageFilterWrapper');
  const artistsGrid = document.getElementById('artistsGrid');
  const artistCategoryFilters = document.getElementById('artistCategoryFilters');
  const toggleAllArtistsBtn = document.getElementById('toggleAllArtistsBtn');
  const stagesList = document.getElementById('stagesList');
  const daysFilter = document.getElementById('daysFilter');
  const stageSelect = document.getElementById('stageSelect');
  const globalSearch = document.getElementById('globalSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const searchResults = document.getElementById('searchResults');
  const navFavoritesBtn = document.getElementById('navFavoritesBtn');
  const artistModal = document.getElementById('artistModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalBodyContent = document.getElementById('modalBodyContent');
  const modalArtistCategory = document.getElementById('modalArtistCategory');
  const collisionModal = document.getElementById('collisionModal');
  const closeCollisionModalBtn = document.getElementById('closeCollisionModalBtn');
  const collisionModalBody = document.getElementById('collisionModalBody');
  const toastNotification = document.getElementById('toastNotification');

  // Aktivní filtry a zvýraznění
  let activeDay = 'all';
  let activeStage = 'all';
  let showOnlyFavorites = false;
  let activeArtistFilter = 'all';
  let showAllArtists = false;
  let currentModalArtistId = null;
  let highlightedProgId = null;
  let highlightedStageName = null;
  let toastTimeout = null;
  let scrollSpyLockUntil = 0;

  // --- 1. Aktivní zvýraznění sekce v hlavičce ---
  function setActiveNavSection(sectionId) {
    if (!mainNav) return;
    mainNav.querySelectorAll('.nav-link[data-section]').forEach(link => {
      const isMatch = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (mainNav) {
    mainNav.querySelectorAll('.nav-link[data-section]').forEach(link => {
      link.addEventListener('click', () => {
        const sec = link.getAttribute('data-section');
        scrollSpyLockUntil = Date.now() + 800;
        setActiveNavSection(sec);
      });
    });
  }

  // --- 2. Načtení dat ---
  async function loadFestivalData() {
    if (window.FESTIVAL_DATA && window.FESTIVAL_DATA.festival) {
      festivalData = window.FESTIVAL_DATA;
      initApp();
      return;
    }

    try {
      let response = await fetch('../data.json').catch(() => null);
      if (!response || !response.ok) {
        response = await fetch('data.json').catch(() => null);
      }
      if (!response || !response.ok) {
        throw new Error('Nepodařilo se načíst data.json');
      }
      festivalData = await response.json();
      initApp();
    } catch (err) {
      console.warn('Nepodařilo se načíst data.json přes fetch.', err);
      renderFallbackNotice();
    }
  }

  function renderFallbackNotice() {
    if (programTimeline) {
      programTimeline.innerHTML = `
        <div class="info-card">
          <p><strong>💡 Tip pro spuštění:</strong> Data nebyla nalezena. Ujistěte se, že je přítomen soubor <code>js/data.js</code>.</p>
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
    setupScrollSpy();
  }

  function updateFavBadge() {
    const count = userFavorites.length;
    if (favCountBadge) favCountBadge.textContent = count;
    if (programFavCount) programFavCount.textContent = count;
    if (navFavoritesBtn) {
      navFavoritesBtn.classList.toggle('active-fav', showOnlyFavorites);
      navFavoritesBtn.setAttribute('aria-pressed', String(showOnlyFavorites));
    }
    if (programFavFilterBtn) {
      programFavFilterBtn.classList.toggle('active', showOnlyFavorites);
      programFavFilterBtn.setAttribute('aria-pressed', String(showOnlyFavorites));
    }
  }

  // Pomocná funkce pro řazení festivalového času (00:00 - 05:59 patří na konec noci)
  function getSortableMinutes(timeStr) {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(':').map(Number);
    const adjustedHour = h < 6 ? h + 24 : h;
    return adjustedHour * 60 + (m || 0);
  }

  // Výpočet časového intervalu v minutách od začátku festivalového dne (pro kontrolu kolizí)
  function getIntervalMinutes(item) {
    const start = getSortableMinutes(item.start_time);
    let end = getSortableMinutes(item.end_time);
    if (end <= start) {
      end += 24 * 60;
    }
    return { start, end };
  }

  function doProgramsCollide(a, b) {
    if (!a || !b || a.id === b.id || a.day !== b.day) return false;
    const intA = getIntervalMinutes(a);
    const intB = getIntervalMinutes(b);
    return intA.start < intB.end && intB.start < intA.end;
  }

  function enrichProgramInfo(prog) {
    const artist = (festivalData.artists || []).find(a => a.id === prog.artist_id) || { id: prog.artist_id, name: 'Účinkující', genre: '', image: '' };
    const stage = (festivalData.stages || []).find(s => s.id === prog.stage_id) || { name: prog.stage_id };
    const dayObj = (festivalData.festival.days || []).find(d => d.id === prog.day) || { label: prog.day };
    return {
      prog,
      artist,
      artistName: artist.name,
      stageName: stage.name,
      dayLabel: dayObj.label || dayObj.name || prog.day,
      imgSrc: artist.image || `images/artists/${artist.id}.jpg`
    };
  }

  function getCollisionsForProgramItem(item, favIds = userFavorites) {
    if (!item || !favIds || favIds.length === 0) return [];
    const allProgs = festivalData.program || [];
    return favIds
      .filter(id => id !== item.id)
      .map(id => allProgs.find(p => p.id === id))
      .filter(other => other && doProgramsCollide(item, other))
      .map(enrichProgramInfo);
  }

  function getAllFavoriteCollisions() {
    const allProgs = festivalData.program || [];
    const favProgs = allProgs
      .filter(p => userFavorites.includes(p.id))
      .sort((a, b) => {
        if (a.day !== b.day) return a.day.localeCompare(b.day);
        return getSortableMinutes(a.start_time) - getSortableMinutes(b.start_time);
      });

    const pairs = [];
    for (let i = 0; i < favProgs.length; i++) {
      for (let j = i + 1; j < favProgs.length; j++) {
        if (doProgramsCollide(favProgs[i], favProgs[j])) {
          const infoA = enrichProgramInfo(favProgs[i]);
          const infoB = enrichProgramInfo(favProgs[j]);
          pairs.push({
            dayLabel: infoA.dayLabel,
            a: infoA,
            b: infoB
          });
        }
      }
    }
    return pairs;
  }

  function renderCollisionBanner() {
    if (!collisionBanner) return;
    const allProgs = festivalData.program || [];
    const validFavs = allProgs.filter(p => userFavorites.includes(p.id));

    if (validFavs.length === 0 || (validFavs.length < 2 && !showOnlyFavorites)) {
      collisionBanner.hidden = true;
      collisionBanner.className = 'collision-banner';
      collisionBanner.innerHTML = '';
      return;
    }

    const collisions = getAllFavoriteCollisions();
    collisionBanner.hidden = false;

    if (collisions.length === 0) {
      collisionBanner.className = 'collision-banner collision-ok';
      collisionBanner.innerHTML = `
        <div class="collision-banner-text">
          ✅ <strong>Kontrola kolizí (Můj program):</strong> Vaše uložené koncerty (${validFavs.length}) se časově nepřekrývají.
        </div>
      `;
      return;
    }

    collisionBanner.className = 'collision-banner collision-warn';
    collisionBanner.innerHTML = `
      <div class="collision-banner-header">
        <strong>⚠️ Kontrola kolizí v Mém programu: Nalezen překryv koncertů (${collisions.length})!</strong>
        <span>Následující uložená vystoupení hrají ve stejný čas na různých scénách – vyberte si jedno z nich:</span>
      </div>
      <ul class="collision-list">
        ${collisions.map(pair => `
          <li class="collision-item">
            <div class="collision-pair-info">
              <strong>${escapeHtml(pair.dayLabel)}:</strong>
              <span>${escapeHtml(pair.a.artistName)} (${pair.a.prog.start_time}–${pair.a.prog.end_time}, ${escapeHtml(pair.a.stageName)})</span>
              <span class="collision-vs">×</span>
              <span>${escapeHtml(pair.b.artistName)} (${pair.b.prog.start_time}–${pair.b.prog.end_time}, ${escapeHtml(pair.b.stageName)})</span>
            </div>
            <div class="collision-quick-actions">
              <button type="button" class="btn-collision-remove" data-prog-id="${pair.a.prog.id}">Odebrat ${escapeHtml(pair.a.artistName)}</button>
              <button type="button" class="btn-collision-remove" data-prog-id="${pair.b.prog.id}">Odebrat ${escapeHtml(pair.b.artistName)}</button>
            </div>
          </li>
        `).join('')}
      </ul>
    `;

    collisionBanner.querySelectorAll('.btn-collision-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleFavorite(btn.getAttribute('data-prog-id'));
      });
    });
  }

  function flashStageFilter() {
    if (!stageFilterWrapper) return;
    stageFilterWrapper.classList.remove('filter-flash');
    void stageFilterWrapper.offsetWidth;
    stageFilterWrapper.classList.add('filter-flash');
  }

  function syncDayButtons() {
    if (!daysFilter) return;
    daysFilter.querySelectorAll('.filter-btn').forEach(b => {
      const match = b.getAttribute('data-day') === activeDay;
      b.classList.toggle('active', match);
      b.setAttribute('aria-pressed', String(match));
    });
  }

  // --- 4. Renderování scén ---
  function renderStages() {
    if (!stagesList || !festivalData.stages) return;
    stagesList.innerHTML = festivalData.stages.map(st => {
      const stageConcertsCount = (festivalData.program || []).filter(p => p.stage_id === st.id).length;
      return `
        <article class="stage-card">
          <div class="stage-card-top">
            <span class="stage-type-badge">${escapeHtml(st.type)}</span>
            <span class="stage-count-badge">${stageConcertsCount} koncertů</span>
          </div>
          <h3>${escapeHtml(st.name)}</h3>
          <p><strong>Kapacita:</strong> ${st.capacity.toLocaleString('cs-CZ')} návštěvníků</p>
          <p style="margin-top: 0.5rem;">${escapeHtml(st.description)}</p>
          <p class="stage-location">📍 ${escapeHtml(st.location_hint)}</p>
          <button type="button" class="btn-stage-filter" data-stage-id="${st.id}" data-stage-name="${escapeHtml(st.name)}">
            📅 Zobrazit program této scény →
          </button>
        </article>
      `;
    }).join('');

    stagesList.querySelectorAll('.btn-stage-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        const stageId = btn.getAttribute('data-stage-id');
        const stageName = btn.getAttribute('data-stage-name');
        activeStage = stageId;
        activeDay = 'all';
        showOnlyFavorites = false;
        highlightedProgId = null;
        highlightedStageName = stageName;
        if (stageSelect) stageSelect.value = stageId;
        syncDayButtons();
        updateFavBadge();
        renderProgram();
        flashStageFilter();
        scrollSpyLockUntil = Date.now() + 800;
        setActiveNavSection('program');
        const progEl = document.getElementById('program');
        if (progEl) progEl.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // --- 5. Renderování účinkujících (Katalog kapel - mřížka karet s velkou fotkou) ---
  function getFilteredArtists() {
    const all = festivalData.artists || [];
    if (activeArtistFilter === 'all') return all;
    if (activeArtistFilter === 'headliner') {
      return all.filter(a => a.category === 'headliner');
    }
    if (activeArtistFilter === 'rock-indie') {
      return all.filter(a => /rock|indie|punk|shoegaze|psychedel|metal|hardcore|pop/i.test(a.genre) && !/synth|techno|house|ambient|acoustic|folk/i.test(a.genre));
    }
    if (activeArtistFilter === 'electronic') {
      return all.filter(a => /synth|electro|techno|house|bass|drum|cyber|idm|glitch|wave|dub/i.test(a.genre));
    }
    if (activeArtistFilter === 'acoustic') {
      return all.filter(a => /acoustic|folk|ambient|piano|chamber|soundscape|jazz|world|strings/i.test(a.genre));
    }
    if (activeArtistFilter === 'cz-sk') {
      return all.filter(a => a.country === 'Česko' || a.country === 'Slovensko');
    }
    return all;
  }

  function renderArtists() {
    if (!artistsGrid || !festivalData.artists) return;
    
    const filteredArtists = getFilteredArtists();
    const limit = (showAllArtists || activeArtistFilter !== 'all') ? filteredArtists.length : 12;
    const displayArtists = filteredArtists.slice(0, limit);
    
    artistsGrid.innerHTML = displayArtists.map(a => {
      const prog = (festivalData.program || []).find(p => p.artist_id === a.id);
      const stage = prog ? (festivalData.stages || []).find(s => s.id === prog.stage_id) : null;
      const dayObj = prog ? (festivalData.festival.days || []).find(d => d.id === prog.day) : null;
      const isFav = prog ? userFavorites.includes(prog.id) : false;
      const imgSrc = a.image || `images/artists/${a.id}.jpg`;

      return `
        <article class="artist-card ${a.category === 'headliner' ? 'artist-headliner' : ''}" id="artist-${a.id}" data-artist-id="${a.id}" tabindex="0" role="button" aria-label="Otevřít profil a fotku interpreta ${escapeHtml(a.name)}">
          <div class="artist-card-img-wrap">
            <img src="${escapeHtml(imgSrc)}" alt="Fotografie interpreta ${escapeHtml(a.name)}" class="artist-card-img" loading="lazy">
            ${a.category === 'headliner' ? '<span class="headliner-badge overlay-badge">★ Headliner</span>' : ''}
          </div>
          <div class="artist-card-body">
            <div class="artist-card-header">
              <span class="artist-country-pill">🌍 ${escapeHtml(a.country)}</span>
              ${isFav ? '<span class="artist-fav-indicator">⭐ V programu</span>' : ''}
            </div>
            <h3 class="artist-name">${escapeHtml(a.name)}</h3>
            <div class="artist-genre">${escapeHtml(a.genre)}</div>
            <p class="artist-bio">${escapeHtml(a.bio)}</p>
            ${prog ? `
              <div class="artist-schedule-mini">
                <span>📅 ${escapeHtml(dayObj ? dayObj.name : prog.day)} ${prog.start_time}</span>
                <span>🎪 ${escapeHtml(stage ? stage.name.split(' (')[0] : prog.stage_id)}</span>
              </div>
            ` : ''}
            <div class="artist-card-footer">
              <span class="artist-detail-link">Zobrazit fotku a info →</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    if (toggleAllArtistsBtn) {
      if (activeArtistFilter !== 'all') {
        toggleAllArtistsBtn.hidden = true;
      } else {
        toggleAllArtistsBtn.hidden = false;
        toggleAllArtistsBtn.textContent = showAllArtists
          ? 'Zobrazit méně účinkujících (12)'
          : `Zobrazit všech ${filteredArtists.length} účinkujících`;
      }
    }

    artistsGrid.querySelectorAll('.artist-card').forEach(card => {
      card.addEventListener('click', () => {
        openArtistModal(card.getAttribute('data-artist-id'));
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArtistModal(card.getAttribute('data-artist-id'));
        }
      });
    });
  }

  // --- 6. Renderování programu (Řádkový časový harmonogram) ---
  function renderProgram() {
    if (!programTimeline || !festivalData.program) return;

    let filtered = [...festivalData.program];

    if (activeDay !== 'all') {
      filtered = filtered.filter(item => item.day === activeDay);
    }

    if (activeStage !== 'all') {
      filtered = filtered.filter(item => item.stage_id === activeStage);
    }

    if (showOnlyFavorites) {
      filtered = filtered.filter(item => userFavorites.includes(item.id));
    }

    filtered.sort((a, b) => {
      if (a.day !== b.day) return a.day.localeCompare(b.day);
      return getSortableMinutes(a.start_time) - getSortableMinutes(b.start_time);
    });

    const hasActiveFilters = activeDay !== 'all' || activeStage !== 'all' || showOnlyFavorites || highlightedProgId !== null;
    if (resetFiltersBtn) {
      resetFiltersBtn.hidden = !hasActiveFilters;
    }

    if (programStatusBar) {
      const dayLabel = activeDay === 'all'
        ? 'Všechny dny'
        : ((festivalData.festival.days || []).find(d => d.id === activeDay)?.label || activeDay);
      const stageLabel = activeStage === 'all'
        ? 'Všechny scény'
        : ((festivalData.stages || []).find(s => s.id === activeStage)?.name || activeStage);

      let extraPill = '';
      if (highlightedProgId) {
        const hiProg = festivalData.program.find(p => p.id === highlightedProgId);
        const hiArt = hiProg ? festivalData.artists.find(a => a.id === hiProg.artist_id) : null;
        if (hiArt) {
          extraPill = `<span class="status-highlight-pill">📍 Zvýrazněn koncert: <strong>${escapeHtml(hiArt.name)}</strong></span>`;
        }
      } else if (highlightedStageName) {
        extraPill = `<span class="status-highlight-pill">🎪 Zobrazena scéna: <strong>${escapeHtml(highlightedStageName)}</strong></span>`;
      }

      programStatusBar.innerHTML = `
        <div class="status-left">
          <span>Zobrazeno <strong>${filtered.length}</strong> z ${festivalData.program.length} koncertů</span>
          ${extraPill}
        </div>
        <span class="status-filters-summary">
          Filtr: <strong>${escapeHtml(dayLabel)}</strong> • <strong>${escapeHtml(stageLabel)}</strong>
          ${showOnlyFavorites ? ' • <strong class="fav-filter-active-text">⭐ Můj program</strong>' : ''}
        </span>
      `;
    }

    renderCollisionBanner();

    if (filtered.length === 0) {
      programTimeline.innerHTML = `
        <div class="info-card empty-state-card">
          <h3>Žádná vystoupení neodpovídají zvolenému filtru</h3>
          ${showOnlyFavorites
            ? '<p>Ve vašem osobním programu (⭐ Můj program) zatím nejsou žádné koncerty pro tento výběr. Klikněte na tlačítko ☆ Uložit u libovolného vystoupení.</p>'
            : '<p>Zkuste změnit vybraný den nebo scénu.</p>'
          }
          <button type="button" class="btn btn-secondary" id="emptyResetBtn" style="margin-top: 1rem;">Zobrazit celý program</button>
        </div>
      `;
      const emptyResetBtn = document.getElementById('emptyResetBtn');
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener('click', resetAllProgramFilters);
      }
      return;
    }

    programTimeline.innerHTML = filtered.map(item => {
      const isFav = userFavorites.includes(item.id);
      const stage = festivalData.stages.find(s => s.id === item.stage_id) || { name: item.stage_id };
      const artist = festivalData.artists.find(a => a.id === item.artist_id) || { id: item.artist_id, name: 'Účinkující', genre: '', country: '' };
      const dayObj = (festivalData.festival.days || []).find(d => d.id === item.day) || { label: item.day };
      const isHighlight = (festivalData.highlights || []).includes(item.id) || artist.category === 'headliner';
      const isSelectedTarget = highlightedProgId === item.id;
      const imgSrc = artist.image || `images/artists/${artist.id}.jpg`;
      const collisions = getCollisionsForProgramItem(item, userFavorites);
      const hasCollision = isFav && collisions.length > 0;
      const wouldCollide = !isFav && collisions.length > 0;
      const collidingNames = collisions.map(c => c.artistName).join(', ');

      return `
        <article class="program-card program-row ${isHighlight ? 'highlight' : ''} ${isFav ? 'is-favorite' : ''} ${hasCollision ? 'has-collision' : ''} ${isSelectedTarget ? 'highlighted-concert' : ''}" data-id="${item.id}" data-artist-id="${artist.id}" tabindex="0" role="button" aria-label="Koncert ${escapeHtml(artist.name)}, ${item.start_time} až ${item.end_time} – klikněte pro fotku a detail">
          <div class="program-time-col">
            <time class="program-time">${item.start_time} – ${item.end_time}</time>
            <span class="program-day-tag">📅 ${escapeHtml(dayObj.label || dayObj.name)}</span>
          </div>

          <div class="program-main-row">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(artist.name)}" class="program-artist-thumb" loading="lazy">
            <div class="program-artist-info">
              <div class="program-title-line">
                <h3 class="program-artist-title">${escapeHtml(artist.name)}</h3>
                ${artist.category === 'headliner' ? '<span class="headliner-badge">★ Headliner</span>' : ''}
                ${isSelectedTarget ? '<span class="selected-concert-badge">📍 Právě vybraný koncert</span>' : ''}
              </div>
              <div class="program-sub-meta">
                <span class="meta-pill stage-pill">🎪 ${escapeHtml(stage.name)}</span>
                <span class="program-artist-sub">${escapeHtml(artist.genre)} • ${escapeHtml(artist.country)}</span>
              </div>
              ${hasCollision ? `<div class="collision-badge">⚠️ Kolize s: ${escapeHtml(collidingNames)}</div>` : ''}
              ${wouldCollide ? `<div class="collision-hint">⏱️ Překryv s vaším programem (${escapeHtml(collidingNames)})</div>` : ''}
            </div>
          </div>

          <div class="program-actions-col">
            <button type="button" class="fav-btn ${isFav ? 'fav-active' : ''}" data-prog-id="${item.id}" aria-pressed="${isFav}" aria-label="${isFav ? 'Odebrat z Mého programu: ' + escapeHtml(artist.name) : 'Uložit do Mého programu: ' + escapeHtml(artist.name)}">
              <span class="fav-icon">${isFav ? '⭐' : '☆'}</span>
              <span class="fav-label">${isFav ? 'Uloženo' : 'Uložit'}</span>
            </button>
            <span class="meta-detail-btn">Detail a foto →</span>
          </div>
        </article>
      `;
    }).join('');

    programTimeline.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = e.currentTarget.getAttribute('data-prog-id');
        toggleFavorite(id);
      });
    });

    programTimeline.querySelectorAll('.program-card').forEach(card => {
      card.addEventListener('click', () => {
        openArtistModal(card.getAttribute('data-artist-id'));
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.classList.contains('fav-btn')) return;
          e.preventDefault();
          openArtistModal(card.getAttribute('data-artist-id'));
        }
      });
    });
  }

  function resetAllProgramFilters() {
    activeDay = 'all';
    activeStage = 'all';
    showOnlyFavorites = false;
    highlightedProgId = null;
    highlightedStageName = null;
    if (stageSelect) stageSelect.value = 'all';
    syncDayButtons();
    updateFavBadge();
    renderProgram();
  }

  // --- 7. Oblíbené položky (Můj program) s aktivním řešením kolizí ---
  function toggleFavorite(progId, options = {}) {
    const { force = false, replaceIds = [] } = options;
    const prog = (festivalData.program || []).find(p => p.id === progId);
    const artist = prog ? (festivalData.artists || []).find(a => a.id === prog.artist_id) : null;
    const artistName = artist ? artist.name : 'Vystoupení';

    let actionType = 'removed';
    if (userFavorites.includes(progId) && replaceIds.length === 0) {
      userFavorites = userFavorites.filter(favId => favId !== progId);
      actionType = 'removed';
    } else {
      if (replaceIds.length > 0) {
        userFavorites = userFavorites.filter(favId => !replaceIds.includes(favId));
        if (!userFavorites.includes(progId)) {
          userFavorites.push(progId);
        }
        actionType = 'replaced';
      } else {
        const collisions = prog ? getCollisionsForProgramItem(prog, userFavorites) : [];
        if (!force && collisions.length > 0) {
          openCollisionModal(prog, collisions);
          return;
        }
        if (!userFavorites.includes(progId)) {
          userFavorites.push(progId);
        }
        actionType = collisions.length > 0 ? 'forced' : 'added';
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userFavorites));
    } catch (e) {
      console.warn('Nelze uložit do localStorage:', e);
    }

    updateFavBadge();
    renderProgram();
    renderArtists();

    if (globalSearch && globalSearch.value.trim()) {
      handleSearch(globalSearch.value);
    }

    if (currentModalArtistId && artistModal && artistModal.open) {
      openArtistModal(currentModalArtistId);
    }

    if (actionType === 'replaced') {
      showToast(`🔄 Nahrazeno v Mém programu: ${artistName}`);
    } else if (actionType === 'forced') {
      showToast(`⚠️ Uloženy oba překrývající se koncerty (včetně ${artistName})`, true);
    } else if (actionType === 'added') {
      showToast(`⭐ Uloženo do Mého programu: ${artistName}`);
    } else {
      showToast(`Odebráno z Mého programu: ${artistName}`);
    }
  }

  function openCollisionModal(newProg, collisions) {
    if (!collisionModal || !collisionModalBody) return;
    const newInfo = enrichProgramInfo(newProg);
    const replaceIds = collisions.map(c => c.prog.id);

    collisionModalBody.innerHTML = `
      <h2 id="collisionModalTitle" class="collision-modal-title">Koncert se kryje s vaším programem</h2>
      <p class="collision-modal-desc">
        Vystoupení <strong>${escapeHtml(newInfo.artistName)}</strong> hraje ve stejný čas jako koncert, který už máte uložený. Vyberte si, jak chcete postupovat:
      </p>

      <div class="collision-compare-grid">
        <div class="collision-compare-card compare-new">
          <span class="compare-role">➕ Nově vybíráte</span>
          <div class="compare-card-row">
            <img src="${escapeHtml(newInfo.imgSrc)}" alt="${escapeHtml(newInfo.artistName)}" class="compare-thumb">
            <div>
              <strong>${escapeHtml(newInfo.artistName)}</strong>
              <div class="compare-meta">📅 ${escapeHtml(newInfo.dayLabel)} • 🕒 ${newInfo.prog.start_time}–${newInfo.prog.end_time}</div>
              <div class="compare-meta">🎪 ${escapeHtml(newInfo.stageName)}</div>
            </div>
          </div>
        </div>

        ${collisions.map(c => `
          <div class="collision-compare-card compare-existing">
            <span class="compare-role">⭐ Již v Mém programu</span>
            <div class="compare-card-row">
              <img src="${escapeHtml(c.imgSrc)}" alt="${escapeHtml(c.artistName)}" class="compare-thumb">
              <div>
                <strong>${escapeHtml(c.artistName)}</strong>
                <div class="compare-meta">📅 ${escapeHtml(c.dayLabel)} • 🕒 ${c.prog.start_time}–${c.prog.end_time}</div>
                <div class="compare-meta">🎪 ${escapeHtml(c.stageName)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="collision-modal-actions">
        <button type="button" class="btn btn-primary" id="collisionReplaceBtn">
          🔄 Nahradit v Mém programu (${escapeHtml(newInfo.artistName)})
        </button>
        <button type="button" class="btn btn-secondary" id="collisionCancelBtn">
          ❌ Zrušit (ponechat původní)
        </button>
        <button type="button" class="btn btn-warning-outline" id="collisionKeepBothBtn">
          ➕ Přesto uložit oba koncerty
        </button>
      </div>
    `;

    document.getElementById('collisionReplaceBtn').addEventListener('click', () => {
      closeCollisionModal();
      toggleFavorite(newProg.id, { replaceIds });
    });

    document.getElementById('collisionCancelBtn').addEventListener('click', () => {
      closeCollisionModal();
    });

    document.getElementById('collisionKeepBothBtn').addEventListener('click', () => {
      closeCollisionModal();
      toggleFavorite(newProg.id, { force: true });
    });

    if (typeof collisionModal.showModal === 'function') {
      if (!collisionModal.open) collisionModal.showModal();
    } else {
      collisionModal.setAttribute('open', 'true');
    }
  }

  function closeCollisionModal() {
    if (!collisionModal) return;
    if (typeof collisionModal.close === 'function' && collisionModal.open) {
      collisionModal.close();
    } else {
      collisionModal.removeAttribute('open');
    }
  }

  function showToast(message, isWarning = false) {
    if (!toastNotification) return;
    toastNotification.textContent = message;
    toastNotification.classList.toggle('toast-warning', isWarning);
    toastNotification.hidden = false;
    toastNotification.classList.add('visible');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('visible');
      setTimeout(() => {
        toastNotification.hidden = true;
      }, 250);
    }, isWarning ? 4200 : 2800);
  }

  // --- 8. Okamžité vyhledávání (Scénář 2: CyberPulse -> den, čas, scéna) ---
  function handleSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      return;
    }

    if (clearSearchBtn) clearSearchBtn.hidden = false;

    const matchedPrograms = (festivalData.program || []).filter(p => {
      const art = (festivalData.artists || []).find(a => a.id === p.artist_id);
      const st = (festivalData.stages || []).find(s => s.id === p.stage_id);
      const dayObj = (festivalData.festival.days || []).find(d => d.id === p.day);
      return (
        (art && art.name.toLowerCase().includes(q)) ||
        (art && art.genre.toLowerCase().includes(q)) ||
        (art && art.country.toLowerCase().includes(q)) ||
        (art && art.bio.toLowerCase().includes(q)) ||
        (st && st.name.toLowerCase().includes(q)) ||
        (dayObj && dayObj.label.toLowerCase().includes(q))
      );
    });

    if (matchedPrograms.length === 0) {
      searchResults.innerHTML = `
        <div class="info-card search-empty-card">
          <p>Pro výraz „<strong>${escapeHtml(query)}</strong>“ nebyl nalezen žádný interpret ani vystoupení.</p>
          <p style="font-size: 0.85rem; margin-top: 0.4rem;">Zkuste např. <em>CyberPulse</em>, <em>The Midnight Echoes</em>, <em>Synthwave</em> nebo <em>Neon Haven</em>.</p>
        </div>
      `;
      return;
    }

    searchResults.innerHTML = `
      <div class="search-results-box">
        <div class="search-results-header">
          <span>Nalezeno <strong>${matchedPrograms.length}</strong> ${matchedPrograms.length === 1 ? 'vystoupení' : (matchedPrograms.length < 5 ? 'vystoupení' : 'výsledků')} pro „${escapeHtml(query)}“:</span>
        </div>
        <div class="search-results-list">
          ${matchedPrograms.slice(0, 8).map(p => {
            const art = (festivalData.artists || []).find(a => a.id === p.artist_id) || { id: p.artist_id, name: 'Interpret', genre: '', country: '' };
            const st = (festivalData.stages || []).find(s => s.id === p.stage_id) || { name: p.stage_id };
            const dayObj = (festivalData.festival.days || []).find(d => d.id === p.day) || { label: p.day };
            const isFav = userFavorites.includes(p.id);
            const imgSrc = art.image || `images/artists/${art.id}.jpg`;

            return `
              <div class="search-result-item" data-artist-id="${art.id}">
                <div class="search-result-main">
                  <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(art.name)}" class="search-result-thumb">
                  <div>
                    <div class="search-result-title-row">
                      <button type="button" class="search-artist-link" data-artist-id="${art.id}">
                        <strong>${escapeHtml(art.name)}</strong>
                      </button>
                      <span class="search-genre-tag">${escapeHtml(art.genre)} • ${escapeHtml(art.country)}</span>
                    </div>
                    <div class="search-result-schedule">
                      <span class="schedule-badge day-badge">📅 ${escapeHtml(dayObj.label || dayObj.name)}</span>
                      <span class="schedule-badge time-badge">🕒 ${p.start_time} – ${p.end_time}</span>
                      <span class="schedule-badge stage-badge">🎪 Scéna: ${escapeHtml(st.name)}</span>
                    </div>
                  </div>
                </div>
                <div class="search-result-actions">
                  <button type="button" class="btn-search-fav ${isFav ? 'active' : ''}" data-prog-id="${p.id}">
                    ${isFav ? '⭐ V programu' : '☆ Uložit'}
                  </button>
                  <button type="button" class="btn-search-detail" data-artist-id="${art.id}">
                    Foto & info
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    searchResults.querySelectorAll('.btn-search-fav').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute('data-prog-id'));
      });
    });

    searchResults.querySelectorAll('.search-result-item, .search-artist-link, .btn-search-detail').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openArtistModal(el.getAttribute('data-artist-id'));
      });
    });
  }

  // --- 9. Kontextové okýnko s fotkou a infem (Modal <dialog>) ---
  function openArtistModal(artistId) {
    if (!artistModal || !modalBodyContent) return;
    const artist = (festivalData.artists || []).find(a => a.id === artistId);
    if (!artist) return;

    currentModalArtistId = artistId;
    const prog = (festivalData.program || []).find(p => p.artist_id === artistId);
    const stage = prog ? (festivalData.stages || []).find(s => s.id === prog.stage_id) : null;
    const dayObj = prog ? (festivalData.festival.days || []).find(d => d.id === prog.day) : null;
    const isFav = prog ? userFavorites.includes(prog.id) : false;
    const modalCollisions = prog ? getCollisionsForProgramItem(prog, userFavorites) : [];
    const imgSrc = artist.image || `images/artists/${artist.id}.jpg`;

    if (modalArtistCategory) {
      modalArtistCategory.textContent = artist.category === 'headliner' ? '★ Headliner festivalu' : 'Detail interpreta a koncertu';
    }

    modalBodyContent.innerHTML = `
      <div class="modal-photo-wrapper">
        <img src="${escapeHtml(imgSrc)}" alt="Fotografie interpreta ${escapeHtml(artist.name)}" class="modal-artist-photo">
      </div>
      <h2 id="modalArtistName" class="modal-artist-title">${escapeHtml(artist.name)}</h2>
      <div class="modal-meta-tags">
        <span class="meta-pill">🎵 ${escapeHtml(artist.genre)}</span>
        <span class="meta-pill">🌍 Země původu: ${escapeHtml(artist.country)}</span>
      </div>
      <p class="modal-bio">${escapeHtml(artist.bio)}</p>

      ${prog ? `
        <div class="modal-concert-box">
          <h3>📅 Informace o koncertu</h3>
          ${modalCollisions.length > 0 ? `
            <div class="modal-collision-alert">
              ⚠️ <strong>Časová kolize s vaším programem:</strong> Překrývá se s vystoupením
              ${modalCollisions.map(c => `${escapeHtml(c.artistName)} (${c.prog.start_time}–${c.prog.end_time}, ${escapeHtml(c.stageName)})`).join('; ')}.
            </div>
          ` : ''}
          <div class="modal-concert-grid">
            <div>
              <span class="concert-label">Festivalový den:</span>
              <strong>${escapeHtml(dayObj ? dayObj.label : prog.day)}</strong>
            </div>
            <div>
              <span class="concert-label">Čas vystoupení:</span>
              <strong>${prog.start_time} – ${prog.end_time}</strong>
            </div>
            <div>
              <span class="concert-label">Scéna / Pódium:</span>
              <strong>${escapeHtml(stage ? stage.name : prog.stage_id)}</strong>
            </div>
            ${stage ? `
              <div>
                <span class="concert-label">Umístění a kapacita:</span>
                <span>${escapeHtml(stage.location_hint)} (${stage.capacity.toLocaleString('cs-CZ')} míst)</span>
              </div>
            ` : ''}
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ${isFav ? 'btn-secondary' : 'btn-primary'}" id="modalFavBtn" data-prog-id="${prog.id}">
              ${isFav ? '⭐ V mém programu (Odebrat)' : '☆ Uložit koncert do Mého programu'}
            </button>
            <button type="button" class="btn btn-secondary" id="modalGoToStageBtn" data-prog-id="${prog.id}" data-day="${prog.day}" data-stage="${prog.stage_id}">
              📅 Ukázat tento koncert v harmonogramu →
            </button>
          </div>
        </div>
      ` : ''}
    `;

    const modalFavBtn = document.getElementById('modalFavBtn');
    if (modalFavBtn) {
      modalFavBtn.addEventListener('click', () => {
        toggleFavorite(modalFavBtn.getAttribute('data-prog-id'));
      });
    }

    const modalGoToStageBtn = document.getElementById('modalGoToStageBtn');
    if (modalGoToStageBtn) {
      modalGoToStageBtn.addEventListener('click', () => {
        const targetProgId = modalGoToStageBtn.getAttribute('data-prog-id');
        activeDay = modalGoToStageBtn.getAttribute('data-day');
        activeStage = modalGoToStageBtn.getAttribute('data-stage');
        showOnlyFavorites = false;
        highlightedProgId = targetProgId;
        highlightedStageName = null;
        if (stageSelect) stageSelect.value = activeStage;
        syncDayButtons();
        closeArtistModal();
        updateFavBadge();
        renderProgram();
        flashStageFilter();
        scrollSpyLockUntil = Date.now() + 800;
        setActiveNavSection('program');

        const targetCard = programTimeline ? programTimeline.querySelector(`.program-card[data-id="${targetProgId}"]`) : null;
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          const progEl = document.getElementById('program');
          if (progEl) progEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (typeof artistModal.showModal === 'function') {
      if (!artistModal.open) artistModal.showModal();
    } else {
      artistModal.setAttribute('open', 'true');
    }
  }

  function closeArtistModal() {
    if (!artistModal) return;
    currentModalArtistId = null;
    if (typeof artistModal.close === 'function' && artistModal.open) {
      artistModal.close();
    } else {
      artistModal.removeAttribute('open');
    }
  }

  // --- 10. Event Listeners ---
  function setupEventListeners() {
    if (daysFilter) {
      daysFilter.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeDay = btn.getAttribute('data-day');
          highlightedProgId = null;
          highlightedStageName = null;
          syncDayButtons();
          renderProgram();
        });
      });
    }

    if (stageSelect) {
      stageSelect.addEventListener('change', (e) => {
        activeStage = e.target.value;
        highlightedProgId = null;
        highlightedStageName = null;
        renderProgram();
      });
    }

    const toggleFavView = (e) => {
      if (e) e.preventDefault();
      showOnlyFavorites = !showOnlyFavorites;
      highlightedProgId = null;
      highlightedStageName = null;
      updateFavBadge();
      renderProgram();
      scrollSpyLockUntil = Date.now() + 800;
      setActiveNavSection('program');
      const progEl = document.getElementById('program');
      if (progEl) progEl.scrollIntoView({ behavior: 'smooth' });
    };

    if (navFavoritesBtn) {
      navFavoritesBtn.addEventListener('click', toggleFavView);
    }
    if (programFavFilterBtn) {
      programFavFilterBtn.addEventListener('click', toggleFavView);
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', resetAllProgramFilters);
    }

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

    document.querySelectorAll('.suggestion-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-query');
        if (globalSearch) {
          globalSearch.value = q;
          handleSearch(q);
          globalSearch.focus();
        }
      });
    });

    if (artistCategoryFilters) {
      artistCategoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          artistCategoryFilters.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
          activeArtistFilter = btn.getAttribute('data-artist-filter');
          renderArtists();
        });
      });
    }

    if (toggleAllArtistsBtn) {
      toggleAllArtistsBtn.addEventListener('click', () => {
        showAllArtists = !showAllArtists;
        renderArtists();
      });
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeArtistModal);
    }
    if (artistModal) {
      artistModal.addEventListener('click', (e) => {
        if (e.target === artistModal) closeArtistModal();
      });
    }

    if (closeCollisionModalBtn) {
      closeCollisionModalBtn.addEventListener('click', closeCollisionModal);
    }
    if (collisionModal) {
      collisionModal.addEventListener('click', (e) => {
        if (e.target === collisionModal) closeCollisionModal();
      });
    }
  }

  function setupScrollSpy() {
    const sections = ['program', 'artists', 'stages'];
    if (!document.getElementById('program')) return;

    window.addEventListener('scroll', () => {
      if (Date.now() < scrollSpyLockUntil) return;
      const scrollPos = window.scrollY + 180;
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveNavSection(current);
    }, { passive: true });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  loadFestivalData();
});
