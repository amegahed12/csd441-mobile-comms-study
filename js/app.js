/* ==========================================================================
   CSD441 Core App Shell — Router, Sidebar, Theme, Diagrams, KaTeX & Storage
   100% offline-first (no fetch(), works on file:// and http://)
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'csd441_state_v1';

  function defaultState() {
    return {
      theme: 'light',
      sidebarCollapsed: false,
      masteredModules: {},
      quizAnswers: {},    // qId -> { value, correct, status: 'correct'|'wrong'|'partial', updatedAt }
      flaggedQuestions: {}, // qId -> true
      mockHistory: []     // array of past mock exam result summaries
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          base.theme = parsed.theme === 'dark' ? 'dark' : 'light';
          base.sidebarCollapsed = !!parsed.sidebarCollapsed;
          base.masteredModules = (parsed.masteredModules && typeof parsed.masteredModules === 'object') ? parsed.masteredModules : {};
          base.quizAnswers = (parsed.quizAnswers && typeof parsed.quizAnswers === 'object') ? parsed.quizAnswers : {};
          base.flaggedQuestions = (parsed.flaggedQuestions && typeof parsed.flaggedQuestions === 'object') ? parsed.flaggedQuestions : {};
          base.mockHistory = Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [];
        }
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        base.theme = 'dark';
      }
    } catch (e) {
      // Restricted file:// storage — stay in memory cleanly
    }
    return base;
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota / privacy mode errors
    }
  }

  function data() {
    if (!window.CSD441_DATA) {
      window.CSD441_DATA = { meta: null, modules: [], questions: [], glossary: null, formulas: [], finalFocus: null };
    }
    return window.CSD441_DATA;
  }

  function diagrams() {
    if (!window.CSD441_DIAGRAMS) {
      window.CSD441_DIAGRAMS = {};
    }
    return window.CSD441_DIAGRAMS;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    if (!html) return '';
    var tmp = document.createElement('div');
    tmp.innerHTML = String(html);
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function stripLatexDelimiters(latex) {
    if (!latex) return '';
    var s = String(latex).trim();
    if (s.indexOf('$$') === 0 && s.lastIndexOf('$$') === s.length - 2 && s.length >= 4) {
      return s.slice(2, -2).trim();
    }
    if (s.indexOf('\\[') === 0 && s.lastIndexOf('\\]') === s.length - 2) {
      return s.slice(2, -2).trim();
    }
    if (s.indexOf('\\(') === 0 && s.lastIndexOf('\\)') === s.length - 2) {
      return s.slice(2, -2).trim();
    }
    return s;
  }

  function renderMath(rootEl) {
    if (!rootEl) return;

    // 1. Render explicit [data-katex] elements directly with katex.render
    if (window.katex && typeof window.katex.render === 'function') {
      var explicitNodes = rootEl.querySelectorAll('[data-katex]');
      for (var i = 0; i < explicitNodes.length; i++) {
        var node = explicitNodes[i];
        var raw = node.getAttribute('data-katex') || '';
        var displayMode = node.getAttribute('data-katex-display') !== 'false';
        try {
          window.katex.render(stripLatexDelimiters(raw), node, {
            displayMode: displayMode,
            throwOnError: false,
            strict: false
          });
        } catch (e) {
          node.textContent = raw;
        }
      }
    }

    // 2. Auto-render inline/display delimiters safely (no bare single $)
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(rootEl, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          ignoredClasses: ['katex', 'katex-display', 'no-math'],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        // Keep page functional even if a single expression fails
      }
    }
  }

  function hydrateDiagrams(rootEl) {
    if (!rootEl) return;
    var reg = diagrams();
    var slots = rootEl.querySelectorAll('.diagram-slot[data-diagram]');
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (slot.getAttribute('data-hydrated') === 'true') continue;
      var id = slot.getAttribute('data-diagram');
      var entry = id ? reg[id] : null;
      slot.setAttribute('data-hydrated', 'true');

      if (!entry || !entry.svg) {
        slot.innerHTML =
          '<div class="diagram-missing">' +
          '<strong>Diagram placeholder:</strong> <code>' + escapeHtml(id || 'unknown') + '</code>' +
          ' (diagram asset not loaded yet).' +
          '</div>';
        continue;
      }

      var card = document.createElement('figure');
      card.className = 'diagram-card';
      card.innerHTML =
        '<div class="diagram-header">' +
          '<span class="diagram-title">' + escapeHtml(entry.title || id) + '</span>' +
          '<button type="button" class="btn btn-sm btn-ghost diagram-expand-btn" data-expand-diagram="' + escapeHtml(id) + '">' +
            '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>' +
            '<span>Expand</span>' +
          '</button>' +
        '</div>' +
        '<div class="diagram-canvas" data-expand-diagram="' + escapeHtml(id) + '" title="Click to enlarge">' +
          entry.svg +
        '</div>' +
        (entry.caption ? '<figcaption class="diagram-caption">' + escapeHtml(entry.caption) + '</figcaption>' : '');

      slot.replaceWith(card);
    }

    var expandTriggers = rootEl.querySelectorAll('[data-expand-diagram]');
    for (var j = 0; j < expandTriggers.length; j++) {
      var el = expandTriggers[j];
      if (el.getAttribute('data-zoom-bound') === 'true') continue;
      el.setAttribute('data-zoom-bound', 'true');
      el.addEventListener('click', function (ev) {
        var diagId = ev.currentTarget.getAttribute('data-expand-diagram');
        if (diagId) openDiagramModal(diagId);
      });
    }
  }

  /* ---- Diagram Lightbox Modal ---- */
  var currentZoom = 1;

  function applyDiagramZoom() {
    var canvas = document.getElementById('diagram-modal-canvas');
    var label = document.getElementById('diagram-zoom-level');
    if (canvas) {
      var svg = canvas.querySelector('svg');
      if (svg) {
        svg.style.width = Math.round(currentZoom * 100) + '%';
        svg.style.maxWidth = 'none';
      }
    }
    if (label) label.textContent = Math.round(currentZoom * 100) + '%';
  }

  function openDiagramModal(diagramId) {
    var entry = diagrams()[diagramId];
    if (!entry || !entry.svg) return;
    var modal = document.getElementById('diagram-modal');
    var titleEl = document.getElementById('diagram-modal-title');
    var capEl = document.getElementById('diagram-modal-caption');
    var canvas = document.getElementById('diagram-modal-canvas');
    if (!modal || !canvas) return;

    titleEl.textContent = entry.title || diagramId;
    capEl.textContent = entry.caption || '';
    capEl.hidden = !entry.caption;
    // Clone SVG with prefix on internal IDs so markers/gradients/clips never collide with background page
    var safeSvg = entry.svg
      .replace(/\bid="([A-Za-z0-9_-]+)"/g, 'id="lb-$1"')
      .replace(/url\(#([A-Za-z0-9_-]+)\)/g, 'url(#lb-$1)')
      .replace(/href="#([A-Za-z0-9_-]+)"/g, 'href="#lb-$1"');
    canvas.innerHTML = safeSvg;
    currentZoom = 1;
    applyDiagramZoom();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDiagramModal() {
    var modal = document.getElementById('diagram-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---- Confirm Modal ---- */
  var confirmCallback = null;

  function confirmAction(title, message, onConfirm, okLabel) {
    var modal = document.getElementById('confirm-modal');
    if (!modal) {
      if (window.confirm(message)) onConfirm();
      return;
    }
    document.getElementById('confirm-modal-title').textContent = title || 'Confirm';
    document.getElementById('confirm-modal-message').textContent = message || '';
    document.getElementById('confirm-ok-btn').textContent = okLabel || 'Confirm';
    confirmCallback = onConfirm;
    modal.hidden = false;
  }

  function closeConfirmModal() {
    var modal = document.getElementById('confirm-modal');
    if (modal) modal.hidden = true;
    confirmCallback = null;
  }

  /* ---- Toast ---- */
  function showToast(message) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2600);
  }

  /* ---- Theme ---- */
  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    saveState();
  }

  /* ---- Data Helpers ---- */
  function getSortedModules() {
    var mods = Array.isArray(data().modules) ? data().modules.slice() : [];
    mods.sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    return mods;
  }

  function getModule(id) {
    var mods = data().modules || [];
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === id) return mods[i];
    }
    return null;
  }

  function getModuleLabel(id) {
    var mod = getModule(id);
    if (mod) return 'Mod ' + mod.number;
    if (id && /^mod-\d+/.test(id)) return 'Mod ' + id.replace('mod-', '');
    return id || 'General';
  }

  function getModuleTitle(id) {
    var mod = getModule(id);
    return mod ? mod.title : getModuleLabel(id);
  }

  function getQuestions() {
    return Array.isArray(data().questions) ? data().questions : [];
  }

  function getAllFormulas() {
    var out = [];
    var seen = {};
    var globalFormulas = Array.isArray(data().formulas) ? data().formulas : [];
    for (var i = 0; i < globalFormulas.length; i++) {
      var f = globalFormulas[i];
      var key = (f.name || '') + '|' + (f.latex || '');
      seen[key] = true;
      out.push(f);
    }
    var mods = getSortedModules();
    for (var m = 0; m < mods.length; m++) {
      var mod = mods[m];
      var mf = Array.isArray(mod.formulas) ? mod.formulas : [];
      for (var j = 0; j < mf.length; j++) {
        var item = mf[j];
        var k = (item.name || '') + '|' + (item.latex || '');
        if (!seen[k]) {
          seen[k] = true;
          out.push({
            id: item.id || ('mf-' + mod.id + '-' + j),
            moduleId: mod.id,
            category: mod.title,
            name: item.name,
            latex: item.latex,
            latexDb: item.latexDb,
            variables: item.variables,
            notes: item.notes
          });
        }
      }
    }
    return out;
  }

  function getAllComparisons() {
    var out = [];
    var mods = getSortedModules();
    for (var i = 0; i < mods.length; i++) {
      var mod = mods[i];
      var comps = Array.isArray(mod.comparisons) ? mod.comparisons : [];
      for (var j = 0; j < comps.length; j++) {
        out.push({
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.title,
          title: comps[j].title,
          headers: comps[j].headers || [],
          rows: comps[j].rows || []
        });
      }
    }
    return out;
  }

  function getSourceBadgeClass(badge) {
    var s = String(badge || '').toLowerCase();
    if (s.indexOf('new') !== -1 && s.indexOf('test') !== -1) return 'source-badge-new-testbank';
    if (s.indexOf('final') !== -1) return 'source-badge-old-final';
    if (s.indexOf('mid') !== -1) return 'source-badge-midterm';
    if (s.indexOf('test') !== -1) return 'source-badge-testbank';
    if (s.indexOf('sheet') !== -1) return 'source-badge-sheet';
    return 'source-badge-extra-practice';
  }

  function getFreqBadgeClass(freq) {
    var s = String(freq || '').toLowerCase();
    if (s === 'repeated') return 'freq-badge-repeated';
    if (s === 'high-yield' || s === 'high yield') return 'freq-badge-high-yield';
    return 'freq-badge-standard';
  }

  function getWeightClass(weight) {
    var s = String(weight || '').toLowerCase();
    if (s.indexOf('very') !== -1) return 'is-very-high';
    if (s.indexOf('high') !== -1) return 'is-high';
    return 'is-medium';
  }

  function getWeightBadgeClass(weight) {
    var s = String(weight || '').toLowerCase();
    if (s.indexOf('very') !== -1) return 'weight-very-high';
    if (s.indexOf('high') !== -1) return 'weight-high';
    return 'weight-medium';
  }

  /* ---- Progress Persistence Actions ---- */
  function toggleModuleMastered(modId, val) {
    if (val) state.masteredModules[modId] = true;
    else delete state.masteredModules[modId];
    saveState();
    updateSidebarProgress();
    renderSidebarModules();
  }

  function toggleFlagQuestion(qId) {
    if (state.flaggedQuestions[qId]) delete state.flaggedQuestions[qId];
    else state.flaggedQuestions[qId] = true;
    saveState();
    return !!state.flaggedQuestions[qId];
  }

  function isFlagged(qId) {
    return !!state.flaggedQuestions[qId];
  }

  function setQuizAnswer(qId, record) {
    if (!record) delete state.quizAnswers[qId];
    else state.quizAnswers[qId] = record;
    saveState();
    updateSidebarProgress();
  }

  function getQuizAnswer(qId) {
    return state.quizAnswers[qId] || null;
  }

  function resetQuizProgress(moduleId) {
    if (!moduleId || moduleId === 'all') {
      state.quizAnswers = {};
    } else {
      var qs = getQuestions();
      for (var i = 0; i < qs.length; i++) {
        if (qs[i].moduleId === moduleId) {
          delete state.quizAnswers[qs[i].id];
        }
      }
    }
    saveState();
    updateSidebarProgress();
  }

  function addMockHistory(entry) {
    state.mockHistory.unshift(entry);
    if (state.mockHistory.length > 25) state.mockHistory.length = 25;
    saveState();
  }

  function clearMockHistory() {
    state.mockHistory = [];
    saveState();
  }

  /* ---- Sidebar & Progress ---- */
  function getQuizStats(moduleId) {
    var qs = getQuestions();
    var total = 0, answered = 0, correct = 0;
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      if (moduleId && q.moduleId !== moduleId) continue;
      total++;
      var ans = state.quizAnswers[q.id];
      if (ans) {
        answered++;
        if (ans.status === 'correct') correct++;
      }
    }
    return { total: total, answered: answered, correct: correct };
  }

  function updateSidebarProgress() {
    var mods = getSortedModules();
    var totalMods = mods.length > 0 ? mods.length : 8;
    var done = 0;
    for (var i = 0; i < mods.length; i++) {
      if (state.masteredModules[mods[i].id]) done++;
    }
    if (mods.length === 0) {
      for (var k = 1; k <= 8; k++) {
        if (state.masteredModules['mod-' + k]) done++;
      }
    }

    var pct = totalMods ? Math.round((done / totalMods) * 100) : 0;
    var textEl = document.getElementById('sidebar-progress-text');
    var fillEl = document.getElementById('sidebar-progress-fill');
    var wrapEl = document.getElementById('sidebar-progress-bar-wrap');
    var quizMeta = document.getElementById('sidebar-quiz-meta');
    var navQCount = document.getElementById('nav-q-count');

    if (textEl) textEl.textContent = done + ' / ' + totalMods;
    if (fillEl) {
      fillEl.style.width = pct + '%';
      fillEl.classList.toggle('is-complete', done === totalMods && totalMods > 0);
    }
    if (wrapEl) {
      wrapEl.setAttribute('aria-valuemax', String(totalMods));
      wrapEl.setAttribute('aria-valuenow', String(done));
    }

    var stats = getQuizStats();
    if (navQCount) navQCount.textContent = String(stats.total);
    if (quizMeta) {
      if (stats.answered > 0) {
        var acc = Math.round((stats.correct / stats.answered) * 100);
        quizMeta.textContent = 'Quiz: ' + stats.answered + '/' + stats.total + ' · ' + acc + '% right';
      } else {
        quizMeta.textContent = 'Quiz: 0 / ' + stats.total + ' answered';
      }
    }
  }

  function renderSidebarModules() {
    var list = document.getElementById('sidebar-modules-list');
    if (!list) return;
    var mods = getSortedModules();
    var route = parseHash();
    var activeModId = (route.segments[0] === 'module' && route.segments[1]) ? route.segments[1] : null;

    var items = mods.length > 0 ? mods : [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) {
      return { id: 'mod-' + n, number: n, title: 'Module ' + n, examWeight: 'Medium', _missing: true };
    });

    var html = '';
    for (var i = 0; i < items.length; i++) {
      var mod = items[i];
      var mastered = !!state.masteredModules[mod.id];
      var isActive = activeModId === mod.id;
      var wClass = getWeightClass(mod.examWeight);
      html +=
        '<div class="module-nav-row' + (isActive ? ' is-active' : '') + (mastered ? ' is-mastered' : '') + '">' +
          '<label class="mod-check-label" title="Mark Module ' + escapeHtml(mod.number) + ' mastered">' +
            '<input type="checkbox" class="mod-check-input" data-master-mod="' + escapeHtml(mod.id) + '"' + (mastered ? ' checked' : '') + '>' +
          '</label>' +
          '<a href="#/module/' + escapeHtml(mod.id) + '" class="module-nav-link">' +
            '<span class="mod-num">' + escapeHtml(String(mod.number).padStart(2, '0')) + '</span>' +
            '<span class="module-nav-title">' + escapeHtml(mod.title) + '</span>' +
            (!mod._missing ? '<span class="weight-dot ' + wClass + '" title="Exam weight: ' + escapeHtml(mod.examWeight || 'Standard') + '"></span>' : '') +
          '</a>' +
        '</div>';
    }
    list.innerHTML = html;

    var checks = list.querySelectorAll('[data-master-mod]');
    for (var c = 0; c < checks.length; c++) {
      checks[c].addEventListener('change', function (ev) {
        var modId = ev.currentTarget.getAttribute('data-master-mod');
        toggleModuleMastered(modId, ev.currentTarget.checked);
        // Sync inline checkbox if currently on that module or dashboard
        var synced = document.querySelectorAll('[data-sync-master="' + modId + '"]');
        for (var s = 0; s < synced.length; s++) {
          synced[s].checked = ev.currentTarget.checked;
          if (synced[s].parentElement) synced[s].parentElement.classList.toggle('is-checked', ev.currentTarget.checked);
        }
        var card = document.querySelector('.module-card[data-mod-card="' + modId + '"]');
        if (card) card.classList.toggle('is-mastered', ev.currentTarget.checked);
      });
    }
  }

  function updateActiveNav(navKey) {
    var links = document.querySelectorAll('.sidebar-nav .nav-link');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('is-active', links[i].getAttribute('data-nav') === navKey);
    }
  }

  function setBreadcrumb(text) {
    var el = document.getElementById('topbar-breadcrumb');
    if (!el) return;
    el.innerHTML =
      '<span class="crumb-root">' + escapeHtml((data().meta && data().meta.courseCode) || 'CSD441') + '</span>' +
      '<span class="crumb-sep" aria-hidden="true">/</span>' +
      '<span class="crumb-current">' + escapeHtml(text) + '</span>';
  }

  /* ---- Responsive Sidebar Drawer (Mobile) & Collapse (Desktop) ---- */
  var mobileQuery = (window.matchMedia && window.matchMedia('(max-width: 960px)')) || { matches: false };

  function isMobileViewport() {
    return !!mobileQuery.matches;
  }

  function syncSidebarAria() {
    var sb = document.getElementById('sidebar');
    var menuBtn = document.getElementById('menu-toggle-btn');
    var closeBtn = document.getElementById('sidebar-close-btn');
    if (isMobileViewport()) {
      var drawerOpen = !!(sb && sb.classList.contains('is-open'));
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation menu');
        menuBtn.setAttribute('title', 'Open navigation menu');
      }
      if (closeBtn) {
        closeBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
        closeBtn.setAttribute('aria-label', 'Close navigation menu');
        closeBtn.setAttribute('title', 'Close navigation menu');
      }
    } else {
      var open = !state.sidebarCollapsed;
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', 'Open sidebar');
        menuBtn.setAttribute('title', 'Open sidebar');
      }
      if (closeBtn) {
        closeBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        closeBtn.setAttribute('aria-label', 'Collapse sidebar');
        closeBtn.setAttribute('title', 'Collapse sidebar');
      }
    }
  }

  function applySidebarCollapsed(collapsed) {
    state.sidebarCollapsed = !!collapsed;
    document.documentElement.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    var shell = document.getElementById('app-shell');
    if (shell) shell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    saveState();
    syncSidebarAria();
  }

  function openDrawer() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.add('is-open');
    if (bd) bd.classList.add('is-open');
    syncSidebarAria();
  }

  function closeDrawer() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('is-open');
    if (bd) bd.classList.remove('is-open');
    syncSidebarAria();
  }

  /* ---- Router ---- */
  function parseHash() {
    var raw = window.location.hash || '#/';
    if (raw.charAt(0) === '#') raw = raw.slice(1);
    var parts = raw.split('?');
    var path = parts[0] || '/';
    var queryStr = parts[1] || '';
    var segments = path.split('/').filter(Boolean);
    var params = {};
    if (queryStr) {
      var pairs = queryStr.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var kv = pairs[i].split('=');
        if (kv[0]) {
          params[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
        }
      }
    }
    return { path: path, segments: segments, params: params };
  }

  function navigate(hash) {
    if (window.location.hash === hash) render();
    else window.location.hash = hash;
  }

  function scrollAndHighlight(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('jump-highlight');
    void el.offsetWidth;
    el.classList.add('jump-highlight');
  }

  /* ==========================================================================
     Views
     ========================================================================== */

  function renderDashboard(main) {
    setBreadcrumb('Overview');
    updateActiveNav('dashboard');

    var meta = data().meta || {};
    var mods = getSortedModules();
    var qStats = getQuizStats();
    var formulas = getAllFormulas();
    var diagCount = Object.keys(diagrams()).length;
    var masteredCount = 0;
    for (var i = 0; i < mods.length; i++) {
      if (state.masteredModules[mods[i].id]) masteredCount++;
    }
    var accText = qStats.answered > 0 ? Math.round((qStats.correct / qStats.answered) * 100) + '%' : '—';
    var totalMinutes = 0;
    for (var m = 0; m < mods.length; m++) totalMinutes += Number(mods[m].estimatedMinutes || 0);

    var html =
      '<section class="priority-banner" aria-label="Official Final Exam Structure">' +
        '<div class="priority-banner-top">' +
          '<span class="badge priority-badge-top">Top Priority · Official Final Format</span>' +
          '<span class="badge">50 Points Total · 120 Min</span>' +
        '</div>' +
        '<h2 class="priority-banner-title">40 MCQs (30 pts) + Problem 1 (5 pts) + Problem 2 (15 pts)</h2>' +
        '<p class="priority-banner-desc">Professor confirmed the final exam structure: 40 MCQs worth 0.75 pt each (30 pts), plus two numerical problems worth 5 pts and 15 pts focusing on <strong>Fading, Path Loss, and Doppler Shift</strong>.</p>' +
        '<div class="priority-banner-chips">' +
          '<span class="badge badge-red">Fading &amp; Multipath</span>' +
          '<span class="badge badge-amber">Path Loss (FSPL / 2-Ray)</span>' +
          '<span class="badge badge-accent">Doppler Shift &amp; Coherence Time</span>' +
          '<span class="badge source-badge-new-testbank">New Practice Testbank</span>' +
        '</div>' +
        '<div class="priority-banner-actions">' +
          '<a href="#/final-focus" class="btn btn-primary btn-sm">Open Final Exam Focus</a>' +
          '<a href="#/questions/new-tb" class="btn btn-sm">New Testbank MCQs</a>' +
          '<a href="#/questions/priority" class="btn btn-sm">Top Priority Drill</a>' +
          '<a href="#/mock-exam" class="btn btn-sm btn-ghost">50-pt Mock Final</a>' +
        '</div>' +
      '</section>' +
      '<section class="hero-card">' +
        '<div class="hero-top">' +
          '<div>' +
            '<div class="page-eyebrow">' + escapeHtml((meta.courseCode || 'CSD441') + ' · Offline Study Handbook') + '</div>' +
            '<h1 class="hero-title">' + escapeHtml(meta.title || 'Mobile Communication Systems — Zero-to-Hero Exam Prep') + '</h1>' +
            '<p class="hero-desc">Distraction-free lecture notes with plain-English intuition, exact exam formulas, worked calculations, inline diagrams, past-paper question bank, and a timed mock final simulator — 100% offline.</p>' +
          '</div>' +
        '</div>' +
        '<div class="hero-actions">' +
          '<a href="#/module/' + escapeHtml(mods[0] ? mods[0].id : 'mod-1') + '" class="btn btn-primary">Start Studying Modules</a>' +
          '<a href="#/mock-exam" class="btn">Launch Mock Final</a>' +
          '<a href="#/questions" class="btn">Practice Question Bank</a>' +
          '<a href="#/exam-intel" class="btn btn-ghost">Exam Blueprint &amp; Heatmap</a>' +
          '<a href="#/formulas" class="btn btn-ghost">Formula Sheet</a>' +
        '</div>' +
      '</section>';

    html +=
      '<section class="stats-grid" aria-label="Study statistics">' +
        '<div class="stat-card">' +
          '<div class="stat-label">Modules Mastered</div>' +
          '<div class="stat-value">' + masteredCount + ' / ' + (mods.length || 8) + '</div>' +
          '<div class="stat-sub">' + (totalMinutes ? ('~' + Math.round(totalMinutes / 60 * 10) / 10 + ' hrs full read') : 'Core modules 1–8') + '</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">Question Bank</div>' +
          '<div class="stat-value">' + qStats.total + '</div>' +
          '<div class="stat-sub">' + qStats.answered + ' attempted · ' + accText + ' accuracy</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">Reference Formulas</div>' +
          '<div class="stat-value">' + formulas.length + '</div>' +
          '<div class="stat-sub">' + diagCount + ' inline diagrams loaded</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">Mock Exams Taken</div>' +
          '<div class="stat-value">' + state.mockHistory.length + '</div>' +
          '<div class="stat-sub">' + (state.mockHistory[0] ? ('Best/Last: ' + state.mockHistory[0].percent + '%') : 'Try a timed run') + '</div>' +
        '</div>' +
      '</section>';

    html += '<h2 class="section-heading"><span>Course Modules</span><a href="#/glossary" class="btn btn-sm btn-ghost">Open Glossary &amp; Comparisons</a></h2>';

    if (mods.length === 0) {
      html +=
        '<div class="empty-state">' +
          '<h3>Module data files not loaded yet</h3>' +
          '<p>The app shell is ready and offline KaTeX is loaded. Once <code>data/modules/mod-1.js</code> through <code>mod-8.js</code> are added, all modules, formulas, worked examples, and inline diagrams will appear here automatically.</p>' +
        '</div>';
    } else {
      html += '<div class="modules-grid">';
      for (var idx = 0; idx < mods.length; idx++) {
        var mod = mods[idx];
        var mastered = !!state.masteredModules[mod.id];
        var mq = getQuizStats(mod.id);
        var sectionCount = Array.isArray(mod.sections) ? mod.sections.length : 0;
        var exCount = Array.isArray(mod.workedExamples) ? mod.workedExamples.length : 0;
        var clos = Array.isArray(mod.cloTags) ? mod.cloTags : [];
        html +=
          '<article class="module-card' + (mastered ? ' is-mastered' : '') + '" data-mod-card="' + escapeHtml(mod.id) + '">' +
            '<div class="module-card-head">' +
              '<span class="module-card-num">Module ' + escapeHtml(mod.number) + '</span>' +
              '<div class="module-card-badges">' +
                (mod.examWeight ? '<span class="badge ' + getWeightBadgeClass(mod.examWeight) + '">' + escapeHtml(mod.examWeight) + ' Yield</span>' : '') +
                clos.slice(0, 2).map(function (c) { return '<span class="badge">' + escapeHtml(c) + '</span>'; }).join('') +
              '</div>' +
            '</div>' +
            '<h3 class="module-card-title"><a href="#/module/' + escapeHtml(mod.id) + '">' + escapeHtml(mod.title) + '</a></h3>' +
            '<p class="module-card-subtitle">' + escapeHtml(mod.subtitle || '') + '</p>' +
            '<div class="module-card-meta">' +
              '<span>' + sectionCount + ' sections</span>' +
              (exCount ? '<span>' + exCount + ' worked examples</span>' : '') +
              '<span>' + mq.answered + '/' + mq.total + ' questions</span>' +
              (mod.estimatedMinutes ? '<span>~' + escapeHtml(mod.estimatedMinutes) + ' min</span>' : '') +
            '</div>' +
            '<div class="module-card-actions">' +
              '<label class="mastery-inline-toggle' + (mastered ? ' is-checked' : '') + '">' +
                '<input type="checkbox" data-sync-master="' + escapeHtml(mod.id) + '"' + (mastered ? ' checked' : '') + '>' +
                '<span>Mastered</span>' +
              '</label>' +
              '<div style="display:flex;gap:6px;">' +
                '<a href="#/questions/' + escapeHtml(mod.id) + '" class="btn btn-sm btn-ghost">Quiz</a>' +
                '<a href="#/module/' + escapeHtml(mod.id) + '" class="btn btn-sm btn-primary">Study</a>' +
              '</div>' +
            '</div>' +
          '</article>';
      }
      html += '</div>';
    }

    main.innerHTML = html;
    bindMasterySync(main);
    renderMath(main);
  }

  function renderExamIntel(main) {
    setBreadcrumb('Exam Intelligence');
    updateActiveNav('exam-intel');

    var meta = data().meta;
    if (!meta) {
      main.innerHTML =
        '<div class="page-header">' +
          '<div class="page-eyebrow">Exam Analytics</div>' +
          '<h1 class="page-title">Exam Intelligence &amp; Blueprint</h1>' +
          '<p class="page-subtitle">Course metadata, past final structure, topic frequency heatmap, CLO matrix, and source PDF manifest.</p>' +
        '</div>' +
        '<div class="empty-state">' +
          '<h3>Metadata not loaded yet</h3>' +
          '<p>Add <code>site/data/meta.js</code> to populate the PDF manifest, CLO matrix, exam blueprint, and topic-frequency analysis.</p>' +
        '</div>';
      return;
    }

    var bp = meta.examBlueprint || {};
    var tf = Array.isArray(meta.topicFrequency) ? meta.topicFrequency : [];
    var clos = Array.isArray(meta.clos) ? meta.clos : [];
    var manifest = Array.isArray(meta.pdfManifest) ? meta.pdfManifest : [];
    var maxFreq = 1;
    for (var i = 0; i < tf.length; i++) {
      if ((tf[i].count || 0) > maxFreq) maxFreq = tf[i].count;
    }

    // Also compute actual question bank counts per module
    var qs = getQuestions();
    var qCountByMod = {};
    var finalByMod = {};
    for (var q = 0; q < qs.length; q++) {
      var mid = qs[q].moduleId || 'other';
      qCountByMod[mid] = (qCountByMod[mid] || 0) + 1;
      if (String(qs[q].sourceBadge || '').toLowerCase().indexOf('final') !== -1 ||
          String(qs[q].sourceBadge || '').toLowerCase().indexOf('mid') !== -1) {
        finalByMod[mid] = (finalByMod[mid] || 0) + 1;
      }
    }

    var html =
      '<div class="page-header">' +
        '<div class="page-eyebrow">Past-Paper Analytics</div>' +
        '<h1 class="page-title">Exam Intelligence &amp; Blueprint</h1>' +
        '<p class="page-subtitle">' + escapeHtml(meta.title || meta.courseName || 'CSD441 Mobile Communication Systems') +
        (meta.generatedAt ? ' · Updated ' + escapeHtml(meta.generatedAt) : '') + '</p>' +
      '</div>';

    // Blueprint + Topic Frequency Bars
    html += '<div class="intel-grid">';
    html +=
      '<section class="card">' +
        '<h2 style="margin:0 0 12px;font-size:1.1rem;">Final Exam Blueprint</h2>' +
        '<div class="blueprint-stat-row">' +
          '<div class="blueprint-pill"><div class="blueprint-pill-label">Duration</div><div class="blueprint-pill-value">' + escapeHtml(bp.durationMinutes || 120) + ' min</div></div>' +
          '<div class="blueprint-pill"><div class="blueprint-pill-label">Total Marks</div><div class="blueprint-pill-value">' + escapeHtml(bp.totalMarks || 60) + '</div></div>' +
          '<div class="blueprint-pill"><div class="blueprint-pill-label">Bank Size</div><div class="blueprint-pill-value">' + qs.length + ' Qs</div></div>' +
        '</div>' +
        (bp.notes ? '<p style="font-size:0.86rem;color:var(--text-muted);margin:0 0 12px;">' + escapeHtml(bp.notes) + '</p>' : '') +
        (Array.isArray(bp.composition) && bp.composition.length
          ? '<div class="table-wrap" style="margin:0;"><table class="data-table"><thead><tr><th>Part / Type</th><th>Count</th><th>Marks</th><th>Notes</th></tr></thead><tbody>' +
            bp.composition.map(function (c) {
              if (typeof c === 'string') return '<tr><td colspan="4">' + escapeHtml(c) + '</td></tr>';
              return '<tr>' +
                '<td><strong>' + escapeHtml(c.section || c.type || c.label || c.name || 'Section') + '</strong></td>' +
                '<td>' + escapeHtml(c.count !== undefined ? c.count : (c.questions !== undefined ? c.questions : '—')) + '</td>' +
                '<td>' + escapeHtml(c.marks !== undefined ? c.marks : (c.weight !== undefined ? c.weight : '—')) + '</td>' +
                '<td>' + escapeHtml(c.notes || c.description || c.topics || '') + '</td>' +
              '</tr>';
            }).join('') +
            '</tbody></table></div>'
          : '<p style="font-size:0.84rem;color:var(--text-muted);">Detailed section breakdown will appear once added to <code>meta.examBlueprint.composition</code>.</p>') +
        '<div style="margin-top:14px;"><a href="#/mock-exam" class="btn btn-primary btn-sm">Launch Timed Mock Final</a></div>' +
      '</section>';

    html +=
      '<section class="card">' +
        '<h2 style="margin:0 0 12px;font-size:1.1rem;">Topic Frequency Ranking</h2>' +
        (tf.length
          ? '<div class="freq-list">' +
            tf.slice().sort(function (a, b) { return (b.count || 0) - (a.count || 0); }).map(function (item) {
              var pct = Math.max(6, Math.round(((item.count || 0) / maxFreq) * 100));
              var lv = getWeightClass(item.level || 'Medium').replace('is-', 'level-');
              return '<div>' +
                '<div class="freq-item-head">' +
                  '<a class="freq-item-topic" href="#/module/' + escapeHtml(item.moduleId || 'mod-1') + '">' + escapeHtml(item.topic || getModuleTitle(item.moduleId)) + '</a>' +
                  '<span class="freq-item-meta">' + escapeHtml(item.count || 0) + ' hits · ' + escapeHtml(item.level || '') + '</span>' +
                '</div>' +
                '<div class="bar-track"><div class="bar-fill ' + lv + '" style="width:' + pct + '%;"></div></div>' +
              '</div>';
            }).join('') +
            '</div>'
          : '<p style="font-size:0.84rem;color:var(--text-muted);">No topic frequency data yet.</p>') +
      '</section>';
    html += '</div>';

    // Module Heatmap
    var mods = getSortedModules();
    if (mods.length) {
      html += '<h2 class="section-heading">Module Exam Heatmap</h2><div class="heatmap-grid">';
      for (var m = 0; m < mods.length; m++) {
        var mod = mods[m];
        var w = String(mod.examWeight || '').toLowerCase();
        var heat = w.indexOf('very') !== -1 ? 'heat-3' : (w.indexOf('high') !== -1 ? 'heat-2' : 'heat-1');
        html +=
          '<a href="#/module/' + escapeHtml(mod.id) + '" class="heatmap-cell ' + heat + '" style="text-decoration:none;">' +
            '<div class="heatmap-cell-top"><span>MOD ' + escapeHtml(mod.number) + '</span><span>' + escapeHtml(mod.examWeight || 'Medium') + '</span></div>' +
            '<div class="heatmap-cell-title">' + escapeHtml(mod.title) + '</div>' +
            '<div class="heatmap-cell-count">' + (qCountByMod[mod.id] || 0) + ' bank Qs · ' + (finalByMod[mod.id] || 0) + ' past-exam Qs</div>' +
          '</a>';
      }
      html += '</div>';
    }

    // CLO Matrix
    if (clos.length) {
      html += '<h2 class="section-heading">Course Learning Outcomes (CLOs)</h2><div class="clo-grid">';
      for (var ci = 0; ci < clos.length; ci++) {
        var clo = clos[ci];
        html +=
          '<div class="clo-card">' +
            '<div class="clo-card-head"><span class="badge badge-accent">' + escapeHtml(clo.id) + '</span><strong>' + escapeHtml(clo.title || '') + '</strong></div>' +
            '<p>' + escapeHtml(clo.desc || '') + '</p>' +
          '</div>';
      }
      html += '</div>';
    }

    // PDF Source Manifest
    if (manifest.length) {
      var totalPages = 0;
      for (var pi = 0; pi < manifest.length; pi++) totalPages += Number(manifest[pi].pages || 0);
      html +=
        '<h2 class="section-heading"><span>Source PDF Manifest</span><span class="badge">' + manifest.length + ' files · ' + totalPages + ' pages</span></h2>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>File</th><th>Category</th><th>Pages</th><th>Notes</th></tr></thead><tbody>' +
        manifest.map(function (row) {
          return '<tr>' +
            '<td><code>' + escapeHtml(row.file || '') + '</code></td>' +
            '<td><span class="badge">' + escapeHtml(row.category || '') + '</span></td>' +
            '<td style="font-variant-numeric:tabular-nums;">' + escapeHtml(row.pages !== undefined ? row.pages : '—') + '</td>' +
            '<td>' + escapeHtml(row.notes || '') + '</td>' +
          '</tr>';
        }).join('') +
        '</tbody></table></div>';
    }

    main.innerHTML = html;
    renderMath(main);
  }

  function renderModuleView(main, moduleId, params) {
    var mod = getModule(moduleId);
    updateActiveNav('');

    if (!mod) {
      setBreadcrumb('Module ' + moduleId.replace('mod-', ''));
      main.innerHTML =
        '<div class="empty-state">' +
          '<h3>Module <code>' + escapeHtml(moduleId) + '</code> not loaded yet</h3>' +
          '<p>This module data file (<code>site/data/modules/' + escapeHtml(moduleId) + '.js</code>) has not been populated yet.</p>' +
          '<a href="#/" class="btn btn-primary btn-sm">Back to Overview</a>' +
        '</div>';
      return;
    }

    setBreadcrumb('Module ' + mod.number + ': ' + mod.title);
    var mods = getSortedModules();
    var modIndex = -1;
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === mod.id) { modIndex = i; break; }
    }
    var prevMod = modIndex > 0 ? mods[modIndex - 1] : null;
    var nextMod = (modIndex >= 0 && modIndex < mods.length - 1) ? mods[modIndex + 1] : null;
    var mastered = !!state.masteredModules[mod.id];
    var qStats = getQuizStats(mod.id);

    var sections = Array.isArray(mod.sections) ? mod.sections : [];
    var formulas = Array.isArray(mod.formulas) ? mod.formulas : [];
    var examples = Array.isArray(mod.workedExamples) ? mod.workedExamples : [];
    var comparisons = Array.isArray(mod.comparisons) ? mod.comparisons : [];
    var traps = Array.isArray(mod.examTraps) ? mod.examTraps : [];
    var takeaways = Array.isArray(mod.keyTakeaways) ? mod.keyTakeaways : [];

    // Build TOC items
    var tocItems = [];
    if (mod.eli5) tocItems.push({ id: 'sec-eli5', label: 'Plain-English Intuition' });
    for (var s = 0; s < sections.length; s++) {
      tocItems.push({ id: sections[s].id || ('sec-' + s), label: sections[s].title });
    }
    if (formulas.length) tocItems.push({ id: 'sec-formulas', label: 'Key Formulas' });
    if (examples.length) tocItems.push({ id: 'sec-examples', label: 'Worked Examples' });
    if (comparisons.length) tocItems.push({ id: 'sec-comparisons', label: 'Comparison Tables' });
    if (traps.length) tocItems.push({ id: 'sec-traps', label: 'Exam Traps' });
    if (takeaways.length) tocItems.push({ id: 'sec-takeaways', label: 'Key Takeaways' });

    var html = '<div class="module-layout"><article class="module-article">';

    // Module Header
    html +=
      '<header class="module-header">' +
        '<div class="module-header-top">' +
          '<span class="page-eyebrow" style="margin:0;">Module ' + escapeHtml(mod.number) + '</span>' +
          (mod.examWeight ? '<span class="badge ' + getWeightBadgeClass(mod.examWeight) + '">Exam Weight: ' + escapeHtml(mod.examWeight) + '</span>' : '') +
        '</div>' +
        '<h1 class="module-title">' + escapeHtml(mod.title) + '</h1>' +
        (mod.subtitle ? '<p class="module-subtitle">' + escapeHtml(mod.subtitle) + '</p>' : '') +
        '<div class="module-chips">' +
          (mod.estimatedMinutes ? '<span class="badge">~' + escapeHtml(mod.estimatedMinutes) + ' min read</span>' : '') +
          (Array.isArray(mod.cloTags) ? mod.cloTags.map(function (c) { return '<span class="badge badge-accent">' + escapeHtml(c) + '</span>'; }).join('') : '') +
          (Array.isArray(mod.sourceLectures) ? mod.sourceLectures.map(function (l) { return '<span class="badge">' + escapeHtml(l) + '</span>'; }).join('') : '') +
        '</div>' +
        '<div class="module-header-actions">' +
          '<label class="mastery-inline-toggle' + (mastered ? ' is-checked' : '') + '" style="padding:6px 11px;border:1px solid var(--border-strong);border-radius:var(--radius-sm);background:var(--surface);">' +
            '<input type="checkbox" data-sync-master="' + escapeHtml(mod.id) + '"' + (mastered ? ' checked' : '') + '>' +
            '<span>Mark Module Mastered</span>' +
          '</label>' +
          '<a href="#/questions/' + escapeHtml(mod.id) + '" class="btn btn-primary btn-sm">Practice Module Questions (' + qStats.total + ')</a>' +
          (examples.length ? '<button type="button" class="btn btn-sm btn-ghost" id="toggle-all-examples-btn">Expand All Solutions</button>' : '') +
        '</div>' +
      '</header>';

    // ELI5
    if (mod.eli5) {
      html +=
        '<section class="eli5-card" id="sec-eli5">' +
          '<div class="eli5-label">Zero-Knowledge Intuition (ELI5)</div>' +
          '<div class="prose">' + mod.eli5 + '</div>' +
        '</section>';
    }

    // Technical Sections
    for (var si = 0; si < sections.length; si++) {
      var sec = sections[si];
      var secId = sec.id || ('sec-' + si);
      html +=
        '<section class="study-section" id="' + escapeHtml(secId) + '">' +
          '<div class="study-section-header">' +
            '<h2 class="study-section-title">' + escapeHtml(sec.title || '') + '</h2>' +
            (sec.slideRefs ? '<span class="slide-ref">' + escapeHtml(sec.slideRefs) + '</span>' : '') +
          '</div>' +
          '<div class="prose">' + (sec.content || '') + '</div>' +
        '</section>';
    }

    // Formulas
    if (formulas.length) {
      html +=
        '<section class="study-section" id="sec-formulas">' +
          '<div class="study-section-header"><h2 class="study-section-title">Key Formulas</h2><a href="#/formulas" class="slide-ref" style="text-decoration:none;">Master Sheet ↗</a></div>' +
          '<div class="formula-grid">' + formulas.map(renderFormulaCardHtml).join('') + '</div>' +
        '</section>';
    }

    // Worked Examples
    if (examples.length) {
      html += '<section class="study-section" id="sec-examples"><div class="study-section-header"><h2 class="study-section-title">Worked Examples</h2></div>';
      for (var ei = 0; ei < examples.length; ei++) {
        var ex = examples[ei];
        var steps = Array.isArray(ex.steps) ? ex.steps : [];
        html +=
          '<div class="worked-example" id="' + escapeHtml(ex.id || ('we-' + ei)) + '">' +
            '<div class="worked-example-head">' +
              '<h3 class="worked-example-title">' + escapeHtml(ex.title || ('Example ' + (ei + 1))) + '</h3>' +
              (ex.source ? '<span class="badge">' + escapeHtml(ex.source) + '</span>' : '') +
            '</div>' +
            '<div class="worked-example-body">' +
              '<div class="worked-problem prose">' + (ex.problem || '') + '</div>' +
              '<details class="worked-steps-toggle">' +
                '<summary>Show Step-by-Step Solution</summary>' +
                (steps.length
                  ? '<ol class="worked-steps-list prose">' + steps.map(function (st) { return '<li>' + st + '</li>'; }).join('') + '</ol>'
                  : '') +
                (ex.answer ? '<div class="worked-answer prose"><strong>Final Answer:</strong> ' + ex.answer + '</div>' : '') +
              '</details>' +
            '</div>' +
          '</div>';
      }
      html += '</section>';
    }

    // Comparisons
    if (comparisons.length) {
      html += '<section class="study-section" id="sec-comparisons"><div class="study-section-header"><h2 class="study-section-title">Side-by-Side Comparisons</h2></div>';
      for (var ci = 0; ci < comparisons.length; ci++) {
        html += renderComparisonTableHtml(comparisons[ci]);
      }
      html += '</section>';
    }

    // Exam Traps
    if (traps.length) {
      html +=
        '<section class="study-section" id="sec-traps">' +
          '<div class="study-section-header"><h2 class="study-section-title">Common Exam Traps</h2></div>' +
          '<div class="trap-list">' +
          traps.map(function (t) {
            return '<div class="exam-trap-card"><h3 class="exam-trap-title">' + escapeHtml(t.title || 'Exam Trap') + '</h3><div class="exam-trap-detail prose">' + (t.detail || '') + '</div></div>';
          }).join('') +
          '</div>' +
        '</section>';
    }

    // Key Takeaways
    if (takeaways.length) {
      html +=
        '<section class="study-section" id="sec-takeaways">' +
          '<div class="study-section-header"><h2 class="study-section-title">Key Takeaways</h2></div>' +
          '<div class="takeaways-card"><ul class="takeaways-list">' +
          takeaways.map(function (tk) { return '<li>' + tk + '</li>'; }).join('') +
          '</ul></div>' +
        '</section>';
    }

    // Module Pager
    html += '<nav class="module-pager" aria-label="Module pagination">';
    html += prevMod
      ? '<a class="pager-link" href="#/module/' + escapeHtml(prevMod.id) + '"><span class="pager-dir">← Previous</span><span class="pager-title">Module ' + escapeHtml(prevMod.number) + ': ' + escapeHtml(prevMod.title) + '</span></a>'
      : '<div></div>';
    html += nextMod
      ? '<a class="pager-link is-next" href="#/module/' + escapeHtml(nextMod.id) + '"><span class="pager-dir">Next →</span><span class="pager-title">Module ' + escapeHtml(nextMod.number) + ': ' + escapeHtml(nextMod.title) + '</span></a>'
      : '<a class="pager-link is-next" href="#/mock-exam"><span class="pager-dir">Finished? →</span><span class="pager-title">Take the Mock Final Exam</span></a>';
    html += '</nav>';

    html += '</article>';

    // Sticky right-side TOC
    html +=
      '<aside class="toc-sidebar" aria-label="On this page">' +
        '<div class="toc-title">On This Page</div>' +
        '<ul class="toc-list" id="toc-list">' +
          tocItems.map(function (it) {
            return '<li><a href="javascript:void(0)" class="toc-link" data-toc-target="' + escapeHtml(it.id) + '">' + escapeHtml(it.label) + '</a></li>';
          }).join('') +
        '</ul>' +
      '</aside>';

    html += '</div>';

    main.innerHTML = html;

    // Bind helpers
    bindMasterySync(main);

    var toggleExBtn = document.getElementById('toggle-all-examples-btn');
    if (toggleExBtn) {
      var expanded = false;
      toggleExBtn.addEventListener('click', function () {
        expanded = !expanded;
        var details = main.querySelectorAll('.worked-steps-toggle');
        for (var d = 0; d < details.length; d++) details[d].open = expanded;
        toggleExBtn.textContent = expanded ? 'Collapse All Solutions' : 'Expand All Solutions';
      });
    }

    var tocLinks = main.querySelectorAll('[data-toc-target]');
    for (var tl = 0; tl < tocLinks.length; tl++) {
      tocLinks[tl].addEventListener('click', function (ev) {
        var targetId = ev.currentTarget.getAttribute('data-toc-target');
        var targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    hydrateDiagrams(main);
    renderMath(main);
    setupScrollSpy(main);

    if (params && params.sec) {
      var target = document.getElementById(params.sec);
      if (target) {
        setTimeout(function () { scrollAndHighlight(target); }, 60);
      }
    }
  }

  function renderFormulaCardHtml(f) {
    var varsHtml = '';
    if (Array.isArray(f.variables) && f.variables.length) {
      varsHtml = '<div class="formula-vars"><ul>' + f.variables.map(function (v) {
        return '<li><span data-katex="' + escapeHtml(v.symbol || '') + '" data-katex-display="false">' + escapeHtml(v.symbol || '') + '</span>: ' +
          escapeHtml(v.desc || '') + (v.unit ? ' <em>(' + escapeHtml(v.unit) + ')</em>' : '') + '</li>';
      }).join('') + '</ul></div>';
    } else if (f.vars) {
      varsHtml = '<div class="formula-vars">' + f.vars + '</div>';
    }

    return (
      '<article class="formula-card">' +
        '<div class="formula-card-head">' +
          '<h3 class="formula-name">' + escapeHtml(f.name || 'Formula') + '</h3>' +
          (f.moduleId ? '<a href="#/module/' + escapeHtml(f.moduleId) + '" class="badge" style="text-decoration:none;">' + escapeHtml(getModuleLabel(f.moduleId)) + '</a>' : '') +
        '</div>' +
        (f.latex ? '<div class="formula-eq"><div data-katex="' + escapeHtml(f.latex) + '" data-katex-display="true">' + escapeHtml(f.latex) + '</div></div>' : '') +
        (f.latexDb ? '<div class="formula-eq"><span class="formula-eq-label">dB Form</span><div data-katex="' + escapeHtml(f.latexDb) + '" data-katex-display="true">' + escapeHtml(f.latexDb) + '</div></div>' : '') +
        varsHtml +
        ((f.notes || f.when) ? '<div class="formula-note">' + escapeHtml(f.when || f.notes) + '</div>' : '') +
      '</article>'
    );
  }

  function renderComparisonTableHtml(comp) {
    var headers = Array.isArray(comp.headers) ? comp.headers : [];
    var rows = Array.isArray(comp.rows) ? comp.rows : [];
    return (
      '<div class="comparison-card">' +
        '<div class="comparison-card-head">' +
          '<h3>' + escapeHtml(comp.title || 'Comparison') + '</h3>' +
          (comp.moduleId ? '<a href="#/module/' + escapeHtml(comp.moduleId) + '" class="badge" style="text-decoration:none;">' + escapeHtml(getModuleLabel(comp.moduleId)) + '</a>' : '') +
        '</div>' +
        '<div class="table-wrap" style="margin:0;">' +
          '<table class="data-table">' +
            (headers.length ? '<thead><tr>' + headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') + '</tr></thead>' : '') +
            '<tbody>' +
              rows.map(function (row) {
                return '<tr>' + row.map(function (cell, idx) {
                  return idx === 0 ? '<td><strong>' + cell + '</strong></td>' : '<td>' + cell + '</td>';
                }).join('') + '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>'
    );
  }

  function renderFormulasPage(main, params) {
    setBreadcrumb('Formula Sheet');
    updateActiveNav('formulas');

    var formulas = getAllFormulas();
    var mods = getSortedModules();
    var filterMod = (params && params.mod) || 'all';
    var filterQuery = (params && params.q) || '';

    var categories = {};
    for (var i = 0; i < formulas.length; i++) {
      var cat = formulas[i].category || getModuleTitle(formulas[i].moduleId) || 'General';
      categories[cat] = true;
    }

    var html =
      '<div class="page-header">' +
        '<div class="page-eyebrow">Quick Reference</div>' +
        '<h1 class="page-title">Master Formula Sheet</h1>' +
        '<p class="page-subtitle">All high-yield equations, dB conversions, unit notes, and conditions across Modules 1–8. Click Print View in the sidebar for a clean cram sheet.</p>' +
      '</div>' +
      '<div class="inline-filter-bar">' +
        '<input type="text" class="input" id="formula-filter-input" placeholder="Filter formulas by name, variable, or topic..." value="' + escapeHtml(filterQuery) + '">' +
        '<select class="select" id="formula-mod-select">' +
          '<option value="all">All Modules</option>' +
          mods.map(function (m) {
            return '<option value="' + escapeHtml(m.id) + '"' + (filterMod === m.id ? ' selected' : '') + '>Module ' + escapeHtml(m.number) + ': ' + escapeHtml(m.title) + '</option>';
          }).join('') +
        '</select>' +
      '</div>' +
      '<div id="formulas-results"></div>';

    main.innerHTML = html;

    var resultsEl = document.getElementById('formulas-results');
    var inputEl = document.getElementById('formula-filter-input');
    var selectEl = document.getElementById('formula-mod-select');

    function draw() {
      var q = (inputEl.value || '').trim().toLowerCase();
      var m = selectEl.value;
      var filtered = formulas.filter(function (f) {
        if (m !== 'all' && f.moduleId !== m) return false;
        if (!q) return true;
        var hay = ((f.name || '') + ' ' + (f.category || '') + ' ' + (f.latex || '') + ' ' + (f.when || '') + ' ' + (f.notes || '') + ' ' + (f.vars || '')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      if (!filtered.length) {
        resultsEl.innerHTML = '<div class="empty-state"><h3>No matching formulas</h3><p>' +
          (formulas.length === 0 ? 'Add <code>data/glossary.js</code> or module formula entries to populate the sheet.' : 'Try clearing your filter.') +
          '</p></div>';
        return;
      }

      // Group by category
      var groups = {};
      var order = [];
      for (var i = 0; i < filtered.length; i++) {
        var c = filtered[i].category || getModuleTitle(filtered[i].moduleId) || 'General';
        if (!groups[c]) { groups[c] = []; order.push(c); }
        groups[c].push(filtered[i]);
      }

      resultsEl.innerHTML = order.map(function (cat) {
        return '<h2 class="section-heading"><span>' + escapeHtml(cat) + '</span><span class="badge">' + groups[cat].length + '</span></h2>' +
          '<div class="formula-grid">' + groups[cat].map(renderFormulaCardHtml).join('') + '</div>';
      }).join('');

      renderMath(resultsEl);
    }

    inputEl.addEventListener('input', draw);
    selectEl.addEventListener('change', draw);
    draw();
  }

  function renderGlossaryPage(main, params) {
    setBreadcrumb('Glossary & Comparisons');
    updateActiveNav('glossary');

    var glossary = data().glossary || {};
    var acronyms = Array.isArray(glossary.acronyms) ? glossary.acronyms : [];
    var symbols = Array.isArray(glossary.symbols) ? glossary.symbols : [];
    var formulas = getAllFormulas();
    var comparisons = getAllComparisons();
    var mods = getSortedModules();

    var activeTab = (params && params.tab) || 'acronyms';
    if (['acronyms', 'symbols', 'formulas', 'comparisons'].indexOf(activeTab) === -1) activeTab = 'acronyms';
    var initialQuery = (params && params.q) || '';

    main.innerHTML =
      '<div class="page-header">' +
        '<div class="page-eyebrow">Reference Hub</div>' +
        '<h1 class="page-title">Acronyms, Symbols, Formulas &amp; Comparisons</h1>' +
        '<p class="page-subtitle">Searchable telecom abbreviation dictionary, mathematical notation guide, master formulas, and side-by-side comparison matrices.</p>' +
      '</div>' +
      '<div class="tabs-bar" role="tablist">' +
        '<button type="button" class="tab-btn' + (activeTab === 'acronyms' ? ' is-active' : '') + '" data-g-tab="acronyms">Acronyms (' + acronyms.length + ')</button>' +
        '<button type="button" class="tab-btn' + (activeTab === 'symbols' ? ' is-active' : '') + '" data-g-tab="symbols">Symbols (' + symbols.length + ')</button>' +
        '<button type="button" class="tab-btn' + (activeTab === 'formulas' ? ' is-active' : '') + '" data-g-tab="formulas">Master Formulas (' + formulas.length + ')</button>' +
        '<button type="button" class="tab-btn' + (activeTab === 'comparisons' ? ' is-active' : '') + '" data-g-tab="comparisons">Side-by-Side Comparisons (' + comparisons.length + ')</button>' +
      '</div>' +
      '<div class="inline-filter-bar">' +
        '<input type="text" class="input" id="glossary-filter-input" placeholder="Search current tab..." value="' + escapeHtml(initialQuery) + '">' +
        '<select class="select" id="glossary-mod-select">' +
          '<option value="all">All Modules</option>' +
          mods.map(function (m) {
            return '<option value="' + escapeHtml(m.id) + '">Module ' + escapeHtml(m.number) + ': ' + escapeHtml(m.title) + '</option>';
          }).join('') +
        '</select>' +
      '</div>' +
      '<div id="glossary-tab-body"></div>';

    var bodyEl = document.getElementById('glossary-tab-body');
    var inputEl = document.getElementById('glossary-filter-input');
    var modSelect = document.getElementById('glossary-mod-select');
    var tabBtns = main.querySelectorAll('[data-g-tab]');

    function drawTab() {
      var q = (inputEl.value || '').trim().toLowerCase();
      var modF = modSelect.value;

      if (activeTab === 'acronyms') {
        modSelect.style.display = '';
        var list = acronyms.filter(function (a) {
          if (modF !== 'all' && a.moduleId !== modF) return false;
          if (!q) return true;
          return ((a.abbr || '') + ' ' + (a.full || '') + ' ' + (a.desc || '')).toLowerCase().indexOf(q) !== -1;
        });
        if (!list.length) {
          bodyEl.innerHTML = '<div class="empty-state"><h3>No matching acronyms</h3><p>' +
            (acronyms.length === 0 ? 'Add entries to <code>site/data/glossary.js</code> to populate acronyms.' : 'Try a different search term.') + '</p></div>';
          return;
        }
        bodyEl.innerHTML =
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Acronym</th><th>Full Name</th><th>Module</th><th>Description</th></tr></thead><tbody>' +
          list.map(function (a) {
            return '<tr>' +
              '<td class="abbr-cell">' + escapeHtml(a.abbr || '') + '</td>' +
              '<td><strong>' + escapeHtml(a.full || '') + '</strong></td>' +
              '<td>' + (a.moduleId ? '<a href="#/module/' + escapeHtml(a.moduleId) + '" class="badge" style="text-decoration:none;">' + escapeHtml(getModuleLabel(a.moduleId)) + '</a>' : '—') + '</td>' +
              '<td>' + escapeHtml(a.desc || '') + '</td>' +
            '</tr>';
          }).join('') +
          '</tbody></table></div>';
      } else if (activeTab === 'symbols') {
        modSelect.style.display = 'none';
        var syms = symbols.filter(function (s) {
          if (!q) return true;
          return ((s.sym || '') + ' ' + (s.name || '') + ' ' + (s.unit || '') + ' ' + (s.desc || '')).toLowerCase().indexOf(q) !== -1;
        });
        if (!syms.length) {
          bodyEl.innerHTML = '<div class="empty-state"><h3>No matching symbols</h3><p>' +
            (symbols.length === 0 ? 'Add entries to <code>data/glossary.js</code>.' : 'Try a different search term.') + '</p></div>';
          return;
        }
        bodyEl.innerHTML =
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Symbol</th><th>Name</th><th>Unit</th><th>Meaning</th></tr></thead><tbody>' +
          syms.map(function (s) {
            return '<tr>' +
              '<td class="sym-cell"><span data-katex="' + escapeHtml(s.sym || '') + '" data-katex-display="false">' + escapeHtml(s.sym || '') + '</span></td>' +
              '<td><strong>' + escapeHtml(s.name || '') + '</strong></td>' +
              '<td>' + escapeHtml(s.unit || '—') + '</td>' +
              '<td>' + escapeHtml(s.desc || '') + '</td>' +
            '</tr>';
          }).join('') +
          '</tbody></table></div>';
      } else if (activeTab === 'formulas') {
        modSelect.style.display = '';
        var fs = formulas.filter(function (f) {
          if (modF !== 'all' && f.moduleId !== modF) return false;
          if (!q) return true;
          return ((f.name || '') + ' ' + (f.category || '') + ' ' + (f.latex || '') + ' ' + (f.when || '') + ' ' + (f.notes || '')).toLowerCase().indexOf(q) !== -1;
        });
        if (!fs.length) {
          bodyEl.innerHTML = '<div class="empty-state"><h3>No matching formulas</h3></div>';
          return;
        }
        bodyEl.innerHTML = '<div class="formula-grid">' + fs.map(renderFormulaCardHtml).join('') + '</div>';
      } else if (activeTab === 'comparisons') {
        modSelect.style.display = '';
        var cs = comparisons.filter(function (c) {
          if (modF !== 'all' && c.moduleId !== modF) return false;
          if (!q) return true;
          var flat = (c.title || '') + ' ' + (c.headers || []).join(' ') + ' ' + (c.rows || []).map(function (r) { return r.join(' '); }).join(' ');
          return flat.toLowerCase().indexOf(q) !== -1;
        });
        if (!cs.length) {
          bodyEl.innerHTML = '<div class="empty-state"><h3>No comparison tables found</h3><p>' +
            (comparisons.length === 0 ? 'Comparison matrices inside module files appear here automatically.' : 'Try clearing your filter.') + '</p></div>';
          return;
        }
        bodyEl.innerHTML = cs.map(renderComparisonTableHtml).join('');
      }

      renderMath(bodyEl);
    }

    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function (ev) {
        activeTab = ev.currentTarget.getAttribute('data-g-tab');
        for (var j = 0; j < tabBtns.length; j++) {
          tabBtns[j].classList.toggle('is-active', tabBtns[j].getAttribute('data-g-tab') === activeTab);
        }
        drawTab();
      });
    }

    inputEl.addEventListener('input', drawTab);
    modSelect.addEventListener('change', drawTab);
    drawTab();
  }

  function bindMasterySync(rootEl) {
    var boxes = rootEl.querySelectorAll('[data-sync-master]');
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].addEventListener('change', function (ev) {
        var modId = ev.currentTarget.getAttribute('data-sync-master');
        var checked = ev.currentTarget.checked;
        toggleModuleMastered(modId, checked);
        var label = ev.currentTarget.parentElement;
        if (label) label.classList.toggle('is-checked', checked);
        var card = document.querySelector('.module-card[data-mod-card="' + modId + '"]');
        if (card) card.classList.toggle('is-mastered', checked);
        showToast(checked ? (getModuleLabel(modId) + ' marked mastered') : (getModuleLabel(modId) + ' unmarked'));
      });
    }
  }

  var scrollSpyCleanup = null;

  function setupScrollSpy(main) {
    if (scrollSpyCleanup) { scrollSpyCleanup(); scrollSpyCleanup = null; }
    var tocLinks = main.querySelectorAll('[data-toc-target]');
    if (!tocLinks.length) return;

    var targets = [];
    for (var i = 0; i < tocLinks.length; i++) {
      var id = tocLinks[i].getAttribute('data-toc-target');
      var el = document.getElementById(id);
      if (el) targets.push({ id: id, el: el, link: tocLinks[i] });
    }

    var onScroll = function () {
      var offset = 110;
      var active = targets[0];
      for (var t = 0; t < targets.length; t++) {
        if (targets[t].el.getBoundingClientRect().top <= offset) {
          active = targets[t];
        }
      }
      for (var k = 0; k < targets.length; k++) {
        targets[k].link.classList.toggle('is-active', active && targets[k].id === active.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    scrollSpyCleanup = function () { window.removeEventListener('scroll', onScroll); };
  }

  /* ---- Top-Priority Final Exam Focus View ---- */
  function renderFinalFocus(main, params) {
    setBreadcrumb('Final Exam Focus');
    updateActiveNav('final-focus');

    var ff = data().finalFocus;
    var allQs = getQuestions();
    var newTbCount = allQs.filter(function (q) {
      return String(q.sourceBadge || '').toLowerCase().indexOf('new') !== -1 && String(q.sourceBadge || '').toLowerCase().indexOf('test') !== -1;
    }).length;
    var topCount = allQs.filter(function (q) {
      if (window.CSD441Quiz && typeof window.CSD441Quiz.isPriorityTopicQuestion === 'function') {
        return window.CSD441Quiz.isPriorityTopicQuestion(q);
      }
      if (q.priority === 'top') return true;
      var h = ((q.topic || '') + ' ' + (q.prompt || '')).toLowerCase();
      return h.indexOf('fading') !== -1 || h.indexOf('path loss') !== -1 || h.indexOf('fspl') !== -1 ||
        h.indexOf('two-ray') !== -1 || h.indexOf('2-ray') !== -1 || h.indexOf('doppler') !== -1 ||
        h.indexOf('coherence time') !== -1 || h.indexOf('coherence bandwidth') !== -1;
    }).length;

    if (!ff) {
      main.innerHTML =
        '<div class="page-header">' +
          '<div class="page-eyebrow" style="color:var(--red);">Top Priority · 50 Points</div>' +
          '<h1 class="page-title">Final Exam Focus: Fading, Path Loss &amp; Doppler Shift</h1>' +
          '<p class="page-subtitle">Official format: 40 MCQs (30 pts = 0.75 pt each) + Problem 1 (5 pts) + Problem 2 (15 pts).</p>' +
        '</div>' +
        '<div class="ff-parts-grid">' +
          '<div class="ff-part-card"><div class="ff-part-marks">30 pts</div><div class="ff-part-label">Part A: 40 MCQs</div><div class="ff-part-meta">0.75 pt each across syllabus &amp; New Testbank</div></div>' +
          '<div class="ff-part-card is-problem"><div class="ff-part-marks">5 pts</div><div class="ff-part-label">Part B: Problem 1</div><div class="ff-part-meta">Fading / Path Loss / Doppler Shift</div></div>' +
          '<div class="ff-part-card is-problem"><div class="ff-part-marks">15 pts</div><div class="ff-part-label">Part C: Problem 2</div><div class="ff-part-meta">Multi-part Fading / Path Loss / Doppler Shift</div></div>' +
        '</div>' +
        '<div class="empty-state">' +
          '<h3>Dedicated Final Focus guide not loaded yet</h3>' +
          '<p>Once <code>site/data/final-focus.js</code> is populated, the deep priority derivations, Problem 1 &amp; 2 blueprints, and exam-day checklist will render here automatically. In the meantime, you can already drill priority topics below.</p>' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">' +
            '<a href="#/questions/priority" class="btn btn-primary btn-sm">Drill Fading / Path Loss / Doppler (' + topCount + ' Qs)</a>' +
            '<a href="#/mock-exam" class="btn btn-sm">Launch 50-pt Mock Final</a>' +
            '<a href="#/module/mod-5" class="btn btn-sm btn-ghost">Module 5 (Path Loss)</a>' +
            '<a href="#/module/mod-6" class="btn btn-sm btn-ghost">Module 6 (Fading &amp; Doppler)</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var fmt = ff.examFormat || ff.blueprint || {};
    var parts = Array.isArray(fmt.parts) && fmt.parts.length ? fmt.parts : [
      { label: 'Part A: 40 MCQs', marks: 30, perItem: '0.75 pt each', desc: 'Broad syllabus coverage including New Testbank style.' },
      { label: 'Part B: Problem 1', marks: 5, perItem: 'Numerical', desc: 'Fading, Path Loss, or Doppler Shift calculation.' },
      { label: 'Part C: Problem 2', marks: 15, perItem: 'Multi-part Numerical', desc: 'Comprehensive Fading, Path Loss & Doppler Shift problem.' }
    ];
    var topics = Array.isArray(ff.priorityTopics) ? ff.priorityTopics : [];
    var sections = Array.isArray(ff.sections) ? ff.sections : [];
    var formulas = Array.isArray(ff.formulas) ? ff.formulas : [];
    var blueprints = Array.isArray(ff.problemBlueprints) ? ff.problemBlueprints : (Array.isArray(ff.workedExamples) ? ff.workedExamples : []);
    var traps = Array.isArray(ff.traps) ? ff.traps : (Array.isArray(ff.examTraps) ? ff.examTraps : []);
    var checklist = Array.isArray(ff.checklist) ? ff.checklist : [];

    var html =
      '<div class="page-header">' +
        '<div class="page-eyebrow" style="color:var(--red);">Top Priority · Official Final Blueprint</div>' +
        '<h1 class="page-title">' + escapeHtml(ff.title || 'Final Exam Focus: Fading, Path Loss & Doppler Shift') + '</h1>' +
        '<p class="page-subtitle">' + escapeHtml(ff.subtitle || fmt.summary || 'High-priority preparation targeting the 40-MCQ + Problem 1 (5 pt) + Problem 2 (15 pt) final exam.') + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">' +
          '<a href="#/questions/new-tb" class="btn btn-primary btn-sm">Drill New Testbank (' + newTbCount + ' Qs)</a>' +
          '<a href="#/questions/priority" class="btn btn-sm">Drill Fading / PL / Doppler (' + topCount + ' Qs)</a>' +
          '<a href="#/mock-exam" class="btn btn-sm btn-ghost">Launch 50-pt Mock Final</a>' +
        '</div>' +
      '</div>';

    // Exam Format Breakdown Cards
    html += '<div class="ff-parts-grid">' + parts.map(function (p, idx) {
      var isProb = idx > 0 || String(p.label || '').toLowerCase().indexOf('problem') !== -1;
      return '<div class="ff-part-card' + (isProb ? ' is-problem' : '') + '">' +
        '<div class="ff-part-marks">' + escapeHtml(p.marks !== undefined ? (p.marks + ' pts') : '') + '</div>' +
        '<div class="ff-part-label">' + escapeHtml(p.label || '') + '</div>' +
        '<div class="ff-part-meta">' + (p.perItem ? ('<strong>' + escapeHtml(p.perItem) + '</strong> · ') : '') + escapeHtml(p.desc || '') + '</div>' +
      '</div>';
    }).join('') + '</div>';

    // Priority Topic Cards
    if (topics.length) {
      html += '<h2 class="section-heading">Priority Exam Topics</h2><div class="ff-topics-grid">' +
        topics.map(function (t) {
          var kp = Array.isArray(t.keyPoints) ? t.keyPoints : [];
          return '<article class="ff-topic-card" id="' + escapeHtml(t.id || '') + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
              '<span class="badge priority-badge-top">' + escapeHtml(t.badge || 'Top Priority') + '</span>' +
              (t.moduleId ? '<a href="#/module/' + escapeHtml(t.moduleId) + '" class="badge" style="text-decoration:none;">' + escapeHtml(getModuleLabel(t.moduleId)) + '</a>' : '') +
            '</div>' +
            '<h3>' + escapeHtml(t.title || '') + '</h3>' +
            (t.summary ? '<p>' + escapeHtml(t.summary) + '</p>' : '') +
            (kp.length ? '<ul>' + kp.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') + '</ul>' : '') +
          '</article>';
        }).join('') +
      '</div>';
    }

    // Deep Concept Sections
    for (var si = 0; si < sections.length; si++) {
      var sec = sections[si];
      html +=
        '<section class="study-section" id="' + escapeHtml(sec.id || ('ff-sec-' + si)) + '">' +
          '<div class="study-section-header">' +
            '<h2 class="study-section-title">' + escapeHtml(sec.title || '') + '</h2>' +
            (sec.slideRefs ? '<span class="slide-ref">' + escapeHtml(sec.slideRefs) + '</span>' : '') +
          '</div>' +
          '<div class="prose">' + (sec.content || '') + '</div>' +
        '</section>';
    }

    // Priority Formulas
    if (formulas.length) {
      html +=
        '<section class="study-section" id="ff-formulas">' +
          '<div class="study-section-header"><h2 class="study-section-title">Priority Formula Sheet</h2><a href="#/formulas" class="slide-ref" style="text-decoration:none;">Full Sheet ↗</a></div>' +
          '<div class="formula-grid">' + formulas.map(renderFormulaCardHtml).join('') + '</div>' +
        '</section>';
    }

    // Problem 1 (5 pt) & Problem 2 (15 pt) Practice Blueprints
    if (blueprints.length) {
      html += '<section class="study-section" id="ff-problems"><div class="study-section-header"><h2 class="study-section-title">Problem 1 &amp; Problem 2 Practice Blueprints</h2><button type="button" class="btn btn-sm btn-ghost" id="ff-toggle-all-btn">Expand All Solutions</button></div>';
      for (var bi = 0; bi < blueprints.length; bi++) {
        var pb = blueprints[bi];
        var pbParts = Array.isArray(pb.parts) ? pb.parts : [];
        var pbSteps = Array.isArray(pb.steps) ? pb.steps : [];
        var pbRubric = Array.isArray(pb.rubric) ? pb.rubric : [];
        html +=
          '<article class="ff-blueprint-card" id="' + escapeHtml(pb.id || ('ff-pb-' + bi)) + '">' +
            '<div class="ff-blueprint-head">' +
              '<div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">' +
                  '<span class="badge priority-badge-top">' + escapeHtml(pb.label || ('Problem ' + (bi + 1))) + '</span>' +
                  (pb.marks ? '<span class="badge badge-red">' + escapeHtml(pb.marks) + ' pts</span>' : '') +
                  (pb.topic ? '<span class="badge">' + escapeHtml(pb.topic) + '</span>' : '') +
                  (pb.source ? '<span class="badge">' + escapeHtml(pb.source) + '</span>' : '') +
                '</div>' +
                '<h3 style="margin:0;font-size:1.05rem;">' + escapeHtml(pb.title || '') + '</h3>' +
              '</div>' +
            '</div>' +
            '<div class="ff-blueprint-body">' +
              (pb.problem ? '<div class="worked-problem prose">' + pb.problem + '</div>' : '') +
              (pbParts.length
                ? pbParts.map(function (pt, pIdx) {
                    var pSteps = Array.isArray(pt.steps) ? pt.steps : [];
                    return '<div class="ff-part-block">' +
                      '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;"><strong>' + escapeHtml(pt.label || ('Part ' + (pIdx + 1))) + '</strong>' + (pt.marks ? '<span class="badge">' + escapeHtml(pt.marks) + ' pts</span>' : '') + '</div>' +
                      (pt.prompt ? '<div class="prose" style="margin-bottom:8px;">' + pt.prompt + '</div>' : '') +
                      '<details class="worked-steps-toggle"><summary>Show Solution</summary>' +
                        (pSteps.length ? '<ol class="worked-steps-list prose">' + pSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') +
                        (pt.answer ? '<div class="worked-answer prose"><strong>Answer:</strong> ' + pt.answer + '</div>' : '') +
                      '</details>' +
                    '</div>';
                  }).join('')
                : '<details class="worked-steps-toggle"><summary>Show Step-by-Step Solution</summary>' +
                    (pbSteps.length ? '<ol class="worked-steps-list prose">' + pbSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') +
                    (pb.answer ? '<div class="worked-answer prose"><strong>Final Answer:</strong> ' + pb.answer + '</div>' : '') +
                    (pbRubric.length ? '<div style="padding:0 14px 14px;"><strong style="font-size:0.8rem;text-transform:uppercase;color:var(--text-muted);">Marking Rubric</strong><ul class="ff-rubric-list">' + pbRubric.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>' : '') +
                  '</details>') +
              (pbParts.length && pbRubric.length
                ? '<div class="callout callout-tip" style="margin-top:12px;"><strong>Marking Rubric:</strong><ul class="ff-rubric-list">' + pbRubric.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>'
                : '') +
            '</div>' +
          '</article>';
      }
      html += '</section>';
    }

    // Traps
    if (traps.length) {
      html += '<section class="study-section" id="ff-traps"><div class="study-section-header"><h2 class="study-section-title">Exam-Day Traps to Avoid</h2></div><div class="trap-list">' +
        traps.map(function (t) {
          if (typeof t === 'string') return '<div class="exam-trap-card"><div class="exam-trap-detail prose">' + t + '</div></div>';
          return '<div class="exam-trap-card"><h3 class="exam-trap-title">' + escapeHtml(t.title || 'Trap') + '</h3><div class="exam-trap-detail prose">' + (t.detail || '') + '</div></div>';
        }).join('') +
      '</div></section>';
    }

    // Checklist
    if (checklist.length) {
      html += '<section class="study-section" id="ff-checklist"><div class="study-section-header"><h2 class="study-section-title">Pre-Exam Checklist</h2></div><div class="takeaways-card"><ul class="ff-checklist">' +
        checklist.map(function (c) { return '<li>' + c + '</li>'; }).join('') +
      '</ul></div></section>';
    }

    main.innerHTML = html;

    var toggleBtn = document.getElementById('ff-toggle-all-btn');
    if (toggleBtn) {
      var expanded = false;
      toggleBtn.addEventListener('click', function () {
        expanded = !expanded;
        var details = main.querySelectorAll('.worked-steps-toggle');
        for (var i = 0; i < details.length; i++) details[i].open = expanded;
        toggleBtn.textContent = expanded ? 'Collapse All Solutions' : 'Expand All Solutions';
      });
    }

    hydrateDiagrams(main);
    renderMath(main);

    if (params && params.sec) {
      var target = document.getElementById(params.sec);
      if (target) setTimeout(function () { scrollAndHighlight(target); }, 60);
    }
  }

  /* ---- Main Route Dispatcher ---- */
  function render() {
    if (scrollSpyCleanup) { scrollSpyCleanup(); scrollSpyCleanup = null; }
    closeDrawer();

    var main = document.getElementById('main-content');
    if (!main) return;
    var route = parseHash();
    var seg0 = route.segments[0] || '';
    var seg1 = route.segments[1] || '';

    renderSidebarModules();
    updateSidebarProgress();

    if (!seg0) {
      renderDashboard(main);
      window.scrollTo(0, 0);
    } else if (seg0 === 'final-focus') {
      renderFinalFocus(main, route.params);
      if (!route.params.sec) window.scrollTo(0, 0);
    } else if (seg0 === 'exam-intel') {
      renderExamIntel(main);
      window.scrollTo(0, 0);
    } else if (seg0 === 'module' && seg1) {
      renderModuleView(main, seg1, route.params);
      if (!route.params.sec) window.scrollTo(0, 0);
    } else if (seg0 === 'questions') {
      updateActiveNav('questions');
      var qCrumb = 'Question Bank';
      if (seg1 === 'new-tb') qCrumb = 'Questions · New Testbank';
      else if (seg1 === 'priority') qCrumb = 'Questions · Top Priority';
      else if (seg1) qCrumb = 'Questions · ' + getModuleLabel(seg1);
      setBreadcrumb(qCrumb);
      if (window.CSD441Quiz && typeof window.CSD441Quiz.render === 'function') {
        window.CSD441Quiz.render(main, seg1 || 'all', route.params);
      } else {
        main.innerHTML = '<div class="empty-state"><h3>Quiz module unavailable</h3></div>';
      }
      if (!route.params.q) window.scrollTo(0, 0);
    } else if (seg0 === 'mock-exam') {
      updateActiveNav('mock-exam');
      setBreadcrumb('Mock Final Exam');
      if (window.CSD441MockExam && typeof window.CSD441MockExam.render === 'function') {
        window.CSD441MockExam.render(main);
      } else {
        main.innerHTML = '<div class="empty-state"><h3>Mock Exam module unavailable</h3></div>';
      }
      window.scrollTo(0, 0);
    } else if (seg0 === 'formulas') {
      renderFormulasPage(main, route.params);
      window.scrollTo(0, 0);
    } else if (seg0 === 'glossary') {
      renderGlossaryPage(main, route.params);
      window.scrollTo(0, 0);
    } else {
      renderDashboard(main);
      window.scrollTo(0, 0);
    }
  }

  /* ---- Global Event Wiring ---- */
  function initEvents() {
    var menuBtn = document.getElementById('menu-toggle-btn');
    var closeBtn = document.getElementById('sidebar-close-btn');
    var backdrop = document.getElementById('sidebar-backdrop');
    var themeBtn = document.getElementById('theme-toggle-btn');
    var printBtn = document.getElementById('print-page-btn');
    var resetAllBtn = document.getElementById('reset-all-btn');
    var searchBtn = document.getElementById('search-trigger');

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        if (isMobileViewport()) openDrawer();
        else applySidebarCollapsed(false);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        if (isMobileViewport()) closeDrawer();
        else applySidebarCollapsed(true);
      });
    }
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (mobileQuery && typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', function () {
        closeDrawer();
        syncSidebarAria();
      });
    } else if (mobileQuery && typeof mobileQuery.addListener === 'function') {
      mobileQuery.addListener(function () {
        closeDrawer();
        syncSidebarAria();
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', function () { window.print(); });
    }

    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', function () {
        confirmAction(
          'Reset All Progress?',
          'This clears mastered module checkmarks, quiz answers, flagged questions, and mock exam history stored in this browser.',
          function () {
            state.masteredModules = {};
            state.quizAnswers = {};
            state.flaggedQuestions = {};
            state.mockHistory = [];
            saveState();
            render();
            showToast('All study progress reset');
          },
          'Reset Everything'
        );
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', function () {
        if (window.CSD441Search && window.CSD441Search.open) window.CSD441Search.open();
      });
    }

    // Diagram modal controls
    var dm = document.getElementById('diagram-modal');
    var dmClose = document.getElementById('diagram-modal-close');
    var dmIn = document.getElementById('diagram-zoom-in');
    var dmOut = document.getElementById('diagram-zoom-out');
    var dmReset = document.getElementById('diagram-zoom-reset');
    if (dmClose) dmClose.addEventListener('click', closeDiagramModal);
    if (dm) dm.addEventListener('click', function (ev) { if (ev.target === dm) closeDiagramModal(); });
    if (dmIn) dmIn.addEventListener('click', function () { currentZoom = Math.min(3, Math.round((currentZoom + 0.25) * 100) / 100); applyDiagramZoom(); });
    if (dmOut) dmOut.addEventListener('click', function () { currentZoom = Math.max(0.5, Math.round((currentZoom - 0.25) * 100) / 100); applyDiagramZoom(); });
    if (dmReset) dmReset.addEventListener('click', function () { currentZoom = 1; applyDiagramZoom(); });

    // Confirm modal controls
    var cm = document.getElementById('confirm-modal');
    var cmCancel = document.getElementById('confirm-cancel-btn');
    var cmOk = document.getElementById('confirm-ok-btn');
    if (cmCancel) cmCancel.addEventListener('click', closeConfirmModal);
    if (cm) cm.addEventListener('click', function (ev) { if (ev.target === cm) closeConfirmModal(); });
    if (cmOk) cmOk.addEventListener('click', function () {
      var fn = confirmCallback;
      closeConfirmModal();
      if (typeof fn === 'function') fn();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', function (ev) {
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
      var inField = tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable);

      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (window.CSD441Search && window.CSD441Search.open) window.CSD441Search.open();
        return;
      }

      if (ev.key === '/' && !inField) {
        ev.preventDefault();
        if (window.CSD441Search && window.CSD441Search.open) window.CSD441Search.open();
        return;
      }

      if (ev.key === 'Escape') {
        if (window.CSD441Search && window.CSD441Search.isOpen && window.CSD441Search.isOpen()) {
          window.CSD441Search.close();
        } else if (dm && !dm.hidden) {
          closeDiagramModal();
        } else if (cm && !cm.hidden) {
          closeConfirmModal();
        } else {
          closeDrawer();
        }
        return;
      }

      // Diagram modal zoom shortcuts
      if (dm && !dm.hidden) {
        if (ev.key === '+' || ev.key === '=') {
          currentZoom = Math.min(3, Math.round((currentZoom + 0.25) * 100) / 100);
          applyDiagramZoom();
        } else if (ev.key === '-') {
          currentZoom = Math.max(0.5, Math.round((currentZoom - 0.25) * 100) / 100);
          applyDiagramZoom();
        } else if (ev.key === '0') {
          currentZoom = 1;
          applyDiagramZoom();
        }
      }
    });

    window.addEventListener('hashchange', render);
  }

  /* ---- Export Public API ---- */
  window.CSD441App = {
    state: state,
    saveState: saveState,
    escapeHtml: escapeHtml,
    stripHtml: stripHtml,
    renderMath: renderMath,
    hydrateDiagrams: hydrateDiagrams,
    openDiagramModal: openDiagramModal,
    confirmAction: confirmAction,
    showToast: showToast,
    navigate: navigate,
    parseHash: parseHash,
    scrollAndHighlight: scrollAndHighlight,
    setBreadcrumb: setBreadcrumb,
    getSortedModules: getSortedModules,
    getModule: getModule,
    getModuleLabel: getModuleLabel,
    getModuleTitle: getModuleTitle,
    getQuestions: getQuestions,
    getQuizStats: getQuizStats,
    getAllFormulas: getAllFormulas,
    getAllComparisons: getAllComparisons,
    getSourceBadgeClass: getSourceBadgeClass,
    getFreqBadgeClass: getFreqBadgeClass,
    getWeightClass: getWeightClass,
    toggleModuleMastered: toggleModuleMastered,
    toggleFlagQuestion: toggleFlagQuestion,
    isFlagged: isFlagged,
    setQuizAnswer: setQuizAnswer,
    getQuizAnswer: getQuizAnswer,
    resetQuizProgress: resetQuizProgress,
    addMockHistory: addMockHistory,
    clearMockHistory: clearMockHistory,
    updateSidebarProgress: updateSidebarProgress,
    render: render
  };

  function boot() {
    applyTheme(state.theme);
    applySidebarCollapsed(state.sidebarCollapsed);
    initEvents();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
