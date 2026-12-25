/* ==========================================================================
   CSD441 Question Bank & Interactive Quiz Engine
   Supports filters, instant grading, persistent progress, flags & Random 15 drill
   ========================================================================== */

(function () {
  'use strict';

  var PAGE_SIZE = 35;

  var viewState = {
    module: 'all',
    type: 'all',
    source: 'all',
    frequency: 'all',
    priority: 'all',
    difficulty: 'all',
    status: 'all',
    search: '',
    showAllAnswers: false,
    drillIds: null,     // array of qIds when in Random 15 drill mode
    visibleLimit: PAGE_SIZE
  };

  var revealedMap = {}; // temporary per-question answer reveal toggle

  function app() {
    return window.CSD441App;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function formatTypeLabel(type) {
    var map = {
      mcq: 'MCQ',
      tf: 'True / False',
      short: 'Short Answer',
      compare: 'Compare',
      draw: 'Diagram / Draw',
      numerical: 'Numerical'
    };
    return map[type] || (type ? String(type).toUpperCase() : 'Question');
  }

  function isAutoGraded(q) {
    return q.type === 'mcq' || q.type === 'tf';
  }

  function isPriorityTopicQuestion(q) {
    if (q.priority === 'top') return true;
    var h = ((q.topic || '') + ' ' + (q.prompt || '')).toLowerCase();
    return h.indexOf('fading') !== -1 || h.indexOf('path loss') !== -1 || h.indexOf('fspl') !== -1 ||
      h.indexOf('two-ray') !== -1 || h.indexOf('2-ray') !== -1 || h.indexOf('doppler') !== -1 ||
      h.indexOf('coherence time') !== -1 || h.indexOf('coherence bandwidth') !== -1;
  }

  function formatMarks(marks) {
    var n = Number(marks);
    if (isNaN(n)) return '';
    var rounded = Math.round(n * 100) / 100;
    return rounded + ' pt' + (rounded === 1 ? '' : 's');
  }

  function getUniqueSources(questions) {
    var defaults = ['New Testbank', 'Old Final', 'Midterm', 'Testbank', 'Sheet', 'Extra Practice'];
    var seen = {};
    defaults.forEach(function (d) { seen[d] = true; });
    for (var i = 0; i < questions.length; i++) {
      var b = questions[i].sourceBadge;
      if (b && !seen[b]) {
        seen[b] = true;
        defaults.push(b);
      }
    }
    return defaults;
  }

  function filterQuestions(allQs) {
    if (viewState.drillIds && viewState.drillIds.length) {
      var byId = {};
      for (var i = 0; i < allQs.length; i++) byId[allQs[i].id] = allQs[i];
      return viewState.drillIds.map(function (id) { return byId[id]; }).filter(Boolean);
    }

    var searchLower = (viewState.search || '').trim().toLowerCase();
    return allQs.filter(function (q) {
      if (viewState.module !== 'all' && q.moduleId !== viewState.module) return false;
      if (viewState.type !== 'all' && q.type !== viewState.type) return false;
      if (viewState.source !== 'all' && (q.sourceBadge || '') !== viewState.source) return false;
      if (viewState.frequency !== 'all' && (q.frequency || 'standard') !== viewState.frequency) return false;
      if (viewState.priority === 'top' && !isPriorityTopicQuestion(q)) return false;
      if (viewState.priority === 'explicit-top' && q.priority !== 'top') return false;
      if (viewState.difficulty !== 'all' && (q.difficulty || '') !== viewState.difficulty) return false;

      if (viewState.status !== 'all') {
        var ans = app().getQuizAnswer(q.id);
        var flagged = app().isFlagged(q.id);
        if (viewState.status === 'unanswered' && ans) return false;
        if (viewState.status === 'correct' && (!ans || ans.status !== 'correct')) return false;
        if (viewState.status === 'wrong' && (!ans || (ans.status !== 'wrong' && ans.status !== 'partial'))) return false;
        if (viewState.status === 'flagged' && !flagged) return false;
      }

      if (searchLower) {
        var hay = ((q.id || '') + ' ' + (q.topic || '') + ' ' + (q.source || '') + ' ' + (q.prompt || '') + ' ' + (Array.isArray(q.options) ? q.options.join(' ') : '')).toLowerCase();
        if (hay.indexOf(searchLower) === -1) return false;
      }
      return true;
    });
  }

  function renderAnswerPanelHtml(q) {
    var esc = app().escapeHtml;
    var modelHtml = '';

    if (q.type === 'mcq' && Array.isArray(q.options) && typeof q.answerIndex === 'number') {
      var letter = String.fromCharCode(65 + q.answerIndex);
      modelHtml = '<div><strong>Correct Answer: ' + letter + '</strong> — ' + (q.options[q.answerIndex] || '') + '</div>';
    } else if (q.type === 'tf' && typeof q.answerBool === 'boolean') {
      modelHtml = '<div><strong>Correct Answer: ' + (q.answerBool ? 'True' : 'False') + '</strong></div>';
    } else if (q.answerText) {
      modelHtml = '<div class="prose">' + q.answerText + '</div>';
    } else if (q.verifiedAnswer !== undefined && q.verifiedAnswer !== null) {
      modelHtml = '<div class="prose"><strong>Answer:</strong> ' + esc(String(q.verifiedAnswer)) + '</div>';
    }

    var expl = q.explanation || q.explanationDraft || '';
    var warning = q.studentMarkWarning
      ? '<div class="answer-warning"><strong>Scanned Paper Note:</strong> ' + esc(q.studentMarkWarning) + '</div>'
      : '';

    return (
      '<div class="answer-panel">' +
        '<div class="answer-panel-title">Model Answer</div>' +
        modelHtml +
        (expl ? '<div class="answer-panel-explanation"><div class="answer-panel-explanation-title">Explanation &amp; Rubric</div><div class="prose">' + expl + '</div></div>' : '') +
        warning +
      '</div>'
    );
  }

  function renderQuestionCard(q, indexNum, opts) {
    var o = opts || {};
    var esc = app().escapeHtml;
    var ans = o.overrideAnswer !== undefined ? o.overrideAnswer : app().getQuizAnswer(q.id);
    var flagged = o.overrideFlagged !== undefined ? o.overrideFlagged : app().isFlagged(q.id);
    var showAns = !!o.forceReveal || !!viewState.showAllAnswers || !!revealedMap[q.id] || (isAutoGraded(q) && !!ans && !o.examMode);
    var statusClass = '';
    if (!o.examMode && ans) {
      if (ans.status === 'correct') statusClass = ' is-correct';
      else if (ans.status === 'wrong') statusClass = ' is-wrong';
      else if (ans.status === 'partial') statusClass = ' is-partial';
    }

    var badgesHtml =
      '<span class="q-index">#' + indexNum + '</span>' +
      (q.priority === 'top' ? '<span class="badge priority-badge-top">TOP PRIORITY</span>' : '') +
      (q.sourceBadge ? '<span class="badge ' + app().getSourceBadgeClass(q.sourceBadge) + '">' + esc(q.sourceBadge) + '</span>' : '') +
      (q.frequency && q.frequency !== 'standard' ? '<span class="badge ' + app().getFreqBadgeClass(q.frequency) + '">' + esc(q.frequency === 'high-yield' ? 'High-Yield' : 'Repeated') + '</span>' : '') +
      '<span class="badge">' + esc(formatTypeLabel(q.type)) + '</span>' +
      (q.difficulty ? '<span class="badge">' + esc(q.difficulty) + '</span>' : '') +
      (q.marks ? '<span class="badge">' + esc(formatMarks(q.marks)) + '</span>' : '') +
      (q.clo ? '<span class="badge badge-accent">' + esc(q.clo) + '</span>' : '') +
      (q.moduleId ? '<a href="#/module/' + esc(q.moduleId) + '" class="badge" style="text-decoration:none;">' + esc(app().getModuleLabel(q.moduleId)) + '</a>' : '');

    var interactionHtml = '';
    if (q.type === 'mcq' && Array.isArray(q.options)) {
      interactionHtml = '<div class="mcq-options">' + q.options.map(function (opt, idx) {
        var letter = String.fromCharCode(65 + idx);
        var cls = 'mcq-option';
        if (o.examMode) {
          if (ans && ans.value === idx) cls += ' is-selected';
        } else if (ans) {
          if (idx === q.answerIndex) cls += ' is-correct-choice';
          else if (ans.value === idx && idx !== q.answerIndex) cls += ' is-wrong-choice';
        } else if (showAns && idx === q.answerIndex) {
          cls += ' is-correct-choice';
        }
        return '<button type="button" class="' + cls + '" data-q-id="' + esc(q.id) + '" data-mcq-idx="' + idx + '">' +
          '<span class="mcq-key">' + letter + '</span>' +
          '<span>' + opt + '</span>' +
        '</button>';
      }).join('') + '</div>';
    } else if (q.type === 'tf') {
      var trueCls = 'tf-btn', falseCls = 'tf-btn';
      if (o.examMode) {
        if (ans && ans.value === true) trueCls += ' is-selected';
        if (ans && ans.value === false) falseCls += ' is-selected';
      } else if (ans) {
        if (q.answerBool === true) trueCls += ' is-correct-choice';
        else if (ans.value === true) trueCls += ' is-wrong-choice';
        if (q.answerBool === false) falseCls += ' is-correct-choice';
        else if (ans.value === false) falseCls += ' is-wrong-choice';
      } else if (showAns) {
        if (q.answerBool === true) trueCls += ' is-correct-choice';
        if (q.answerBool === false) falseCls += ' is-correct-choice';
      }
      interactionHtml =
        '<div class="tf-options">' +
          '<button type="button" class="' + trueCls + '" data-q-id="' + esc(q.id) + '" data-tf-val="true">True</button>' +
          '<button type="button" class="' + falseCls + '" data-q-id="' + esc(q.id) + '" data-tf-val="false">False</button>' +
        '</div>';
    } else if (o.examMode) {
      var draft = (ans && typeof ans.value === 'string') ? ans.value : '';
      interactionHtml =
        '<div class="written-scratchpad">' +
          '<textarea class="textarea" data-written-id="' + esc(q.id) + '" placeholder="Type your steps, sketch notes, or final numerical answer here (self-graded after submission)...">' + esc(draft) + '</textarea>' +
        '</div>';
    }

    var controlsHtml = '';
    if (!o.examMode) {
      var feedback = '';
      if (ans) {
        if (ans.status === 'correct') feedback = '<span class="question-feedback is-correct">✓ Correct</span>';
        else if (ans.status === 'wrong') feedback = '<span class="question-feedback is-wrong">✗ Incorrect</span>';
        else if (ans.status === 'partial') feedback = '<span class="question-feedback is-partial">◐ Partial</span>';
      }

      var selfGradeHtml = '';
      if (!isAutoGraded(q) && !o.reviewMode) {
        var cur = ans ? ans.status : '';
        selfGradeHtml =
          '<div class="self-grade-group">' +
            '<span class="self-grade-label">Self-grade:</span>' +
            '<button type="button" class="grade-btn' + (cur === 'correct' ? ' is-active-correct' : '') + '" data-q-id="' + esc(q.id) + '" data-self-grade="correct">Got It</button>' +
            '<button type="button" class="grade-btn' + (cur === 'partial' ? ' is-active-partial' : '') + '" data-q-id="' + esc(q.id) + '" data-self-grade="partial">Partial</button>' +
            '<button type="button" class="grade-btn' + (cur === 'wrong' ? ' is-active-wrong' : '') + '" data-q-id="' + esc(q.id) + '" data-self-grade="wrong">Missed</button>' +
          '</div>';
      }

      controlsHtml = o.reviewMode
        ? (feedback ? '<div class="question-controls">' + feedback + '</div>' : '')
        : '<div class="question-controls">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-toggle-ans="' + esc(q.id) + '">' + (showAns ? 'Hide Answer' : 'Reveal Answer') + '</button>' +
            (ans ? '<button type="button" class="btn btn-sm btn-ghost" data-clear-ans="' + esc(q.id) + '">Clear</button>' : '') +
            feedback +
            selfGradeHtml +
          '</div>';
    }

    return (
      '<article class="question-card' + statusClass + (q.priority === 'top' ? ' is-top-priority' : '') + '" id="qcard-' + esc(q.id) + '" data-qcard-id="' + esc(q.id) + '">' +
        '<div class="question-head">' +
          '<div class="question-badges">' + badgesHtml + '</div>' +
          '<div class="q-actions">' +
            '<span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);">' + esc(q.id) + '</span>' +
            '<button type="button" class="flag-btn' + (flagged ? ' is-flagged' : '') + '" data-flag-q="' + esc(q.id) + '" title="Flag question for review">' +
              (flagged ? '★ Flagged' : '☆ Flag') +
            '</button>' +
          '</div>' +
        '</div>' +
        (q.source || q.topic ? '<div class="question-source-note">' + esc(q.topic || '') + (q.topic && q.source ? ' · ' : '') + esc(q.source || '') + '</div>' : '') +
        '<div class="question-prompt prose">' + (q.prompt || '') + '</div>' +
        (q.diagramId ? '<div class="diagram-slot" data-diagram="' + esc(q.diagramId) + '"></div>' : '') +
        interactionHtml +
        controlsHtml +
        (showAns ? renderAnswerPanelHtml(q) : '') +
      '</article>'
    );
  }

  var lastRouteKey = null;

  function render(container, moduleIdFilter, params) {
    var allQs = app().getQuestions();
    var mods = app().getSortedModules();
    var routeKey = moduleIdFilter || 'all';

    if (routeKey !== lastRouteKey && !(params && params.keepFilters)) {
      lastRouteKey = routeKey;
      viewState.drillIds = null;
      viewState.visibleLimit = PAGE_SIZE;
      viewState.search = '';
      viewState.type = 'all';
      viewState.frequency = 'all';
      viewState.difficulty = 'all';
      viewState.status = 'all';

      if (routeKey === 'new-tb') {
        viewState.module = 'all';
        viewState.source = 'New Testbank';
        viewState.priority = 'all';
      } else if (routeKey === 'priority') {
        viewState.module = 'all';
        viewState.source = 'all';
        viewState.priority = 'top';
      } else {
        viewState.module = routeKey;
        viewState.source = 'all';
        viewState.priority = 'all';
      }
    }

    if (params && params.q) {
      // Ensure targeted question is visible
      viewState.drillIds = null;
      viewState.type = 'all';
      viewState.source = 'all';
      viewState.frequency = 'all';
      viewState.priority = 'all';
      viewState.difficulty = 'all';
      viewState.status = 'all';
      viewState.search = '';
      viewState.visibleLimit = Math.max(PAGE_SIZE, allQs.length);
    }

    var sources = getUniqueSources(allQs);

    function drawShellAndList() {
      var filtered = filterQuestions(allQs);
      var answeredCount = 0, correctCount = 0, wrongCount = 0, flaggedCount = 0;
      for (var i = 0; i < filtered.length; i++) {
        var ans = app().getQuizAnswer(filtered[i].id);
        if (ans) {
          answeredCount++;
          if (ans.status === 'correct') correctCount++;
          if (ans.status === 'wrong' || ans.status === 'partial') wrongCount++;
        }
        if (app().isFlagged(filtered[i].id)) flaggedCount++;
      }
      var acc = answeredCount ? Math.round((correctCount / answeredCount) * 100) + '%' : '—';

      var modTitle = viewState.module === 'all' ? 'All Modules' : app().getModuleTitle(viewState.module);
      if (viewState.source === 'New Testbank' && viewState.module === 'all') modTitle = 'New Practice Testbank';
      else if (viewState.priority === 'top' && viewState.module === 'all') modTitle = 'Top Priority (Fading, Path Loss & Doppler)';

      var html =
        '<div class="page-header">' +
          '<div class="page-eyebrow">Interactive Practice</div>' +
          '<h1 class="page-title">Question Bank — ' + app().escapeHtml(modTitle) + '</h1>' +
          '<p class="page-subtitle">Instant grading for MCQ &amp; True/False, collapsible model answers and self-grading rubrics for written &amp; numerical exam problems. Progress saves automatically offline.</p>' +
        '</div>';

      if (viewState.drillIds) {
        html +=
          '<div class="drill-banner">' +
            '<div><strong>Random 15 Drill Mode Active</strong> — ' + answeredCount + ' / ' + filtered.length + ' answered · Accuracy: <strong>' + acc + '</strong></div>' +
            '<div style="display:flex;gap:7px;">' +
              '<button type="button" class="btn btn-sm" id="q-new-drill-btn">New Random 15</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" id="q-exit-drill-btn">Exit Drill</button>' +
            '</div>' +
          '</div>';
      }

      html +=
        '<div class="quiz-stats-bar">' +
          '<div class="quiz-stats-nums">' +
            '<span>Showing <strong>' + filtered.length + '</strong></span>' +
            '<span>Answered <strong>' + answeredCount + '</strong></span>' +
            '<span>Correct <strong style="color:var(--green);">' + correctCount + '</strong></span>' +
            '<span>Missed <strong style="color:var(--red);">' + wrongCount + '</strong></span>' +
            '<span>Accuracy <strong>' + acc + '</strong></span>' +
            '<span>Flagged <strong>' + flaggedCount + '</strong></span>' +
          '</div>' +
          '<div class="quiz-toolbar-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="q-drill-btn">Quiz Me (Random 15)</button>' +
            '<button type="button" class="btn btn-sm" id="q-toggle-all-btn">' + (viewState.showAllAnswers ? 'Hide All Answers' : 'Show All Answers') + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" id="q-reset-btn">Reset ' + (viewState.module === 'all' ? 'All' : app().getModuleLabel(viewState.module)) + ' Progress</button>' +
          '</div>' +
        '</div>';

      if (!viewState.drillIds) {
        html +=
          '<div class="filter-bar">' +
            '<div class="filter-field"><label for="qf-search">Search</label><input id="qf-search" class="input" type="text" placeholder="Keyword, ID, topic..." value="' + app().escapeHtml(viewState.search) + '"></div>' +
            '<div class="filter-field"><label for="qf-mod">Module</label><select id="qf-mod" class="select">' +
              '<option value="all"' + (viewState.module === 'all' ? ' selected' : '') + '>All Modules</option>' +
              mods.map(function (m) {
                return '<option value="' + app().escapeHtml(m.id) + '"' + (viewState.module === m.id ? ' selected' : '') + '>Mod ' + app().escapeHtml(m.number) + ': ' + app().escapeHtml(m.title) + '</option>';
              }).join('') +
            '</select></div>' +
            '<div class="filter-field"><label for="qf-type">Type</label><select id="qf-type" class="select">' +
              '<option value="all">All Types</option>' +
              ['mcq', 'tf', 'short', 'compare', 'draw', 'numerical'].map(function (t) {
                return '<option value="' + t + '"' + (viewState.type === t ? ' selected' : '') + '>' + formatTypeLabel(t) + '</option>';
              }).join('') +
            '</select></div>' +
            '<div class="filter-field"><label for="qf-source">Source</label><select id="qf-source" class="select">' +
              '<option value="all">All Sources</option>' +
              sources.map(function (s) {
                return '<option value="' + app().escapeHtml(s) + '"' + (viewState.source === s ? ' selected' : '') + '>' + app().escapeHtml(s) + '</option>';
              }).join('') +
            '</select></div>' +
            '<div class="filter-field"><label for="qf-freq">Priority / Freq</label><select id="qf-freq" class="select">' +
              '<option value="all"' + (viewState.frequency === 'all' && viewState.priority === 'all' ? ' selected' : '') + '>All</option>' +
              '<option value="prio:top"' + (viewState.priority === 'top' ? ' selected' : '') + '>Top Priority (Fading/PL/Doppler)</option>' +
              '<option value="prio:explicit-top"' + (viewState.priority === 'explicit-top' ? ' selected' : '') + '>Marked Top Priority Only</option>' +
              '<option value="repeated"' + (viewState.frequency === 'repeated' ? ' selected' : '') + '>Repeated</option>' +
              '<option value="high-yield"' + (viewState.frequency === 'high-yield' ? ' selected' : '') + '>High-Yield</option>' +
              '<option value="standard"' + (viewState.frequency === 'standard' ? ' selected' : '') + '>Standard</option>' +
            '</select></div>' +
            '<div class="filter-field"><label for="qf-status">Status / Diff</label><select id="qf-status" class="select">' +
              '<option value="all"' + (viewState.status === 'all' && viewState.difficulty === 'all' ? ' selected' : '') + '>All Status</option>' +
              '<option value="unanswered"' + (viewState.status === 'unanswered' ? ' selected' : '') + '>Unanswered</option>' +
              '<option value="wrong"' + (viewState.status === 'wrong' ? ' selected' : '') + '>Wrong / Partial</option>' +
              '<option value="correct"' + (viewState.status === 'correct' ? ' selected' : '') + '>Correct</option>' +
              '<option value="flagged"' + (viewState.status === 'flagged' ? ' selected' : '') + '>Flagged ★</option>' +
              '<option value="diff:easy"' + (viewState.difficulty === 'easy' ? ' selected' : '') + '>Difficulty: Easy</option>' +
              '<option value="diff:medium"' + (viewState.difficulty === 'medium' ? ' selected' : '') + '>Difficulty: Medium</option>' +
              '<option value="diff:hard"' + (viewState.difficulty === 'hard' ? ' selected' : '') + '>Difficulty: Hard</option>' +
            '</select></div>' +
          '</div>';
      }

      if (!filtered.length) {
        html +=
          '<div class="empty-state">' +
            '<h3>' + (allQs.length === 0 ? 'Question bank files not loaded yet' : 'No questions match your current filters') + '</h3>' +
            '<p>' + (allQs.length === 0
              ? 'Once <code>site/data/questions/q-mod-*.js</code> are populated, all MCQ, T/F, numerical, and written exam questions will appear here.'
              : 'Try resetting your filters or switching to All Modules.') + '</p>' +
            (allQs.length > 0 ? '<button type="button" class="btn btn-sm" id="q-clear-filters-btn">Clear Filters</button>' : '') +
          '</div>';
      } else {
        var visible = filtered.slice(0, viewState.visibleLimit);
        html += '<div class="questions-list" id="questions-list">';
        for (var k = 0; k < visible.length; k++) {
          html += renderQuestionCard(visible[k], k + 1, {});
        }
        html += '</div>';

        if (filtered.length > visible.length) {
          html +=
            '<div class="pagination-bar">' +
              '<button type="button" class="btn" id="q-load-more-btn">Show More (' + (filtered.length - visible.length) + ' remaining)</button>' +
              '<button type="button" class="btn btn-ghost" id="q-load-all-btn">Show All ' + filtered.length + '</button>' +
            '</div>';
        }
      }

      container.innerHTML = html;
      bindEvents(container, filtered, allQs);
      app().hydrateDiagrams(container);
      app().renderMath(container);
    }

    function bindEvents(root, filtered, allQs) {
      var byId = {};
      for (var i = 0; i < allQs.length; i++) byId[allQs[i].id] = allQs[i];

      var drillBtn = document.getElementById('q-drill-btn');
      var newDrillBtn = document.getElementById('q-new-drill-btn');
      var exitDrillBtn = document.getElementById('q-exit-drill-btn');
      var toggleAllBtn = document.getElementById('q-toggle-all-btn');
      var resetBtn = document.getElementById('q-reset-btn');
      var clearFiltersBtn = document.getElementById('q-clear-filters-btn');
      var loadMoreBtn = document.getElementById('q-load-more-btn');
      var loadAllBtn = document.getElementById('q-load-all-btn');

      function startDrill() {
        var pool = filterQuestions(allQs);
        if (!pool.length) pool = viewState.module === 'all' ? allQs : allQs.filter(function (q) { return q.moduleId === viewState.module; });
        if (!pool.length) { app().showToast('No questions available for drill'); return; }
        viewState.drillIds = shuffle(pool).slice(0, 15).map(function (q) { return q.id; });
        viewState.showAllAnswers = false;
        revealedMap = {};
        drawShellAndList();
      }

      if (drillBtn) drillBtn.addEventListener('click', startDrill);
      if (newDrillBtn) newDrillBtn.addEventListener('click', startDrill);
      if (exitDrillBtn) exitDrillBtn.addEventListener('click', function () {
        viewState.drillIds = null;
        drawShellAndList();
      });

      if (toggleAllBtn) toggleAllBtn.addEventListener('click', function () {
        viewState.showAllAnswers = !viewState.showAllAnswers;
        drawShellAndList();
      });

      if (resetBtn) resetBtn.addEventListener('click', function () {
        var label = viewState.module === 'all' ? 'ALL modules' : app().getModuleLabel(viewState.module);
        app().confirmAction(
          'Reset Quiz Progress?',
          'Clear your saved answers for ' + label + '?',
          function () {
            app().resetQuizProgress(viewState.module);
            revealedMap = {};
            drawShellAndList();
            app().showToast('Progress cleared for ' + label);
          },
          'Reset Progress'
        );
      });

      if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', function () {
        viewState.module = 'all';
        viewState.type = 'all';
        viewState.source = 'all';
        viewState.frequency = 'all';
        viewState.priority = 'all';
        viewState.difficulty = 'all';
        viewState.status = 'all';
        viewState.search = '';
        viewState.drillIds = null;
        lastRouteKey = 'all';
        drawShellAndList();
      });

      if (loadMoreBtn) loadMoreBtn.addEventListener('click', function () {
        viewState.visibleLimit += PAGE_SIZE;
        drawShellAndList();
      });

      if (loadAllBtn) loadAllBtn.addEventListener('click', function () {
        viewState.visibleLimit = filtered.length;
        drawShellAndList();
      });

      // Filter inputs
      var searchEl = document.getElementById('qf-search');
      if (searchEl) {
        var timer = null;
        searchEl.addEventListener('input', function () {
          viewState.search = searchEl.value;
          viewState.visibleLimit = PAGE_SIZE;
          clearTimeout(timer);
          timer = setTimeout(function () {
            var pos = searchEl.selectionStart;
            drawShellAndList();
            var next = document.getElementById('qf-search');
            if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
          }, 180);
        });
      }

      var modEl = document.getElementById('qf-mod');
      if (modEl) modEl.addEventListener('change', function () {
        viewState.module = modEl.value;
        viewState.visibleLimit = PAGE_SIZE;
        app().setBreadcrumb(viewState.module === 'all' ? 'Question Bank' : ('Questions · ' + app().getModuleLabel(viewState.module)));
        drawShellAndList();
      });

      var typeEl = document.getElementById('qf-type');
      if (typeEl) typeEl.addEventListener('change', function () { viewState.type = typeEl.value; viewState.visibleLimit = PAGE_SIZE; drawShellAndList(); });

      var srcEl = document.getElementById('qf-source');
      if (srcEl) srcEl.addEventListener('change', function () { viewState.source = srcEl.value; viewState.visibleLimit = PAGE_SIZE; drawShellAndList(); });

      var freqEl = document.getElementById('qf-freq');
      if (freqEl) freqEl.addEventListener('change', function () {
        var fv = freqEl.value;
        if (fv.indexOf('prio:') === 0) {
          viewState.frequency = 'all';
          viewState.priority = fv.slice(5);
        } else {
          viewState.priority = 'all';
          viewState.frequency = fv;
        }
        viewState.visibleLimit = PAGE_SIZE;
        drawShellAndList();
      });

      var statusEl = document.getElementById('qf-status');
      if (statusEl) statusEl.addEventListener('change', function () {
        var v = statusEl.value;
        if (v.indexOf('diff:') === 0) {
          viewState.status = 'all';
          viewState.difficulty = v.slice(5);
        } else {
          viewState.difficulty = 'all';
          viewState.status = v;
        }
        viewState.visibleLimit = PAGE_SIZE;
        drawShellAndList();
      });

      // Helper to re-render only a single question card + stats bar cleanly
      function rerenderCard(qId) {
        var q = byId[qId];
        var card = document.getElementById('qcard-' + qId);
        if (!q || !card) { drawShellAndList(); return; }
        var idxText = (card.querySelector('.q-index') || {}).textContent || '#1';
        var num = parseInt(idxText.replace('#', ''), 10) || 1;
        var wrap = document.createElement('div');
        wrap.innerHTML = renderQuestionCard(q, num, {});
        var newCard = wrap.firstElementChild;
        card.replaceWith(newCard);
        bindCardInteractions(newCard, byId, rerenderCard);
        app().hydrateDiagrams(newCard);
        app().renderMath(newCard);
        updateStatsBar(root, filtered);
      }

      bindCardInteractions(root, byId, rerenderCard);
    }

    function updateStatsBar(root, filtered) {
      var nums = root.querySelector('.quiz-stats-nums');
      if (!nums) return;
      var answered = 0, correct = 0, wrong = 0, flagged = 0;
      for (var i = 0; i < filtered.length; i++) {
        var ans = app().getQuizAnswer(filtered[i].id);
        if (ans) {
          answered++;
          if (ans.status === 'correct') correct++;
          if (ans.status === 'wrong' || ans.status === 'partial') wrong++;
        }
        if (app().isFlagged(filtered[i].id)) flagged++;
      }
      var acc = answered ? Math.round((correct / answered) * 100) + '%' : '—';
      nums.innerHTML =
        '<span>Showing <strong>' + filtered.length + '</strong></span>' +
        '<span>Answered <strong>' + answered + '</strong></span>' +
        '<span>Correct <strong style="color:var(--green);">' + correct + '</strong></span>' +
        '<span>Missed <strong style="color:var(--red);">' + wrong + '</strong></span>' +
        '<span>Accuracy <strong>' + acc + '</strong></span>' +
        '<span>Flagged <strong>' + flagged + '</strong></span>';
    }

    function bindCardInteractions(scopeEl, byId, rerenderCard) {
      var mcqBtns = scopeEl.querySelectorAll('[data-mcq-idx]');
      for (var i = 0; i < mcqBtns.length; i++) {
        mcqBtns[i].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-q-id');
          var idx = parseInt(ev.currentTarget.getAttribute('data-mcq-idx'), 10);
          var q = byId[qId];
          if (!q) return;
          var isRight = idx === q.answerIndex;
          app().setQuizAnswer(qId, { value: idx, correct: isRight, status: isRight ? 'correct' : 'wrong', updatedAt: Date.now() });
          revealedMap[qId] = true;
          rerenderCard(qId);
        });
      }

      var tfBtns = scopeEl.querySelectorAll('[data-tf-val]');
      for (var t = 0; t < tfBtns.length; t++) {
        tfBtns[t].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-q-id');
          var val = ev.currentTarget.getAttribute('data-tf-val') === 'true';
          var q = byId[qId];
          if (!q) return;
          var isRight = val === q.answerBool;
          app().setQuizAnswer(qId, { value: val, correct: isRight, status: isRight ? 'correct' : 'wrong', updatedAt: Date.now() });
          revealedMap[qId] = true;
          rerenderCard(qId);
        });
      }

      var toggleBtns = scopeEl.querySelectorAll('[data-toggle-ans]');
      for (var r = 0; r < toggleBtns.length; r++) {
        toggleBtns[r].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-toggle-ans');
          revealedMap[qId] = !revealedMap[qId];
          rerenderCard(qId);
        });
      }

      var clearBtns = scopeEl.querySelectorAll('[data-clear-ans]');
      for (var c = 0; c < clearBtns.length; c++) {
        clearBtns[c].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-clear-ans');
          app().setQuizAnswer(qId, null);
          delete revealedMap[qId];
          rerenderCard(qId);
        });
      }

      var flagBtns = scopeEl.querySelectorAll('[data-flag-q]');
      for (var f = 0; f < flagBtns.length; f++) {
        flagBtns[f].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-flag-q');
          app().toggleFlagQuestion(qId);
          rerenderCard(qId);
        });
      }

      var gradeBtns = scopeEl.querySelectorAll('[data-self-grade]');
      for (var g = 0; g < gradeBtns.length; g++) {
        gradeBtns[g].addEventListener('click', function (ev) {
          var qId = ev.currentTarget.getAttribute('data-q-id');
          var st = ev.currentTarget.getAttribute('data-self-grade');
          app().setQuizAnswer(qId, { value: st, correct: st === 'correct', status: st, updatedAt: Date.now() });
          revealedMap[qId] = true;
          rerenderCard(qId);
        });
      }
    }

    drawShellAndList();

    if (params && params.q) {
      var targetCard = document.getElementById('qcard-' + params.q);
      if (targetCard) {
        setTimeout(function () { app().scrollAndHighlight(targetCard); }, 80);
      }
    }
  }

  window.CSD441Quiz = {
    render: render,
    renderQuestionCard: renderQuestionCard,
    formatTypeLabel: formatTypeLabel,
    isAutoGraded: isAutoGraded,
    isPriorityTopicQuestion: isPriorityTopicQuestion,
    formatMarks: formatMarks
  };
})();
