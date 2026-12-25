window.CSD441_DATA.modules.push({
  id: "mod-6",
  number: 6,
  title: "Fading, Delay Spread, ISI & Doppler Effects",
  subtitle: "Master classification tree, PDP & RMS delay spread, coherence bandwidth, ISI & cyclic prefix, flat vs. frequency-selective fading, full Doppler geometric proof, coherence time, fast vs. slow fading, and shadowing",
  sourceLectures: ["WN-Lecture-6.pdf"],
  cloTags: ["CLO1", "CLO2"],
  examWeight: "Very High",
  estimatedMinutes: 55,
  eli5: String.raw`
    <p>Walk around a room while streaming music over Wi-Fi and you experience two very different kinds of signal fluctuation:</p>
    <ul>
      <li><strong>Large-scale fading (macro):</strong> Walk from next to the router to the far end of the house behind a concrete wall. The signal gets steadily weaker over tens/hundreds of meters because of distance (<em>path loss</em>) and big obstacles blocking it (<em>shadowing</em>).</li>
      <li><strong>Small-scale fading (micro):</strong> Move your phone just a few centimeters and the signal suddenly jumps or plunges! That happens because multiple echoes bounce off walls and arrive either in step (loud!) or out of step (dead spot!), while walking or driving shifts the pitch of the radio wave slightly—just like an ambulance siren rising as it approaches and dropping as it drives away (the <strong>Doppler effect</strong>).</li>
    </ul>
    <p>Everything in Module 6 boils down to <strong>two pairs of rulers</strong>: comparing the channel's <em>echo spread</em> (\(\sigma_\tau\) / \(B_c\)) against your signal's size (\(T_s\) / \(B_s\)) tells you <strong>Flat vs. Frequency-Selective</strong> fading; comparing how fast the channel changes (\(T_c\) / \(B_d\)) against your symbol duration (\(T_s\)) tells you <strong>Slow vs. Fast</strong> fading!</p>
  `,
  sections: [
    {
      id: "mod-6-classification",
      title: "6.1 What Is Fading? Causes & the Master Classification Tree",
      slideRefs: "Lec 6, Slides 1–9",
      content: String.raw`
        <p><strong>Fading</strong> is the <em>fluctuation in received signal power caused by channel variations</em>, leading to signal degradation and data transmission errors (tested verbatim in both <em>Old Final 2024–2025</em> and <em>2025–2026</em>). It arises from <strong>three primary causes</strong> (Slide 7):</p>
        <ol>
          <li><strong>Multipath Propagation:</strong> Signal arrives via multiple paths due to reflection, diffraction, and scattering.</li>
          <li><strong>Doppler Shift:</strong> Relative motion between Tx and Rx changes the received signal frequency.</li>
          <li><strong>Environmental Obstructions:</strong> Buildings, trees, hills, and walls block or attenuate the signal.</li>
        </ol>

        <div class="diagram-slot" data-diagram="fading-classification-tree"></div>

        <p>Notice the clean architectural split on <strong>Slide 8</strong> (repeated as section roadmaps on Slides 9 and 32):</p>
        <ul>
          <li><strong>Small-Scale Fading:</strong> Rapid fluctuations of amplitude, phase, or multipath delay over <em>short distances and short times</em> (fractions of a wavelength / milliseconds). Splits into two independent axes:
            <ul>
              <li><em>Caused by Delay Spread (Multipath):</em> <strong>Flat Fading</strong> vs. <strong>Frequency-Selective Fading</strong>.</li>
              <li><em>Caused by Doppler Spread (Motion):</em> <strong>Fast Fading</strong> vs. <strong>Slow Fading</strong>.</li>
            </ul>
          </li>
          <li><strong>Large-Scale Fading:</strong> Slow variation of average received power over <em>large distances</em> (hundreds to thousands of meters). Splits into <strong>Path Loss</strong> and <strong>Shadowing</strong>.</li>
        </ul>
      `
    },
    {
      id: "mod-6-coherence-bw-pdp",
      title: "6.2 Multipath Response, Coherence Bandwidth & Delay Spread (PDP)",
      slideRefs: "Lec 6, Slides 10–20",
      content: String.raw`
        <h4>Single LoS vs. Multipath: Time ↔ Frequency Duality (Slides 10–11)</h4>
        <div class="diagram-slot" data-diagram="los-vs-multipath-response"></div>
        <ul>
          <li><strong>Ideal Single LoS Path:</strong> Impulse response \(h(\tau)\) is a single sharp spike at \(\tau = 0\). Its Fourier Transform \(|H(f)|\) is a perfectly <strong>flat horizontal line</strong> — <em>every frequency is treated identically</em>.</li>
          <li><strong>Multipath Reality:</strong> Three paths (direct shortest, reflected 1 longer, reflected 2 longest) create multiple decaying spikes \(h_1, h_2, h_3\) across time. The span between earliest and latest arrival is the <strong>delay spread</strong>. Taking the Fourier Transform yields a <strong>fluctuating, wavy \(|H(f)|\)</strong> with peaks and notches. <em>"Multipath in the time domain causes variation in the frequency domain."</em></li>
        </ul>
        <div class="callout callout-trap"><strong>Slide 11 Arrow Typo:</strong> Slide 11 puts the label <code>FFT</code> on <em>both</em> transition arrows (1→2 and 2→3). Technically, step 1→2 is simply obtaining the physical time-domain impulse response \(h(\tau)\); <strong>only step 2→3 is the Fourier Transform (FFT)</strong> mapping \(h(\tau) \to |H(f)|\).</div>

        <h4>Coherence Bandwidth (\(B_c\)) &amp; the Inverse Trade-Off (Slides 12–13)</h4>
        <p><strong>Coherence Bandwidth (\(B_c\))</strong> is the range of frequencies over which the channel response \(|H(f)|\) remains <em>nearly constant</em> (all frequencies inside \(B_c\) experience similar fading amplitude and phase). Delay spread and coherence bandwidth are <strong>inversely related</strong>:</p>
        <div class="math-block">$$\text{Delay Spread } (\sigma_\tau) \uparrow \;\Longrightarrow\; \text{Coherence Bandwidth } (B_c) \downarrow$$</div>
        <div class="math-block">$$\text{Delay Spread } (\sigma_\tau) \downarrow \;\Longrightarrow\; \text{Coherence Bandwidth } (B_c) \uparrow$$</div>

        <h4>Quantifying Time Dispersion: Power Delay Profile (PDP) (Slides 14–16)</h4>
        <p>A <strong>Power Delay Profile (PDP)</strong> plots received power \(P_i\) of each multipath tap against its <strong>excess delay \(\tau_i\)</strong> (arrival time relative to the first direct path):</p>
        <div class="diagram-slot" data-diagram="pdp-delay-spread"></div>
        <div class="math-block">$$\tau = t_{\text{multipath}} - t_{\text{direct}}, \qquad \bar{\tau} = \frac{\sum P_i \tau_i}{\sum P_i}, \qquad \sigma_\tau = \sqrt{\frac{\sum P_i (\tau_i - \bar{\tau})^2}{\sum P_i}}$$</div>
        <p>Here \(\bar{\tau}\) is the <strong>mean excess delay</strong> (center of mass of the PDP) and \(\sigma_\tau\) (also written \(\tau_{\text{rms}}\) on Slides 17–20!) is the <strong>RMS delay spread</strong> (standard deviation of delay around \(\bar{\tau}\)). Equivalently, \(\sigma_\tau = \sqrt{\overline{\tau^2} - (\bar{\tau})^2}\).</p>

        <h4>Approximating \(B_c\) from \(\tau_{\text{rms}}\) &amp; Sensitivity Table (Slides 17–20)</h4>
        <p>Two lecture formulas link RMS delay spread to coherence bandwidth:</p>
        <ul>
          <li><strong>Approximate Estimate (mild/moderate dispersion):</strong> \(B_c \approx \dfrac{1}{5\,\tau_{\text{rms}}}\) (larger \(B_c\), corresponding to frequency correlation \(\approx 0.5\)).</li>
          <li><strong>Conservative Estimate (highly dispersive / robust design):</strong> \(B_c \approx \dfrac{1}{50\,\tau_{\text{rms}}}\) (10× smaller \(B_c\), corresponding to frequency correlation \(\approx 0.9\)).</li>
        </ul>
        <table class="data-table">
          <thead>
            <tr>
              <th>\(\tau_{\text{rms}}\) (RMS Delay Spread)</th>
              <th>Approximate \(B_c = \dfrac{1}{5\tau_{\text{rms}}}\)</th>
              <th>Conservative \(B_c = \dfrac{1}{50\tau_{\text{rms}}}\)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>\(0.1\;\mu\text{s}\)</td><td>\(2\text{ MHz}\)</td><td>\(200\text{ kHz}\)</td></tr>
            <tr><td>\(0.5\;\mu\text{s}\)</td><td>\(400\text{ kHz}\)</td><td>\(40\text{ kHz}\)</td></tr>
            <tr><td>\(1\;\mu\text{s}\)</td><td>\(200\text{ kHz}\)</td><td>\(20\text{ kHz}\)</td></tr>
            <tr><td>\(2\;\mu\text{s}\)</td><td>\(100\text{ kHz}\)</td><td>\(10\text{ kHz}\)</td></tr>
            <tr><td>\(5\;\mu\text{s}\)</td><td>\(40\text{ kHz}\)</td><td>\(4\text{ kHz}\)</td></tr>
          </tbody>
        </table>
        <div class="callout callout-tip"><strong>OFDM Design Insight (Slide 20):</strong> Why does 4G LTE use \(15\text{ kHz}\) subcarrier spacing? If \(\tau_{\text{rms}} = 0.5\;\mu\text{s}\), the conservative \(B_c\) is \(40\text{ kHz}\). Because \(15\text{ kHz} &lt; 40\text{ kHz}\), each individual subcarrier sees an <em>approximately flat</em> channel—avoiding per-subcarrier distortion! (Slide 20 notes that this check alone does not verify adequate cyclic prefix, Doppler tolerance, or pilot spacing.)</div>
      `
    },
    {
      id: "mod-6-isi-cp",
      title: "6.3 Inter-Symbol Interference (ISI), Guard Interval & Cyclic Prefix",
      slideRefs: "Lec 6, Slides 21–29",
      content: String.raw`
        <h4>Why Delayed Echoes Smash Into the Next Symbol (Slides 22–24)</h4>
        <p>In an ideal single-path channel, non-overlapping symbols <code>S1, S2, S3, S4</code> arrive cleanly separated. In a real multipath channel, delayed copies (<code>Echo 1</code>, <code>Echo 2</code>) of <code>Symbol 1</code> arrive late and spill directly into <code>Symbol 2</code>'s time window — this overlap is <strong>Inter-Symbol Interference (ISI)</strong>. Causal chain (Slide 23): <strong>Multipath Propagation → Multiple Delayed Arrivals → Delay Spread (Channel Memory) → ISI &amp; Higher Error Rate</strong>.</p>

        <h4>The Phase Rule for Wave Interference (Slide 25)</h4>
        <ul>
          <li><strong>Constructive Interference:</strong> Relative phase difference is an <strong>even multiple of \(\pi\)</strong> (\(0, 2\pi, 4\pi, \dots\)). Waves arrive <em>in phase</em> and reinforce → <strong>stronger signal</strong>.</li>
          <li><strong>Destructive Interference:</strong> Relative phase difference is an <strong>odd multiple of \(\pi\)</strong> (\(\pi, 3\pi, 5\pi, \dots\)). Waves arrive \(180^\circ\) <em>out of phase</em> and cancel → <strong>weaker signal (deep fade)</strong>.</li>
        </ul>

        <h4>3 Impacts of ISI (Slide 26)</h4>
        <ol>
          <li><strong>Signal Distortion:</strong> Physical waveform distortion where adjacent symbols collide.</li>
          <li><strong>Reduced Signal Quality:</strong> Lowers SNR and raises BER, degrading reliability.</li>
          <li><strong>Detection Difficulty:</strong> Receiver struggles to distinguish the current symbol from lingering echoes of prior symbols.</li>
        </ol>

        <h4>Mitigation: Guard Interval vs. Cyclic Prefix (Slides 27–28)</h4>
        <div class="diagram-slot" data-diagram="isi-cyclic-prefix"></div>
        <ul>
          <li><strong>Solution 1 — Guard Interval (Slide 27):</strong> Insert an empty zero-amplitude gap between consecutive symbols long enough for echoes to die out before the next symbol starts. <em>Disadvantage:</em> wastes time transmitting zero useful data → <strong>reduces spectral efficiency, lowers data rate, and wastes bandwidth</strong>.</li>
          <li><strong>Solution 2 — Cyclic Prefix (Slide 28):</strong> Copy the <strong>end (tail) of a symbol</strong> and paste it into the guard gap at the <strong>front of that SAME symbol</strong>! This absorbs multipath ISI <em>and</em> preserves orthogonality between OFDM subcarriers (turning linear convolution into circular convolution for simple single-tap frequency-domain equalization).</li>
        </ul>
        <div class="callout callout-trap"><strong>Slide 28 Arrow Erratum:</strong> The graphic on Slide 28 draws the dashed "Cyclic Prefix" block between Symbol 1 and Symbol 2 while curving the "Copy and Paste" arrow from the end of Symbol 1 back to the start of Symbol 1—visually ambiguous! Remember the true rule: <strong>copy the tail of Symbol \(k\) and prepend it to the front of Symbol \(k\)</strong> (as drawn cleanly in the SVG above).</div>

        <h4>Diagnostic Matrix: When Does ISI Occur? (Slide 29)</h4>
        <ul>
          <li><strong>No ISI (Small delay spread):</strong> \(\tau_{\text{rms}} \ll T_s\) — pulses fit comfortably inside each symbol slot \(T_s\) with zero overlap.</li>
          <li><strong>Severe ISI (Large delay spread):</strong> \(\tau_{\text{rms}} \ge T_s\) — smeared tails spill past symbol boundaries, causing heavy overlap.</li>
        </ul>
      `
    },
    {
      id: "mod-6-flat-vs-selective",
      title: "6.4 Classification I: Flat vs. Frequency-Selective Fading",
      slideRefs: "Lec 6, Slides 30–31",
      content: String.raw`
        <p>Multipath delay spread determines how the channel shapes your signal's spectrum \(X(f)\) and time pulses \(T_s\). Always check <strong>both</strong> equivalent domains (frequency and time) — tested heavily in both past final exams!</p>

        <div class="diagram-slot" data-diagram="flat-vs-selective-fading"></div>

        <ul>
          <li><strong>Flat Fading (Non-Selective / Narrowband):</strong>
            <ul>
              <li><em>Frequency Domain (Slide 30):</em> \(B_s &lt; B_c\) (signal fits entirely inside one flat window of \(|H(f)|\); \(Y(f)\) is simply a scaled copy of \(X(f)\)).</li>
              <li><em>Time Domain (Slide 31):</em> \(T_s \gg 10\sigma_\tau\) (symbol lasts much longer than delay spread; echoes stay inside the symbol → minimal/no ISI).</li>
            </ul>
          </li>
          <li><strong>Frequency-Selective Fading (Wideband):</strong>
            <ul>
              <li><em>Frequency Domain (Slide 30):</em> \(B_s &gt; B_c\) (signal spans multiple peaks and notches of \(|H(f)|\); different frequencies fade differently → <strong>distorted output spectrum \(Y(f)\)</strong>).</li>
              <li><em>Time Domain (Slide 31):</em> \(T_s \ll 10\sigma_\tau\) (symbol is short relative to delay spread; echoes spill across boundaries → <strong>ISI occurs</strong>).</li>
            </ul>
          </li>
        </ul>
        <div class="callout callout-trap"><strong>Slide 31 Notation Note:</strong> Slide 31 writes \(T_s \ll 10\sigma_\tau\) for frequency-selective fading, while other textbooks write \(T_s &lt; 10\sigma_\tau\) or \(T_s &lt; \sigma_\tau\). In MCQ/TF questions, remember the qualitative rule: <em>long \(T_s\) / narrow \(B_s\) = Flat</em>; <em>short \(T_s\) / wide \(B_s\) = Frequency-Selective</em>. Also note <em>Old Final 2025–2026</em> classifies the boundary \(B_s \le B_c\) as Flat and \(B_c \le B_s\) (strictly \(B_s &gt; B_c\)) as Selective!</div>
      `
    },
    {
      id: "mod-6-doppler-proof",
      title: "6.5 Doppler Shift, Full Geometric Proof & Extremes",
      slideRefs: "Lec 6, Slides 32–34, 37–41",
      content: String.raw`
        <h4>Core Doppler Shift Formula &amp; Radial Velocity (Slide 34)</h4>
        <p>When a mobile moves at speed \(v\) relative to a base station transmitting carrier \(f_c\) at angle \(\theta\) between the velocity vector and the incoming wave direction (valid for \(v \ll c\)), the received frequency shifts by:</p>
        <div class="math-block">$$f_d = \frac{v \cdot f_c}{c}\cos(\theta) = \frac{v}{\lambda}\cos(\theta), \qquad v_r = v\cos(\theta)$$</div>
        <ul>
          <li><strong>Approaching (\(\cos\theta &gt; 0\)):</strong> Wavefronts compress → <strong>positive shift</strong> (\(f_d &gt; 0\), received frequency \(f_c + f_d\) <em>increases</em>).</li>
          <li><strong>Separating (\(\cos\theta &lt; 0\)):</strong> Wavefronts stretch → <strong>negative shift</strong> (\(f_d &lt; 0\), received frequency <em>decreases</em>). <em>(Slide 34 note: prints \(1\text{ MHz} + f_d\) with "(Negative shift, frequency decreases)" — meaning \(f_d\) itself carries the minus sign!)</em></li>
          <li><strong>Three Zero-Shift Cases (Slide 34 — tested in Old Final 2025–2026!):</strong>
            <ol>
              <li>Both Tx and Rx are stationary (\(v = 0\)).</li>
              <li>Both move with the <strong>same speed and direction</strong> (relative velocity \(= 0\)).</li>
              <li>Relative motion is <strong>perpendicular</strong> to the line of sight (\(\theta = 90^\circ \Rightarrow \cos 90^\circ = 0\)).</li>
            </ol>
          </li>
        </ul>

        <div class="callout callout-high-yield"><strong>10-MARK FINAL EXAM PROOF (Old Final 2024–2025 Q1.1):</strong> Prove that \(f_{D_i} = \dfrac{v}{c} f_c \cos(\theta_i)\). Memorize every line and draw the <em>corrected</em> triangle below!</div>

        <div class="diagram-slot" data-diagram="doppler-geometry-proof"></div>

        <h4>Step-by-Step Geometric Derivation (Slide 38 — Erratum Fixed!)</h4>
        <ol>
          <li><strong>Geometry &amp; Path-Length Change (\(\Delta L\)):</strong> Consider a mobile moving at speed \(v\) during a small time interval \(\Delta t\). It travels a displacement \(d = v\,\Delta t\) (the <em>hypotenuse</em> of the right triangle) at angle \(\theta_i\) to the incoming \(i^{\text{th}}\) plane-wave ray. Projecting this displacement onto the direction of the incoming ray gives the <strong>adjacent leg</strong>:
            <div class="math-block">$$\Delta L = v\,\Delta t\cos(\theta_i)$$</div>
            <em>(With sign convention: moving toward the source shortens the path by \(\Delta L = -v\Delta t\cos\theta_i\), producing a positive frequency increase.)</em>
          </li>
          <li><strong>Phase Change (\(\Delta \varphi\)):</strong> One full wavelength \(\lambda\) corresponds to \(2\pi\) radians of phase. Therefore, a path-length change \(\Delta L\) produces a phase change:
            <div class="math-block">$$\Delta \varphi = \frac{2\pi\,\Delta L}{\lambda} = \frac{2\pi v\,\Delta t\cos(\theta_i)}{\lambda}$$</div>
          </li>
          <li><strong>Frequency Shift Limit (\(\Delta t \to 0\)):</strong> Since instantaneous frequency shift is the time rate of change of phase divided by \(2\pi\):
            <div class="math-block">$$f_{D_i} = \frac{1}{2\pi}\lim_{\Delta t \to 0}\frac{\Delta \varphi}{\Delta t} = \frac{1}{2\pi}\cdot\frac{2\pi v\cos(\theta_i)}{\lambda} = \frac{v}{\lambda}\cos(\theta_i)$$</div>
          </li>
          <li><strong>Substitute \(\lambda = c / f_c\):</strong>
            <div class="math-block">$$\boxed{f_{D_i} = \frac{v}{c} f_c \cos(\theta_i)}$$</div>
          </li>
        </ol>

        <div class="callout callout-trap"><strong>CRITICAL SLIDE 38 GEOMETRY ERRATUM!</strong> Slide 38's printed diagram mistakenly places the label \(\Delta L\) on the leg <em>perpendicular</em> (opposite) to \(\theta_i\). Mathematically, the opposite leg is \(v\Delta t\sin\theta_i\), while \(\Delta L = v\Delta t\cos\theta_i\) MUST be the leg <strong>adjacent to \(\theta_i\)</strong> (along the incoming wave ray!). In the exam, label the <strong>adjacent leg</strong> as \(\Delta L\) so you earn full 10/10 marks!</div>

        <h4>The 3 Extremes of Doppler Shift (Slide 39)</h4>
        <ul>
          <li><strong>\(\theta_i = 0^\circ\) (directly toward):</strong> Maximum positive shift \(f_D = +\dfrac{v}{c} f_c\).</li>
          <li><strong>\(\theta_i = 90^\circ\) (perpendicular):</strong> Zero Doppler shift \(f_D = 0\).</li>
          <li><strong>\(\theta_i = 180^\circ\) (directly away):</strong> Maximum negative shift \(f_D = -\dfrac{v}{c} f_c\).</li>
        </ul>
        <p>In a rich multipath channel where rays arrive from all angles, shifts span continuously across \(\left[-\frac{v}{c}f_c,\; +\frac{v}{c}f_c\right]\) — defining the <strong>Doppler spread</strong>.</p>

        <h4>Why Doppler Breaks Carrier Synchronization (Slide 37)</h4>
        <p>With <strong>no Doppler</strong>, multiplying the received passband signal by \(e^{-j2\pi f_c t}\) recovers baseband cleanly: \(a(t)e^{j2\pi f_c t} \times e^{-j2\pi f_c t} = a(t)\). With <strong>Doppler shift \(f_d\)</strong>, the receiver tunes to \(f_c\) while the wave arrives at \(f_c + f_d\):</p>
        <div class="math-block">$$a(t)e^{j2\pi(f_c + f_d)t} \times e^{-j2\pi f_c t} = a(t)e^{j2\pi f_d t}$$</div>
        <p>A residual spinning frequency term \(e^{j2\pi f_d t}\) remains, causing phase rotation and <strong>synchronization errors</strong> unless tracked and corrected.</p>
      `
    },
    {
      id: "mod-6-coherence-time-fast-slow",
      title: "6.6 Coherence Time (Tc), Doppler Spread & Fast vs. Slow Fading",
      slideRefs: "Lec 6, Slides 35–36",
      content: String.raw`
        <p><strong>Coherence Time (\(T_c\))</strong> is the time interval during which a wireless channel remains <em>approximately constant</em> (correlated). It is <strong>inversely proportional</strong> to the Doppler frequency / maximum Doppler spread (<em>Old Final 2025–2026</em>):</p>
        <div class="math-block">$$T_c \approx \frac{1}{f_d} \quad \text{or} \quad T_c \approx \frac{1}{f_{\max}} = \frac{c}{v f_c}$$</div>
        <p><em>(Standard textbook/Rappaport alternatives for reference: \(T_c \approx \sqrt{\frac{9}{16\pi f_m^2}} = \frac{0.423}{f_m}\) [for 50% correlation] or \(T_c \approx \frac{9}{16\pi f_m}\) [conservative rule of thumb]; always state Slide 35's \(T_c \approx 1/f_d\) first in this course's exams!)</em></p>
        <ul>
          <li><strong>Low speed →</strong> smaller Doppler spread → <strong>larger \(T_c\)</strong> (channel changes slowly).</li>
          <li><strong>High speed →</strong> larger Doppler spread → <strong>smaller \(T_c\)</strong> (channel changes rapidly).</li>
          <li><strong>Multipath Doppler spread (Slide 36):</strong> Different scatterers (building \(f_{D1}\), tree \(f_{D2}\), direct \(f_{D0}\)) each impose a different angle \(\theta_i\) and Doppler shift — creating a <em>spread of frequencies</em> whose width governs \(T_c \approx 1/f_{\max}\).</li>
        </ul>

        <h4>Classification II: Slow Fading vs. Fast Fading</h4>
        <ul>
          <li><strong>Slow Fading (\(T_c &gt; T_s\), or \(T_c \ge T_s\)):</strong> Channel stays essentially constant across an entire symbol duration (and typically across many symbols). Signal bandwidth \(B_s &gt; B_d\). Easy to estimate and track with pilots!</li>
          <li><strong>Fast Fading (\(T_c &lt; T_s\)):</strong> Channel changes <em>significantly inside a single symbol duration</em> (high mobility / high Doppler spread, \(B_s &lt; B_d\)), distorting the pulse shape and breaking demodulation.</li>
        </ul>
        <div class="callout callout-tip"><strong>Exam Spelling Note (Old Final 2024–2025 Q52):</strong> The exam paper accidentally printed <code>(Tx)</code> instead of <code>(Tc)</code> in "If the coherence time (Tx) &gt;= the symbol time then the fading type is ___ Fading" → Answer: <strong>Slow</strong>!</div>
      `
    },
    {
      id: "mod-6-large-scale-shadowing",
      title: "6.7 Large-Scale Fading: Path Loss & Shadowing",
      slideRefs: "Lec 6, Slides 42–45",
      content: String.raw`
        <p>Unlike small-scale fading (rapid dips over centimeters), <strong>Large-Scale Fading</strong> describes the <strong>slow variation of the average received signal power over large distances</strong> (hundreds to thousands of meters), governing overall cell coverage and site planning.</p>

        <div class="diagram-slot" data-diagram="shadowing-pathloss-curve"></div>

        <ul>
          <li><strong>Path Loss (Slide 43):</strong> Predictable, monotonic distance-dependent attenuation caused by radio waves spreading outward as distance \(d\) increases (e.g., Friis \(d^{-2}\) or 2-ray \(d^{-4}\)). Appears as the <em>dashed downward-sloping straight line</em> on a dB-vs-log-distance plot.</li>
          <li><strong>Shadowing (Slow Fading, Slide 44):</strong> Random obstruction-based attenuation caused by large obstacles (buildings, hills, foliage) blocking the direct line of sight so only weaker diffracted/attenuated rays arrive. Appears as the <em>smooth, slow curve undulating above and below</em> the average path-loss line.</li>
        </ul>
        <div class="callout callout-high-yield"><strong>MUST-KNOW Exam Fact (Old Final 2025–2026):</strong> <strong>Shadowing is modeled by a Log-Normal distribution!</strong> (In dB scale, the random shadowing offset follows a zero-mean Gaussian distribution \(\mathcal{N}(0, \sigma_{\text{dB}}^2)\); in linear power scale, it is log-normal—NOT Rayleigh, Uniform, or Poisson!)</div>
      `
    }
  ],
  formulas: [
    {
      name: "Excess Delay, Mean Excess Delay & RMS Delay Spread",
      latex: String.raw`\tau = t_{\text{mp}} - t_{\text{dir}}, \qquad \bar{\tau} = \frac{\sum P_i \tau_i}{\sum P_i}, \qquad \sigma_\tau = \sqrt{\frac{\sum P_i (\tau_i - \bar{\tau})^2}{\sum P_i}}`,
      variables: [
        { symbol: "P_i", desc: "Power of i-th multipath component (linear!)", unit: "mW or W" },
        { symbol: String.raw`\tau_i`, desc: "Excess delay of i-th path", unit: "μs or ns" },
        { symbol: String.raw`\bar{\tau}`, desc: "Mean excess delay (PDP center of mass)", unit: "μs or ns" },
        { symbol: String.raw`\sigma_\tau`, desc: "RMS delay spread (also written τ_rms)", unit: "μs or ns" }
      ],
      notes: "Use linear powers P_i (not dBm!). Equivalent identity: σ_τ = √(E[τ²] − (τ̄)²)."
    },
    {
      name: "Coherence Bandwidth (Approximate & Conservative)",
      latex: String.raw`B_c \approx \frac{1}{5\,\tau_{\text{rms}}} \quad (\text{approx.}), \qquad B_c \approx \frac{1}{50\,\tau_{\text{rms}}} \quad (\text{conservative})`,
      variables: [
        { symbol: "B_c", desc: "Coherence bandwidth (flat channel span)", unit: "Hz" },
        { symbol: String.raw`\tau_{\text{rms}}`, desc: "RMS delay spread (σ_τ)", unit: "s" }
      ],
      notes: "50× rule is stricter (10× smaller Bc) for robust, highly dispersive channel design (Slides 17–20)."
    },
    {
      name: "ISI & Fading Classification Conditions",
      latex: String.raw`\text{Flat: } B_s \lt B_c,\; T_s \gg 10\sigma_\tau \qquad\big|\qquad \text{Freq-Selective: } B_s \gt B_c,\; T_s \ll 10\sigma_\tau`,
      variables: [
        { symbol: "B_s, T_s", desc: "Signal bandwidth and symbol duration", unit: "Hz, s" },
        { symbol: String.raw`B_c, \sigma_\tau`, desc: "Coherence bandwidth and RMS delay spread", unit: "Hz, s" }
      ],
      notes: "ISI check (Slide 29): τ_rms ≪ T_s → no ISI; τ_rms ≥ T_s → severe ISI. Slide 31 writes T_s ≪ 10σ_τ for selective fading."
    },
    {
      name: "Doppler Shift & Radial Velocity",
      latex: String.raw`f_d = \frac{v f_c}{c}\cos(\theta) = \frac{v}{\lambda}\cos(\theta), \qquad v_r = v\cos(\theta)`,
      variables: [
        { symbol: "v", desc: "Relative speed (convert km/h ÷ 3.6 → m/s!)", unit: "m/s" },
        { symbol: "f_c", desc: "Carrier frequency", unit: "Hz" },
        { symbol: "c", desc: "Speed of light (3×10⁸)", unit: "m/s" },
        { symbol: String.raw`\theta`, desc: "Angle between velocity and incoming wave ray", unit: "deg/rad" }
      ],
      notes: "Extremes: θ=0° → +(v/c)fc; θ=90° → 0; θ=180° → −(v/c)fc."
    },
    {
      name: "Doppler Proof Intermediate Steps (Final 2024–2025 Q1.1)",
      latex: String.raw`\Delta L = v\Delta t\cos\theta_i \;\Rightarrow\; \Delta\varphi = \frac{2\pi\Delta L}{\lambda} \;\Rightarrow\; f_{D_i} = \frac{1}{2\pi}\lim_{\Delta t\to 0}\frac{\Delta\varphi}{\Delta t} = \frac{v}{c}f_c\cos\theta_i`,
      variables: [
        { symbol: String.raw`\Delta L`, desc: "Adjacent-leg path change along ray", unit: "m" },
        { symbol: String.raw`\Delta \varphi`, desc: "Carrier phase shift over Δt", unit: "rad" }
      ],
      notes: "Draw ΔL as the ADJACENT leg of the right triangle (fixes Slide 38 diagram erratum!)."
    },
    {
      name: "Coherence Time & Fast/Slow Fading",
      latex: String.raw`T_c \approx \frac{1}{f_d} \;\; \text{or} \;\; \frac{1}{f_{\max}} \qquad (\text{Slow: } T_c \ge T_s, \quad \text{Fast: } T_c \lt T_s)`,
      variables: [
        { symbol: "T_c", desc: "Coherence time (channel stability period)", unit: "s" },
        { symbol: String.raw`f_{\max}`, desc: "Maximum Doppler shift = (v/c)·fc", unit: "Hz" },
        { symbol: "T_s", desc: "Symbol duration", unit: "s" }
      ],
      notes: "Rappaport alternatives: Tc ≈ 0.423 / fm or 9 / (16π·fm). Always show Tc ≈ 1/fd first for this course!"
    }
  ],
  workedExamples: [
    {
      id: "we-6-1",
      title: "Mean Excess Delay (Urban Multipath Scenario)",
      source: "[Lec 6, Slide 15 — Application 1]",
      problem: String.raw`A mobile user detects three multipath components: Path 1 (\(\tau_1 = 0.5\;\mu\text{s},\; P_1 = 4\text{ mW}\)), Path 2 (\(\tau_2 = 2.0\;\mu\text{s},\; P_2 = 3\text{ mW}\)), and Path 3 (\(\tau_3 = 4.5\;\mu\text{s},\; P_3 = 1\text{ mW}\)). Find the mean excess delay \(\bar{\tau}\).`,
      steps: [
        String.raw`<strong>Total power:</strong> \(\sum P_i = 4 + 3 + 1 = 8\text{ mW}\).`,
        String.raw`<strong>Weighted sum of delays:</strong> \(\sum P_i \tau_i = (4 \times 0.5) + (3 \times 2.0) + (1 \times 4.5) = 2 + 6 + 4.5 = 12.5\text{ mW}\!\cdot\!\mu\text{s}\).`,
        String.raw`<strong>Divide:</strong> \(\bar{\tau} = \dfrac{12.5}{8} = 1.5625\;\mu\text{s} \approx 1.56\;\mu\text{s}\).`
      ],
      answer: String.raw`\(\bar{\tau} = 1.56\;\mu\text{s}\) (exact \(1.5625\;\mu\text{s}\)).`
    },
    {
      id: "we-6-2",
      title: "RMS Delay Spread (5G Dense-Urban Scenario)",
      source: "[Lec 6, Slide 16 — Application 2]",
      problem: String.raw`Calculate the mean excess delay \(\bar{\tau}\) and RMS delay spread \(\sigma_\tau\) for: Path 1 (\(\tau_1 = 0.4\;\mu\text{s}, P_1 = 5\text{ mW}\)), Path 2 (\(\tau_2 = 1.5\;\mu\text{s}, P_2 = 3\text{ mW}\)), and Path 3 (\(\tau_3 = 3.2\;\mu\text{s}, P_3 = 2\text{ mW}\)).`,
      steps: [
        String.raw`<strong>Step 1 — Mean excess delay:</strong> $$\bar{\tau} = \frac{(5 \times 0.4) + (3 \times 1.5) + (2 \times 3.2)}{5 + 3 + 2} = \frac{2.0 + 4.5 + 6.4}{10} = 1.29\;\mu\text{s}$$`,
        String.raw`<strong>Step 2 — Squared deviations weighted by \(P_i\):</strong><br>
          • Path 1: \(5(0.4 - 1.29)^2 = 5(-0.89)^2 = 5(0.7921) = 3.9605\)<br>
          • Path 2: \(3(1.5 - 1.29)^2 = 3(0.21)^2 = 3(0.0441) = 0.1323\)<br>
          • Path 3: \(2(3.2 - 1.29)^2 = 2(1.91)^2 = 2(3.6481) = 7.2962\)<br>
          <strong>Sum:</strong> \(3.9605 + 0.1323 + 7.2962 = 11.389\).`,
        String.raw`<strong>Step 3 — Take RMS square root:</strong> $$\sigma_\tau = \sqrt{\frac{11.389}{10}} = \sqrt{1.1389} \approx 1.0672\;\mu\text{s} \approx 1.07\;\mu\text{s}$$`,
        String.raw`<strong>Alternate check (\(\sqrt{\overline{\tau^2} - \bar{\tau}^2}\)):</strong> \(\overline{\tau^2} = (5\cdot 0.16 + 3\cdot 2.25 + 2\cdot 10.24)/10 = 2.803\); \(\sqrt{2.803 - 1.29^2} = \sqrt{2.803 - 1.6641} = \sqrt{1.1389} = 1.0672\;\mu\text{s}\). ✓`
      ],
      answer: String.raw`\(\bar{\tau} = 1.29\;\mu\text{s}\), \(\sigma_\tau \approx 1.07\;\mu\text{s}\) (exact \(1.067\;\mu\text{s}\)).`
    },
    {
      id: "we-6-3",
      title: "Coherence Bandwidth: LTE Suburban & OFDM Subcarrier Check",
      source: "[Lec 6, Slides 18 & 20]",
      problem: String.raw`(a) A 4G LTE suburban channel has \(\tau_{\text{rms}} = 2.5\;\mu\text{s}\). Find both approximate and conservative \(B_c\) and interpret. (b) In an OFDM channel with \(\tau_{\text{rms}} = 0.5\;\mu\text{s}\), check whether a \(15\text{ kHz}\) subcarrier experiences flat fading.`,
      steps: [
        String.raw`<strong>(a) LTE suburban (\(\tau_{\text{rms}} = 2.5\;\mu\text{s}\)):</strong><br>
          • Approximate: \(B_c \approx \dfrac{1}{5 \times 2.5 \times 10^{-6}} = \mathbf{80\text{ kHz}}\).<br>
          • Conservative: \(B_c \approx \dfrac{1}{50 \times 2.5 \times 10^{-6}} = \mathbf{8\text{ kHz}}\).<br>
          Any signal with \(B_s &gt; 8\text{ kHz}\) (conservative design) will likely suffer frequency-selective fading!`,
        String.raw`<strong>(b) OFDM subcarrier check (\(\tau_{\text{rms}} = 0.5\;\mu\text{s}\)):</strong><br>
          • Conservative estimate: \(B_c \approx \dfrac{1}{50 \times 0.5 \times 10^{-6}} = \mathbf{40\text{ kHz}}\).<br>
          • Compare: \(15\text{ kHz} &lt; 40\text{ kHz}\) → <strong>Yes!</strong> Each individual subcarrier sees an approximately <em>flat</em> channel.`
      ],
      answer: String.raw`(a) \(B_c = 80\text{ kHz}\) (approx.) / \(8\text{ kHz}\) (cons.); (b) \(B_c = 40\text{ kHz} &gt; 15\text{ kHz} \Rightarrow\) flat fading per subcarrier.`
    },
    {
      id: "we-6-4",
      title: "Final Exam Q1.1 — Full Geometric Proof of Doppler Shift (10 Marks)",
      source: "[Old Final 2024–2025 Q1.1 — 10 Marks]",
      problem: String.raw`Prove that the Doppler shift \(f_{D_i}\) in frequency of the \(i^{\text{th}}\) path is given by: $$f_{D_i} = \frac{v}{c} f_c \cos(\theta_i)$$`,
      steps: [
        String.raw`<strong>1. Setup &amp; Corrected Right Triangle:</strong> Draw a mobile moving horizontally at constant velocity \(v\) over a small interval \(\Delta t\), covering distance \(d = v\,\Delta t\) (hypotenuse). An incoming plane wave on the \(i^{\text{th}}\) path arrives at angle \(\theta_i\) to the velocity vector. Drop a perpendicular from the mobile's new position to the incoming ray line.`,
        String.raw`<strong>2. Path-Length Change (\(\Delta L\)):</strong> By right-triangle trigonometry, the change in propagation path length is the <strong>adjacent leg</strong> along the incoming ray: $$\Delta L = v\,\Delta t\cos(\theta_i)$$ <em>(Note: make sure NOT to copy Slide 38's diagram typo that labeled the opposite leg!)</em>`,
        String.raw`<strong>3. Phase Change (\(\Delta \varphi\)):</strong> Because a distance of \(\lambda\) produces a phase shift of \(2\pi\text{ rad}\): $$\Delta \varphi = \frac{2\pi\,\Delta L}{\lambda} = \frac{2\pi v\,\Delta t\cos(\theta_i)}{\lambda}$$`,
        String.raw`<strong>4. Instantaneous Frequency Shift:</strong> Frequency equals rate of change of phase divided by \(2\pi\): $$f_{D_i} = \frac{1}{2\pi}\lim_{\Delta t \to 0}\frac{\Delta \varphi}{\Delta t} = \frac{v}{\lambda}\cos(\theta_i)$$`,
        String.raw`<strong>5. Substitute Wavelength (\(\lambda = c / f_c\)):</strong> $$f_{D_i} = \frac{v}{c / f_c}\cos(\theta_i) = \frac{v}{c} f_c \cos(\theta_i) \qquad \blacksquare$$`,
        String.raw`<strong>6. Bonus Full-Credit Sanity Check (3 Extremes):</strong> \(\theta_i = 0^\circ \Rightarrow +(v/c)f_c\) (max approach); \(\theta_i = 90^\circ \Rightarrow 0\) (perpendicular); \(\theta_i = 180^\circ \Rightarrow -(v/c)f_c\) (max receding).`
      ],
      answer: String.raw`Proved: \(f_{D_i} = \dfrac{v}{c} f_c \cos(\theta_i)\) for \(v \ll c\), spanning \(\left[-\frac{v}{c}f_c,\; +\frac{v}{c}f_c\right]\).`
    },
    {
      id: "we-6-5",
      title: "Doppler Shift Numericals: 5G Car Case Study & 4 Angle Scenarios",
      source: "[Lec 6, Slides 40–41]",
      problem: String.raw`(a) A car moves at \(72\text{ km/h}\) toward a \(3.5\text{ GHz}\) 5G base station at an angle \(\theta = 60^\circ\) to the line of sight. Find \(f_d\). (b) Compute all four Slide 40 scenarios: \(30\text{ m/s}\) at \(2.4\text{ GHz}\) (\(\theta = 0^\circ, 180^\circ\)) and \(50\text{ m/s}\) at \(900\text{ MHz}\) (\(\theta = 45^\circ, 90^\circ\)).`,
      steps: [
        String.raw`<strong>(a) Convert speed FIRST!</strong> \(v = 72\text{ km/h} = \dfrac{72}{3.6} = 20\text{ m/s}\). Carrier \(f_c = 3.5 \times 10^9\text{ Hz}\), \(\cos(60^\circ) = 0.5\).`,
        String.raw`$$f_d = \frac{20}{3 \times 10^8}\cdot (3.5 \times 10^9)\cdot 0.5 = \frac{350}{3} \approx +116.67\text{ Hz}$$ Positive \(\Rightarrow\) received frequency increases (approaching!).`,
        String.raw`<strong>(b) Scenario 1 (\(\theta = 0^\circ, 30\text{ m/s}, 2.4\text{ GHz}\)):</strong> \(f_d = \frac{30}{3\times 10^8}(2.4\times 10^9)(1) = \mathbf{+240\text{ Hz}}\).`,
        String.raw`<strong>Scenario 2 (\(\theta = 180^\circ, 30\text{ m/s}, 2.4\text{ GHz}\)):</strong> \(f_d = 240 \times (-1) = \mathbf{-240\text{ Hz}}\).`,
        String.raw`<strong>Scenario 3 (\(\theta = 45^\circ, 50\text{ m/s}, 900\text{ MHz}\)):</strong> \(f_d = \frac{50}{3\times 10^8}(9\times 10^8)\cos(45^\circ) = 150 \times 0.7071 \approx \mathbf{+106.07\text{ Hz}}\) (\(\approx +106\text{ Hz}\)).`,
        String.raw`<strong>Scenario 4 (\(\theta = 90^\circ, 50\text{ m/s}, 900\text{ MHz}\)):</strong> \(f_d = 150 \times 0 = \mathbf{0\text{ Hz}}\).`
      ],
      answer: String.raw`(a) \(f_d \approx +116.7\text{ Hz}\); (b) \(+240\text{ Hz},\; -240\text{ Hz},\; +106\text{ Hz},\; 0\text{ Hz}\).`
    },
    {
      id: "we-6-6",
      title: "Final Exam Q2.3 — Coherence Bandwidth, Time & Complete Fading Classification",
      source: "[Old Final 2025–2026 Q2.3 — 7 Marks]",
      problem: String.raw`A wireless system transmits a signal with bandwidth \(B_s = 150\text{ kHz}\) where the channel has RMS delay spread \(\tau = 2\;\mu\text{s}\) and Doppler frequency shift \(B_d = 50\text{ Hz}\).<br>a. Compute the coherence bandwidth (\(B_c\)).<br>b. Determine whether the channel exhibits flat or frequency-selective fading.<br>c. Compute the coherence time (\(T_c\)).<br>d. Determine whether the system experiences fast or slow fading for a symbol duration of \(T_s = 1\text{ ms}\).`,
      steps: [
        String.raw`<strong>a. Coherence bandwidth (\(B_c\)):</strong> Using Lec 6 Slide 17:<br>
          • Approximate: \(B_c \approx \dfrac{1}{5\tau_{\text{rms}}} = \dfrac{1}{5 \times 2 \times 10^{-6}} = \mathbf{100\text{ kHz}}\).<br>
          • Conservative: \(B_c \approx \dfrac{1}{50\tau_{\text{rms}}} = \dfrac{1}{50 \times 2 \times 10^{-6}} = \mathbf{10\text{ kHz}}\).`,
        String.raw`<strong>b. Flat vs. Frequency-Selective:</strong> Compare \(B_s = 150\text{ kHz}\) to \(B_c\). Under <em>both</em> estimates (\(150\text{ kHz} &gt; 100\text{ kHz}\) and \(150\text{ kHz} &gt; 10\text{ kHz}\)), \(B_s &gt; B_c\) → <strong>Frequency-Selective Fading</strong>.`,
        String.raw`<strong>c. Coherence time (\(T_c\)):</strong> Using Lec 6 Slide 35: $$T_c \approx \frac{1}{B_d} = \frac{1}{50} = \mathbf{20\text{ ms}}$$ <em>(Bonus note: Rappaport approximations give \(0.423/50 = 8.46\text{ ms}\) or \(9/(16\pi \times 50) = 3.58\text{ ms}\).)</em>`,
        String.raw`<strong>d. Fast vs. Slow Fading (\(T_s = 1\text{ ms}\)):</strong> Under every formula (\(20\text{ ms}\), \(8.46\text{ ms}\), or \(3.58\text{ ms}\)), \(T_c &gt; T_s = 1\text{ ms}\) → channel stays constant over a symbol → <strong>Slow Fading</strong>.`
      ],
      answer: String.raw`<strong>a.</strong> \(100\text{ kHz}\) (approx.) / \(10\text{ kHz}\) (cons.); <strong>b.</strong> Frequency-Selective; <strong>c.</strong> \(20\text{ ms}\) (Slide 35); <strong>d.</strong> Slow Fading.`
    }
  ],
  comparisons: [
    {
      title: "Small-Scale Fading vs. Large-Scale Fading",
      headers: ["Dimension", "Small-Scale Fading", "Large-Scale Fading"],
      rows: [
        ["Variation Speed & Scale", "Rapid fluctuations over very short distance (~λ) & time (ms)", "Slow average power change over 100s–1000s of meters"],
        ["Physical Mechanisms", "Multipath delay spread & Doppler shift (motion)", "Distance-dependent Path Loss & obstacle Shadowing"],
        ["Statistical Model", "Rayleigh / Rician (fast envelope fluctuations)", "Log-Normal distribution (shadowing, dB = Gaussian!)"],
        ["Sub-types", "Flat vs. Freq-Selective; Slow vs. Fast", "Path Loss (mean slope) & Shadowing (slow undulation)"],
        ["Primary System Impact", "Instantaneous BER bursts, ISI, sync loss", "Cell coverage radius, handoff, link budget margin"]
      ]
    },
    {
      title: "Flat Fading vs. Frequency-Selective Fading (Delay Spread Axis)",
      headers: ["Criterion", "Flat Fading", "Frequency-Selective Fading"],
      rows: [
        ["Bandwidth Condition", "B_s < B_c (or B_s ≤ B_c)", "B_s > B_c"],
        ["Symbol Time Condition", "T_s ≫ 10σ_τ (Slide 31)", "T_s ≪ 10σ_τ (Slide 31; texts: T_s < σ_τ or 10σ_τ)"],
        ["Delay Spread Size", "Small relative to symbol duration", "Large relative to symbol duration"],
        ["Frequency Response |H(f)|", "Nearly flat across entire signal B_s", "Varies sharply with peaks & deep notches inside B_s"],
        ["Effect on Signal", "Uniform scaling (amplitude fades, no spectral distortion)", "Spectral distortion + severe Inter-Symbol Interference (ISI)"],
        ["Typical Mitigation", "Diversity, power control, ECC/interleaving", "OFDM + Cyclic Prefix, Equalizer, Rake receiver"]
      ]
    },
    {
      title: "Slow Fading vs. Fast Fading (Doppler Spread Axis)",
      headers: ["Criterion", "Slow Fading", "Fast Fading"],
      rows: [
        ["Time Condition", "T_c ≥ T_s (channel stable over symbol)", "T_c < T_s (channel changes inside symbol)"],
        ["Doppler Bandwidth", "Small Doppler spread (B_d < B_s)", "Large Doppler spread (B_d > B_s)"],
        ["Mobility Level", "Low / moderate user speed", "Very high speed (or very long symbol duration T_s)"],
        ["Coherence Time (T_c)", "Large T_c (≈ 1/f_max)", "Small T_c (≈ 1/f_max)"],
        ["Tracking & Equalization", "Easy to estimate with pilots & equalize", "Hard — rapid phase/amplitude distortion within symbol"]
      ]
    },
    {
      title: "Guard Interval vs. Cyclic Prefix",
      headers: ["Feature", "Plain Guard Interval (Zero Gap)", "Cyclic Prefix (CP)"],
      rows: [
        ["What Fills the Gap?", "Silence / zero-amplitude buffer", "Copy of the TAIL of the SAME symbol"],
        ["Prevents ISI?", "Yes (if gap ≥ maximum delay spread)", "Yes (if CP length ≥ maximum delay spread)"],
        ["Preserves OFDM Orthogonality?", "No — breaks circular convolution property", "Yes — turns linear conv. into circular conv. (1-tap EQ!)"],
        ["Trade-off", "Wastes time/bandwidth → lower spectral efficiency", "Small overhead, much higher robustness & simple FFT EQ"]
      ]
    }
  ],
  examTraps: [
    {
      title: "Slide 38 Doppler Triangle Erratum (10-Mark Proof!)",
      detail: String.raw`Slide 38 wrongly puts \(\Delta L\) on the leg <em>opposite</em> \(\theta_i\) (which is actually \(v\Delta t\sin\theta_i\)). Always label \(\Delta L = v\Delta t\cos\theta_i\) on the <strong>adjacent leg</strong> along the incoming wave ray!`
    },
    {
      title: "Old Final 2024–2025 Q42 & Q43 Paper Typo!",
      detail: String.raw`Watch out when practicing past papers! Q42 &amp; Q43 gave delays \([5.1, 2, 4]\;\mu\text{s}\) and powers \([10, 6, 10]\text{ mW}\). Exact math gives: absolute mean delay \(= 103/26 = \mathbf{3.962\;\mu\text{s}}\), mean excess delay (rel. to \(\tau_0=2\)) \(= 51/26 = \mathbf{1.962\;\mu\text{s}}\), and RMS delay spread \(= \mathbf{1.178\;\mu\text{s}}\). The printed choices accidentally included <strong>Slide 16's answers</strong> (<code>1.29 μs</code> and <code>1.067 μs</code>)! Always trust and write out your exact derivation steps.`
    },
    {
      title: "Old Final 2024–2025 Q51 Doppler Typo (Missing cos 45°!)",
      detail: String.raw`Q51 asked for \(f_d\) at \(v=50\text{ m/s}\), \(\theta=45^\circ\), \(f_c=900\text{ MHz}\). Exact physics gives \(150\cos 45^\circ = \mathbf{106.07\text{ Hz}}\), matching Slide 40! The printed key marked <code>150 Hz</code> (forgetting \(\cos 45^\circ\)), and <code>212 Hz</code> came from mistakenly <em>dividing</em> by \(\cos 45^\circ\). Always remember: <strong>multiply</strong> by \(\cos\theta\)!`
    },
    {
      title: "Convert km/h to m/s Before Computing Doppler!",
      detail: String.raw`For \(v = 72\text{ km/h}\), divide by \(3.6\) to get \(20\text{ m/s}\)! Plugging \(72\) directly into \(\frac{v}{c}f_c\cos\theta\) produces an answer that is \(3.6\times\) too big.`
    },
    {
      title: "Shadowing Distribution = Log-Normal (NOT Rayleigh!)",
      detail: String.raw`Rayleigh models small-scale NLOS multipath envelope fading. <strong>Large-scale shadowing</strong> is modeled by a <strong>Log-Normal</strong> distribution (Gaussian in dB). Tested directly in <em>Old Final 2025–2026</em>!`
    },
    {
      title: "Other Lecture 6 Slide Quirks (Slides 11, 28, 31, 34)",
      detail: String.raw`<strong>Slide 11:</strong> duplicate <code>FFT</code> arrow (only 2→3 is FFT). <strong>Slide 28:</strong> CP arrow must copy tail of Symbol \(k\) to front of Symbol \(k\). <strong>Slide 31:</strong> writes \(T_s \ll 10\sigma_\tau\) for selective fading. <strong>Slide 34:</strong> writes \(1\text{ MHz} + f_d\) for separating car (meaning \(f_d &lt; 0\)). <strong>Final 2024–2025 Q52:</strong> printed <code>Tx</code> typo instead of <code>Tc</code>.`
    }
  ],
  keyTakeaways: [
    String.raw`<strong>Master tree:</strong> Small-scale = Multipath (Flat vs Freq-Selective) + Doppler (Slow vs Fast); Large-scale = Path Loss + Shadowing (Log-Normal!).`,
    String.raw`<strong>PDP math:</strong> \(\bar{\tau} = \sum P_i\tau_i/\sum P_i\); \(\sigma_\tau = \sqrt{\sum P_i(\tau_i-\bar{\tau})^2/\sum P_i}\). Remember linear powers!`,
    String.raw`<strong>Coherence bandwidth:</strong> \(B_c \approx 1/(5\tau_{\text{rms}})\) (approx.) or \(1/(50\tau_{\text{rms}})\) (conservative). Larger delay spread → smaller \(B_c\).`,
    String.raw`<strong>ISI &amp; CP:</strong> Delay spread \(\ge T_s\) causes symbol overlap (ISI). Even-\(\pi\) phase difference = constructive; odd-\(\pi\) = destructive. Cyclic prefix copies the <em>tail of a symbol to its own front</em>.`,
    String.raw`<strong>Two fading axes:</strong> Flat (\(B_s &lt; B_c, T_s \gg 10\sigma_\tau\)) vs Freq-Selective (\(B_s &gt; B_c, T_s \ll 10\sigma_\tau\)); Slow (\(T_c \ge T_s\)) vs Fast (\(T_c &lt; T_s\)).`,
    String.raw`<strong>Doppler proof (10 marks!):</strong> \(\Delta L = v\Delta t\cos\theta_i\) (adjacent leg!) → \(\Delta\varphi = 2\pi\Delta L/\lambda\) → \(f_{D_i} = \frac{1}{2\pi}\frac{\Delta\varphi}{\Delta t} = \frac{v}{c}f_c\cos\theta_i\). Zero shift at \(v=0\), same velocity, or \(\theta=90^\circ\).`,
    String.raw`<strong>Coherence time:</strong> \(T_c \approx 1/f_d\) (or \(1/f_{\max}\)). Higher speed → larger Doppler spread → smaller \(T_c\) → faster fading.`
  ]
});
