/* ==========================================================================
   CSD441 Global Client-Side Search Modal
   Indexes modules, sections, worked examples, formulas, glossary & questions
   ========================================================================== */

(function () {
  'use strict';

  var index = null;
  var indexSig = '';
  var activeType = 'all';
  var activeIdx = 0;
  var lastResults = [];

  function app() {
    return window.CSD441App;
  }

  function data() {
    return window.CSD441_DATA || { meta: null, modules: [], questions: [], glossary: null, formulas: [] };
  }

  function strip(html) {
    if (!html) return '';
    return String(html)
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function currentSignature() {
    var d = data();
    var g = d.glossary || {};
    var ff = d.finalFocus || null;
    return [
      (d.modules || []).length,
      (d.questions || []).length,
      (d.formulas || []).length,
      (g.acronyms || []).length,
      (g.symbols || []).length,
      ff ? ((ff.sections || []).length + ':' + (ff.problemBlueprints || ff.workedExamples || []).length + ':' + (ff.priorityTopics || []).length) : '0'
    ].join(':');
  }

  function rebuildIndex() {
    var d = data();
    var items = [];
    var mods = app() ? app().getSortedModules() : (d.modules || []);

    // Top-Priority Final Exam Focus
    var ff = d.finalFocus;
    if (ff && typeof ff === 'object') {
      items.push({
        type: 'section',
        badge: 'TOP PRIORITY · Final Focus',
        title: ff.title || 'Final Exam Focus: Fading, Path Loss & Doppler Shift',
        text: strip((ff.subtitle || '') + ' ' + ((ff.examFormat && ff.examFormat.summary) || '')),
        route: '#/final-focus'
      });

      var ffTopics = Array.isArray(ff.priorityTopics) ? ff.priorityTopics : [];
      for (var ft = 0; ft < ffTopics.length; ft++) {
        var tp = ffTopics[ft];
        items.push({
          type: 'section',
          badge: 'TOP PRIORITY · Topic',
          title: tp.title || 'Priority Topic',
          text: strip((tp.summary || '') + ' ' + (Array.isArray(tp.keyPoints) ? tp.keyPoints.join(' ') : '')),
          route: '#/final-focus' + (tp.id ? ('?sec=' + encodeURIComponent(tp.id)) : '')
        });
      }

      var ffSecs = Array.isArray(ff.sections) ? ff.sections : [];
      for (var fs = 0; fs < ffSecs.length; fs++) {
        var fsec = ffSecs[fs];
        var fsecId = fsec.id || ('ff-sec-' + fs);
        items.push({
          type: 'section',
          badge: 'TOP PRIORITY · Guide',
          title: fsec.title || 'Final Focus Section',
          text: strip(fsec.content || ''),
          route: '#/final-focus?sec=' + encodeURIComponent(fsecId)
        });
      }

      var ffProbs = Array.isArray(ff.problemBlueprints) ? ff.problemBlueprints : (Array.isArray(ff.workedExamples) ? ff.workedExamples : []);
      for (var fp = 0; fp < ffProbs.length; fp++) {
        var pb = ffProbs[fp];
        var pbId = pb.id || ('ff-pb-' + fp);
        var pbPartsText = Array.isArray(pb.parts) ? pb.parts.map(function (p) { return (p.prompt || '') + ' ' + (p.answer || ''); }).join(' ') : '';
        items.push({
          type: 'section',
          badge: 'TOP PRIORITY · ' + (pb.label || 'Problem Blueprint'),
          title: (pb.label ? (pb.label + ': ') : '') + (pb.title || pb.topic || 'Problem'),
          text: strip((pb.topic || '') + ' ' + (pb.problem || '') + ' ' + pbPartsText + ' ' + (pb.answer || '')),
          route: '#/final-focus?sec=' + encodeURIComponent(pbId)
        });
      }

      var ffFormulas = Array.isArray(ff.formulas) ? ff.formulas : [];
      for (var ffIdx = 0; ffIdx < ffFormulas.length; ffIdx++) {
        var ffm = ffFormulas[ffIdx];
        items.push({
          type: 'formula',
          badge: 'TOP PRIORITY · Formula',
          title: ffm.name || 'Priority Formula',
          text: strip((ffm.latex || '') + ' ' + (ffm.latexDb || '') + ' ' + (ffm.notes || ffm.when || '')),
          route: '#/final-focus?sec=ff-formulas'
        });
      }

      var ffTraps = Array.isArray(ff.traps) ? ff.traps : (Array.isArray(ff.examTraps) ? ff.examTraps : []);
      for (var tr = 0; tr < ffTraps.length; tr++) {
        var trapObj = ffTraps[tr];
        items.push({
          type: 'section',
          badge: 'TOP PRIORITY · Trap',
          title: typeof trapObj === 'string' ? trapObj.slice(0, 80) : (trapObj.title || 'Exam Trap'),
          text: strip(typeof trapObj === 'string' ? trapObj : (trapObj.detail || '')),
          route: '#/final-focus?sec=ff-traps'
        });
      }
    }

    // Modules & Sections & Worked Examples & Traps & Comparisons
    for (var i = 0; i < mods.length; i++) {
      var mod = mods[i];
      var modLabel = 'Mod ' + (mod.number || '');
      items.push({
        type: 'section',
        badge: modLabel + ' · Module',
        title: 'Module ' + mod.number + ': ' + (mod.title || ''),
        text: strip((mod.subtitle || '') + ' ' + (mod.eli5 || '') + ' ' + (mod.keyTakeaways || []).join(' ')),
        route: '#/module/' + mod.id
      });

      var sections = Array.isArray(mod.sections) ? mod.sections : [];
      for (var s = 0; s < sections.length; s++) {
        var sec = sections[s];
        var secId = sec.id || ('sec-' + s);
        items.push({
          type: 'section',
          badge: modLabel + (sec.slideRefs ? ' · ' + sec.slideRefs : ''),
          title: sec.title || '',
          text: strip(sec.content || ''),
          route: '#/module/' + mod.id + '?sec=' + encodeURIComponent(secId)
        });
      }

      var examples = Array.isArray(mod.workedExamples) ? mod.workedExamples : [];
      for (var e = 0; e < examples.length; e++) {
        var ex = examples[e];
        items.push({
          type: 'section',
          badge: modLabel + ' · Worked Example',
          title: ex.title || 'Worked Example',
          text: strip((ex.problem || '') + ' ' + (ex.answer || '')),
          route: '#/module/' + mod.id + '?sec=' + encodeURIComponent(ex.id || 'sec-examples')
        });
      }

      var traps = Array.isArray(mod.examTraps) ? mod.examTraps : [];
      for (var t = 0; t < traps.length; t++) {
        items.push({
          type: 'section',
          badge: modLabel + ' · Exam Trap',
          title: traps[t].title || 'Exam Trap',
          text: strip(traps[t].detail || ''),
          route: '#/module/' + mod.id + '?sec=sec-traps'
        });
      }

      var comps = Array.isArray(mod.comparisons) ? mod.comparisons : [];
      for (var c = 0; c < comps.length; c++) {
        var compText = (comps[c].headers || []).join(' ') + ' ' +
          (comps[c].rows || []).map(function (r) { return r.join(' '); }).join(' ');
        items.push({
          type: 'glossary',
          badge: modLabel + ' · Comparison',
          title: comps[c].title || 'Comparison Table',
          text: strip(compText),
          route: '#/glossary?tab=comparisons&q=' + encodeURIComponent(comps[c].title || '')
        });
      }
    }

    // Formulas (combined global + module-level)
    var formulas = app() ? app().getAllFormulas() : (d.formulas || []);
    for (var fi = 0; fi < formulas.length; fi++) {
      var f = formulas[fi];
      var fVars = '';
      if (Array.isArray(f.variables)) {
        fVars = f.variables.map(function (v) { return (v.symbol || '') + ' ' + (v.desc || ''); }).join(' ');
      } else if (f.vars) {
        fVars = strip(f.vars);
      }
      items.push({
        type: 'formula',
        badge: (f.moduleId ? app().getModuleLabel(f.moduleId) + ' · ' : '') + 'Formula',
        title: f.name || 'Formula',
        text: strip((f.category || '') + ' ' + (f.latex || '') + ' ' + (f.latexDb || '') + ' ' + (f.when || f.notes || '') + ' ' + fVars),
        route: '#/formulas?q=' + encodeURIComponent(f.name || '')
      });
    }

    // Glossary Acronyms & Symbols
    var gl = d.glossary || {};
    var acronyms = Array.isArray(gl.acronyms) ? gl.acronyms : [];
    for (var ai = 0; ai < acronyms.length; ai++) {
      var a = acronyms[ai];
      items.push({
        type: 'glossary',
        badge: 'Acronym' + (a.moduleId ? ' · ' + app().getModuleLabel(a.moduleId) : ''),
        title: (a.abbr || '') + (a.full ? ' — ' + a.full : ''),
        abbr: a.abbr || '',
        text: a.desc || '',
        route: '#/glossary?tab=acronyms&q=' + encodeURIComponent(a.abbr || a.full || '')
      });
    }

    var symbols = Array.isArray(gl.symbols) ? gl.symbols : [];
    for (var sy = 0; sy < symbols.length; sy++) {
      var sm = symbols[sy];
      items.push({
        type: 'glossary',
        badge: 'Symbol',
        title: (sm.sym || '') + (sm.name ? ' — ' + sm.name : ''),
        abbr: sm.sym || '',
        text: (sm.unit ? '(' + sm.unit + ') ' : '') + (sm.desc || ''),
        route: '#/glossary?tab=symbols&q=' + encodeURIComponent(sm.name || sm.sym || '')
      });
    }

    // Questions
    var qs = Array.isArray(d.questions) ? d.questions : [];
    for (var qi = 0; qi < qs.length; qi++) {
      var q = qs[qi];
      var qText = strip((q.prompt || '') + ' ' + (Array.isArray(q.options) ? q.options.join(' ') : '') + ' ' + (q.answerText || '') + ' ' + (q.explanation || ''));
      items.push({
        type: 'question',
        badge: (q.sourceBadge || 'Question') + (q.moduleId ? ' · ' + app().getModuleLabel(q.moduleId) : ''),
        title: (q.topic ? q.topic + ' — ' : '') + strip(q.prompt || '').slice(0, 95),
        text: qText,
        route: '#/questions/' + (q.moduleId || 'all') + '?q=' + encodeURIComponent(q.id || '')
      });
    }

    // Precompute lowercase strings
    for (var x = 0; x < items.length; x++) {
      items[x]._tLower = items[x].title.toLowerCase();
      items[x]._xLower = items[x].text.toLowerCase();
      items[x]._aLower = (items[x].abbr || '').toLowerCase();
    }

    index = items;
    indexSig = currentSignature();
  }

  function ensureIndex() {
    if (!index || indexSig !== currentSignature()) rebuildIndex();
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightText(raw, tokens) {
    var safe = app().escapeHtml(raw);
    if (!tokens.length) return safe;
    var sorted = tokens.slice().sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('(' + sorted.map(escapeRegExp).join('|') + ')', 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function makeSnippet(text, tokens) {
    if (!text) return '';
    var lower = text.toLowerCase();
    var pos = -1;
    for (var i = 0; i < tokens.length; i++) {
      var p = lower.indexOf(tokens[i]);
      if (p !== -1 && (pos === -1 || p < pos)) pos = p;
    }
    var start = pos > 55 ? pos - 45 : 0;
    var end = Math.min(text.length, start + 170);
    var slice = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
    return highlightText(slice, tokens);
  }

  function searchItems(query) {
    ensureIndex();
    var trimmed = (query || '').trim().toLowerCase();
    if (!trimmed) {
      // Show helpful quick suggestions when search input is empty
      var quick = [];
      for (var i = 0; i < index.length && quick.length < 18; i++) {
        if (activeType !== 'all' && index[i].type !== activeType) continue;
        quick.push({ item: index[i], score: 1 });
      }
      return { results: quick, tokens: [], total: quick.length };
    }

    var tokens = trimmed.split(/\s+/).filter(Boolean);
    var scored = [];

    for (var k = 0; k < index.length; k++) {
      var it = index[k];
      if (activeType !== 'all' && it.type !== activeType) continue;

      var allMatch = true;
      var score = 0;

      for (var ti = 0; ti < tokens.length; ti++) {
        var tok = tokens[ti];
        var inAbbr = it._aLower && it._aLower === tok;
        var inTitle = it._tLower.indexOf(tok) !== -1;
        var inText = it._xLower.indexOf(tok) !== -1;
        if (!inAbbr && !inTitle && !inText) {
          allMatch = false;
          break;
        }
        if (inAbbr) score += 80;
        if (inTitle) score += (it._tLower.indexOf(tok) === 0 ? 30 : 18);
        if (inText) score += 4;
      }

      if (!allMatch) continue;
      if (it._tLower.indexOf(trimmed) !== -1) score += 25;
      if (it.type === 'section') score += 3;
      if (it.type === 'formula') score += 4;
      scored.push({ item: it, score: score });
    }

    scored.sort(function (a, b) { return b.score - a.score; });
    return {
      results: scored.slice(0, 40),
      tokens: tokens,
      total: scored.length
    };
  }

  function renderResults(query) {
    var listEl = document.getElementById('search-results');
    var countEl = document.getElementById('search-count-label');
    if (!listEl) return;

    var out = searchItems(query);
    lastResults = out.results;
    activeIdx = 0;

    if (countEl) {
      countEl.textContent = (query && query.trim())
        ? (out.total + ' match' + (out.total === 1 ? '' : 'es') + (out.total > 40 ? ' (showing top 40)' : ''))
        : (index.length + ' items indexed');
    }

    if (!lastResults.length) {
      listEl.innerHTML = '<div class="search-empty">No matches for "' + app().escapeHtml(query) + '". Try another term or switch filter tab.</div>';
      return;
    }

    listEl.innerHTML = lastResults.map(function (entry, i) {
      var it = entry.item;
      return (
        '<button type="button" class="search-result-item' + (i === 0 ? ' is-active' : '') + '" data-sr-idx="' + i + '" role="option" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
          '<div class="search-result-top">' +
            '<span class="search-result-title">' + highlightText(it.title, out.tokens) + '</span>' +
            '<span class="badge">' + app().escapeHtml(it.badge) + '</span>' +
          '</div>' +
          (it.text ? '<div class="search-result-snippet">' + makeSnippet(it.text, out.tokens) + '</div>' : '') +
        '</button>'
      );
    }).join('');

    var btns = listEl.querySelectorAll('[data-sr-idx]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function (ev) {
        var idx = parseInt(ev.currentTarget.getAttribute('data-sr-idx'), 10);
        selectResult(idx);
      });
    }
  }

  function updateActiveItem() {
    var listEl = document.getElementById('search-results');
    if (!listEl) return;
    var btns = listEl.querySelectorAll('[data-sr-idx]');
    for (var i = 0; i < btns.length; i++) {
      var isAct = i === activeIdx;
      btns[i].classList.toggle('is-active', isAct);
      btns[i].setAttribute('aria-selected', isAct ? 'true' : 'false');
      if (isAct) btns[i].scrollIntoView({ block: 'nearest' });
    }
  }

  function selectResult(idx) {
    var entry = lastResults[idx];
    if (!entry) return;
    close();
    app().navigate(entry.item.route);
  }

  function open() {
    var modal = document.getElementById('search-modal');
    var input = document.getElementById('search-input');
    if (!modal || !input) return;
    ensureIndex();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    input.focus();
    input.select();
    renderResults(input.value);
  }

  function close() {
    var modal = document.getElementById('search-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function isOpen() {
    var modal = document.getElementById('search-modal');
    return !!(modal && !modal.hidden);
  }

  function init() {
    var modal = document.getElementById('search-modal');
    var input = document.getElementById('search-input');
    var clearBtn = document.getElementById('search-clear-btn');
    var tabs = document.querySelectorAll('[data-search-type]');

    if (!modal || !input) return;

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) close();
    });

    input.addEventListener('input', function () {
      if (clearBtn) clearBtn.hidden = !input.value;
      renderResults(input.value);
    });

    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (lastResults.length) {
          activeIdx = (activeIdx + 1) % lastResults.length;
          updateActiveItem();
        }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (lastResults.length) {
          activeIdx = (activeIdx - 1 + lastResults.length) % lastResults.length;
          updateActiveItem();
        }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        selectResult(activeIdx);
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        clearBtn.hidden = true;
        input.focus();
        renderResults('');
      });
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (ev) {
        activeType = ev.currentTarget.getAttribute('data-search-type') || 'all';
        for (var j = 0; j < tabs.length; j++) {
          var act = tabs[j].getAttribute('data-search-type') === activeType;
          tabs[j].classList.toggle('is-active', act);
          tabs[j].setAttribute('aria-selected', act ? 'true' : 'false');
        }
        renderResults(input.value);
        input.focus();
      });
    }
  }

  window.CSD441Search = {
    open: open,
    close: close,
    isOpen: isOpen,
    rebuildIndex: rebuildIndex
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
