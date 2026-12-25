/* ==========================================================================
   CSD441 Timed Mock Final Exam Simulator
   Weighted blueprint sampling, live timer, navigator palette & score analytics
   ========================================================================== */

(function () {
  'use strict';

  var session = null; // { phase: 'setup'|'active'|'results', preset, questions, answers, flags, selfGrades, currentIdx, viewMode, durationSec, remainingSec, elapsedSec, paused, startedAt, historyId, reviewFilter }
  var timerHandle = null;

  function app() {
    return window.CSD441App;
  }

  function quiz() {
    return window.CSD441Quiz;
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatClock(sec) {
    var s = Math.max(0, Math.floor(sec));
    var hrs = Math.floor(s / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var rem = s % 60;
    if (hrs > 0) {
      return String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
    }
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function roundMarks(n) {
    return Math.round(Number(n || 0) * 100) / 100;
  }

  function isCoreProblemTopic(q) {
    var h = ((q.topic || '') + ' ' + (q.prompt || '')).toLowerCase();
    return h.indexOf('fading') !== -1 || h.indexOf('path loss') !== -1 || h.indexOf('fspl') !== -1 ||
      h.indexOf('two-ray') !== -1 || h.indexOf('2-ray') !== -1 || h.indexOf('doppler') !== -1 ||
      h.indexOf('coherence time') !== -1 || h.indexOf('coherence bandwidth') !== -1 || h.indexOf('delay spread') !== -1;
  }

  function cloneWithExamMeta(q, marks, examSection) {
    var copy = {};
    Object.keys(q).forEach(function (k) { copy[k] = q[k]; });
    if (marks !== undefined) copy.marks = marks;
    if (examSection) copy.examSection = examSection;
    return copy;
  }

  function questionWeight(q) {
    var w = 1;
    var sb = String(q.sourceBadge || '').toLowerCase();
    if (sb.indexOf('new') !== -1 && sb.indexOf('test') !== -1) w += 7;
    else if (sb.indexOf('final') !== -1) w += 5;
    else if (sb.indexOf('mid') !== -1) w += 3.5;
    else if (sb.indexOf('extra') !== -1) w += 2;
    else if (sb.indexOf('sheet') !== -1) w += 1.5;

    if (q.priority === 'top') w += 5;
    if (isCoreProblemTopic(q)) w += 2;

    var fr = String(q.frequency || '').toLowerCase();
    if (fr === 'repeated') w += 3.5;
    else if (fr === 'high-yield') w += 2.5;

    return w + Math.random() * 1.5;
  }

  function buildOfficial50PtFinal() {
    var allQs = app().getQuestions();
    var mcqs = allQs.filter(function (q) { return q.type === 'mcq'; });
    mcqs.sort(function (a, b) { return questionWeight(b) - questionWeight(a); });

    // Pick 40 MCQs: guarantee balanced spread across modules while favoring New Testbank / Old Final / Top Priority
    var chosenMcqs = [];
    var chosenIds = {};
    var modCounts = {};
    var deferred = [];
    var targetMcq = Math.min(40, mcqs.length);

    for (var i = 0; i < mcqs.length && chosenMcqs.length < targetMcq; i++) {
      var q = mcqs[i];
      var mId = q.moduleId || 'other';
      var mc = modCounts[mId] || 0;
      var isHigh = q.priority === 'top' || String(q.sourceBadge || '').toLowerCase().indexOf('new') !== -1;
      var cap = isHigh ? 8 : 5;
      if (mc < cap) {
        chosenMcqs.push(cloneWithExamMeta(q, 0.75, 'Part A — MCQs (40 × 0.75 = 30 pts)'));
        chosenIds[q.id] = true;
        modCounts[mId] = mc + 1;
      } else {
        deferred.push(q);
      }
    }
    for (var d = 0; d < deferred.length && chosenMcqs.length < targetMcq; d++) {
      var dq = deferred[d];
      if (!chosenIds[dq.id]) {
        chosenMcqs.push(cloneWithExamMeta(dq, 0.75, 'Part A — MCQs (40 × 0.75 = 30 pts)'));
        chosenIds[dq.id] = true;
      }
    }

    // Build Problem 1 (5 pts) & Problem 2 (15 pts) from finalFocus.problemBlueprints if available, else top fading/PL/Doppler numericals
    function blueprintToQuestion(pb, fallbackId, marksVal, sectionLabel) {
      var answerHtml = pb.answer || '';
      if (Array.isArray(pb.parts) && pb.parts.length) {
        answerHtml = pb.parts.map(function (pt, idx) {
          var stepsHtml = Array.isArray(pt.steps) ? ('<ol>' + pt.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>') : '';
          return '<div style="margin-bottom:10px;"><strong>' + app().escapeHtml(pt.label || ('Part ' + (idx + 1))) + (pt.marks ? ' (' + pt.marks + ' pts)' : '') + '</strong>' + stepsHtml + (pt.answer ? '<div><strong>Ans:</strong> ' + pt.answer + '</div>' : '') + '</div>';
        }).join('');
      } else if (Array.isArray(pb.steps) && pb.steps.length) {
        answerHtml = '<ol>' + pb.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + (pb.answer ? '<div><strong>Final Answer:</strong> ' + pb.answer + '</div>' : '');
      }
      var rubricHtml = Array.isArray(pb.rubric) && pb.rubric.length
        ? '<strong>Marking Rubric:</strong><ul>' + pb.rubric.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>'
        : '';
      var promptParts = Array.isArray(pb.parts) && pb.parts.length
        ? '<ol>' + pb.parts.map(function (pt) { return '<li>' + (pt.marks ? '<strong>[' + pt.marks + ' pts]</strong> ' : '') + (pt.prompt || '') + '</li>'; }).join('') + '</ol>'
        : '';
      return {
        id: pb.id || fallbackId,
        moduleId: pb.moduleId || 'mod-6',
        topic: pb.topic || 'Fading, Path Loss & Doppler Shift',
        type: 'numerical',
        source: pb.source || 'Final Exam Blueprint',
        sourceBadge: 'New Testbank',
        priority: 'top',
        frequency: 'high-yield',
        clo: 'CLO1',
        difficulty: marksVal >= 15 ? 'hard' : 'medium',
        marks: marksVal,
        examSection: sectionLabel,
        prompt: (pb.problem || '') + promptParts,
        answerText: answerHtml,
        explanation: rubricHtml
      };
    }

    var ff = window.CSD441_DATA && window.CSD441_DATA.finalFocus;
    var pbs = (ff && Array.isArray(ff.problemBlueprints)) ? ff.problemBlueprints : [];
    var pb1Pool = shuffle(pbs.filter(function (p) { return Number(p.marks) === 5; }));
    var pb1 = pb1Pool[0] || shuffle(pbs)[0] || null;
    var pb2Pool = shuffle(pbs.filter(function (p) { return Number(p.marks) === 15 && p !== pb1; }));
    var pb2 = pb2Pool[0] || shuffle(pbs.filter(function (p) { return p !== pb1; }))[0] || null;

    var numPool = allQs.filter(function (q) {
      return q.type === 'numerical' && !chosenIds[q.id] && isCoreProblemTopic(q);
    });
    if (numPool.length < 2) {
      numPool = allQs.filter(function (q) { return q.type === 'numerical' && !chosenIds[q.id]; });
    }
    numPool.sort(function (a, b) {
      var sm = (Number(b.marks || 0) >= 5 ? 10 : 0) - (Number(a.marks || 0) >= 5 ? 10 : 0);
      return sm || (questionWeight(b) - questionWeight(a));
    });

    var problem1 = pb1
      ? blueprintToQuestion(pb1, 'mock-pb-1', 5, 'Part B — Problem 1 (5 pts)')
      : (numPool[0] ? cloneWithExamMeta(numPool[0], 5, 'Part B — Problem 1 (5 pts)') : null);

    var problem2 = pb2
      ? blueprintToQuestion(pb2, 'mock-pb-2', 15, 'Part C — Problem 2 (15 pts)')
      : (numPool[1] ? cloneWithExamMeta(numPool[1], 15, 'Part C — Problem 2 (15 pts)') : (numPool[0] ? cloneWithExamMeta(numPool[0], 15, 'Part C — Problem 2 (15 pts)') : null));

    var out = chosenMcqs.slice();
    if (problem1) out.push(problem1);
    if (problem2) out.push(problem2);
    return out;
  }

  function sampleExamQuestions(opts) {
    var allQs = app().getQuestions();
    var allowedMods = opts.moduleIds || null;
    var pool = allQs.filter(function (q) {
      if (allowedMods && allowedMods.length && allowedMods.indexOf(q.moduleId) === -1) return false;
      if (opts.onlyObjective && !quiz().isAutoGraded(q)) return false;
      return true;
    });

    var targetCount = Math.min(opts.count || 25, pool.length);
    if (!targetCount) return [];

    // Split by broad category: mcq, tf, numerical, written
    var buckets = { mcq: [], tf: [], numerical: [], written: [] };
    for (var i = 0; i < pool.length; i++) {
      var q = pool[i];
      if (q.type === 'mcq') buckets.mcq.push(q);
      else if (q.type === 'tf') buckets.tf.push(q);
      else if (q.type === 'numerical') buckets.numerical.push(q);
      else buckets.written.push(q);
    }

    Object.keys(buckets).forEach(function (k) {
      buckets[k].sort(function (a, b) { return questionWeight(b) - questionWeight(a); });
    });

    // Desired realistic mix matching typical final structure (MCQ + T/F + Numerical + Written)
    var mix = opts.mix || { mcq: 0.42, tf: 0.22, numerical: 0.16, written: 0.20 };
    var chosen = [];
    var chosenIds = {};

    function pickFrom(bucketName, maxTake) {
      var list = buckets[bucketName];
      // Ensure module spread inside each bucket
      var modUsed = {};
      var deferred = [];
      var taken = 0;
      for (var i = 0; i < list.length && taken < maxTake; i++) {
        var q = list[i];
        if (chosenIds[q.id]) continue;
        if (!modUsed[q.moduleId]) {
          chosen.push(q);
          chosenIds[q.id] = true;
          modUsed[q.moduleId] = true;
          taken++;
        } else {
          deferred.push(q);
        }
      }
      for (var j = 0; j < deferred.length && taken < maxTake; j++) {
        var dq = deferred[j];
        if (chosenIds[dq.id]) continue;
        chosen.push(dq);
        chosenIds[dq.id] = true;
        taken++;
      }
    }

    if (opts.onlyObjective) {
      pickFrom('mcq', Math.round(targetCount * 0.65));
      pickFrom('tf', targetCount - chosen.length);
    } else {
      pickFrom('mcq', Math.round(targetCount * mix.mcq));
      pickFrom('tf', Math.round(targetCount * mix.tf));
      pickFrom('numerical', Math.round(targetCount * mix.numerical));
      pickFrom('written', Math.max(0, targetCount - chosen.length));
    }

    // Backfill if any bucket was short
    var remaining = pool.filter(function (q) { return !chosenIds[q.id]; });
    remaining.sort(function (a, b) { return questionWeight(b) - questionWeight(a); });
    while (chosen.length < targetCount && remaining.length > 0) {
      var next = remaining.shift();
      chosen.push(next);
      chosenIds[next.id] = true;
    }

    // Order cleanly like a real exam paper: Part A MCQ, Part B T/F, Part C Numerical, Part D Short/Compare/Draw
    var orderRank = { mcq: 1, tf: 2, numerical: 3, short: 4, compare: 5, draw: 6 };
    chosen.sort(function (a, b) {
      var ra = orderRank[a.type] || 9;
      var rb = orderRank[b.type] || 9;
      if (ra !== rb) return ra - rb;
      return String(a.moduleId || '').localeCompare(String(b.moduleId || ''));
    });

    return chosen;
  }

  function computeScores(sess) {
    var totalMarks = 0;
    var earnedMarks = 0;
    var autoTotal = 0, autoEarned = 0;
    var manualTotal = 0, manualEarned = 0, manualUngraded = 0;

    var byModule = {};
    var byType = {};

    for (var i = 0; i < sess.questions.length; i++) {
      var q = sess.questions[i];
      var m = Number(q.marks) || 1;
      totalMarks += m;

      var modKey = q.moduleId || 'other';
      if (!byModule[modKey]) byModule[modKey] = { moduleId: modKey, totalMarks: 0, earnedMarks: 0, count: 0, correct: 0 };
      byModule[modKey].totalMarks += m;
      byModule[modKey].count++;

      var typeKey = q.type || 'other';
      if (!byType[typeKey]) byType[typeKey] = { type: typeKey, totalMarks: 0, earnedMarks: 0, count: 0, correct: 0 };
      byType[typeKey].totalMarks += m;
      byType[typeKey].count++;

      var ans = sess.answers[q.id];
      var earned = 0;
      var isFull = false;

      if (quiz().isAutoGraded(q)) {
        autoTotal += m;
        if (q.type === 'mcq' && ans && ans.value === q.answerIndex) { earned = m; isFull = true; }
        if (q.type === 'tf' && ans && ans.value === q.answerBool) { earned = m; isFull = true; }
        autoEarned += earned;
      } else {
        manualTotal += m;
        var sg = sess.selfGrades[q.id];
        if (sg === 'full') { earned = m; isFull = true; }
        else if (sg === 'half') { earned = m * 0.5; }
        else if (sg === 'zero') { earned = 0; }
        else { manualUngraded++; earned = 0; }
        manualEarned += earned;
      }

      earnedMarks += earned;
      byModule[modKey].earnedMarks += earned;
      byType[typeKey].earnedMarks += earned;
      if (isFull) {
        byModule[modKey].correct++;
        byType[typeKey].correct++;
      }
    }

    var pct = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
    return {
      totalMarks: roundMarks(totalMarks),
      earnedMarks: roundMarks(earnedMarks),
      percent: pct,
      autoTotal: roundMarks(autoTotal),
      autoEarned: roundMarks(autoEarned),
      manualTotal: roundMarks(manualTotal),
      manualEarned: roundMarks(manualEarned),
      manualUngraded: manualUngraded,
      byModule: Object.keys(byModule).sort().map(function (k) { return byModule[k]; }),
      byType: Object.keys(byType).map(function (k) { return byType[k]; })
    };
  }

  function gradeBand(pct) {
    if (pct >= 90) return 'A+ / Distinction';
    if (pct >= 80) return 'A / Excellent';
    if (pct >= 70) return 'B / Very Good';
    if (pct >= 60) return 'C / Pass';
    if (pct >= 50) return 'D / Borderline';
    return 'Needs Review';
  }

  function startExam(presetName, durationMinutes, qs) {
    if (!qs.length) {
      app().showToast('No questions available to build this exam.');
      return;
    }
    stopTimer();
    session = {
      phase: 'active',
      preset: presetName,
      questions: qs,
      answers: {},
      flags: {},
      selfGrades: {},
      currentIdx: 0,
      viewMode: 'single', // 'single' | 'all'
      durationSec: durationMinutes * 60,
      remainingSec: durationMinutes * 60,
      elapsedSec: 0,
      paused: false,
      startedAt: Date.now(),
      historyId: 'mock-' + Date.now(),
      reviewFilter: 'all'
    };
    startTimer();
    renderCurrent();
  }

  function startTimer() {
    stopTimer();
    timerHandle = setInterval(function () {
      if (!session || session.phase !== 'active' || session.paused) return;
      session.remainingSec--;
      session.elapsedSec++;
      var el = document.getElementById('exam-timer-display');
      if (el) {
        el.textContent = formatClock(session.remainingSec);
        el.classList.toggle('is-warning', session.remainingSec <= 600 && session.remainingSec > 180);
        el.classList.toggle('is-critical', session.remainingSec <= 180);
      }
      if (session.remainingSec <= 0) {
        stopTimer();
        submitExam(true);
      }
    }, 1000);
  }

  function submitExam(autoSubmitted) {
    if (!session || session.phase !== 'active') return;
    stopTimer();
    session.phase = 'results';

    var scores = computeScores(session);
    // Record auto-graded answers into global quiz progress as well
    for (var i = 0; i < session.questions.length; i++) {
      var q = session.questions[i];
      var ans = session.answers[q.id];
      if (quiz().isAutoGraded(q) && ans && ans.value !== undefined) {
        var right = (q.type === 'mcq' && ans.value === q.answerIndex) || (q.type === 'tf' && ans.value === q.answerBool);
        app().setQuizAnswer(q.id, { value: ans.value, correct: right, status: right ? 'correct' : 'wrong', updatedAt: Date.now() });
      }
    }

    app().addMockHistory({
      id: session.historyId,
      preset: session.preset,
      date: new Date().toLocaleString(),
      questionCount: session.questions.length,
      earnedMarks: scores.earnedMarks,
      totalMarks: scores.totalMarks,
      percent: scores.percent,
      elapsedSec: session.elapsedSec,
      manualUngraded: scores.manualUngraded
    });

    if (autoSubmitted) app().showToast("Time's up! Exam submitted automatically.");
    renderCurrent();
    window.scrollTo(0, 0);
  }

  function updateHistoryEntry(sess) {
    var scores = computeScores(sess);
    var hist = app().state.mockHistory || [];
    for (var i = 0; i < hist.length; i++) {
      if (hist[i].id === sess.historyId) {
        hist[i].earnedMarks = scores.earnedMarks;
        hist[i].totalMarks = scores.totalMarks;
        hist[i].percent = scores.percent;
        hist[i].manualUngraded = scores.manualUngraded;
        app().saveState();
        break;
      }
    }
  }

  var activeContainer = null;

  function renderCurrent() {
    if (!activeContainer) return;
    if (!session || session.phase === 'setup') renderSetup(activeContainer);
    else if (session.phase === 'active') renderActive(activeContainer);
    else renderResults(activeContainer);
  }

  /* ---- Setup Screen ---- */
  function renderSetup(container) {
    var bp = (window.CSD441_DATA && window.CSD441_DATA.meta && window.CSD441_DATA.meta.examBlueprint) || {};
    var fullDuration = bp.durationMinutes || 120;
    var allQs = app().getQuestions();
    var mods = app().getSortedModules();
    var hist = app().state.mockHistory || [];

    var html =
      '<div class="page-header">' +
        '<div class="page-eyebrow">Timed Simulator</div>' +
        '<h1 class="page-title">Mock Final Exam Simulator</h1>' +
        '<p class="page-subtitle">Weighted sampling favors Old Final, Midterm, Repeated, and High-Yield questions across Modules 1–8. Auto-grades MCQ/T&amp;F and provides full rubric self-grading for numerical &amp; written problems.</p>' +
      '</div>';

    if (allQs.length === 0) {
      html +=
        '<div class="empty-state">' +
          '<h3>Question bank not loaded yet</h3>' +
          '<p>Add <code>site/data/questions/q-mod-*.js</code> to enable the Mock Final Exam Simulator.</p>' +
        '</div>';
      container.innerHTML = html;
      return;
    }

    var fullCount = Math.min(allQs.length, bp.totalQuestions || 36);
    var quickCount = Math.min(allQs.length, 15);

    html +=
      '<div class="preset-grid">' +
        '<div class="preset-card is-recommended">' +
          '<div class="badge priority-badge-top" style="align-self:flex-start;">Official Format</div>' +
          '<h3>Full Final (50 pts)</h3>' +
          '<p>Matches the professor\'s exact final exam blueprint: <strong>40 MCQs (30 pts, 0.75 pt each)</strong> + <strong>Problem 1 (5 pts)</strong> + <strong>Problem 2 (15 pts)</strong> on Fading, Path Loss &amp; Doppler Shift.</p>' +
          '<div class="preset-meta"><span class="badge">' + fullDuration + ' min</span><span class="badge">42 items · 50 pts</span></div>' +
          '<button type="button" class="btn btn-primary" id="start-full-exam">Start Official 50-pt Final</button>' +
        '</div>' +
        '<div class="preset-card">' +
          '<div class="badge badge-amber" style="align-self:flex-start;">Fast Drill</div>' +
          '<h3>Quick High-Yield Drill</h3>' +
          '<p>Compact timed sprint pulling top New Testbank, Old Final, and Fading/Path-Loss/Doppler questions.</p>' +
          '<div class="preset-meta"><span class="badge">30 min</span><span class="badge">' + quickCount + ' questions</span></div>' +
          '<button type="button" class="btn" id="start-quick-exam">Start 30-Min Drill</button>' +
        '</div>' +
        '<div class="preset-card">' +
          '<div class="badge badge-green" style="align-self:flex-start;">Auto-Graded</div>' +
          '<h3>Speed MCQ Sprint</h3>' +
          '<p>20 high-yield MCQs at 0.75 pt each (15 pts total) for instant automated scoring with no manual grading.</p>' +
          '<div class="preset-meta"><span class="badge">25 min</span><span class="badge">20 MCQs · 15 pts</span></div>' +
          '<button type="button" class="btn" id="start-obj-exam">Start MCQ Sprint</button>' +
        '</div>' +
      '</div>' +
      '<div style="margin:-6px 0 18px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
        '<button type="button" class="btn btn-sm btn-ghost" id="start-legacy-exam">Legacy 63-Q Full Syllabus Final (' + fullDuration + ' min)</button>' +
        '<a href="#/final-focus" class="btn btn-sm btn-ghost">Review Final Exam Focus Guide →</a>' +
      '</div>';

    // Custom Exam Panel
    html +=
      '<section class="custom-exam-panel">' +
        '<h2 style="margin:0 0 4px;font-size:1.05rem;">Custom Mock Exam</h2>' +
        '<p style="margin:0;font-size:0.84rem;color:var(--text-muted);">Choose exact question count, duration, and module scope.</p>' +
        '<div class="custom-exam-grid">' +
          '<div class="filter-field"><label for="ce-count">Question Count (5–' + Math.min(60, allQs.length) + ')</label><input type="number" id="ce-count" class="input" min="5" max="' + Math.min(60, allQs.length) + '" value="' + Math.min(20, allQs.length) + '"></div>' +
          '<div class="filter-field"><label for="ce-duration">Duration (minutes)</label><input type="number" id="ce-duration" class="input" min="5" max="240" value="60"></div>' +
          '<div class="filter-field"><label for="ce-mode">Question Mix</label><select id="ce-mode" class="select"><option value="mixed">Full Mix (MCQ + T/F + Num + Written)</option><option value="objective">Objective Only (MCQ + T/F)</option></select></div>' +
        '</div>' +
        '<div style="margin-bottom:14px;">' +
          '<div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.04em;">Modules Included</div>' +
          '<div class="module-check-pills">' +
            mods.map(function (m) {
              return '<label class="check-pill"><input type="checkbox" data-ce-mod="' + app().escapeHtml(m.id) + '" checked>Mod ' + app().escapeHtml(m.number) + '</label>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" id="start-custom-exam">Start Custom Exam</button>' +
      '</section>';

    // History
    if (hist.length) {
      html +=
        '<section class="card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<h2 style="margin:0;font-size:1.05rem;">Recent Attempts</h2>' +
            '<button type="button" class="btn btn-sm btn-ghost" id="clear-mock-history">Clear History</button>' +
          '</div>' +
          '<div class="table-wrap" style="margin:0;"><table class="data-table"><thead><tr><th>Preset</th><th>Date</th><th>Score</th><th>%</th><th>Time Used</th></tr></thead><tbody>' +
          hist.map(function (h) {
            return '<tr>' +
              '<td><strong>' + app().escapeHtml(h.preset || 'Mock Exam') + '</strong>' + (h.manualUngraded ? ' <span class="badge badge-amber">' + h.manualUngraded + ' ungraded</span>' : '') + '</td>' +
              '<td>' + app().escapeHtml(h.date || '') + '</td>' +
              '<td style="font-variant-numeric:tabular-nums;">' + app().escapeHtml(h.earnedMarks) + ' / ' + app().escapeHtml(h.totalMarks) + '</td>' +
              '<td><strong>' + app().escapeHtml(h.percent) + '%</strong></td>' +
              '<td style="font-variant-numeric:tabular-nums;">' + formatClock(h.elapsedSec || 0) + '</td>' +
            '</tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>';
    }

    container.innerHTML = html;

    document.getElementById('start-full-exam').addEventListener('click', function () {
      startExam('Official 50-pt Final (40 MCQ + 2 Problems)', fullDuration, buildOfficial50PtFinal());
    });
    document.getElementById('start-quick-exam').addEventListener('click', function () {
      startExam('Quick High-Yield Drill', 30, sampleExamQuestions({ count: quickCount }));
    });
    document.getElementById('start-obj-exam').addEventListener('click', function () {
      var mcqOnly = sampleExamQuestions({ count: 20, onlyObjective: true, mix: { mcq: 1, tf: 0, numerical: 0, written: 0 } })
        .filter(function (q) { return q.type === 'mcq'; })
        .map(function (q) { return cloneWithExamMeta(q, 0.75, 'MCQ Sprint (0.75 pt each)'); });
      startExam('Speed MCQ Sprint (15 pts)', 25, mcqOnly.length ? mcqOnly : sampleExamQuestions({ count: 20, onlyObjective: true }));
    });
    var legacyBtn = document.getElementById('start-legacy-exam');
    if (legacyBtn) {
      legacyBtn.addEventListener('click', function () {
        startExam('Legacy 63-Q Final', fullDuration, sampleExamQuestions({ count: Math.min(allQs.length, 63) }));
      });
    }
    document.getElementById('start-custom-exam').addEventListener('click', function () {
      var cnt = Math.max(5, Math.min(allQs.length, parseInt(document.getElementById('ce-count').value, 10) || 20));
      var dur = Math.max(5, Math.min(240, parseInt(document.getElementById('ce-duration').value, 10) || 60));
      var objOnly = document.getElementById('ce-mode').value === 'objective';
      var checked = container.querySelectorAll('[data-ce-mod]:checked');
      var modIds = [];
      for (var i = 0; i < checked.length; i++) modIds.push(checked[i].getAttribute('data-ce-mod'));
      if (!modIds.length) { app().showToast('Select at least one module'); return; }
      startExam('Custom Exam (' + cnt + ' Qs)', dur, sampleExamQuestions({ count: cnt, moduleIds: modIds, onlyObjective: objOnly }));
    });

    var clearBtn = document.getElementById('clear-mock-history');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        app().confirmAction('Clear Mock History?', 'Remove all saved mock exam attempts?', function () {
          app().clearMockHistory();
          renderSetup(container);
        }, 'Clear');
      });
    }
  }

  /* ---- Active Exam Screen ---- */
  function isAnswered(q, sess) {
    var a = sess.answers[q.id];
    if (!a) return false;
    if (typeof a.value === 'string') return a.value.trim().length > 0;
    return a.value !== undefined && a.value !== null;
  }

  function renderActive(container) {
    var qs = session.questions;
    var answeredCount = 0, flaggedCount = 0;
    for (var i = 0; i < qs.length; i++) {
      if (isAnswered(qs[i], session)) answeredCount++;
      if (session.flags[qs[i].id]) flaggedCount++;
    }

    var timerClass = 'exam-timer' + (session.remainingSec <= 180 ? ' is-critical' : (session.remainingSec <= 600 ? ' is-warning' : ''));

    var html =
      '<div class="exam-topbar">' +
        '<div class="exam-timer-wrap">' +
          '<span class="' + timerClass + '" id="exam-timer-display">' + formatClock(session.remainingSec) + '</span>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="exam-pause-btn">' + (session.paused ? 'Resume' : 'Pause') + '</button>' +
          '<span style="font-size:0.82rem;color:var(--text-muted);"><strong>' + app().escapeHtml(session.preset) + '</strong> · ' + answeredCount + '/' + qs.length + ' answered' + (flaggedCount ? ' · ' + flaggedCount + ' flagged' : '') + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          '<button type="button" class="btn btn-sm btn-ghost" id="exam-view-toggle">' + (session.viewMode === 'single' ? 'Show All Questions' : 'Single Question View') + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="exam-abandon-btn">Quit</button>' +
          '<button type="button" class="btn btn-sm btn-primary" id="exam-submit-btn">Submit Exam</button>' +
        '</div>' +
      '</div>';

    if (session.paused) {
      html += '<div class="drill-banner"><strong>Exam Paused.</strong> Take a breather — click <strong>Resume</strong> to continue the timer.</div>';
    }

    html += '<div class="exam-active-layout"><div class="exam-questions-col">';

    if (session.viewMode === 'single') {
      var curQ = qs[session.currentIdx];
      if (curQ.examSection) {
        html += '<div class="exam-part-divider' + (curQ.type === 'numerical' ? ' is-problem' : '') + '"><span>' + app().escapeHtml(curQ.examSection) + '</span><span>' + roundMarks(curQ.marks || 1) + ' pt' + ((curQ.marks || 1) === 1 ? '' : 's') + '</span></div>';
      }
      html += quiz().renderQuestionCard(curQ, session.currentIdx + 1, {
        examMode: true,
        overrideAnswer: session.answers[curQ.id] || null,
        overrideFlagged: !!session.flags[curQ.id]
      });
      html +=
        '<div class="exam-step-nav">' +
          '<button type="button" class="btn" id="exam-prev-btn"' + (session.currentIdx === 0 ? ' disabled' : '') + '>← Previous</button>' +
          '<span style="font-size:0.83rem;color:var(--text-muted);">Question ' + (session.currentIdx + 1) + ' of ' + qs.length + '</span>' +
          (session.currentIdx < qs.length - 1
            ? '<button type="button" class="btn btn-primary" id="exam-next-btn">Next →</button>'
            : '<button type="button" class="btn btn-success" id="exam-finish-btn">Finish &amp; Grade</button>') +
        '</div>';
    } else {
      html += '<div class="questions-list">';
      var lastSec = '';
      for (var k = 0; k < qs.length; k++) {
        if (qs[k].examSection && qs[k].examSection !== lastSec) {
          lastSec = qs[k].examSection;
          html += '<div class="exam-part-divider' + (qs[k].type === 'numerical' ? ' is-problem' : '') + '"><span>' + app().escapeHtml(lastSec) + '</span></div>';
        }
        html += quiz().renderQuestionCard(qs[k], k + 1, {
          examMode: true,
          overrideAnswer: session.answers[qs[k].id] || null,
          overrideFlagged: !!session.flags[qs[k].id]
        });
      }
      html += '</div>';
    }

    html += '</div>';

    // Navigator Palette
    html +=
      '<aside class="exam-nav-panel" aria-label="Question navigator">' +
        '<div class="exam-nav-title">Question Navigator</div>' +
        '<div class="exam-palette">' +
          qs.map(function (q, idx) {
            var cls = 'palette-btn';
            if (isAnswered(q, session)) cls += ' is-answered';
            if (session.flags[q.id]) cls += ' is-flagged';
            if (session.viewMode === 'single' && idx === session.currentIdx) cls += ' is-current';
            return '<button type="button" class="' + cls + '" data-jump-q="' + idx + '">' + (idx + 1) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="exam-legend">' +
          '<span class="exam-legend-item"><span class="legend-dot is-current"></span>Current</span>' +
          '<span class="exam-legend-item"><span class="legend-dot is-answered"></span>Answered</span>' +
          '<span class="exam-legend-item"><span class="legend-dot is-flagged"></span>Flagged</span>' +
          '<span class="exam-legend-item"><span class="legend-dot"></span>Empty</span>' +
        '</div>' +
      '</aside>';

    html += '</div>';

    container.innerHTML = html;
    app().hydrateDiagrams(container);
    app().renderMath(container);

    // Bind active controls
    document.getElementById('exam-pause-btn').addEventListener('click', function () {
      session.paused = !session.paused;
      renderActive(container);
    });
    document.getElementById('exam-view-toggle').addEventListener('click', function () {
      session.viewMode = session.viewMode === 'single' ? 'all' : 'single';
      renderActive(container);
    });
    document.getElementById('exam-abandon-btn').addEventListener('click', function () {
      app().confirmAction('Quit Mock Exam?', 'Your current unsubmitted attempt will be discarded.', function () {
        stopTimer();
        session = null;
        renderSetup(container);
      }, 'Quit Exam');
    });

    function promptSubmit() {
      var unans = qs.length - answeredCount;
      var msg = unans > 0
        ? ('You still have ' + unans + ' unanswered question' + (unans === 1 ? '' : 's') + '. Submit and grade now?')
        : 'All questions answered! Submit and view your score breakdown?';
      app().confirmAction('Submit Mock Exam?', msg, function () { submitExam(false); }, 'Submit & Grade');
    }

    document.getElementById('exam-submit-btn').addEventListener('click', promptSubmit);
    var finBtn = document.getElementById('exam-finish-btn');
    if (finBtn) finBtn.addEventListener('click', promptSubmit);

    var prevBtn = document.getElementById('exam-prev-btn');
    var nextBtn = document.getElementById('exam-next-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { session.currentIdx--; renderActive(container); window.scrollTo(0, 0); });
    if (nextBtn) nextBtn.addEventListener('click', function () { session.currentIdx++; renderActive(container); window.scrollTo(0, 0); });

    // Palette jump
    var pBtns = container.querySelectorAll('[data-jump-q]');
    for (var p = 0; p < pBtns.length; p++) {
      pBtns[p].addEventListener('click', function (ev) {
        var idx = parseInt(ev.currentTarget.getAttribute('data-jump-q'), 10);
        session.currentIdx = idx;
        if (session.viewMode === 'all') {
          var q = session.questions[idx];
          var el = document.getElementById('qcard-' + q.id);
          if (el) app().scrollAndHighlight(el);
        } else {
          renderActive(container);
          window.scrollTo(0, 0);
        }
      });
    }

    // MCQ selection (no grading yet!)
    var mcqBtns = container.querySelectorAll('[data-mcq-idx]');
    for (var m = 0; m < mcqBtns.length; m++) {
      mcqBtns[m].addEventListener('click', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-q-id');
        var idx = parseInt(ev.currentTarget.getAttribute('data-mcq-idx'), 10);
        session.answers[qId] = { value: idx };
        renderActive(container);
      });
    }

    // T/F selection
    var tfBtns = container.querySelectorAll('[data-tf-val]');
    for (var t = 0; t < tfBtns.length; t++) {
      tfBtns[t].addEventListener('click', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-q-id');
        var val = ev.currentTarget.getAttribute('data-tf-val') === 'true';
        session.answers[qId] = { value: val };
        renderActive(container);
      });
    }

    // Written scratchpads (persist live without re-rendering)
    var areas = container.querySelectorAll('[data-written-id]');
    for (var w = 0; w < areas.length; w++) {
      areas[w].addEventListener('input', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-written-id');
        session.answers[qId] = { value: ev.currentTarget.value };
        // Update palette dot color lightly
        var idx = -1;
        for (var k = 0; k < session.questions.length; k++) {
          if (session.questions[k].id === qId) { idx = k; break; }
        }
        if (idx >= 0) {
          var pb = container.querySelector('[data-jump-q="' + idx + '"]');
          if (pb) pb.classList.toggle('is-answered', ev.currentTarget.value.trim().length > 0);
        }
      });
    }

    // Flags
    var flagBtns = container.querySelectorAll('[data-flag-q]');
    for (var f = 0; f < flagBtns.length; f++) {
      flagBtns[f].addEventListener('click', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-flag-q');
        if (session.flags[qId]) delete session.flags[qId];
        else session.flags[qId] = true;
        renderActive(container);
      });
    }
  }

  /* ---- Results & Review Screen ---- */
  function renderResults(container) {
    var scores = computeScores(session);
    var ringCls = 'score-ring ' + (scores.percent >= 75 ? 'is-good' : (scores.percent >= 50 ? 'is-warn' : 'is-low'));

    var html =
      '<div class="page-header">' +
        '<div class="page-eyebrow">Exam Results</div>' +
        '<h1 class="page-title">' + app().escapeHtml(session.preset) + ' — Score Report</h1>' +
        '<p class="page-subtitle">Time used: ' + formatClock(session.elapsedSec) + ' of ' + formatClock(session.durationSec) +
        (scores.manualUngraded > 0 ? ' · <strong>' + scores.manualUngraded + ' written/numerical question(s) awaiting your self-grade below!</strong>' : '') + '</p>' +
      '</div>';

    html +=
      '<section class="score-hero">' +
        '<div class="' + ringCls + '">' +
          '<div class="score-ring-pct">' + scores.percent + '%</div>' +
          '<div class="score-ring-label">Score</div>' +
        '</div>' +
        '<div>' +
          '<h2 style="margin:0 0 6px;font-size:1.35rem;">' + scores.earnedMarks + ' / ' + scores.totalMarks + ' Marks — ' + gradeBand(scores.percent) + '</h2>' +
          '<p style="margin:0 0 14px;color:var(--text-muted);font-size:0.9rem;">Auto-graded (MCQ + T/F): <strong>' + scores.autoEarned + ' / ' + scores.autoTotal + '</strong>' +
          (scores.manualTotal > 0 ? ' · Self-graded written/numerical: <strong>' + scores.manualEarned + ' / ' + scores.manualTotal + '</strong>' : '') + '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="btn btn-primary btn-sm" id="mock-retake-btn">Take Another Mock Exam</button>' +
            '<button type="button" class="btn btn-sm" id="mock-print-btn">Print Score Report</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    // Breakdown Bars
    html += '<div class="breakdown-grid">';
    html +=
      '<section class="card">' +
        '<h3 style="margin:0 0 12px;font-size:1rem;">Breakdown by Module</h3>' +
        '<div class="freq-list">' +
          scores.byModule.map(function (bm) {
            var pct = bm.totalMarks ? Math.round((bm.earnedMarks / bm.totalMarks) * 100) : 0;
            var fillCls = pct >= 75 ? 'level-green' : (pct >= 50 ? 'level-high' : 'level-very-high');
            return '<div>' +
              '<div class="freq-item-head">' +
                '<a class="freq-item-topic" href="#/module/' + app().escapeHtml(bm.moduleId) + '">' + app().escapeHtml(app().getModuleLabel(bm.moduleId)) + ': ' + app().escapeHtml(app().getModuleTitle(bm.moduleId)) + '</a>' +
                '<span class="freq-item-meta">' + roundMarks(bm.earnedMarks) + '/' + roundMarks(bm.totalMarks) + ' (' + pct + '%)</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill ' + fillCls + '" style="width:' + pct + '%;"></div></div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>';

    html +=
      '<section class="card">' +
        '<h3 style="margin:0 0 12px;font-size:1rem;">Breakdown by Question Type</h3>' +
        '<div class="freq-list">' +
          scores.byType.map(function (bt) {
            var pct = bt.totalMarks ? Math.round((bt.earnedMarks / bt.totalMarks) * 100) : 0;
            var fillCls = pct >= 75 ? 'level-green' : (pct >= 50 ? 'level-high' : 'level-very-high');
            return '<div>' +
              '<div class="freq-item-head">' +
                '<span class="freq-item-topic">' + app().escapeHtml(quiz().formatTypeLabel(bt.type)) + '</span>' +
                '<span class="freq-item-meta">' + bt.count + ' Qs · ' + roundMarks(bt.earnedMarks) + '/' + roundMarks(bt.totalMarks) + ' (' + pct + '%)</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill ' + fillCls + '" style="width:' + pct + '%;"></div></div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>';
    html += '</div>';

    // Filter Review
    var rf = session.reviewFilter || 'all';
    html +=
      '<div class="tabs-bar">' +
        '<button type="button" class="tab-btn' + (rf === 'all' ? ' is-active' : '') + '" data-rv-filter="all">All (' + session.questions.length + ')</button>' +
        '<button type="button" class="tab-btn' + (rf === 'wrong' ? ' is-active' : '') + '" data-rv-filter="wrong">Incorrect / Missed</button>' +
        '<button type="button" class="tab-btn' + (rf === 'ungraded' ? ' is-active' : '') + '" data-rv-filter="ungraded">Needs Self-Grade (' + scores.manualUngraded + ')</button>' +
        '<button type="button" class="tab-btn' + (rf === 'flagged' ? ' is-active' : '') + '" data-rv-filter="flagged">Flagged</button>' +
      '</div>';

    html += '<div class="questions-list">';
    var shown = 0;
    var lastRevSec = '';
    for (var i = 0; i < session.questions.length; i++) {
      var q = session.questions[i];
      var ans = session.answers[q.id];
      var isObj = quiz().isAutoGraded(q);
      var sg = session.selfGrades[q.id];
      var objRight = isObj && ans && ((q.type === 'mcq' && ans.value === q.answerIndex) || (q.type === 'tf' && ans.value === q.answerBool));

      if (rf === 'wrong' && ((isObj && objRight) || (!isObj && sg === 'full'))) continue;
      if (rf === 'ungraded' && (isObj || sg)) continue;
      if (rf === 'flagged' && !session.flags[q.id]) continue;
      shown++;
      if (q.examSection && q.examSection !== lastRevSec) {
        lastRevSec = q.examSection;
        html += '<div class="exam-part-divider' + (q.type === 'numerical' ? ' is-problem' : '') + '"><span>' + app().escapeHtml(lastRevSec) + '</span></div>';
      }

      var statusRecord = null;
      if (isObj) {
        statusRecord = { value: ans ? ans.value : null, correct: objRight, status: objRight ? 'correct' : 'wrong' };
      } else if (sg) {
        statusRecord = { value: sg, correct: sg === 'full', status: sg === 'full' ? 'correct' : (sg === 'half' ? 'partial' : 'wrong') };
      }

      var cardHtml = quiz().renderQuestionCard(q, i + 1, {
        forceReveal: true,
        reviewMode: true,
        overrideAnswer: statusRecord,
        overrideFlagged: !!session.flags[q.id]
      });

      // Inject student scratchpad & mock self-grade toolbar for written questions
      var extras = '';
      if (!isObj) {
        var draftText = (ans && typeof ans.value === 'string') ? ans.value : '';
        extras =
          '<div class="card" style="margin-top:-6px;margin-bottom:8px;border-top-left-radius:0;border-top-right-radius:0;background:var(--surface-alt);padding:12px 16px;">' +
            (draftText ? '<div style="font-size:0.83rem;margin-bottom:10px;"><strong>Your Response:</strong><div style="white-space:pre-wrap;margin-top:4px;color:var(--text-secondary);">' + app().escapeHtml(draftText) + '</div></div>' : '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;"><em>No written response entered during the exam.</em></div>') +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
              '<span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);margin-right:4px;">Grade yourself (' + (q.marks || 1) + ' marks):</span>' +
              '<button type="button" class="grade-btn' + (sg === 'full' ? ' is-active-correct' : '') + '" data-mock-grade="' + app().escapeHtml(q.id) + '" data-mg-val="full">Full Credit (' + (q.marks || 1) + ')</button>' +
              '<button type="button" class="grade-btn' + (sg === 'half' ? ' is-active-partial' : '') + '" data-mock-grade="' + app().escapeHtml(q.id) + '" data-mg-val="half">Half Credit (' + ((q.marks || 1) * 0.5) + ')</button>' +
              '<button type="button" class="grade-btn' + (sg === 'zero' ? ' is-active-wrong' : '') + '" data-mock-grade="' + app().escapeHtml(q.id) + '" data-mg-val="zero">0 Marks</button>' +
            '</div>' +
          '</div>';
      }

      html += cardHtml + extras;
    }

    if (shown === 0) {
      html += '<div class="empty-state"><h3>Nothing in this review filter!</h3></div>';
    }
    html += '</div>';

    container.innerHTML = html;
    app().hydrateDiagrams(container);
    app().renderMath(container);

    document.getElementById('mock-retake-btn').addEventListener('click', function () {
      session = null;
      renderSetup(container);
      window.scrollTo(0, 0);
    });
    document.getElementById('mock-print-btn').addEventListener('click', function () { window.print(); });

    var rvBtns = container.querySelectorAll('[data-rv-filter]');
    for (var r = 0; r < rvBtns.length; r++) {
      rvBtns[r].addEventListener('click', function (ev) {
        session.reviewFilter = ev.currentTarget.getAttribute('data-rv-filter');
        renderResults(container);
      });
    }

    var flagBtns = container.querySelectorAll('[data-flag-q]');
    for (var fb = 0; fb < flagBtns.length; fb++) {
      flagBtns[fb].addEventListener('click', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-flag-q');
        if (session.flags[qId]) delete session.flags[qId];
        else session.flags[qId] = true;
        renderResults(container);
      });
    }

    var mgBtns = container.querySelectorAll('[data-mock-grade]');
    for (var g = 0; g < mgBtns.length; g++) {
      mgBtns[g].addEventListener('click', function (ev) {
        var qId = ev.currentTarget.getAttribute('data-mock-grade');
        var val = ev.currentTarget.getAttribute('data-mg-val');
        session.selfGrades[qId] = val;
        // Also persist to global quiz progress
        var st = val === 'full' ? 'correct' : (val === 'half' ? 'partial' : 'wrong');
        app().setQuizAnswer(qId, { value: st, correct: st === 'correct', status: st, updatedAt: Date.now() });
        updateHistoryEntry(session);
        renderResults(container);
      });
    }
  }

  function render(container) {
    activeContainer = container;
    renderCurrent();
  }

  window.CSD441MockExam = {
    render: render
  };
})();
