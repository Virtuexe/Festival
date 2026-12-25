/**
 * Festivalový webový skript (Client-side) – Aetheria Festival 2027
 * Spravuje:
 *  1. Přepínání pohledů (Harmonogram / Účinkující / Scény) z horní lišty
 *  2. Dynamickou změnu obsahu filtru podle aktuálně zobrazené sekce
 *  3. Přímé vyhledávání v aktivní sekci se žlutým zvýrazněním shody
 *  4. Osobní program (Můj program) v localStorage s aktivním dialogem pro řešení kolizí
 *  5. Kontextové okýnko (<dialog>) s fotkou a infem po kliknutí na libovolný koncert nebo interpreta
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
  const programSection = document.getElementById('program');
  const artistsSection = document.getElementById('artists');
  const stagesSection = document.getElementById('stages');
  const favCountBadge = document.getElementById('favCountBadge');
  const programStatusBar = document.getElementById('programStatusBar');
  const artistsStatusBar = document.getElementById('artistsStatusBar');
  const collisionBanner = document.getElementById('collisionBanner');
  const programTimeline = document.getElementById('programTimeline');
  const artistsGrid = document.getElementById('artistsGrid');
  const toggleAllArtistsBtn = document.getElementById('toggleAllArtistsBtn');
  const stagesList = document.getElementById('stagesList');
  const globalSearch = document.getElementById('globalSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterToggleBtn = document.getElementById('filterToggleBtn');
  const filterActiveDot = document.getElementById('filterActiveDot');
  const filterPopover = document.getElementById('filterPopover');
  const filterForm = document.getElementById('filterForm');
  const filterGroupProgram = document.getElementById('filterGroupProgram');
  const filterGroupArtists = document.getElementById('filterGroupArtists');
  const filterGroupStages = document.getElementById('filterGroupStages');
  const filterFavCheckbox = document.getElementById('filterFavCheckbox');
  const filterHeadlinerCheckbox = document.getElementById('filterHeadlinerCheckbox');
  const filterCzSkCheckbox = document.getElementById('filterCzSkCheckbox');
  const filterArtistFavCheckbox = document.getElementById('filterArtistFavCheckbox');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const closeFilterPopoverBtn = document.getElementById('closeFilterPopoverBtn');
  const navFavoritesBtn = document.getElementById('navFavoritesBtn');
  const artistModal = document.getElementById('artistModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalBodyContent = document.getElementById('modalBodyContent');
  const modalArtistCategory = document.getElementById('modalArtistCategory');
  const collisionModal = document.getElementById('collisionModal');
  const closeCollisionModalBtn = document.getElementById('closeCollisionModalBtn');
  const collisionModalBody = document.getElementById('collisionModalBody');
  const toastNotification = document.getElementById('toastNotification');

  // Aktivní pohled ('program' | 'artists' | 'stages')
  let activeView = 'program';

  // Filtry pro Harmonogram
  let activeDay = 'all';
  let activeStages = [];
  let showOnlyFavorites = false;
  let showOnlyHeadliners = false;

  // Filtry pro Účinkující
  let activeArtistFilter = 'all';
  let filterCzSkOnly = false;
  let filterArtistFavOnly = false;
  let showAllArtists = false;

  // Filtry pro Scény
  let activeStageType = 'all';

  // Vyhledávání & zvýraznění
  let searchQuery = '';
  let currentModalArtistId = null;
  let highlightedProgId = null;
  let highlightedStageName = null;
  let toastTimeout = null;

  // --- Pomocná funkce pro černé SVG ikony ---
  function iconHtml(name, extraClass = '') {
    const cls = extraClass ? `ui-icon ${extraClass}` : 'ui-icon';
    return `<img src="images/icons/${name}.svg" class="${cls}" alt="" aria-hidden="true">`;
  }

  // --- Pomocná funkce proti XSS a žluté označení hledaného textu ---
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function highlightMatch(text, query = searchQuery) {
    const str = String(text || '');
    const q = (query || '').trim();
    if (!q) return escapeHtml(str);

    const lowerStr = str.toLowerCase();
    const lowerQ = q.toLowerCase();
    let matchIdx = lowerStr.indexOf(lowerQ);
    if (matchIdx === -1) return escapeHtml(str);

    let result = '';
    let idx = 0;
    while (matchIdx !== -1) {
      result += escapeHtml(str.slice(idx, matchIdx));
      result += `<mark class="search-highlight">${escapeHtml(str.slice(matchIdx, matchIdx + q.length))}</mark>`;
      idx = matchIdx + q.length;
      matchIdx = lowerStr.indexOf(lowerQ, idx);
    }
    result += escapeHtml(str.slice(idx));
    return result;
  }

  // --- 1. Přepínání pohledů (Harmonogram / Účinkující / Scény) ---
  function setActiveView(viewId, options = {}) {
    const validViews = ['program', 'artists', 'stages'];
    if (!validViews.includes(viewId)) viewId = 'program';
    activeView = viewId;

    if (programSection) programSection.hidden = viewId !== 'program';
    if (artistsSection) artistsSection.hidden = viewId !== 'artists';
    if (stagesSection) stagesSection.hidden = viewId !== 'stages';

    if (mainNav) {
      mainNav.querySelectorAll('.nav-link[data-section]').forEach(link => {
        const isMatch = link.getAttribute('data-section') === viewId;
        link.classList.toggle('active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    // Změna obsahu filtru podle toho, na co se díváme
    if (filterGroupProgram) filterGroupProgram.hidden = viewId !== 'program';
    if (filterGroupArtists) filterGroupArtists.hidden = viewId !== 'artists';
    if (filterGroupStages) filterGroupStages.hidden = viewId !== 'stages';

    if (globalSearch) {
      if (viewId === 'program') {
        globalSearch.placeholder = 'Hledat v harmonogramu (kapelu, žánr, scénu)...';
      } else if (viewId === 'artists') {
        globalSearch.placeholder = 'Hledat mezi účinkujícími (jméno, žánr, zemi)...';
      } else {
        globalSearch.placeholder = 'Hledat scénu nebo lokaci...';
      }
    }

    if (options.closePopover !== false) {
      toggleFilterPopover(false);
    }

    syncFilterControlsUI();
    renderCurrentView();
  }

  function renderCurrentView() {
    if (activeView === 'program') {
      renderProgram();
    } else if (activeView === 'artists') {
      renderArtists();
    } else if (activeView === 'stages') {
      renderStages();
    }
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
          <p><strong>Tip pro spuštění:</strong> Data nebyla nalezena. Ujistěte se, že je přítomen soubor <code>js/data.js</code>.</p>
        </div>
      `;
    }
  }

  // --- 3. Inicializace rozhraní ---
  function initApp() {
    // Otevřít správný pohled podle URL hashe (např. při návratu z info.html#artists)
    const hash = window.location.hash.replace('#', '');
    if (hash === 'artists' || hash === 'stages' || hash === 'program') {
      activeView = hash;
    }

    updateFavBadge();
    setupEventListeners();
    setActiveView(activeView);
  }

  function updateFavBadge() {
    const count = userFavorites.length;
    if (favCountBadge) favCountBadge.textContent = count;
    if (navFavoritesBtn) {
      navFavoritesBtn.classList.toggle('active-fav', showOnlyFavorites && activeView === 'program');
      navFavoritesBtn.setAttribute('aria-pressed', String(showOnlyFavorites && activeView === 'program'));
    }
    if (filterFavCheckbox) {
      filterFavCheckbox.checked = showOnlyFavorites;
    }
  }

  function syncFilterControlsUI() {
    if (filterForm) {
      filterForm.querySelectorAll('input[name="filterDay"]').forEach(radio => {
        radio.checked = radio.value === activeDay;
      });
      filterForm.querySelectorAll('input[name="filterStage"]').forEach(cb => {
        cb.checked = activeStages.includes(cb.value);
      });
      filterForm.querySelectorAll('input[name="filterArtistCat"]').forEach(radio => {
        radio.checked = radio.value === activeArtistFilter;
      });
      filterForm.querySelectorAll('input[name="filterStageType"]').forEach(radio => {
        radio.checked = radio.value === activeStageType;
      });
    }
    if (filterFavCheckbox) filterFavCheckbox.checked = showOnlyFavorites;
    if (filterHeadlinerCheckbox) filterHeadlinerCheckbox.checked = showOnlyHeadliners;
    if (filterCzSkCheckbox) filterCzSkCheckbox.checked = filterCzSkOnly;
    if (filterArtistFavCheckbox) filterArtistFavCheckbox.checked = filterArtistFavOnly;

    let hasFilters = false;
    if (activeView === 'program') {
      hasFilters = activeDay !== 'all' || activeStages.length > 0 || showOnlyFavorites || showOnlyHeadliners;
    } else if (activeView === 'artists') {
      hasFilters = activeArtistFilter !== 'all' || filterCzSkOnly || filterArtistFavOnly;
    } else if (activeView === 'stages') {
      hasFilters = activeStageType !== 'all';
    }

    if (filterActiveDot) filterActiveDot.hidden = !hasFilters;
    if (filterToggleBtn) filterToggleBtn.classList.toggle('has-active-filters', hasFilters);
    updateFavBadge();
  }

  // Pomocná funkce pro řazení festivalového času (00:00 - 05:59 patří na konec noci)
  function getSortableMinutes(timeStr) {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(':').map(Number);
    const adjustedHour = h < 6 ? h + 24 : h;
    return adjustedHour * 60 + (m || 0);
  }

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
          ${iconHtml('check-circle')}
          <span><strong>Kontrola kolizí (Můj program):</strong> Vaše uložené koncerty (${validFavs.length}) se časově nepřekrývají.</span>
        </div>
      `;
      return;
    }

    collisionBanner.className = 'collision-banner collision-warn';
    collisionBanner.innerHTML = `
      <div class="collision-banner-header">
        <strong>${iconHtml('alert-triangle')} Kontrola kolizí v Mém programu: Nalezen překryv koncertů (${collisions.length})</strong>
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

  function flashFilterButton() {
    if (!filterToggleBtn) return;
    filterToggleBtn.classList.remove('filter-flash');
    void filterToggleBtn.offsetWidth;
    filterToggleBtn.classList.add('filter-flash');
  }

  // --- 4. Renderování scén ---
  function renderStages() {
    if (!stagesList || !festivalData.stages) return;
    const q = searchQuery.trim().toLowerCase();
    let stages = festivalData.stages;

    if (activeStageType !== 'all') {
      stages = stages.filter(st => st.type === activeStageType);
    }

    if (q) {
      stages = stages.filter(st =>
        st.name.toLowerCase().includes(q) ||
        st.description.toLowerCase().includes(q) ||
        st.location_hint.toLowerCase().includes(q) ||
        st.type.toLowerCase().includes(q)
      );
    }

    if (stages.length === 0) {
      stagesList.innerHTML = `
        <div class="info-card empty-state-card" style="grid-column: 1 / -1;">
          <h3>Žádná scéna neodpovídá zvolenému filtru nebo hledání</h3>
          <button type="button" class="btn btn-secondary" id="emptyStagesResetBtn" style="margin-top: 1rem;">Zobrazit všechny scény</button>
        </div>
      `;
      const btn = document.getElementById('emptyStagesResetBtn');
      if (btn) btn.addEventListener('click', resetCurrentViewFilters);
      return;
    }

    stagesList.innerHTML = stages.map(st => {
      const stageConcertsCount = (festivalData.program || []).filter(p => p.stage_id === st.id).length;
      return `
        <article class="stage-card">
          <div class="stage-card-top">
            <span class="stage-type-badge">${highlightMatch(st.type)}</span>
            <span class="stage-count-badge">${stageConcertsCount} koncertů</span>
          </div>
          <h3>${highlightMatch(st.name)}</h3>
          <p><strong>Kapacita:</strong> ${st.capacity.toLocaleString('cs-CZ')} návštěvníků</p>
          <p style="margin-top: 0.5rem;">${highlightMatch(st.description)}</p>
          <p class="stage-location">${iconHtml('map-pin')} ${highlightMatch(st.location_hint)}</p>
          <button type="button" class="btn-stage-filter" data-stage-id="${st.id}" data-stage-name="${escapeHtml(st.name)}">
            ${iconHtml('calendar')} Zobrazit program této scény →
          </button>
        </article>
      `;
    }).join('');

    stagesList.querySelectorAll('.btn-stage-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        const stageId = btn.getAttribute('data-stage-id');
        const stageName = btn.getAttribute('data-stage-name');
        activeStages = [stageId];
        activeDay = 'all';
        showOnlyFavorites = false;
        highlightedProgId = null;
        highlightedStageName = stageName;
        setActiveView('program');
        flashFilterButton();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // --- 5. Renderování účinkujících (Katalog kapel - řízený filtrem pro Účinkující a vyhledávačem) ---
  function getFilteredArtists() {
    let list = festivalData.artists || [];
    const q = searchQuery.trim().toLowerCase();

    if (activeArtistFilter === 'headliner') {
      list = list.filter(a => a.category === 'headliner');
    } else if (activeArtistFilter === 'rock-indie') {
      list = list.filter(a => /rock|indie|punk|shoegaze|psychedel|metal|hardcore|pop/i.test(a.genre) && !/synth|techno|house|ambient|acoustic|folk/i.test(a.genre));
    } else if (activeArtistFilter === 'electronic') {
      list = list.filter(a => /synth|electro|techno|house|bass|drum|cyber|idm|glitch|wave|dub/i.test(a.genre));
    } else if (activeArtistFilter === 'acoustic') {
      list = list.filter(a => /acoustic|folk|ambient|piano|chamber|soundscape|jazz|world|strings/i.test(a.genre));
    }

    if (filterCzSkOnly) {
      list = list.filter(a => a.country === 'Česko' || a.country === 'Slovensko');
    }

    if (filterArtistFavOnly) {
      const favArtistIds = new Set(
        (festivalData.program || [])
          .filter(p => userFavorites.includes(p.id))
          .map(p => p.artist_id)
      );
      list = list.filter(a => favArtistIds.has(a.id));
    }

    if (q) {
      list = list.filter(a => {
        const prog = (festivalData.program || []).find(p => p.artist_id === a.id);
        const stage = prog ? (festivalData.stages || []).find(s => s.id === prog.stage_id) : null;
        const dayObj = prog ? (festivalData.festival.days || []).find(d => d.id === prog.day) : null;
        return (
          a.name.toLowerCase().includes(q) ||
          a.genre.toLowerCase().includes(q) ||
          a.country.toLowerCase().includes(q) ||
          a.bio.toLowerCase().includes(q) ||
          (stage && stage.name.toLowerCase().includes(q)) ||
          (dayObj && (dayObj.label || dayObj.name).toLowerCase().includes(q))
        );
      });
    }

    return list;
  }

  function renderArtists() {
    if (!artistsGrid || !festivalData.artists) return;
    
    const filteredArtists = getFilteredArtists();
    const q = searchQuery.trim();
    const isFiltering = Boolean(q) || activeArtistFilter !== 'all' || filterCzSkOnly || filterArtistFavOnly;
    const limit = (showAllArtists || isFiltering) ? filteredArtists.length : 12;
    const displayArtists = filteredArtists.slice(0, limit);

    if (artistsStatusBar) {
      const catNames = {
        all: 'Všichni účinkující',
        headliner: 'Headlineři',
        'rock-indie': 'Rock, Indie & Alternative',
        electronic: 'Synthwave & Elektronika',
        acoustic: 'Acoustic, Folk & Ambient'
      };
      artistsStatusBar.innerHTML = `
        <div class="status-left">
          <span>Zobrazeno <strong>${displayArtists.length}</strong> z ${filteredArtists.length} účinkujících</span>
          ${q ? `<span class="status-search-pill">${iconHtml('search')} Hledání: <strong>„${escapeHtml(q)}“</strong></span>` : ''}
        </div>
        <div class="status-right">
          <span class="status-filters-summary">
            Filtr: <strong>${escapeHtml(catNames[activeArtistFilter] || 'Všichni')}</strong>
            ${filterCzSkOnly ? ' • <strong>CZ &amp; SK</strong>' : ''}
            ${filterArtistFavOnly ? ' • <strong>Jen v Mém programu</strong>' : ''}
          </span>
          ${isFiltering ? `<button type="button" class="btn-inline-reset" id="artistsInlineResetBtn">${iconHtml('x')} Vymazat vše</button>` : ''}
        </div>
      `;
      const resetBtn = document.getElementById('artistsInlineResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', resetCurrentViewFilters);
    }

    if (displayArtists.length === 0) {
      artistsGrid.innerHTML = `
        <div class="info-card empty-state-card" style="grid-column: 1 / -1;">
          <h3>Žádní účinkující neodpovídají hledání nebo filtru</h3>
          <p>Zkuste upravit hledaný výraz nebo vymazat filtry.</p>
          <button type="button" class="btn btn-secondary" id="emptyArtistsResetBtn" style="margin-top: 1rem;">Zobrazit všechny účinkující</button>
        </div>
      `;
      const emptyBtn = document.getElementById('emptyArtistsResetBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetCurrentViewFilters);
    } else {
      artistsGrid.innerHTML = displayArtists.map(a => {
        const prog = (festivalData.program || []).find(p => p.artist_id === a.id);
        const stage = prog ? (festivalData.stages || []).find(s => s.id === prog.stage_id) : null;
        const dayObj = prog ? (festivalData.festival.days || []).find(d => d.id === prog.day) : null;
        const isFav = prog ? userFavorites.includes(prog.id) : false;
        const imgSrc = a.image || `images/artists/${a.id}.jpg`;
        const stageShort = stage ? stage.name.split(' (')[0] : (prog ? prog.stage_id : '');

        return `
          <article class="artist-card ${a.category === 'headliner' ? 'artist-headliner' : ''}" id="artist-${a.id}" data-artist-id="${a.id}" tabindex="0" role="button" aria-label="Otevřít profil a fotku interpreta ${escapeHtml(a.name)}">
            <div class="artist-card-img-wrap">
              <img src="${escapeHtml(imgSrc)}" alt="Fotografie interpreta ${escapeHtml(a.name)}" class="artist-card-img" loading="lazy">
              ${a.category === 'headliner' ? `<span class="headliner-badge overlay-badge">${iconHtml('sparkles')} Headliner</span>` : ''}
            </div>
            <div class="artist-card-body">
              <div class="artist-card-header">
                <span class="artist-country-pill">${iconHtml('globe')} ${highlightMatch(a.country)}</span>
                ${isFav ? `<span class="artist-fav-indicator">${iconHtml('star')} V programu</span>` : ''}
              </div>
              <h3 class="artist-name">${highlightMatch(a.name)}</h3>
              <div class="artist-genre">${highlightMatch(a.genre)}</div>
              <p class="artist-bio">${highlightMatch(a.bio)}</p>
              ${prog ? `
                <div class="artist-schedule-mini">
                  <span>${iconHtml('calendar')} ${highlightMatch(dayObj ? dayObj.name : prog.day)} ${prog.start_time}</span>
                  <span>${iconHtml('map-pin')} ${highlightMatch(stageShort)}</span>
                </div>
              ` : ''}
              <div class="artist-card-footer">
                <span class="artist-detail-link">Zobrazit fotku a info →</span>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    if (toggleAllArtistsBtn) {
      if (isFiltering || filteredArtists.length <= 12) {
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

    const q = searchQuery.trim().toLowerCase();
    let filtered = [...festivalData.program];

    if (activeDay !== 'all') {
      filtered = filtered.filter(item => item.day === activeDay);
    }

    if (activeStages.length > 0) {
      filtered = filtered.filter(item => activeStages.includes(item.stage_id));
    }

    if (showOnlyFavorites) {
      filtered = filtered.filter(item => userFavorites.includes(item.id));
    }

    if (showOnlyHeadliners) {
      filtered = filtered.filter(item => {
        const art = (festivalData.artists || []).find(a => a.id === item.artist_id);
        return art && art.category === 'headliner';
      });
    }

    if (q) {
      filtered = filtered.filter(item => {
        const art = (festivalData.artists || []).find(a => a.id === item.artist_id);
        const st = (festivalData.stages || []).find(s => s.id === item.stage_id);
        const dayObj = (festivalData.festival.days || []).find(d => d.id === item.day);
        return (
          (art && art.name.toLowerCase().includes(q)) ||
          (art && art.genre.toLowerCase().includes(q)) ||
          (art && art.country.toLowerCase().includes(q)) ||
          (art && art.bio.toLowerCase().includes(q)) ||
          (st && st.name.toLowerCase().includes(q)) ||
          (dayObj && (dayObj.label || dayObj.name).toLowerCase().includes(q))
        );
      });
    }

    filtered.sort((a, b) => {
      if (a.day !== b.day) return a.day.localeCompare(b.day);
      return getSortableMinutes(a.start_time) - getSortableMinutes(b.start_time);
    });

    const hasActiveState = activeDay !== 'all' || activeStages.length > 0 || showOnlyFavorites || showOnlyHeadliners || highlightedProgId !== null || Boolean(q);

    if (programStatusBar) {
      const dayLabel = activeDay === 'all'
        ? 'Všechny dny'
        : ((festivalData.festival.days || []).find(d => d.id === activeDay)?.label || activeDay);
      const stageLabel = activeStages.length === 0
        ? 'Všechny scény'
        : activeStages.map(id => (festivalData.stages || []).find(s => s.id === id)?.name || id).join(', ');

      let extraPill = '';
      if (highlightedProgId) {
        const hiProg = festivalData.program.find(p => p.id === highlightedProgId);
        const hiArt = hiProg ? festivalData.artists.find(a => a.id === hiProg.artist_id) : null;
        if (hiArt) {
          extraPill = `<span class="status-highlight-pill">${iconHtml('map-pin')} Zvýrazněn koncert: <strong>${escapeHtml(hiArt.name)}</strong></span>`;
        }
      } else if (highlightedStageName) {
        extraPill = `<span class="status-highlight-pill">${iconHtml('map-pin')} Zobrazena scéna: <strong>${escapeHtml(highlightedStageName)}</strong></span>`;
      }

      programStatusBar.innerHTML = `
        <div class="status-left">
          <span>Zobrazeno <strong>${filtered.length}</strong> z ${festivalData.program.length} koncertů</span>
          ${extraPill}
          ${q ? `<span class="status-search-pill">${iconHtml('search')} Hledání: <strong>„${escapeHtml(searchQuery)}“</strong></span>` : ''}
        </div>
        <div class="status-right">
          <span class="status-filters-summary">
            Filtr: <strong>${escapeHtml(dayLabel)}</strong> • <strong>${escapeHtml(stageLabel)}</strong>
            ${showOnlyHeadliners ? ' • <strong>Headlineři</strong>' : ''}
            ${showOnlyFavorites ? ' • <strong class="fav-filter-active-text">Můj program</strong>' : ''}
          </span>
          ${hasActiveState ? `<button type="button" class="btn-inline-reset" id="inlineResetBtn">${iconHtml('x')} Vymazat vše</button>` : ''}
        </div>
      `;

      const inlineResetBtn = document.getElementById('inlineResetBtn');
      if (inlineResetBtn) {
        inlineResetBtn.addEventListener('click', resetCurrentViewFilters);
      }
    }

    renderCollisionBanner();

    if (filtered.length === 0) {
      programTimeline.innerHTML = `
        <div class="info-card empty-state-card">
          <h3>Žádná vystoupení neodpovídají zvolenému filtru nebo hledání</h3>
          ${showOnlyFavorites
            ? '<p>Ve vašem osobním programu (Můj program) zatím nejsou žádné koncerty pro tento výběr. Klikněte na tlačítko Uložit u libovolného vystoupení.</p>'
            : '<p>Zkuste upravit hledaný text nebo zrušit aktivní filtry.</p>'
          }
          <button type="button" class="btn btn-secondary" id="emptyResetBtn" style="margin-top: 1rem;">Zobrazit celý program</button>
        </div>
      `;
      const emptyResetBtn = document.getElementById('emptyResetBtn');
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener('click', resetCurrentViewFilters);
      }
      return;
    }

    programTimeline.innerHTML = filtered.map(item => {
      const isFav = userFavorites.includes(item.id);
      const stage = festivalData.stages.find(s => s.id === item.stage_id) || { name: item.stage_id };
      const artist = festivalData.artists.find(a => a.id === item.artist_id) || { id: item.artist_id, name: 'Účinkující', genre: '', country: '' };
      const dayObj = (festivalData.festival.days || []).find(d => d.id === item.day) || { label: item.day };
      const isSelectedTarget = highlightedProgId === item.id;
      const imgSrc = artist.image || `images/artists/${artist.id}.jpg`;
      const collisions = getCollisionsForProgramItem(item, userFavorites);
      const hasCollision = isFav && collisions.length > 0;
      const wouldCollide = !isFav && collisions.length > 0;
      const collidingNames = collisions.map(c => c.artistName).join(', ');

      return `
        <article class="program-card program-row ${isFav ? 'is-favorite' : ''} ${hasCollision ? 'has-collision' : ''} ${isSelectedTarget ? 'highlighted-concert' : ''}" data-id="${item.id}" data-artist-id="${artist.id}" tabindex="0" role="button" aria-label="Koncert ${escapeHtml(artist.name)}, ${item.start_time} až ${item.end_time} – klikněte pro fotku a detail">
          <div class="program-time-col">
            <time class="program-time">${item.start_time} – ${item.end_time}</time>
            <span class="program-day-tag">${iconHtml('calendar')} ${highlightMatch(dayObj.label || dayObj.name)}</span>
          </div>

          <div class="program-main-row">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(artist.name)}" class="program-artist-thumb" loading="lazy">
            <div class="program-artist-info">
              <div class="program-title-line">
                <h3 class="program-artist-title">${highlightMatch(artist.name)}</h3>
                ${artist.category === 'headliner' ? `<span class="headliner-badge">${iconHtml('sparkles')} Headliner</span>` : ''}
                ${isSelectedTarget ? `<span class="selected-concert-badge">${iconHtml('map-pin')} Právě vybraný koncert</span>` : ''}
              </div>
              <div class="program-sub-meta">
                <span class="meta-pill stage-pill">${iconHtml('map-pin')} ${highlightMatch(stage.name)}</span>
                <span class="program-artist-sub">${highlightMatch(artist.genre)} • ${highlightMatch(artist.country)}</span>
              </div>
              ${hasCollision ? `<div class="collision-badge">${iconHtml('alert-triangle')} Kolize s: ${escapeHtml(collidingNames)}</div>` : ''}
              ${wouldCollide ? `<div class="collision-hint">${iconHtml('clock')} Překryv s vaším programem (${escapeHtml(collidingNames)})</div>` : ''}
            </div>
          </div>

          <div class="program-actions-col">
            <button type="button" class="fav-btn ${isFav ? 'fav-active' : ''}" data-prog-id="${item.id}" aria-pressed="${isFav}" aria-label="${isFav ? 'Odebrat z Mého programu: ' + escapeHtml(artist.name) : 'Uložit do Mého programu: ' + escapeHtml(artist.name)}">
              ${iconHtml('star')}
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

  function resetCurrentViewFilters() {
    searchQuery = '';
    if (globalSearch) globalSearch.value = '';
    if (clearSearchBtn) clearSearchBtn.hidden = true;

    if (activeView === 'program') {
      activeDay = 'all';
      activeStages = [];
      showOnlyFavorites = false;
      showOnlyHeadliners = false;
      highlightedProgId = null;
      highlightedStageName = null;
    } else if (activeView === 'artists') {
      activeArtistFilter = 'all';
      filterCzSkOnly = false;
      filterArtistFavOnly = false;
    } else if (activeView === 'stages') {
      activeStageType = 'all';
    }

    syncFilterControlsUI();
    renderCurrentView();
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
    syncFilterControlsUI();
    renderCurrentView();

    if (currentModalArtistId && artistModal && artistModal.open) {
      openArtistModal(currentModalArtistId);
    }

    if (actionType === 'replaced') {
      showToast(`Nahrazeno v Mém programu: ${artistName}`, 'refresh-cw');
    } else if (actionType === 'forced') {
      showToast(`Uloženy oba překrývající se koncerty (včetně ${artistName})`, 'alert-triangle', true);
    } else if (actionType === 'added') {
      showToast(`Uloženo do Mého programu: ${artistName}`, 'star');
    } else {
      showToast(`Odebráno z Mého programu: ${artistName}`, 'x');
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
          <span class="compare-role">${iconHtml('plus')} Nově vybíráte</span>
          <div class="compare-card-row">
            <img src="${escapeHtml(newInfo.imgSrc)}" alt="${escapeHtml(newInfo.artistName)}" class="compare-thumb">
            <div>
              <strong>${escapeHtml(newInfo.artistName)}</strong>
              <div class="compare-meta">${iconHtml('calendar')} ${escapeHtml(newInfo.dayLabel)} • ${iconHtml('clock')} ${newInfo.prog.start_time}–${newInfo.prog.end_time}</div>
              <div class="compare-meta">${iconHtml('map-pin')} ${escapeHtml(newInfo.stageName)}</div>
            </div>
          </div>
        </div>

        ${collisions.map(c => `
          <div class="collision-compare-card compare-existing">
            <span class="compare-role">${iconHtml('star')} Již v Mém programu</span>
            <div class="compare-card-row">
              <img src="${escapeHtml(c.imgSrc)}" alt="${escapeHtml(c.artistName)}" class="compare-thumb">
              <div>
                <strong>${escapeHtml(c.artistName)}</strong>
                <div class="compare-meta">${iconHtml('calendar')} ${escapeHtml(c.dayLabel)} • ${iconHtml('clock')} ${c.prog.start_time}–${c.prog.end_time}</div>
                <div class="compare-meta">${iconHtml('map-pin')} ${escapeHtml(c.stageName)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="collision-modal-actions">
        ${collisions.length === 1 ? `
          <button type="button" class="btn btn-primary" id="collisionReplaceAllBtn">
            ${iconHtml('refresh-cw')} Nahradit ${escapeHtml(collisions[0].artistName)} za ${escapeHtml(newInfo.artistName)}
          </button>
        ` : `
          ${collisions.map(c => `
            <button type="button" class="btn btn-primary btn-collision-replace-one" data-replace-id="${c.prog.id}">
              ${iconHtml('refresh-cw')} Nahradit pouze: ${escapeHtml(c.artistName)} (${c.prog.start_time}–${c.prog.end_time})
            </button>
          `).join('')}
          <button type="button" class="btn btn-secondary" id="collisionReplaceAllBtn">
            ${iconHtml('refresh-cw')} Nahradit všechny kolidující (${collisions.length})
          </button>
        `}
        <button type="button" class="btn btn-secondary" id="collisionCancelBtn">
          ${iconHtml('x')} Zrušit (ponechat původní)
        </button>
        <button type="button" class="btn btn-warning-outline" id="collisionKeepBothBtn">
          ${iconHtml('plus')} Přesto přidat i tuto událost
        </button>
      </div>
    `;

    const replaceAllBtn = document.getElementById('collisionReplaceAllBtn');
    if (replaceAllBtn) {
      replaceAllBtn.addEventListener('click', () => {
        closeCollisionModal();
        toggleFavorite(newProg.id, { replaceIds });
      });
    }

    collisionModalBody.querySelectorAll('.btn-collision-replace-one').forEach(btn => {
      btn.addEventListener('click', () => {
        const oneId = btn.getAttribute('data-replace-id');
        closeCollisionModal();
        toggleFavorite(newProg.id, { replaceIds: [oneId] });
      });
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

  function showToast(message, iconName = 'info', isWarning = false) {
    if (!toastNotification) return;
    toastNotification.innerHTML = `${iconHtml(iconName)} <span>${escapeHtml(message)}</span>`;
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

  // --- 8. Přímé vyhledávání (filtruje právě vybranou sekci + žlutě označuje shodu) ---
  function handleSearch(query) {
    searchQuery = query || '';
    if (clearSearchBtn) clearSearchBtn.hidden = !searchQuery.trim();
    renderCurrentView();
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
      modalArtistCategory.innerHTML = artist.category === 'headliner'
        ? `${iconHtml('sparkles')} Headliner festivalu`
        : `${iconHtml('music')} Detail interpreta a koncertu`;
    }

    modalBodyContent.innerHTML = `
      <div class="modal-photo-wrapper">
        <img src="${escapeHtml(imgSrc)}" alt="Fotografie interpreta ${escapeHtml(artist.name)}" class="modal-artist-photo">
      </div>
      <h2 id="modalArtistName" class="modal-artist-title">${escapeHtml(artist.name)}</h2>
      <div class="modal-meta-tags">
        <span class="meta-pill">${iconHtml('music')} ${escapeHtml(artist.genre)}</span>
        <span class="meta-pill">${iconHtml('globe')} Země původu: ${escapeHtml(artist.country)}</span>
      </div>
      <p class="modal-bio">${escapeHtml(artist.bio)}</p>

      ${prog ? `
        <div class="modal-concert-box">
          <h3>${iconHtml('calendar')} Informace o koncertu</h3>
          ${modalCollisions.length > 0 ? `
            <div class="modal-collision-alert">
              ${iconHtml('alert-triangle')} <strong>Časová kolize s vaším programem:</strong> Překrývá se s vystoupením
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
              ${iconHtml('star')} ${isFav ? 'V mém programu (Odebrat)' : 'Uložit koncert do Mého programu'}
            </button>
            <button type="button" class="btn btn-secondary" id="modalGoToStageBtn" data-prog-id="${prog.id}" data-day="${prog.day}" data-stage="${prog.stage_id}">
              ${iconHtml('calendar')} Ukázat tento koncert v harmonogramu →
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
        activeStages = [modalGoToStageBtn.getAttribute('data-stage')];
        showOnlyFavorites = false;
        highlightedProgId = targetProgId;
        highlightedStageName = null;
        closeArtistModal();
        setActiveView('program');
        flashFilterButton();

        const targetCard = programTimeline ? programTimeline.querySelector(`.program-card[data-id="${targetProgId}"]`) : null;
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

  // --- 10. Obsluha malého formulářového okýnka filtru ---
  function toggleFilterPopover(forceOpen) {
    if (!filterPopover || !filterToggleBtn) return;
    const isCurrentlyHidden = filterPopover.hidden;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isCurrentlyHidden;
    filterPopover.hidden = !shouldOpen;
    filterToggleBtn.setAttribute('aria-expanded', String(shouldOpen));
  }

  // --- 11. Event Listeners ---
  function setupEventListeners() {
    // Přepínání pohledů z horní lišty
    if (mainNav) {
      mainNav.querySelectorAll('.nav-link[data-section]').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const sec = link.getAttribute('data-section');
          setActiveView(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    // Otevírání/zavírání okýnka filtru
    if (filterToggleBtn && filterPopover) {
      filterToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFilterPopover();
      });

      document.addEventListener('click', (e) => {
        if (!filterPopover.hidden && !filterPopover.contains(e.target) && !filterToggleBtn.contains(e.target)) {
          toggleFilterPopover(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !filterPopover.hidden) {
          toggleFilterPopover(false);
          filterToggleBtn.focus();
        }
      });
    }

    if (closeFilterPopoverBtn) {
      closeFilterPopoverBtn.addEventListener('click', () => toggleFilterPopover(false));
    }

    // Filtry Harmonogramu (radio kolečka + checkbox čtverce)
    if (filterForm) {
      filterForm.querySelectorAll('input[name="filterDay"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
          activeDay = e.target.value;
          highlightedProgId = null;
          highlightedStageName = null;
          syncFilterControlsUI();
          renderProgram();
        });
      });

      filterForm.querySelectorAll('input[name="filterStage"]').forEach(cb => {
        cb.addEventListener('change', () => {
          activeStages = Array.from(filterForm.querySelectorAll('input[name="filterStage"]:checked')).map(el => el.value);
          highlightedProgId = null;
          highlightedStageName = null;
          syncFilterControlsUI();
          renderProgram();
        });
      });

      // Filtry Účinkujících (radio kolečka)
      filterForm.querySelectorAll('input[name="filterArtistCat"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
          activeArtistFilter = e.target.value;
          syncFilterControlsUI();
          renderArtists();
        });
      });

      // Filtry Scén (radio kolečka)
      filterForm.querySelectorAll('input[name="filterStageType"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
          activeStageType = e.target.value;
          syncFilterControlsUI();
          renderStages();
        });
      });
    }

    if (filterFavCheckbox) {
      filterFavCheckbox.addEventListener('change', (e) => {
        showOnlyFavorites = e.target.checked;
        highlightedProgId = null;
        highlightedStageName = null;
        syncFilterControlsUI();
        renderProgram();
      });
    }

    if (filterHeadlinerCheckbox) {
      filterHeadlinerCheckbox.addEventListener('change', (e) => {
        showOnlyHeadliners = e.target.checked;
        highlightedProgId = null;
        highlightedStageName = null;
        syncFilterControlsUI();
        renderProgram();
      });
    }

    if (filterCzSkCheckbox) {
      filterCzSkCheckbox.addEventListener('change', (e) => {
        filterCzSkOnly = e.target.checked;
        syncFilterControlsUI();
        renderArtists();
      });
    }

    if (filterArtistFavCheckbox) {
      filterArtistFavCheckbox.addEventListener('change', (e) => {
        filterArtistFavOnly = e.target.checked;
        syncFilterControlsUI();
        renderArtists();
      });
    }

    if (navFavoritesBtn) {
      navFavoritesBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (activeView !== 'program') {
          showOnlyFavorites = true;
          setActiveView('program');
        } else {
          showOnlyFavorites = !showOnlyFavorites;
          highlightedProgId = null;
          highlightedStageName = null;
          syncFilterControlsUI();
          renderProgram();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        resetCurrentViewFilters();
        toggleFilterPopover(false);
      });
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

  loadFestivalData();
});
