window.CSD441_DATA.finalFocus = {
  title: "Final Exam Focus: Fading, Path Loss & Doppler Shift",
  subtitle: "Official 50-point blueprint cram guide built from the professor's announcement and New Test Bank (WN_Student_Practice_Questions.PDF — 155 Qs, 58 top-priority items, 11 worked problems).",
  examFormat: {
    summary: "Official CSD441 Final Format: 40 MCQs (30 pts = 0.75 pt each) + Problem 1 (5 pts) + Problem 2 (15 pts) = 50 points total (120 minutes). Both written problems cover the effects of Fading, Path Loss, and Doppler Shift. Recommended time budget: 55 min MCQs · 15 min Problem 1 · 35 min Problem 2 · 15 min double-check.",
    parts: [
      {
        label: "Part A: 40 MCQs",
        marks: 30,
        perItem: "0.75 pt each",
        desc: "Broad syllabus coverage — New Test Bank puts 97% in Mod 3–8 and 67% in Mod 5–8 (57 direct overlaps with past finals & TB!). Target: 55 min."
      },
      {
        label: "Part B: Problem 1",
        marks: 5,
        perItem: "Focused Numerical",
        desc: "Single-concept calculation on 2-Ray Path Loss, Friis FSPL, dB Power Budget, or Doppler Shift (km/h & angles). Target: 15 min."
      },
      {
        label: "Part C: Problem 2",
        marks: 15,
        perItem: "Multi-Part Numerical / Proof",
        desc: "Comprehensive problem uniting PDP delay spread, coherence bandwidth/time, fading classification, CP/OFDM, path loss + link budget, Doppler proof, or 1×2 SIMO MRC. Target: 35 min."
      },
      {
        label: "Final Review & Check",
        marks: 50,
        perItem: "Total · 120 min",
        desc: "Reserve 15 min to audit units (m vs km, Hz vs GHz, km/h → m/s, dB vs linear), signs, calculator degrees mode, and unanswered MCQs."
      }
    ]
  },
  priorityTopics: [
    {
      id: "ff-pillar-pathloss",
      badge: "13 New-TB Top Qs · Mod 5",
      moduleId: "mod-5",
      title: "1. Path Loss, Friis, 2-Ray & Link Budget",
      summary: "Why radio waves lose strength with distance and how engineers guarantee received power stays above receiver sensitivity. Think of shouting across an open field (d⁻²) versus across flat pavement with a cancelling ground bounce (d⁻⁴).",
      keyPoints: [
        String.raw`<strong>Friis' Free-Space Law:</strong> \(P_r \propto d^{-2}\) (\(-20\text{ dB/decade}\)); \(\text{FSPL} = 20\log_{10} d_{\text{m}} + 20\log_{10} f_{\text{Hz}} - 147.55\).`,
        String.raw`<strong>2-Ray Ground Reflection:</strong> Far-field \(P_r \propto d^{-4}\) (\(-40\text{ dB/decade}\)); \(\text{PL} = 40\log_{10} d - 10\log_{10}(G_t G_r) - 20\log_{10}(h_t h_r)\) — <em>independent of \(f\)!</em>`,
        String.raw`<strong>Link Budget &amp; Sensitivity:</strong> \(P_r = P_t + G_t + G_r - L_{\text{sys}} - P_L \ge S_{\min}\); Bluetooth sensitivity \(-70\) to \(-82\text{ dBm}\) (more negative = better!).`,
        String.raw`<strong>Shadowing:</strong> Large-scale obstacle loss modeled as <strong>Log-Normal</strong> (Gaussian in dB) — NOT Poisson or Rayleigh!`,
        String.raw`<strong>New-TB Prime Matches:</strong> <code>ntb-148</code> (dB budget), <code>ntb-149</code> (2-Ray PL). <a href="#/module/mod-5">Open Mod 5 →</a>`
      ]
    },
    {
      id: "ff-pillar-fading",
      badge: "38 New-TB Top Qs · Mod 6 & 7",
      moduleId: "mod-6",
      title: "2. Fading, Delay Spread, ISI & Mitigation",
      summary: "Multiple delayed echoes arrive in step (boost!) or out of step (dead spot!), creating dips over centimeters, smeared symbols (ISI), and notches across frequency. Compare the channel's echo spread against your signal's size.",
      keyPoints: [
        String.raw`<strong>PDP Math (linear powers!):</strong> \(\bar{\tau} = \sum P_i\tau_i / \sum P_i\); \(\sigma_\tau = \sqrt{\overline{\tau^2} - \bar{\tau}^2}\).`,
        String.raw`<strong>Coherence Bandwidth:</strong> \(B_c \approx 1/(5\sigma_\tau)\) (approx.) vs. \(1/(50\sigma_\tau)\) (conservative, 10× stricter!).`,
        String.raw`<strong>Flat vs. Selective:</strong> Flat if \(B_s \lt B_c\) (\(T_s \gg 10\sigma_\tau\)); Frequency-Selective if \(B_s \gt B_c\) (\(T_s \ll 10\sigma_\tau\)).`,
        String.raw`<strong>ISI &amp; Cyclic Prefix:</strong> Delay spread \(\ge T_s\) causes ISI. Copy the <em>tail of a symbol to its own front</em> (\(T_{\text{cp}} \ge \tau_{\max}\)).`,
        String.raw`<strong>Diversity Mitigation:</strong> Outage \(P_{\text{fail}} = p^L\); Space \(d \ge \lambda/2\); Freq \(\Delta f \gt B_c\); 1×2 SIMO MRC \(\text{SNR} = P(\lvert h_1\rvert^2+\lvert h_2\rvert^2)/\sigma_n^2\). <a href="#/questions/priority">Drill Top Qs →</a>`
      ]
    },
    {
      id: "ff-pillar-doppler",
      badge: "7 New-TB Top Qs · Mod 6",
      moduleId: "mod-6",
      title: "3. Doppler Shift, Coherence Time & Fast/Slow Fading",
      summary: "Motion compresses wavefronts when approaching (higher pitch/frequency) and stretches them when receding (lower frequency). Faster motion spreads frequencies wider, shrinks coherence time, and turns slow fading into fast fading.",
      keyPoints: [
        String.raw`<strong>Core Formula:</strong> \(f_d = \frac{v}{c}f_c\cos\theta = \frac{v}{\lambda}\cos\theta\) (convert \(\text{km/h} \div 3.6 \to \text{m/s}\) first!).`,
        String.raw`<strong>3 Zero-Shift Cases:</strong> \(v=0\), same speed &amp; direction, or perpendicular motion (\(\theta = 90^\circ\)).`,
        String.raw`<strong>10-Mark Proof (Slide 38 Fix!):</strong> Draw \(\Delta L = v\Delta t\cos\theta_i\) on the <strong>adjacent leg</strong> along the incoming ray, NOT the opposite leg!`,
        String.raw`<strong>Coherence Time:</strong> \(T_c \approx 1/f_d\) (course slide!) or \(0.423/f_m\) (Rappaport). Higher speed \(\Rightarrow\) smaller \(T_c\).`,
        String.raw`<strong>Slow vs. Fast:</strong> Slow if \(T_c \ge T_s\); Fast if \(T_c \lt T_s\). <strong>New-TB Match:</strong> <code>ntb-151</code> (108 km/h). <a href="#/questions/new-tb">Drill New TB →</a>`
      ]
    }
  ],
  sections: [
    {
      id: "ff-sec-master-strategy",
      title: "Exam Strategy & New Test Bank Signal",
      slideRefs: "WN_Student_Practice_Questions.PDF (155 Qs) · Final 24–25 & 25–26",
      content: String.raw`
        <p>The professor's new 14-page practice bank (<strong>144 MCQs + 11 worked problems = 155 items</strong>, MD5 <code>4f4b3028…</code>) strongly confirms where your study hours deliver the highest marks:</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Module Scope</th>
              <th>New Test Bank Items</th>
              <th>Share of 155</th>
              <th>Priority Role on Final</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mod 5–6</strong> (Channel, Noise, Path Loss, Fading, Doppler)</td>
              <td><strong>52</strong> (25 + 27)</td>
              <td><strong>33.5%</strong></td>
              <td>Core of <strong>Problem 1 (5 pts)</strong>, <strong>Problem 2 (15 pts)</strong> &amp; heaviest MCQ share</td>
            </tr>
            <tr>
              <td><strong>Mod 7–8</strong> (Diversity/MRC, MIMO, Alamouti, OFDM, Wi-Fi)</td>
              <td><strong>52</strong> (26 + 26)</td>
              <td><strong>33.5%</strong></td>
              <td>High-yield MCQs + possible SIMO MRC / OFDM part inside Problem 2</td>
            </tr>
            <tr>
              <td><strong>Mod 3–4</strong> (dB, Capacity, Access, Antennas)</td>
              <td><strong>47</strong> (22 + 25)</td>
              <td><strong>30.3%</strong></td>
              <td>Essential MCQs + dB link budget / Nyquist-Shannon / antenna size</td>
            </tr>
            <tr>
              <td><strong>Mod 1–2</strong> (Intro, Signals, Cellular/Queueing)</td>
              <td><strong>4</strong> (0 + 4)</td>
              <td><strong>2.6%</strong></td>
              <td>Light New-TB representation; review quick formulas just in case</td>
            </tr>
          </tbody>
        </table>
        <div class="callout callout-high-yield"><strong>57 Direct Repeats Flagged!</strong> Over a third of the New Test Bank directly echoes past finals and testbanks (e.g., <code>200 W / 40 W = 83.3%</code> efficiency, <code>20 dBm = 0.1 W</code>, <code>30 dB = 1000</code>, <code>λ(2.4 GHz) = 12.5 cm</code>, <code>τ̄ = 1.5625 μs</code>, <code>1/(5σ)</code> vs <code>1/(50σ)</code>, <code>Δf = 1/T</code>, <code>p^L</code>, 2-Ray model, and Doppler!). Drill <a href="#/questions/new-tb">all 155 New Test Bank Qs</a> first!</div>
      `
    },
    {
      id: "ff-sec-pathloss",
      title: "Pillar 1 Crash Guide: Path Loss, Friis, 2-Ray & Link Budget",
      slideRefs: "Lec 5, Slides 48–72 · NTB Prob 4 & 5 · Final 25–26 Q2.1",
      content: String.raw`
        <p>Start every path-loss problem by identifying <strong>which model applies</strong>: open free space (<strong>Friis</strong>, \(d^{-2}\)) vs. flat outdoor ground reflection (<strong>2-Ray</strong>, \(d^{-4}\)). Check antenna gains (\(G_T=G_R=1 \Leftrightarrow 0\text{ dBi}\)), convert powers to matching units (\(\text{W}\), \(\text{mW}\), or \(\text{dBm}\)), and verify distance units (\(\text{m}\) vs \(\text{km}\)).</p>
        <div class="diagram-slot" data-diagram="friis-fspl-curve"></div>
        <div class="diagram-slot" data-diagram="two-ray-ground-model"></div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Friis' Free-Space Model</th>
              <th>2-Ray Ground Reflection Model</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Physical Paths</strong></td>
              <td>Direct LoS only (no reflections)</td>
              <td>Direct LoS + ground-reflected ray (180° phase flip)</td>
            </tr>
            <tr>
              <td><strong>Distance Decay</strong></td>
              <td>\(P_r \propto d^{-2}\) (<strong>\(-20\text{ dB/decade}\)</strong>)</td>
              <td>Oscillates for \(d \lt d_c\); \(P_r \propto d^{-4}\) (<strong>\(-40\text{ dB/decade}\)</strong>) for \(d \gt d_c\)</td>
            </tr>
            <tr>
              <td><strong>Critical Distance \(d_c\)</strong></td>
              <td>Far field only</td>
              <td>\(d_c \approx \dfrac{4 h_t h_r}{\lambda}\) (crossover vs FSPL at \(\pi d_c\))</td>
            </tr>
            <tr>
              <td><strong>Depends on \(f\)?</strong></td>
              <td><strong>YES</strong> — \(+20\log_{10}(f)\)</td>
              <td><strong>NO</strong> — \(f\) cancels out completely in far field!</td>
            </tr>
            <tr>
              <td><strong>Depends on \(h_t, h_r\)?</strong></td>
              <td>No</td>
              <td><strong>YES</strong> — \(-20\log_{10}(h_t h_r)\) (\(+6\text{ dB}\) per height doubling)</td>
            </tr>
            <tr>
              <td><strong>Exam dB Equation</strong></td>
              <td>\(20\log_{10} d_{\text{m}} + 20\log_{10} f_{\text{Hz}} - 147.55\)</td>
              <td>\(40\log_{10} d - 10\log_{10}(G_t G_r) - 20\log_{10}(h_t h_r)\)</td>
            </tr>
          </tbody>
        </table>
        <div class="diagram-slot" data-diagram="link-budget-margin"></div>
        <div class="callout callout-tip"><strong>Fast Mental Checks for MCQs:</strong> Doubling distance in free space costs <strong>\(6\text{ dB}\)</strong>; 10× distance costs <strong>\(20\text{ dB}\)</strong>. In 2-Ray far field, doubling distance costs <strong>\(12\text{ dB}\)</strong>; 10× distance costs <strong>\(40\text{ dB}\)</strong>! And \(1\text{ W} = 0\text{ dBW} = 30\text{ dBm}\); \(2\text{ W} = 33\text{ dBm}\); \(100\text{ mW} = 20\text{ dBm}\); \(1\text{ mW} = 0\text{ dBm}\).</div>
      `
    },
    {
      id: "ff-sec-fading-isi",
      title: "Pillar 2 Crash Guide: Fading Taxonomy, Delay Spread, PDP & ISI",
      slideRefs: "Lec 6, Slides 6–31, 42–44 · NTB Prob 6 & 8",
      content: String.raw`
        <p>Memorize the <strong>Master Fading Classification Tree</strong> — it unlocks nearly half of all fading MCQs instantly:</p>
        <div class="diagram-slot" data-diagram="fading-classification-tree"></div>
        <div class="diagram-slot" data-diagram="los-vs-multipath-response"></div>
        <p><strong>Time ↔ Frequency Duality:</strong> A single LoS impulse has a flat \(|H(f)|\). Multipath delays stretch \(h(\tau)\) across time, causing deep notches in \(|H(f)|\). Larger RMS delay spread (\(\sigma_\tau\)) shrinks coherence bandwidth (\(B_c\)).</p>
        <div class="diagram-slot" data-diagram="pdp-delay-spread"></div>
        <div class="diagram-slot" data-diagram="isi-cyclic-prefix"></div>
        <div class="diagram-slot" data-diagram="flat-vs-selective-fading"></div>
        <h4>Side-by-Side Decision Matrix: All 4 Small-Scale Regimes &amp; Large-Scale Fading</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Regime / Type</th>
              <th>Rule of Thumb</th>
              <th>Physical Effect</th>
              <th>Primary Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Flat Fading</strong></td>
              <td>\(B_s \lt B_c\) &amp; \(T_s \gg 10\sigma_\tau\)</td>
              <td>Whole signal fades up/down uniformly; no spectral distortion</td>
              <td>Diversity, power control, ECC + interleaving</td>
            </tr>
            <tr>
              <td><strong>Frequency-Selective</strong></td>
              <td>\(B_s \gt B_c\) &amp; \(T_s \ll 10\sigma_\tau\)</td>
              <td>Notches distort \(Y(f)\); delayed echoes cause <strong>ISI</strong></td>
              <td>OFDM + Cyclic Prefix, Equalizer, Rake</td>
            </tr>
            <tr>
              <td><strong>Slow Fading</strong></td>
              <td>\(T_c \ge T_s\) (\(B_d \lt B_s\))</td>
              <td>Channel constant over a full symbol</td>
              <td>Pilot estimation &amp; tracking</td>
            </tr>
            <tr>
              <td><strong>Fast Fading</strong></td>
              <td>\(T_c \lt T_s\) (\(B_d \gt B_s\))</td>
              <td>Channel changes <em>inside</em> one symbol duration</td>
              <td>Shorter \(T_s\), robust coding, time diversity</td>
            </tr>
            <tr>
              <td><strong>Shadowing</strong> (Large-Scale)</td>
              <td>100s–1000s of meters</td>
              <td>Slow obstacle undulation around mean path loss; <strong>Log-Normal</strong></td>
              <td>Fade margin, macro-diversity, higher antennas</td>
            </tr>
          </tbody>
        </table>
        <div class="diagram-slot" data-diagram="shadowing-pathloss-curve"></div>
      `
    },
    {
      id: "ff-sec-doppler-diversity",
      title: "Pillar 3 Crash Guide: Doppler Proof, Interference & SIMO MRC",
      slideRefs: "Lec 6, Slides 34–41 · Lec 7, Slides 5–49 · NTB Prob 7 & 9",
      content: String.raw`
        <p>Whenever a problem asks you to <strong>derive Doppler shift</strong>, draw the <em>corrected</em> right triangle below with \(\Delta L = v\Delta t\cos\theta_i\) on the <strong>adjacent leg</strong> (fixing Lecture 6 Slide 38's diagram error!):</p>
        <div class="diagram-slot" data-diagram="doppler-geometry-proof"></div>
        <p><strong>4-Line Proof Skeleton (Full Marks):</strong> (1) Distance moved \(d = v\Delta t\); projection along incoming ray \(\Delta L = v\Delta t\cos\theta_i\). (2) Phase shift \(\Delta\varphi = \frac{2\pi\Delta L}{\lambda} = \frac{2\pi v\Delta t\cos\theta_i}{\lambda}\). (3) Frequency shift \(f_{D_i} = \frac{1}{2\pi}\lim_{\Delta t\to 0}\frac{\Delta\varphi}{\Delta t} = \frac{v}{\lambda}\cos\theta_i\). (4) Substitute \(\lambda = c/f_c \Rightarrow f_{D_i} = \frac{v}{c}f_c\cos\theta_i\).</p>
        <div class="diagram-slot" data-diagram="phase-interference-waves"></div>
        <p><strong>Note on Rayleigh vs. Rician vs. Log-Normal:</strong> In wireless exams, remember all three distributions: <strong>Rayleigh</strong> = small-scale multipath with <em>no</em> LoS (NLOS); <strong>Rician</strong> = small-scale multipath <em>with</em> a dominant LoS path; <strong>Log-Normal</strong> = large-scale <strong>shadowing</strong> (dB offset is Gaussian).</p>
        <p><strong>How Receivers Defeat Fading (Problem 2 Wildcard — NTB Prob 9!):</strong> Pairing multiple independent antennas (\(d \ge \lambda/2\)) drops outage probability from \(p\) to \(p^L\). <strong>Maximal Ratio Combining (MRC)</strong> weights each branch by its conjugate \(w_i = h_i^*\), aligning all phases constructively and summing SNRs:</p>
        <div class="diagram-slot" data-diagram="simo-mrc-architecture"></div>
      `
    }
  ],
  formulas: [
    {
      name: "Friis' Free-Space Law (Linear & dB)",
      latex: String.raw`P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = P_T G_T G_R \left(\frac{c}{4\pi f d}\right)^2`,
      latexDb: String.raw`\text{FSPL (dB)} = 20\log_{10}(d_{\text{m}}) + 20\log_{10}(f_{\text{Hz}}) - 147.55`,
      variables: [
        { symbol: String.raw`\lambda`, desc: "Wavelength = c / f (c = 3×10⁸ m/s)", unit: "m" },
        { symbol: "d", desc: "Tx–Rx separation (use m with −147.55!)", unit: "m" }
      ],
      notes: "Use 4πd (NEVER 2πd!). For km and MHz, constant becomes +32.44 dB. Unit gain = 1 = 0 dBi."
    },
    {
      name: "2-Ray Ground Reflection Path Loss (Far-Field)",
      latex: String.raw`\text{PL (dB)} = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t h_r)`,
      variables: [
        { symbol: "d", desc: "Horizontal distance (valid for d > dc = 4ht·hr/λ)", unit: "m" },
        { symbol: "h_t, h_r", desc: "Tx and Rx antenna heights", unit: "m" }
      ],
      notes: "d⁻⁴ decay (−40 dB/dec). Carrier frequency f cancels out! Exact FSPL=2-Ray crossover: dx = π·dc."
    },
    {
      name: "Link Budget, Sensitivity & Maximum Range",
      latex: String.raw`P_r = P_t + G_t + G_r - L_{\text{sys}} - P_L \ge S_{\min}, \qquad d_{\max} = \frac{c}{4\pi f}\sqrt{\frac{P_t G_t G_r}{S_{\min}}}`,
      variables: [
        { symbol: "S_{\min}", desc: "Receiver sensitivity (min decodable RSSI)", unit: "W or dBm" },
        { symbol: "M", desc: "Fade margin = Pr(dBm) − S_min(dBm)", unit: "dB" }
      ],
      notes: "Convert dBm → mW via 10^(dBm/10) before square root! With margin M, replace S_min with S_min + M (dBm)."
    },
    {
      name: "PDP: Mean Excess Delay & RMS Delay Spread",
      latex: String.raw`\bar{\tau} = \frac{\sum P_i \tau_i}{\sum P_i}, \qquad \sigma_\tau = \sqrt{\frac{\sum P_i(\tau_i - \bar{\tau})^2}{\sum P_i}} = \sqrt{\overline{\tau^2} - \bar{\tau}^2}`,
      variables: [
        { symbol: "P_i", desc: "Tap power — ALWAYS LINEAR (mW/W)!", unit: "mW" },
        { symbol: String.raw`\tau_i`, desc: "Excess delay relative to first arrival", unit: "μs" }
      ],
      notes: "Shifting all delays by a constant changes τ̄ by that constant but leaves σ_τ completely unchanged!"
    },
    {
      name: "Coherence Bandwidth (Approx. & Conservative)",
      latex: String.raw`B_c \approx \frac{1}{5\,\sigma_\tau} \;\; (\text{approx.}), \qquad B_c \approx \frac{1}{50\,\sigma_\tau} \;\; (\text{conservative})`,
      variables: [
        { symbol: String.raw`\sigma_\tau`, desc: "RMS delay spread (also written τ_rms)", unit: "s" }
      ],
      notes: "Always show BOTH on numerical exams unless the prompt specifies one. Conservative is 10× smaller!"
    },
    {
      name: "Flat / Selective & Slow / Fast Fading Rules",
      latex: String.raw`\text{Flat: } B_s \lt B_c,\; T_s \gg 10\sigma_\tau \quad|\quad \text{Slow: } T_c \ge T_s \quad|\quad \text{No ISI: } \tau_{\text{rms}} \ll T_s`,
      variables: [
        { symbol: "B_s, T_s", desc: "Signal bandwidth and symbol duration", unit: "Hz, s" },
        { symbol: "B_c, T_c", desc: "Coherence bandwidth and coherence time", unit: "Hz, s" }
      ],
      notes: "Reversing inequality gives Frequency-Selective (Bs > Bc, Ts ≪ 10στ), Fast (Tc < Ts), Severe ISI (τrms ≥ Ts)."
    },
    {
      name: "Doppler Shift & Coherence Time",
      latex: String.raw`f_d = \frac{v}{c}f_c\cos(\theta) = \frac{v}{\lambda}\cos(\theta), \qquad T_c \approx \frac{1}{f_d} \;\; \left(\text{Rappaport: } \frac{0.423}{f_m}\right)`,
      variables: [
        { symbol: "v", desc: "Relative speed (km/h ÷ 3.6 = m/s!)", unit: "m/s" },
        { symbol: String.raw`\theta`, desc: "Angle between velocity and incoming ray", unit: "deg" }
      ],
      notes: "Max +f_d at 0°, zero at 90°, max −f_d at 180°. Always state Tc ≈ 1/fd first in this course!"
    },
    {
      name: "Cyclic Prefix, Phase Difference & SIMO MRC",
      latex: String.raw`T_{\text{cp}} \ge \tau_{\max}, \quad \Delta\phi = \frac{2\pi\Delta L}{\lambda}, \quad \text{SNR}_{\text{MRC}} = \frac{P\sum\lvert h_i\rvert^2}{\sigma_n^2}, \quad P_{\text{fail}} = p^L`,
      variables: [
        { symbol: String.raw`\eta_{\text{CP}}`, desc: "CP efficiency = T_FFT / (T_FFT + T_cp)", unit: "ratio" },
        { symbol: "L", desc: "Number of independent diversity branches", unit: "branches" }
      ],
      notes: "MRC weights wi = hi*. Constructive: Δφ = 2kπ; Destructive: Δφ = (2k+1)π. Min spatial spacing d ≥ λ/2."
    }
  ],
  problemBlueprints: [
    {
      id: "ff-pb-1a",
      label: "Problem 1 Candidate A",
      marks: 5,
      type: "numerical",
      moduleId: "mod-5",
      topic: "Path Loss (2-Ray Ground Reflection)",
      source: "NTB Prob 5 (ntb-149)",
      title: "2-Ray Ground Reflection Path Loss & Received Power",
      problem: String.raw`A base station antenna is \(h_t = 20\text{ m}\) high and a mobile antenna is \(h_r = 1.5\text{ m}\) high. The horizontal distance is \(d = 1\text{ km}\), the transmit power is \(P_t = 40\text{ dBm}\), and both antennas have unit gains (\(G_t = G_r = 1\)). Using the 2-ray far-field model \(\text{PL (dB)} = 40\log_{10}(d) - 20\log_{10}(h_t h_r)\), find: <strong>(a)</strong> the path loss in dB, and <strong>(b)</strong> the received power in dBm and mW. <em>(Bonus check: verify \(d \gt d_c\) at \(f = 900\text{ MHz}\).)</em>`,
      steps: [
        String.raw`<strong>Convert units &amp; product of heights:</strong> \(d = 1\text{ km} = 1000\text{ m}\); \(h_t h_r = 20 \times 1.5 = 30\text{ m}^2\). (Sanity check at \(900\text{ MHz}\): \(\lambda = 0.3333\text{ m}\), \(d_c = \frac{4(20)(1.5)}{0.3333} = 360\text{ m} \lt 1000\text{ m}\) ✓.)`,
        String.raw`<strong>(a) 2-Ray Path Loss:</strong> $$\text{PL (dB)} = 40\log_{10}(1000) - 20\log_{10}(30) = 40(3) - 20(1.4771) = 120 - 29.54 = \mathbf{90.46\text{ dB}}$$`,
        String.raw`<strong>(b) Received Power (dBm):</strong> \(P_r(\text{dBm}) = P_t - \text{PL} = 40 - 90.46 = \mathbf{-50.46\text{ dBm}}\).`,
        String.raw`<strong>Convert to linear power (mW):</strong> \(P_r(\text{mW}) = 10^{-50.46/10} = \mathbf{9.00 \times 10^{-6}\text{ mW}}\) (\(9.00\text{ nW}\)).`
      ],
      answer: String.raw`(a) \(\text{PL} = 90.46\text{ dB}\); (b) \(P_r = -50.46\text{ dBm} = 9.00 \times 10^{-6}\text{ mW}\) (\(9.0\text{ nW}\)).`,
      rubric: [
        "1 pt — Converting d = 1 km to 1000 m and computing ht·hr = 30 m².",
        "2 pts — Correct 2-Ray PL formula & arithmetic (90.46 dB).",
        "1 pt — Received power in dBm (−50.46 dBm).",
        "1 pt — Linear conversion to mW (9.00×10⁻⁶ mW)."
      ]
    },
    {
      id: "ff-pb-1b",
      label: "Problem 1 Candidate B",
      marks: 5,
      type: "numerical",
      moduleId: "mod-6",
      topic: "Doppler Shift (km/h & Angles)",
      source: "NTB Prob 7 (ntb-151)",
      title: "Doppler Shift for Moving Vehicle at Multiple Angles",
      problem: String.raw`A car moves at \(108\text{ km/h}\) and a base station transmits at \(f_c = 1.8\text{ GHz}\) (\(c = 3\times 10^8\text{ m/s}\)). Find: <strong>(a)</strong> the speed in \(\text{m/s}\), <strong>(b)</strong> the maximum Doppler shift \(f_{d,\max}\), and <strong>(c)</strong> the Doppler shift at \(\theta = 60^\circ,\; 90^\circ,\) and \(120^\circ\).`,
      steps: [
        String.raw`<strong>(a) Convert km/h to m/s:</strong> \(v = \dfrac{108}{3.6} = \mathbf{30\text{ m/s}}\).`,
        String.raw`<strong>(b) Maximum Doppler shift (\(\theta = 0^\circ\)):</strong> $$f_{d,\max} = \frac{v}{c}f_c = \frac{30}{3\times 10^8}\times (1.8\times 10^9) = \mathbf{180\text{ Hz}}$$`,
        String.raw`<strong>(c) Doppler shifts at each angle (\(f_d = f_{d,\max}\cos\theta\)):</strong><br>
          • \(\theta = 60^\circ\): \(180\cos 60^\circ = 180(0.5) = \mathbf{+90\text{ Hz}}\) (approaching, frequency increases)<br>
          • \(\theta = 90^\circ\): \(180\cos 90^\circ = \mathbf{0\text{ Hz}}\) (perpendicular, zero shift)<br>
          • \(\theta = 120^\circ\): \(180\cos 120^\circ = 180(-0.5) = \mathbf{-90\text{ Hz}}\) (receding, frequency decreases)`
      ],
      answer: String.raw`(a) \(30\text{ m/s}\); (b) \(f_{d,\max} = 180\text{ Hz}\); (c) \(+90\text{ Hz},\; 0\text{ Hz},\; -90\text{ Hz}\).`,
      rubric: [
        "1 pt — Speed conversion 108 / 3.6 = 30 m/s.",
        "1.5 pts — Maximum Doppler shift 180 Hz.",
        "2.5 pts — Signed shifts at 60° (+90 Hz), 90° (0 Hz), and 120° (−90 Hz) with interpretation."
      ]
    },
    {
      id: "ff-pb-1c",
      label: "Problem 1 Candidate C",
      marks: 5,
      type: "numerical",
      moduleId: "mod-5",
      topic: "Path Loss & dB Power Budget",
      source: "NTB Prob 4 (ntb-148)",
      title: "Cascaded dB Link Power Budget",
      problem: String.raw`A transmitter sends \(2\text{ W}\). The signal passes through an amplifier with gain \(G_{\text{amp}} = 10\text{ dB}\), a cable with loss \(L_{\text{cable}} = 3\text{ dB}\), and a wireless path with loss \(L_{\text{path}} = 90\text{ dB}\). Find: <strong>(a)</strong> the transmit power in \(\text{dBm}\), <strong>(b)</strong> the received power in \(\text{dBm}\), and <strong>(c)</strong> the received power in \(\text{mW}\).`,
      steps: [
        String.raw`<strong>(a) Convert \(2\text{ W}\) to dBm:</strong> \(P_t = 2\text{ W} = 2000\text{ mW}\). Thus \(P_t(\text{dBm}) = 10\log_{10}(2000) = \mathbf{33.01\text{ dBm}}\) (\(\approx 33\text{ dBm}\)). <em>(Shortcut: \(1\text{ W}=30\text{ dBm}\), \(\times 2 \Rightarrow +3\text{ dB} = 33\text{ dBm}\).)</em>`,
        String.raw`<strong>(b) Cascaded dB link budget:</strong> $$P_r(\text{dBm}) = P_t + G_{\text{amp}} - L_{\text{cable}} - L_{\text{path}} = 33.01 + 10 - 3 - 90 = \mathbf{-49.99\text{ dBm}}\; (\approx -50\text{ dBm})$$`,
        String.raw`<strong>(c) Convert back to mW:</strong> \(P_r(\text{mW}) = 10^{-49.99/10} = \mathbf{1.002 \times 10^{-5}\text{ mW}}\) (\(\approx 10.0\text{ nW}\)).`
      ],
      answer: String.raw`(a) \(33.01\text{ dBm}\); (b) \(-49.99\text{ dBm}\) (\(\approx -50\text{ dBm}\)); (c) \(1.002\times 10^{-5}\text{ mW}\) (\(10.0\text{ nW}\)).`,
      rubric: [
        "1.5 pts — Converting 2 W → 2000 mW → 33.01 dBm (not 3.01 dBW!).",
        "2 pts — Correct signs (+10 − 3 − 90) yielding −49.99 dBm.",
        "1.5 pts — Inverse log to mW (1.002×10⁻⁵ mW)."
      ]
    },
    {
      id: "ff-pb-1d",
      label: "Problem 1 Candidate D",
      marks: 5,
      type: "numerical",
      moduleId: "mod-5",
      topic: "Path Loss (Friis Free-Space)",
      source: "Final 2025–2026 Q2.1 Style",
      title: "Friis Free-Space Received Power & FSPL",
      problem: String.raw`A transmitter sends \(P_T = 10\text{ W}\) at carrier frequency \(f = 2\text{ GHz}\) over a free-space distance of \(d = 200\text{ m}\) using unit-gain antennas (\(G_T = G_R = 1\)). Compute: <strong>(a)</strong> the wavelength \(\lambda\), <strong>(b)</strong> the free-space path loss in \(\text{dB}\), and <strong>(c)</strong> the received power \(P_R\) in Watts, nW, and dBm.`,
      steps: [
        String.raw`<strong>(a) Wavelength:</strong> \(\lambda = \dfrac{c}{f} = \dfrac{3\times 10^8}{2\times 10^9} = \mathbf{0.15\text{ m}}\) (\(15\text{ cm}\)).`,
        String.raw`<strong>(b) FSPL in dB:</strong> $$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right) = 20\log_{10}\!\left(\frac{4\pi \times 200}{0.15}\right) = 20\log_{10}(16755.16) = \mathbf{84.48\text{ dB}}$$ <em>(Shortcut check: \(20\log_{10}200 + 20\log_{10}(2\times 10^9) - 147.55 = 46.02 + 186.02 - 147.55 = 84.49\text{ dB}\) ✓.)</em>`,
        String.raw`<strong>(c) Received power \(P_R\):</strong> $$P_R = P_T\left(\frac{\lambda}{4\pi d}\right)^2 = 10\left(\frac{0.15}{800\pi}\right)^2 = \mathbf{3.562 \times 10^{-8}\text{ W}} = \mathbf{35.62\text{ nW}} = \mathbf{-44.48\text{ dBm}}$$`
      ],
      answer: String.raw`(a) \(\lambda = 0.15\text{ m}\); (b) \(\text{FSPL} = 84.48\text{ dB}\); (c) \(P_R = 3.562\times 10^{-8}\text{ W} = 35.62\text{ nW} = -44.48\text{ dBm}\).`,
      rubric: [
        "1 pt — Wavelength λ = 0.15 m.",
        "2 pts — FSPL using 4πd (NOT 2πd!) = 84.48 dB.",
        "2 pts — Linear & dBm received power (3.562×10⁻⁸ W / −44.48 dBm)."
      ]
    },
    {
      id: "ff-pb-2a",
      label: "Problem 2 Blueprint A",
      marks: 15,
      type: "numerical",
      moduleId: "mod-6",
      topic: "Fading (PDP, Bc, Fading Type & CP Design)",
      source: "NTB Prob 6 Expanded",
      title: "Comprehensive PDP, Coherence Bandwidth, Fading & Cyclic Prefix Design",
      problem: String.raw`A multipath wireless channel has three discrete paths with excess delays and linear powers: Path 1 (\(0\;\mu\text{s},\; 5\text{ mW}\)), Path 2 (\(1\;\mu\text{s},\; 3\text{ mW}\)), and Path 3 (\(3\;\mu\text{s},\; 2\text{ mW}\)). Answer all parts below.`,
      parts: [
        {
          label: "Part (a): Mean Excess Delay",
          marks: 3,
          prompt: String.raw`Compute the total power \(\sum P_i\) and the mean excess delay \(\bar{\tau}\).`,
          steps: [
            String.raw`\(\sum P_i = 5 + 3 + 2 = 10\text{ mW}\).`,
            String.raw`\(\bar{\tau} = \dfrac{\sum P_i\tau_i}{\sum P_i} = \dfrac{5(0) + 3(1) + 2(3)}{10} = \dfrac{9}{10} = \mathbf{0.9\;\mu\text{s}}\).`
          ],
          answer: String.raw`\(\bar{\tau} = 0.90\;\mu\text{s}\).`
        },
        {
          label: "Part (b): RMS Delay Spread",
          marks: 4,
          prompt: String.raw`Compute the second moment \(\overline{\tau^2}\) and the RMS delay spread \(\sigma_\tau\).`,
          steps: [
            String.raw`\(\overline{\tau^2} = \dfrac{5(0^2) + 3(1^2) + 2(3^2)}{10} = \dfrac{0 + 3 + 18}{10} = 2.1\;\mu\text{s}^2\).`,
            String.raw`\(\sigma_\tau = \sqrt{\overline{\tau^2} - \bar{\tau}^2} = \sqrt{2.1 - 0.9^2} = \sqrt{2.1 - 0.81} = \sqrt{1.29} \approx \mathbf{1.1358\;\mu\text{s}}\).`,
            String.raw`<em>Direct deviation check:</em> \([5(0.9)^2 + 3(0.1)^2 + 2(2.1)^2]/10 = (4.05 + 0.03 + 8.82)/10 = 1.29 \Rightarrow \sqrt{1.29} = 1.1358\;\mu\text{s}\) ✓.`
          ],
          answer: String.raw`\(\sigma_\tau \approx 1.14\;\mu\text{s}\) (exact \(1.1358\;\mu\text{s}\)).`
        },
        {
          label: "Part (c): Coherence Bandwidth (Both Rules)",
          marks: 3,
          prompt: String.raw`Calculate both the approximate (\(1/(5\sigma_\tau)\)) and conservative (\(1/(50\sigma_\tau)\)) coherence bandwidth \(B_c\).`,
          steps: [
            String.raw`Approximate: \(B_c \approx \dfrac{1}{5 \times 1.1358\times 10^{-6}} \approx \mathbf{176.09\text{ kHz}}\).`,
            String.raw`Conservative: \(B_c \approx \dfrac{1}{50 \times 1.1358\times 10^{-6}} \approx \mathbf{17.61\text{ kHz}}\).`
          ],
          answer: String.raw`\(B_c \approx 176.09\text{ kHz}\) (approx.) and \(17.61\text{ kHz}\) (conservative).`
        },
        {
          label: "Part (d): Fading Classification (Freq & Time Domains)",
          marks: 3,
          prompt: String.raw`A signal with bandwidth \(B_s = 1\text{ MHz}\) and symbol duration \(T_s = 2\;\mu\text{s}\) is transmitted. Classify the fading using <em>both</em> frequency- and time-domain criteria and state whether ISI occurs.`,
          steps: [
            String.raw`<strong>Frequency domain:</strong> \(B_s = 1000\text{ kHz} \gt 176.09\text{ kHz} \gt 17.61\text{ kHz} \Rightarrow B_s \gt B_c\) under <em>both</em> rules → <strong>Frequency-Selective Fading</strong>.`,
            String.raw`<strong>Time domain:</strong> \(10\sigma_\tau = 11.36\;\mu\text{s}\), so \(T_s = 2\;\mu\text{s} \lt 10\sigma_\tau\) (and even \(T_s \lt \tau_{\max} = 3\;\mu\text{s}\)) → echoes spill into the next symbol → <strong>severe ISI occurs</strong>!`
          ],
          answer: String.raw`<strong>Frequency-Selective Fading</strong> with <strong>severe ISI</strong>.`
        },
        {
          label: "Part (e): OFDM Cyclic Prefix Design & Efficiency",
          marks: 2,
          prompt: String.raw`To eliminate ISI in an OFDM system with useful symbol duration \(T_{\text{FFT}} = 16\;\mu\text{s}\), choose the minimum Cyclic Prefix length \(T_{\text{cp}}\) and compute the spectral efficiency \(\eta_{\text{CP}}\).`,
          steps: [
            String.raw`Minimum CP must cover the maximum excess delay: \(T_{\text{cp}} \ge \tau_{\max} = \mathbf{3\;\mu\text{s}}\).`,
            String.raw`Spectral efficiency: \(\eta_{\text{CP}} = \dfrac{T_{\text{FFT}}}{T_{\text{FFT}} + T_{\text{cp}}} = \dfrac{16}{16 + 3} = \dfrac{16}{19} \approx \mathbf{84.21\%}\) (overhead \(= 15.79\%\)).`
          ],
          answer: String.raw`\(T_{\text{cp}} \ge 3\;\mu\text{s}\); efficiency \(= 84.21\%\) (\(15.79\%\) overhead).`
        }
      ],
      rubric: [
        "3 pts — Part (a): linear power sum & τ̄ = 0.90 μs.",
        "4 pts — Part (b): variance/second moment & στ = 1.1358 μs.",
        "3 pts — Part (c): both 1/(5στ) and 1/(50στ) Bc values with units.",
        "3 pts — Part (d): Bs > Bc & Ts < 10στ justification + ISI conclusion.",
        "2 pts — Part (e): Tcp ≥ τmax = 3 μs and efficiency 84.21%."
      ]
    },
    {
      id: "ff-pb-2b",
      label: "Problem 2 Blueprint B",
      marks: 15,
      type: "numerical",
      moduleId: "mod-5",
      topic: "Path Loss, Shadowing, Sensitivity & 2-Ray",
      source: "Mod 5 Capstone Blueprint",
      title: "Full Outdoor Link Budget, Shadowing Margin, Max Range & 2-Ray Crossover",
      problem: String.raw`A \(2.4\text{ GHz}\) outdoor wireless link transmits \(P_T = 100\text{ mW}\) (\(20\text{ dBm}\)) using \(G_T = 6\text{ dBi}\), \(G_R = 0\text{ dBi}\), and cable loss \(L_{\text{cable}} = 2\text{ dB}\). Receiver sensitivity is \(S_{\min} = -82\text{ dBm}\). The antenna heights are \(h_t = 10\text{ m}\) and \(h_r = 1.5\text{ m}\).`,
      parts: [
        {
          label: "Part (a): FSPL & Received Power at 250 m",
          marks: 4,
          prompt: String.raw`Assuming free-space propagation at \(d = 250\text{ m}\), calculate \(\lambda\), \(\text{FSPL (dB)}\), and \(P_R\text{ (dBm)}\).`,
          steps: [
            String.raw`\(\lambda = \dfrac{3\times 10^8}{2.4\times 10^9} = 0.125\text{ m}\).`,
            String.raw`\(\text{FSPL} = 20\log_{10}(250) + 20\log_{10}(2.4\times 10^9) - 147.55 = 47.96 + 187.60 - 147.55 = \mathbf{88.01\text{ dB}}\).`,
            String.raw`\(P_R = P_T + G_T + G_R - L_{\text{cable}} - \text{FSPL} = 20 + 6 + 0 - 2 - 88.01 = \mathbf{-64.01\text{ dBm}}\).`
          ],
          answer: String.raw`\(\lambda = 0.125\text{ m}\), \(\text{FSPL} = 88.01\text{ dB}\), \(P_R = -64.01\text{ dBm}\).`
        },
        {
          label: "Part (b): Link Viability & Fade Margin",
          marks: 3,
          prompt: String.raw`Is the link viable at \(250\text{ m}\)? Calculate the fade margin \(M\). What distribution models large-scale shadowing variation around this mean?`,
          steps: [
            String.raw`Since \(P_R = -64.01\text{ dBm} \ge S_{\min} = -82\text{ dBm}\), <strong>Yes, viable!</strong>`,
            String.raw`Fade margin: \(M = -64.01 - (-82) = \mathbf{+17.99\text{ dB}}\) (\(\approx 18\text{ dB}\) cushion).`,
            String.raw`Large-scale shadowing is modeled by a <strong>Log-Normal distribution</strong> (Gaussian in dB).`
          ],
          answer: String.raw`Viable; \(M = 17.99\text{ dB}\); shadowing = <strong>Log-Normal</strong>.`
        },
        {
          label: "Part (c): Max Free-Space Range (With & Without 8 dB Shadowing)",
          marks: 4,
          prompt: String.raw`Find the maximum free-space range \(d_{\max}\): (i) with \(0\text{ dB}\) extra margin, and (ii) reserving an \(8\text{ dB}\) log-normal shadowing fade margin.`,
          steps: [
            String.raw`Maximum allowable path loss (no margin): \(\text{PL}_{\text{allow}} = P_T + G_T + G_R - L_{\text{cable}} - S_{\min} = 20 + 6 + 0 - 2 - (-82) = \mathbf{106\text{ dB}}\).`,
            String.raw`(i) \(0\text{ dB}\) margin: \(d_{\max} = \dfrac{\lambda}{4\pi}\cdot 10^{106/20} = \dfrac{0.125}{4\pi}\times 199{,}526 \approx \mathbf{1984.7\text{ m}}\) (\(\approx 1.98\text{ km}\)).`,
            String.raw`(ii) \(8\text{ dB}\) shadowing margin (\(\text{PL}_{\text{allow}} = 98\text{ dB}\)): \(d_{\max} = \dfrac{0.125}{4\pi}\cdot 10^{98/20} \approx \mathbf{790.1\text{ m}}\) (notice an \(8\text{ dB}\) margin shrinks free-space range by \(2.51\times\)!).`
          ],
          answer: String.raw`(i) \(1984.7\text{ m}\); (ii) \(790.1\text{ m}\).`
        },
        {
          label: "Part (d): 2-Ray Model Comparison at d = 2 km",
          marks: 4,
          prompt: String.raw`Verify the 2-ray critical distance \(d_c\) and exact crossover \(d_x = \pi d_c\). At \(d = 2000\text{ m}\), compare isotropic \(\text{FSPL}\) vs. isotropic \(\text{PL}_{\text{2-ray}}\) and decide whether the link still meets \(S_{\min} = -82\text{ dBm}\) under 2-Ray.`,
          steps: [
            String.raw`\(d_c = \dfrac{4 h_t h_r}{\lambda} = \dfrac{4(10)(1.5)}{0.125} = \mathbf{480\text{ m}}\); exact FSPL=2-Ray crossover \(d_x = \pi d_c = \mathbf{1508\text{ m}}\). Since \(2000 \gt 1508 \gt 480\), 2-Ray far field applies and is <em>worse</em> than Friis!`,
            String.raw`Isotropic \(\text{FSPL}(2000\text{ m}) = 20\log_{10}(2000) + 20\log_{10}(2.4\times 10^9) - 147.55 = \mathbf{106.07\text{ dB}}\).`,
            String.raw`Isotropic \(\text{PL}_{\text{2-ray}}(2000\text{ m}) = 40\log_{10}(2000) - 20\log_{10}(10\times 1.5) = 132.04 - 23.52 = \mathbf{108.52\text{ dB}}\) (\(2.45\text{ dB}\) higher loss!).`,
            String.raw`Under 2-Ray: \(P_R = 20 + 6 + 0 - 2 - 108.52 = \mathbf{-84.52\text{ dBm}} \lt -82\text{ dBm}\) → <strong>Link FAILS!</strong>`
          ],
          answer: String.raw`\(d_c = 480\text{ m},\; d_x = 1508\text{ m}\); \(\text{PL}_{\text{2-ray}} = 108.52\text{ dB} \gt \text{FSPL} = 106.07\text{ dB}\); \(P_R = -84.52\text{ dBm}\) (<strong>fails</strong>).`
        }
      ],
      rubric: [
        "4 pts — Part (a): λ, FSPL = 88.01 dB, and PR = −64.01 dBm.",
        "3 pts — Part (b): Viability, margin 17.99 dB, Log-Normal shadowing.",
        "4 pts — Part (c): Both dmax values (1984.7 m and 790.1 m).",
        "4 pts — Part (d): dc = 480 m, dx = 1508 m, PL2ray = 108.52 dB, link failure conclusion."
      ]
    },
    {
      id: "ff-pb-2c",
      label: "Problem 2 Blueprint C",
      marks: 15,
      type: "numerical",
      moduleId: "mod-6",
      topic: "Doppler Proof, Tc & Joint Fading Classification",
      source: "Final 24–25 Q1.1 + Final 25–26 Q2.3",
      title: "Full Doppler Geometric Proof, 5G Car Shift & Complete Fading Classification",
      problem: String.raw`This flagship blueprint merges the two biggest past-final written questions into one complete 15-point problem.`,
      parts: [
        {
          label: "Part (a): Geometric Proof of Doppler Shift",
          marks: 5,
          prompt: String.raw`Prove that the Doppler frequency shift \(f_{D_i}\) of the \(i^{\text{th}}\) incoming path is \(f_{D_i} = \dfrac{v}{c}f_c\cos(\theta_i)\) for \(v \ll c\). Include a description of the right triangle legs.`,
          steps: [
            String.raw`Mobile moves displacement \(d = v\Delta t\) (hypotenuse) at angle \(\theta_i\) to the incoming \(i^{\text{th}}\) ray. The path-length change is the <strong>adjacent leg</strong> along the ray: \(\Delta L = v\Delta t\cos\theta_i\) <em>(NOT the opposite leg — fixes Slide 38!)</em>.`,
            String.raw`Phase shift over \(\Delta t\): \(\Delta\varphi = \dfrac{2\pi\Delta L}{\lambda} = \dfrac{2\pi v\Delta t\cos\theta_i}{\lambda}\).`,
            String.raw`Rate of phase change: \(f_{D_i} = \dfrac{1}{2\pi}\lim_{\Delta t\to 0}\dfrac{\Delta\varphi}{\Delta t} = \dfrac{v}{\lambda}\cos\theta_i\).`,
            String.raw`Substitute \(\lambda = c/f_c\): \(f_{D_i} = \dfrac{v}{c}f_c\cos\theta_i\). \(\blacksquare\)`
          ],
          answer: String.raw`Proved: \(f_{D_i} = \dfrac{v}{c}f_c\cos(\theta_i)\).`
        },
        {
          label: "Part (b): 5G Car Doppler Shift & Extremes",
          marks: 3,
          prompt: String.raw`A car travels at \(72\text{ km/h}\) in a \(3.5\text{ GHz}\) 5G network. Compute \(f_d\) at \(\theta = 0^\circ,\; 60^\circ,\; 90^\circ,\) and \(180^\circ\).`,
          steps: [
            String.raw`Convert speed: \(v = 72/3.6 = 20\text{ m/s}\).`,
            String.raw`\(f_{d,\max} = \dfrac{20}{3\times 10^8}(3.5\times 10^9) = \mathbf{233.33\text{ Hz}}\).`,
            String.raw`Results: \(\theta=0^\circ \Rightarrow \mathbf{+233.33\text{ Hz}}\); \(\theta=60^\circ \Rightarrow \mathbf{+116.67\text{ Hz}}\); \(\theta=90^\circ \Rightarrow \mathbf{0\text{ Hz}}\); \(\theta=180^\circ \Rightarrow \mathbf{-233.33\text{ Hz}}\).`
          ],
          answer: String.raw`\(+233.33\text{ Hz},\; +116.67\text{ Hz},\; 0\text{ Hz},\; -233.33\text{ Hz}\).`
        },
        {
          label: "Part (c): Coherence Time at 5G Mobility",
          marks: 3,
          prompt: String.raw`Compute the coherence time \(T_c\) for the \(72\text{ km/h}\), \(3.5\text{ GHz}\) car using both Slide 35's rule (\(1/f_{\max}\)) and Rappaport's rule (\(0.423/f_m\)).`,
          steps: [
            String.raw`Slide 35 rule: \(T_c \approx \dfrac{1}{233.33} \approx \mathbf{4.29\text{ ms}}\).`,
            String.raw`Rappaport 50% correlation rule: \(T_c \approx \dfrac{0.423}{233.33} \approx \mathbf{1.81\text{ ms}}\).`
          ],
          answer: String.raw`\(T_c \approx 4.29\text{ ms}\) (Slide 35) / \(1.81\text{ ms}\) (Rappaport).`
        },
        {
          label: "Part (d): Joint 4-Regime Fading Classification (Final 25–26 Q2.3)",
          marks: 4,
          prompt: String.raw`A system transmits \(B_s = 150\text{ kHz}\) with \(T_s = 1\text{ ms}\) over a channel having \(\sigma_\tau = 2\;\mu\text{s}\) and \(B_d = 50\text{ Hz}\). Find \(B_c\), \(T_c\), and classify both fading axes.`,
          steps: [
            String.raw`\(B_c \approx \frac{1}{5\times 2\times 10^{-6}} = \mathbf{100\text{ kHz}}\) (approx.) / \(\mathbf{10\text{ kHz}}\) (cons.). Since \(B_s = 150\text{ kHz} \gt B_c\) → <strong>Frequency-Selective Fading</strong>.`,
            String.raw`\(T_c \approx \frac{1}{50} = \mathbf{20\text{ ms}}\) (Rappaport: \(8.46\text{ ms}\)). Since \(T_c \gt T_s = 1\text{ ms}\) → <strong>Slow Fading</strong>.`
          ],
          answer: String.raw`<strong>Frequency-Selective, Slow Fading</strong> (\(B_c = 100/10\text{ kHz},\; T_c = 20\text{ ms}\)).`
        }
      ],
      rubric: [
        "5 pts — Part (a): Adjacent leg ΔL, phase shift Δφ, limit, and λ=c/fc substitution.",
        "3 pts — Part (b): 72 km/h→20 m/s and all 4 signed shifts.",
        "3 pts — Part (c): Both Tc formulas evaluated with correct ms units.",
        "4 pts — Part (d): Bc, Tc, Frequency-Selective, and Slow Fading decisions."
      ]
    },
    {
      id: "ff-pb-2d",
      label: "Problem 2 Blueprint D",
      marks: 15,
      type: "numerical",
      moduleId: "mod-7",
      topic: "Fading, OFDM Subcarrier Check & 1×2 SIMO MRC",
      source: "NTB Prob 8 + Prob 9",
      title: "Indoor Delay Spread, OFDM Flatness & Complex 1×2 SIMO MRC Recovery",
      problem: String.raw`Unites the New Test Bank's indoor OFDM coherence-bandwidth check (Prob 8) with complex 1×2 SIMO Maximal Ratio Combining (Prob 9).`,
      parts: [
        {
          label: "Part (a): Indoor Coherence Bandwidth",
          marks: 3,
          prompt: String.raw`An indoor channel has RMS delay spread \(\sigma_\tau = 0.2\;\mu\text{s}\). Find both approximate and conservative \(B_c\).`,
          steps: [
            String.raw`Approximate: \(B_c \approx \dfrac{1}{5\times 0.2\times 10^{-6}} = \mathbf{1\text{ MHz}}\) (\(1000\text{ kHz}\)).`,
            String.raw`Conservative: \(B_c \approx \dfrac{1}{50\times 0.2\times 10^{-6}} = \mathbf{100\text{ kHz}}\).`
          ],
          answer: String.raw`\(B_c = 1\text{ MHz}\) (approx.) and \(100\text{ kHz}\) (conservative).`
        },
        {
          label: "Part (b): Flatness Check for 20 kHz, 500 kHz & 15 kHz OFDM",
          marks: 3,
          prompt: String.raw`Determine whether each experiences flat fading: (i) \(B_s = 20\text{ kHz}\), (ii) \(B_s = 500\text{ kHz}\) (conservative rule), (iii) \(15\text{ kHz}\) OFDM subcarrier spacing.`,
          steps: [
            String.raw`(i) \(20\text{ kHz} \lt 100\text{ kHz} \lt 1\text{ MHz}\) → <strong>Yes, Flat Fading</strong> under both rules.`,
            String.raw`(ii) \(500\text{ kHz} \gt 100\text{ kHz}\) → <strong>No, Frequency-Selective</strong> under conservative rule (would only look flat under optimistic 1 MHz rule!).`,
            String.raw`(iii) \(15\text{ kHz} \ll 100\text{ kHz}\) → <strong>Yes, acceptable</strong> — flat fading per subcarrier!`
          ],
          answer: String.raw`(i) Flat; (ii) Selective (conservative); (iii) Acceptable (flat).`
        },
        {
          label: "Part (c): Complex 1×2 SIMO MRC Combining & Detection",
          marks: 6,
          prompt: String.raw`A BPSK symbol \(x = -1\) is sent to 2 receive antennas with \(h_1 = 0.6 + 0.8j\), \(h_2 = 0.5 - 0.5j\), and noise \(n_1 = 0.05 - 0.1j\), \(n_2 = -0.02 + 0.04j\). Compute \(y_1, y_2\), MRC weights \(w_i = h_i^*\), combined \(z = w_1 y_1 + w_2 y_2\), gain \(G = \lvert h_1\rvert^2 + \lvert h_2\rvert^2\), \(\hat{x} = z/G\), and the decoded bit.`,
          steps: [
            String.raw`\(y_1 = -(0.6+0.8j) + (0.05-0.1j) = \mathbf{-0.55 - 0.90j}\); \(y_2 = -(0.5-0.5j) + (-0.02+0.04j) = \mathbf{-0.52 + 0.54j}\).`,
            String.raw`Conjugate weights: \(w_1 = 0.6 - 0.8j\), \(w_2 = 0.5 + 0.5j\).`,
            String.raw`\(w_1 y_1 = (0.6-0.8j)(-0.55-0.90j) = (-0.33-0.72) + (-0.54+0.44)j = -1.05 - 0.10j\).`,
            String.raw`\(w_2 y_2 = (0.5+0.5j)(-0.52+0.54j) = (-0.26-0.27) + (0.27-0.26)j = -0.53 + 0.01j\).`,
            String.raw`Sum: \(z = w_1 y_1 + w_2 y_2 = \mathbf{-1.58 - 0.09j}\). Gain: \(G = (0.36+0.64) + (0.25+0.25) = \mathbf{1.5}\).`,
            String.raw`Normalize: \(\hat{x} = \dfrac{-1.58 - 0.09j}{1.5} = \mathbf{-1.0533 - 0.06j}\). Since \(\text{Re}(\hat{x}) \lt 0\), decide <strong>\(x = -1\)</strong> (correct!).`
          ],
          answer: String.raw`\(z = -1.58 - 0.09j,\; G = 1.5,\; \hat{x} = -1.0533 - 0.06j \Rightarrow x = -1\).`
        },
        {
          label: "Part (d): MRC Output SNR & Outage Probability",
          marks: 3,
          prompt: String.raw`If \(P = 1\) and noise power per branch is \(\sigma_n^2 = 0.1\), find \(\text{SNR}_{\text{MRC}}\) (linear & dB). If single-branch deep-fade probability is \(p = 0.1\), find 2-branch outage probability \(P_{\text{fail}}\).`,
          steps: [
            String.raw`\(\text{SNR}_{\text{MRC}} = \dfrac{P \cdot G}{\sigma_n^2} = \dfrac{1 \times 1.5}{0.1} = \mathbf{15} = 10\log_{10}(15) \approx \mathbf{11.76\text{ dB}}\).`,
            String.raw`Outage probability (\(L = 2\)): \(P_{\text{fail}} = p^L = (0.1)^2 = \mathbf{0.01}\) (<strong>1%</strong> vs 10% single antenna!).`
          ],
          answer: String.raw`\(\text{SNR}_{\text{MRC}} = 15\) (\(11.76\text{ dB}\)); \(P_{\text{fail}} = 0.01\) (1%).`
        }
      ],
      rubric: [
        "3 pts — Part (a): 1 MHz and 100 kHz.",
        "3 pts — Part (b): Correct classification for all 3 bandwidths.",
        "6 pts — Part (c): y1/y2 (1.5), conjugate products remembering j²=−1 (2.5), z/G/x̂/decision (2).",
        "3 pts — Part (d): SNR = 15 (11.76 dB) and p² = 0.01."
      ]
    }
  ],
  traps: [
    {
      title: "1. Using 2πd Instead of 4πd in Friis FSPL!",
      detail: String.raw`Observed student error on Final 2025–2026! Using \(2\pi d\) instead of \(4\pi d\) inflates \(P_R\) by exactly \(4\times\) (\(+6\text{ dB}\)). Always check \(\left(\frac{\lambda}{4\pi d}\right)^2\).`
    },
    {
      title: "2. Forgetting to Convert km/h → m/s in Doppler!",
      detail: String.raw`Always divide \(\text{km/h}\) by \(3.6\) first: \(72\text{ km/h} = 20\text{ m/s}\), \(108\text{ km/h} = 30\text{ m/s}\). Plugging \(108\) straight in yields a \(3.6\times\) wrong answer!`
    },
    {
      title: "3. Slide 38 Doppler Triangle Erratum (Opposite vs Adjacent Leg)",
      detail: String.raw`Lec 6 Slide 38 labels the leg <em>opposite</em> \(\theta_i\) as \(\Delta L\). Mathematically, \(\Delta L = v\Delta t\cos\theta_i\) MUST sit on the <strong>adjacent leg</strong> along the incoming ray! (Also watch New-TB MCQ 73 font glitch printing <code>AL</code> instead of <code>ΔL</code>.)`
    },
    {
      title: "4. Leaving Antenna Gain as '0 dBm' (Slide 60 Typo)",
      detail: String.raw`Power uses \(\text{dBm}/\text{dBW}\); dimensionless antenna gain uses <strong>\(\text{dB}/\text{dBi}\)</strong>. Also remember \(P_t = 2\text{ W} = 2000\text{ mW} = 33.01\text{ dBm}\), NOT \(3.01\text{ dBm}\) (\(3.01\) is dBW!).`
    },
    {
      title: "5. Plugging dB Powers Into PDP Formulas!",
      detail: String.raw`In \(\bar{\tau} = \sum P_i\tau_i / \sum P_i\) and \(\sigma_\tau\), powers \(P_i\) MUST be <strong>linear</strong> (mW or W). If given dBm, convert via \(10^{\text{dBm}/10}\) first!`
    },
    {
      title: "6. Relative vs. Absolute Excess Delay",
      detail: String.raw`Subtract the earliest arrival time \(\tau_0\) to get excess delays when finding <em>mean excess delay</em> \(\bar{\tau}\). Bonus sanity check: \(\sigma_\tau\) is identical either way!`
    },
    {
      title: "7. Missing the Factor of 5 (or 50) in Coherence Bandwidth",
      detail: String.raw`Observed student error on Final 2025–2026: computing \(1/\sigma_\tau = 500\text{ kHz}\) instead of \(1/(5\sigma_\tau) = 100\text{ kHz}\) or \(1/(50\sigma_\tau) = 10\text{ kHz}\)! Always state <em>both</em> approximations.`
    },
    {
      title: "8. Inverting Flat vs. Selective and Slow vs. Fast Inequalities",
      detail: String.raw`Observed student error! <strong>Flat</strong> = narrow \(B_s\) inside wide \(B_c\) (\(B_s \lt B_c\)). <strong>Slow</strong> = short symbol inside long \(T_c\) (\(T_s \le T_c\)). Think of the letters: <strong>S</strong>ignal smaller than <strong>C</strong>oherence = <strong>F</strong>lat / <strong>S</strong>low.`
    },
    {
      title: "9. Saying Poisson (or Rayleigh) for Shadowing!",
      detail: String.raw`<strong>Large-scale shadowing = Log-Normal</strong> (Gaussian in dB). Rayleigh = small-scale NLOS multipath. Rician = small-scale LoS + multipath. Poisson = shot noise / queue arrivals!`
    },
    {
      title: "10. Treating −70 dBm Sensitivity as Better Than −82 dBm",
      detail: String.raw`Receiver sensitivity is a <em>minimum required power floor</em>. <strong>\(-82\text{ dBm}\) is 12 dB BETTER</strong> (hears weaker signals, ~\(4\times\) longer free-space range) than \(-70\text{ dBm}\)!`
    },
    {
      title: "11. Constant Rounding & Calculator Mode Quirks",
      detail: String.raw`New-TB MCQ 45 uses \(-147.55\) (exact \(c = 3\times 10^8\) gives \(-147.56\)); both mean the same constant! Also confirm your calculator is in <strong>DEG mode</strong> before hitting \(\cos 60^\circ\) or \(\cos 120^\circ\)!`
    },
    {
      title: "12. Sign Mistakes in Complex MRC & dB Budget",
      detail: String.raw`In MRC, conjugate \(w_i = h_i^*\) flips the sign of the imaginary part, and \(j^2 = -1\)! Always double-check \((a - bj)(c + dj) = (ac + bd) + (ad - bc)j\).`
    },
    {
      title: "13. Slide 28 Shannon & Legacy Exam Paper Typos",
      detail: String.raw`Ignore Lec 5 Slide 28's extra \(\cdot\text{SNR}\) in the denominator; true capacity is \(C = B\log_2(1 + \text{SNR}_{\text{lin}})\). Also note Final 24–25 Q42/Q43/Q51 printed option typos and Lec 4 Slide 27 doubled \(2.4\text{ GHz}\) antenna length.`
    }
  ],
  checklist: [
    String.raw`I can write <strong>Friis' law</strong> in linear and dB (\(-147.55\) for m &amp; Hz; \(+32.44\) for km &amp; MHz) and never write \(2\pi d\).`,
    String.raw`I can recognize <strong>2-Ray</strong> problems (\(d^{-4}\), no frequency term, check \(d \gt d_c = 4h_th_r/\lambda\)) and compute \(P_r = P_t - \text{PL}\).`,
    String.raw`I convert \(\text{W} \leftrightarrow \text{mW} \leftrightarrow \text{dBm}\) cleanly (\(1\text{ W} = 30\text{ dBm}\), \(2\text{ W} = 33.01\text{ dBm}\), \(100\text{ mW} = 20\text{ dBm}\)).`,
    String.raw`I compute <strong>fade margin</strong> (\(P_r - S_{\min}\)) and invert Friis for \(d_{\max}\) using linear sensitivity.`,
    String.raw`I compute <strong>mean excess delay</strong> \(\bar{\tau}\) and <strong>RMS delay spread</strong> \(\sigma_\tau\) using <em>linear</em> powers \(P_i\) and verify with \(\sqrt{\overline{\tau^2} - \bar{\tau}^2}\).`,
    String.raw`I calculate both \(B_c \approx 1/(5\sigma_\tau)\) and \(1/(50\sigma_\tau)\) and test OFDM subcarrier flatness (\(\Delta f \lt B_c\)).`,
    String.raw`I classify <strong>Flat vs. Selective</strong> (\(B_s\) vs \(B_c\), \(T_s\) vs \(10\sigma_\tau\)) and <strong>Slow vs. Fast</strong> (\(T_c\) vs \(T_s\)) without flipping signs.`,
    String.raw`I can sketch the <strong>Cyclic Prefix</strong> rule (tail of symbol \(k\) copied to front of symbol \(k\)) and size \(T_{\text{cp}} \ge \tau_{\max}\).`,
    String.raw`I can write the <strong>10-mark Doppler proof</strong> from memory with the <em>adjacent leg</em> \(\Delta L = v\Delta t\cos\theta_i\) and convert \(\text{km/h} \div 3.6 \to \text{m/s}\).`,
    String.raw`I completed at least one timed <strong>50-pt Mock Final</strong> and drilled all <strong>58 Top-Priority</strong> New Test Bank items!`
  ]
};
