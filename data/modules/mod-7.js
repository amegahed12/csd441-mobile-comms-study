// Module 7 — Multipath Diversity, Combining & SIMO
// Source: WN-Lecture-7.pdf (50 slides) — Prof. Dr. Hassan Al-Mahdi, Suez Canal University

window.CSD441_DATA.modules.push({
  id: "mod-7",
  number: 7,
  title: "Multipath Diversity, Combining & SIMO",
  subtitle: "From wave phase & interference to diversity order, SC/EGC/MRC combining, interleaving, and SIMO vector math",
  sourceLectures: ["WN-Lecture-7.pdf"],
  cloTags: ["CLO1", "CLO2"],
  examWeight: "Very High",
  estimatedMinutes: 50,

  eli5: String.raw`
    <p>Imagine shouting your friend's name inside a parking garage. Your voice arrives at their ears along a straight path <em>and</em> after bouncing off concrete walls and the ceiling. Because the bounced copy travels farther, its peaks can line up with the straight copy's troughs—making your voice suddenly drop to a whisper. That sudden drop is a <strong>deep fade</strong> (often 20–30 dB weaker!), and it happens purely from <strong>path-length differences</strong> causing destructive interference.</p>
    <p><strong>Diversity</strong> is the wireless engineer's answer: <em>don't put all your eggs in one basket</em>. Just like humans have two kidneys and two lungs—or how tossing four coins gives you a 93.75% chance of seeing at least one head instead of 50%—if we send or receive copies of the same signal over <strong>independently fading paths</strong> (different times, frequencies, antenna positions, or polarizations), it becomes extraordinarily unlikely that every copy fades at once.</p>
    <p>Once multiple antennas catch those copies (<strong>SIMO: Single Input Multiple Output</strong>), the receiver combines them: <strong>Selection Combining (SC)</strong> picks only the loudest antenna, <strong>Equal Gain Combining (EGC)</strong> aligns phases and averages equally, and <strong>Maximal Ratio Combining (MRC)</strong> aligns phases <em>and</em> gives stronger antennas bigger votes—achieving the mathematically optimal SNR by summing the linear branch SNRs.</p>
  `,

  sections: [
    {
      id: "mod-7-overview",
      title: "7.1 Module Roadmap: SISO Baseline to SIMO",
      slideRefs: "Lec 7, Slides 1–4",
      content: String.raw`
        <p><strong>Single Input Single Output (SISO)</strong>—one transmit antenna and one receive antenna (\(L = 1\))—is the simplest wireless link and serves as our baseline throughout this module. Its weakness is fundamental: when that single path enters a deep fade, the entire link fails.</p>
        <p>This module builds the complete solution step by step:</p>
        <ul>
          <li><strong>Multipath Propagation &amp; Path Length:</strong> Why extra path distance turns into phase shift, constructive boosting, or destructive cancellation.</li>
          <li><strong>Diversity in Wireless Communication:</strong> How independent redundancy slashes outage probability and bit error rate (BER).</li>
          <li><strong>Combining Techniques:</strong> Selection Combining (SC), Equal Gain Combining (EGC), and Maximal Ratio Combining (MRC).</li>
          <li><strong>4-Quadrant Diversity:</strong> Time (including block interleaving, ARQ, THSS, TDMA), Frequency, Space, and Polarization diversity.</li>
          <li><strong>Single Input Multiple Output (SIMO):</strong> One transmit antenna feeding \(N\) receive antennas, modeled cleanly with vectors and complex weights.</li>
        </ul>
        <div class="callout callout-tip">
          <strong>Looking Ahead:</strong> Multi-transmit techniques—<strong>MISO</strong> (Multiple Input Single Output, e.g., Alamouti \(2\times 1\)) and <strong>MIMO</strong> (Multiple Input Multiple Output)—are covered next in Module 8.
        </div>
      `
    },

    {
      id: "mod-7-phase-interference",
      title: "7.2 Multipath, Sinusoids, Phase Difference & Interference",
      slideRefs: "Lec 7, Slides 5–11",
      content: String.raw`
        <p>Multipath propagation sends copies of the same radio wave along different paths—for example, a direct path \(L_1\) and a reflected path \(L_2\) bouncing off a building or the ground:</p>
        <div class="math-block">$$\Delta L = L_2 - L_1 \;\longrightarrow\; \Delta\phi = \frac{2\pi\,\Delta L}{\lambda} \;\longrightarrow\; \text{Constructive or Destructive Interference}$$</div>

        <h4>Reading a Sinusoidal Wave: Five Key Points &amp; Point X</h4>
        <p>Before comparing two waves, remember that <strong>phase</strong> tells you <em>how far through one cycle you are</em>, while <strong>amplitude</strong> tells you the wave's height at that instant. One full cycle equals \(360^\circ = 2\pi\text{ radians} = T\text{ seconds}\); after \(360^\circ\), the exact same shape repeats.</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Phase (deg)</th><th>Phase (rad)</th><th>Time Fraction</th><th>\(\sin(\text{phase})\)</th><th>Wave Behavior</th></tr>
            </thead>
            <tbody>
              <tr><td>\(0^\circ\)</td><td>\(0\)</td><td>\(0\) (start)</td><td>\(0\)</td><td>Crossing zero, rising</td></tr>
              <tr><td>\(90^\circ\)</td><td>\(\pi/2\)</td><td>\(T/4\)</td><td>\(+1\)</td><td>Positive peak</td></tr>
              <tr><td>\(180^\circ\)</td><td>\(\pi\)</td><td>\(T/2\)</td><td>\(0\)</td><td>Crossing zero, falling</td></tr>
              <tr><td>\(270^\circ\)</td><td>\(3\pi/2\)</td><td>\(3T/4\)</td><td>\(-1\)</td><td>Negative peak</td></tr>
              <tr><td>\(360^\circ\)</td><td>\(2\pi\)</td><td>\(T\)</td><td>\(0\)</td><td>Cycle complete; repeats</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Reading any arbitrary point (Lecture Example — Point X at \(135^\circ\)):</strong></p>
        <ul>
          <li><strong>Position:</strong> \(135^\circ = 0.75\pi\text{ rad} = 3/8\) of a cycle (\(3T/8\)), sitting between the \(90^\circ\) peak and the \(180^\circ\) zero crossing on the way down.</li>
          <li><strong>Height:</strong> \(\sin(135^\circ) = \sqrt{2}/2 \approx 0.707\) (about 71% of peak, still positive).</li>
          <li><strong>Periodicity:</strong> The exact same phase and height repeat every \(360^\circ\): \(135^\circ \to 495^\circ \to 855^\circ\).</li>
        </ul>

        <h4>The Phase Difference Equation</h4>
        <div class="math-block">$$\Delta\phi = \frac{2\pi \times \Delta L}{\lambda}\text{ (rad)} \qquad\Longleftrightarrow\qquad \Delta\phi^\circ = 360^\circ \times \frac{\Delta L}{\lambda}$$</div>
        <p>Here \(\Delta L\) is the extra path length (meters), \(\lambda\) is the carrier wavelength (meters), and \(\Delta\phi\) is the phase difference at the receiver. <strong>Wavelength converts physical distance into phase angle.</strong></p>

        <div class="diagram-slot" data-diagram="phase-interference-waves"></div>

        <h4>Constructive, Intermediate &amp; Destructive Interference</h4>
        <p>Assuming the same frequency and medium, aligned polarization, equal incoming amplitudes \(A\), and no extra source or reflection phase flip, adding two waves point by point produces:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Extra Path \(\Delta L\)</th><th>Phase \(\Delta\phi\)</th><th>Alignment</th><th>Result Amplitude</th><th>Outcome</th></tr>
            </thead>
            <tbody>
              <tr><td>\(0\lambda,\; 1\lambda,\; 2\lambda,\; \dots\)</td><td>\(0^\circ,\; 360^\circ,\; \dots\)</td><td>In phase (peaks meet peaks)</td><td>\(2A\)</td><td><span class="badge badge-green">Constructive</span></td></tr>
              <tr><td>\(0.25\lambda = \lambda/4\)</td><td>\(90^\circ\)</td><td>Quadrature (quarter cycle shift)</td><td>\(\sqrt{2}\,A \approx 1.41A\)</td><td><span class="badge badge-amber">Intermediate</span></td></tr>
              <tr><td>\(0.5\lambda,\; 1.5\lambda,\; 2.5\lambda,\; \dots\)</td><td>\(180^\circ,\; 540^\circ,\; \dots\)</td><td>Out of phase (peaks meet troughs)</td><td>\(0\)</td><td><span class="badge badge-red">Destructive</span></td></tr>
            </tbody>
          </table>
        </div>

        <h4>Wavelength-to-Distance Spatial Snapshot (\(\lambda = 2\text{ m}\))</h4>
        <p>One wavelength is the physical distance occupied by one full cycle, so the number of cycles along a path of length \(L\) is \(L/\lambda\). For \(\lambda = 2\text{ m}\) (every 2 m adds one full cycle):</p>
        <ul>
          <li><strong>Path \(L_1 = 10\text{ m}\):</strong> \(10 / 2 = 5\) complete cycles.</li>
          <li><strong>Path \(L_2 = 11\text{ m}\):</strong> \(11 / 2 = 5.5\) cycles (5 full cycles plus an extra half-cycle over the last 1 m).</li>
          <li><strong>Case A (Equal paths: \(L_1 = 10\text{ m},\; L_2 = 10\text{ m}\)):</strong> \(\Delta L = 0\text{ m} = 0\lambda \implies \Delta\phi = 0^\circ\) &rarr; <strong>Constructive</strong> (amplitude \(2A\)). Adding a full \(2\text{ m}\) (\(1\lambda\)) also stays constructive.</li>
          <li><strong>Case B (\(L_1 = 10\text{ m},\; L_2 = 11\text{ m}\)):</strong> \(\Delta L = 1\text{ m} = 0.5\lambda \implies \Delta\phi = 180^\circ\) &rarr; <strong>Destructive</strong> (ideal equal waves cancel to \(0\)).</li>
        </ul>
        <div class="callout callout-tip">
          <strong>Key Mental Model:</strong> Interference never depends on how long \(L_1\) or \(L_2\) is alone—it depends solely on their <strong>difference \(\Delta L\) relative to \(\lambda\)</strong>.
        </div>
      `
    },

    {
      id: "mod-7-diversity-concept",
      title: "7.3 Diversity Concept, Analogies & Goals",
      slideRefs: "Lec 7, Slides 12–16",
      content: String.raw`
        <p>If one wireless path randomly suffers destructive cancellation, the smartest way to beat it is <strong>independent redundancy</strong>—sending or receiving copies of the same information over paths that do <em>not</em> fade together.</p>

        <h4>Two Classic Analogies</h4>
        <ul>
          <li><strong>The Coin Analogy (Slide 12):</strong> Flipping a fair coin once gives \(P(\text{at least one H}) = 1/2 = 50\%\). Flipping two independent coins gives \(\{HH, HT, TH, TT\} \Rightarrow 3/4 = 75\%\). Flipping four independent coins yields \(2^4 = 16\) outcomes, 15 of which contain a head: \(15/16 \approx \mathbf{93.75\%}\)! More independent tries dramatically slash the chance that every single try fails.</li>
          <li><strong>The Biological Analogy (Slide 13):</strong> Humans have two kidneys and two lungs (<em>redundancy</em>). If one organ is impaired (<em>impairment</em>), the other sustains life (<em>backup paths improve reliability</em>).</li>
        </ul>

        <h4>Countering Deep Fades</h4>
        <p>When a transmitter's signal reaches a receiver via multiple paths (e.g., direct path, building reflection, ground reflection), Path 1 may dip sharply below the SNR detection threshold (a deep fade) at the exact moment Path 2 stays strong. Feeding both into a <strong>combiner</strong> yields a clean output—success is guaranteed as long as <em>at least one</em> independent branch maintains acceptable SNR.</p>

        <h4>Multipath vs. Diversity (Exam Favorite!)</h4>
        <div class="callout callout-high-yield">
          <strong>High-Yield (Old Final 2025–2026 MCQs 26 &amp; 27):</strong> Memorize this exact distinction—<em>multipath is what the environment does to a signal; diversity is what the system architect does about it.</em>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Dimension</th><th>Multipath</th><th>Diversity</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Nature</strong></td><td>An environmental propagation effect</td><td>An intentional reliability technique</td></tr>
              <tr><td><strong>Control</strong></td><td>Naturally occurring; <strong>uncontrolled</strong></td><td>Created <strong>intentionally</strong> by system design</td></tr>
              <tr><td><strong>Typical Effect</strong></td><td>Often harmful: fading, distortion, ISI</td><td>Generally beneficial: combats fading, boosts SNR</td></tr>
              <tr><td><strong>Purpose</strong></td><td>A fundamental channel impairment</td><td>Engineered specifically to improve link reliability</td></tr>
            </tbody>
          </table>
        </div>

        <h4>Six Key Goals of Diversity</h4>
        <ol>
          <li><strong>Improve Signal Reliability:</strong> Cuts the chance of deep fades and link drops.</li>
          <li><strong>Enhance Coverage:</strong> Maintains connectivity in challenging urban/indoor environments.</li>
          <li><strong>Reduce Bit Error Rate (BER):</strong> Turns noisy, error-prone reception into accurate detection.</li>
          <li><strong>Increase Capacity &amp; Throughput:</strong> Supports higher effective data rates and efficiency.</li>
          <li><strong>Combat Multipath Fading:</strong> Mitigates destructive interference from reflections and obstacles.</li>
          <li><strong>Improve Quality of Service (QoS):</strong> Delivers smoother voice, video, and data experiences.</li>
        </ol>
      `
    },

    {
      id: "mod-7-diversity-order-ber",
      title: "7.4 Failure Probability, Diversity Order L & BER Scaling",
      slideRefs: "Lec 7, Slides 17–20",
      content: String.raw`
        <p>The reliability benefit of diversity grows <strong>exponentially</strong> with the number of statistically independent branches, called the <strong>diversity order \(L\)</strong>.</p>

        <h4>Step-by-Step Outage / Failure Probability</h4>
        <p>Let \(P_A, P_B, P_C, \dots\) be the probabilities that each independent branch fades below threshold. The whole transmission fails <em>only if every copy fades at the same time</em>:</p>
        <div class="math-block">$$P_{\text{failure}} = P_A \times P_B \times P_C \cdots$$</div>
        <p>If all \(L\) independent branches share the same fading probability \(p\) (\(0 \le p \le 1\)):</p>
        <div class="math-block">$$P_{\text{failure}} = p^L \qquad\text{and}\qquad P_{\text{success}} = 1 - P_{\text{failure}} = 1 - p^L$$</div>

        <h4>Rayleigh Fading Deep-Fade &amp; BER Scaling</h4>
        <p>In a Rayleigh fading channel (high-SNR approximation), the probability that a single branch suffers a deep fade drops inversely with linear SNR:</p>
        <div class="math-block">$$p \approx \frac{1}{\text{SNR}} \qquad\Longrightarrow\qquad \text{BER} \propto p^L \approx \frac{1}{\text{SNR}^L}$$</div>
        <p>Notice what \(L\) does on a semi-log plot (log BER vs. SNR in dB): it changes the <strong>slope</strong>! Without diversity (\(L = 1\)), every \(+10\text{ dB}\) of SNR lowers BER by one decade (\(10^{-1}\)). With \(L = 4\), every \(+10\text{ dB}\) slashes BER by <strong>four decades</strong> (\(10^{-4}\))!</p>

        <div class="diagram-slot" data-diagram="diversity-gain-curves"></div>

        <h4>Reading the Lecture Curves (Approximate Plot Values)</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Diversity Order \(L\)</th><th>\(P_{\text{failure}}\) curve (Slide 18)</th><th>Approx. SNR for \(\text{BER} = 10^{-6}\) (Slide 20)</th></tr>
            </thead>
            <tbody>
              <tr><td>\(L = 1\) (No diversity / SISO)</td><td>\(\sim 2\times 10^{-2}\) at \(40\text{ dB}\)</td><td>\(\sim 39\text{ dB}\)</td></tr>
              <tr><td>\(L = 2\)</td><td>\(\sim 2.5\text{–}3\times 10^{-4}\) at \(40\text{ dB}\)</td><td>\(\sim 30\text{ dB}\) (\(\sim 9\text{ dB}\) saved!)</td></tr>
              <tr><td>\(L = 3\)</td><td>Reaches \(10^{-5}\) near \(\sim 36\text{–}37\text{ dB}\)</td><td>\(\sim 26\text{ dB}\) (\(\sim 13\text{ dB}\) saved!)</td></tr>
              <tr><td>\(L = 4\)</td><td>Reaches \(10^{-5}\) near \(\sim 29\text{ dB}\)</td><td>\(\sim 22.5\text{ dB}\) (\(\sim 16.5\text{ dB}\) saved!)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-trap">
          <strong>Exam Trap (Old Final 2025–2026 MCQ 28):</strong> Increasing diversity order \(L\) <strong>reduces</strong> failure probability as \(p^L\) (since \(0 \le p \le 1\), raising a fraction to a higher power makes it <em>smaller</em>!). A common mistake is thinking higher \(L\) increases failure—it does the exact opposite!
        </div>
      `
    },

    {
      id: "mod-7-combining",
      title: "7.5 Signal Combining Strategies: SC, EGC & MRC",
      slideRefs: "Lec 7, Slides 21–26, 40–41",
      content: String.raw`
        <p>Capturing \(N\) independent signal branches is only half the battle. Next, the receiver must <strong>process and combine</strong> them to fight deep fades and maximize SNR. Three classic strategies span the trade-off between simplicity and optimal performance:</p>

        <div class="diagram-slot" data-diagram="combining-sc-egc-mrc"></div>

        <h4>1. Selection Combining (SC) — "Pick the Strongest"</h4>
        <p>The receiver monitors all \(N\) branches through a switch (selector) and forwards <strong>only the single best branch</strong>—no phase alignment required:</p>
        <div class="math-block">$$y = \max_i |y_i| \qquad\qquad \text{SNR}_{\text{SC}} = \max_{i \in \{1,\dots,N\}} \frac{|h_i|^2 P}{N_0} = \max_i \gamma_i$$</div>
        <p>where \(P\) is transmit power, \(N_0\) is noise power spectral density (noise power per branch), and \(|h_i|^2\) is the channel power gain on branch \(i\).</p>
        <ul>
          <li><strong>Pros:</strong> Very simple, low complexity, needs only <strong>one RF receiver chain</strong> behind a switch, gives immediate protection against deep fades.</li>
          <li><strong>Con:</strong> <strong>Limited diversity/array gain</strong>—the useful signal energy in the other \((N - 1)\) antennas is completely thrown away!</li>
        </ul>

        <h4>2. Equal Gain Combining (EGC) — "Align Phases, Add Equally"</h4>
        <p>Instead of throwing weak branches away, EGC <strong>removes each branch's phase rotation</strong> (co-phasing using unit-magnitude weights \(w_i = e^{-j\phi_i}\)) and adds all branches with <strong>equal weight</strong>. For \(N\) branches with equal noise power, its output SNR is:</p>
        <div class="math-block">$$\text{SNR}_{\text{EGC}} = \frac{1}{N}\left(\sum_{i=1}^{N}\sqrt{\gamma_i}\right)^2$$</div>
        <p>EGC recovers nearly all of MRC's gain without needing to measure channel amplitudes—only phases—making it a smart middle ground.</p>

        <h4>3. Maximal Ratio Combining (MRC) — "The Optimal Synthesis"</h4>
        <p>MRC applies a <strong>complex weight \(w_i\)</strong> to every branch and sums them: \(y = \sum_{i=1}^{N} w_i y_i\). It both <strong>co-phases</strong> every branch so signal copies add constructively <em>and</em> <strong>weights stronger (or cleaner) branches more heavily</strong>:</p>
        <ul>
          <li><strong>Equal noise power on every branch:</strong> \(w_i = h_i^*\). Writing \(h_i = |h_i|e^{j\phi_i}\), its conjugate \(h_i^* = |h_i|e^{-j\phi_i}\) flips the phase sign so \(h_i^* h_i = |h_i|^2\)—strictly real and positive! All signal terms align in phase and count proportionally to their strength.</li>
          <li><strong>Different noise powers across branches:</strong> \(w_i \propto \dfrac{h_i^*}{\sigma_{ni}^2}\), where \(\sigma_{ni}^2\) is the noise power in branch \(i\). Same phase fix, but noisier branches get down-weighted.</li>
        </ul>
        <div class="math-block">$$\text{SNR}_{\text{MRC}} = \sum_{i=1}^{N} \frac{|h_i|^2 P}{N_0} = \sum_{i=1}^{N} \gamma_i$$</div>
        <div class="callout callout-high-yield">
          <strong>Golden Rule of MRC:</strong> MRC simply <strong>adds the linear branch SNRs</strong> (\(\gamma_1 + \gamma_2 + \dots + \gamma_N\))! It is mathematically proven to achieve the highest possible output SNR of any linear combiner. (Note: multiplying all weights by a common nonzero constant does <em>not</em> change SNR.)
        </div>

        <h4>Critical System Requirement: Channel State Information (CSI)</h4>
        <p>To compute \(w_i = h_i^*\), the receiver must accurately estimate every changing channel \(h_i\) in <strong>real time</strong>—that knowledge is called <strong>CSI</strong>. Wrong or stale CSI causes misaligned phase combining and destroys the diversity gain. That real-time estimation plus \(N\) full RF receiver chains is the price of MRC's optimality.</p>
      `
    },

    {
      id: "mod-7-four-quadrant",
      title: "7.6 The 4-Quadrant Diversity Model & Frequency Diversity",
      slideRefs: "Lec 7, Slides 27–29",
      content: String.raw`
        <p>Any physical dimension that causes two copies of a signal to fade independently can create diversity. Wireless systems organize these into <strong>four quadrants</strong>:</p>

        <div class="diagram-slot" data-diagram="four-quadrant-diversity"></div>

        <ol>
          <li><strong>Time Diversity:</strong> Send copies of the same information at different times separated by more than the <strong>coherence time</strong>: \(\Delta t &gt; T_c\).</li>
          <li><strong>Frequency Diversity:</strong> Send or spread the same information over different carrier frequencies separated by more than the <strong>coherence bandwidth</strong>: \(\Delta f &gt; B_c\).</li>
          <li><strong>Spatial (Antenna) Diversity:</strong> Use multiple antennas separated physically by more than the <strong>coherence distance</strong>: \(d &gt; d_c\) (typically \(d \ge \lambda/2\) on handsets).</li>
          <li><strong>Polarization Diversity:</strong> Transmit/receive on orthogonal polarization states—e.g., Vertical (V) and Horizontal (H) E-fields—leveraging the fact that reflections affect V and H differently.</li>
        </ol>

        <h4>Frequency Diversity Deep Dive</h4>
        <p>Frequency diversity transmits the same data across carriers separated by a gap \(\Delta f\). Crucially, it <strong>does not require multiple antennas</strong>—a single antenna can send across separated carriers or subcarriers.</p>
        <ul>
          <li><strong>\(\Delta f &gt; B_c\) (SUCCESS):</strong> Fading on Carrier 1 is statistically uncorrelated with Carrier 2. Even if Carrier 1 plunges into a deep fade below threshold, Carrier 2 stays strong &rarr; full diversity gain!</li>
          <li><strong>\(\Delta f &lt; B_c\) (FAILURE):</strong> Both carriers lie inside the same coherence bandwidth, so they experience nearly identical fading and dive below threshold <em>together</em> &rarr; diversity benefit collapses!</li>
        </ul>
        <p><strong>Real-World Examples:</strong> FHSS (Frequency-Hopping Spread Spectrum), DSSS (Direct-Sequence Spread Spectrum), <strong>OFDM</strong>, and multicarrier systems.</p>
        <div class="callout callout-trap">
          <strong>Exam Trap (Old Final 2025–2026 MCQ 30):</strong> Frequency diversity requires \(\mathbf{\Delta f &gt; B_c}\), <em>never</em> \(\Delta f &lt; B_c\)! Think: you want the two carriers far enough apart that a single multipath notch can't swallow both at once.
        </div>
      `
    },

    {
      id: "mod-7-time-diversity",
      title: "7.7 Time Diversity: Interleaving, ARQ, THSS & TDMA",
      slideRefs: "Lec 7, Slides 30–36",
      content: String.raw`
        <p><strong>Time diversity</strong> sends or recovers the same information at different moments in time so a brief fade or <strong>burst error</strong> damages only part of a message rather than wiping it all out at once. The four main techniques are:</p>
        <ol>
          <li><strong>Interleaving</strong> — Shuffles coded symbols across time to break up burst errors.</li>
          <li><strong>Automatic Repeat reQuest (ARQ)</strong> — Requests retransmission when errors are detected.</li>
          <li><strong>Time-Hopping Spread Spectrum (THSS)</strong> — Transmits narrow pulses in non-consecutive hopped time slots.</li>
          <li><strong>Multiple Time Slots in TDMA</strong> — Assigns different users/transmissions to separated slots inside a frame.</li>
        </ol>

        <h4>1. Block Interleaving (4&times;4): Write by Rows, Send by Columns</h4>
        <p>Suppose we have <strong>4 coded blocks</strong> (A, B, C, D) of <strong>4 symbols each</strong>, and our error-correcting code can fix at most <strong>1 error per block</strong>.</p>
        <div class="diagram-slot" data-diagram="block-interleaving-4x4"></div>

        <p><strong>Step 1 — Write by ROWS (buffer the full matrix at TX):</strong></p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Block</th><th>Symbol 1</th><th>Symbol 2</th><th>Symbol 3</th><th>Symbol 4</th></tr></thead>
            <tbody>
              <tr><td><strong>Block A</strong></td><td>A1</td><td>A2</td><td>A3</td><td>A4</td></tr>
              <tr><td><strong>Block B</strong></td><td>B1</td><td>B2</td><td>B3</td><td>B4</td></tr>
              <tr><td><strong>Block C</strong></td><td>C1</td><td>C2</td><td>C3</td><td>C4</td></tr>
              <tr><td><strong>Block D</strong></td><td>D1</td><td>D2</td><td>D3</td><td>D4</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Step 2 — Read out &amp; transmit by COLUMNS:</strong></p>
        <p><code>A1 B1 C1 D1 | A2 B2 C2 D2 | <strong>[A3 B3 C3 D3]</strong> | A4 B4 C4 D4</code></p>
        <p>Within any single block, neighboring symbols are now <strong>4 slots apart</strong> on the air. Now imagine a short fade wipes out 4 consecutive transmitted symbols: <code>A3, B3, C3, D3</code>.</p>

        <p><strong>Step 3 — De-interleave at RX (fill by columns, read by rows):</strong></p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Block</th><th>Col 1</th><th>Col 2</th><th>Col 3 (Burst!)</th><th>Col 4</th><th>Errors in Block</th></tr></thead>
            <tbody>
              <tr><td><strong>Block A</strong></td><td>A1</td><td>A2</td><td><strong style="color:var(--svg-red, #dc2626)">A3 (error)</strong></td><td>A4</td><td>1 &rarr; Fixed!</td></tr>
              <tr><td><strong>Block B</strong></td><td>B1</td><td>B2</td><td><strong style="color:var(--svg-red, #dc2626)">B3 (error)</strong></td><td>B4</td><td>1 &rarr; Fixed!</td></tr>
              <tr><td><strong>Block C</strong></td><td>C1</td><td>C2</td><td><strong style="color:var(--svg-red, #dc2626)">C3 (error)</strong></td><td>C4</td><td>1 &rarr; Fixed!</td></tr>
              <tr><td><strong>Block D</strong></td><td>D1</td><td>D2</td><td><strong style="color:var(--svg-red, #dc2626)">D3 (error)</strong></td><td>D4</td><td>1 &rarr; Fixed!</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>WITH interleaving:</strong> Each block has <strong>1 error</strong> &rarr; within the code's 1-error limit &rarr; <strong>all 4 blocks fully recovered!</strong></li>
          <li><strong>WITHOUT interleaving:</strong> Blocks sent whole (<code>[A1 A2 A3 A4] B1 B2…</code>) &rarr; the same 4-symbol burst erases <strong>all of Block A</strong> (4 errors &gt; 1-error limit) &rarr; Block A is lost for good!</li>
          <li><strong>General rule:</strong> Interleaving \(N\) blocks converts a burst of up to \(N\) consecutive symbols into at most <strong>1 error per block</strong>.</li>
        </ul>
        <div class="callout callout-trap">
          <strong>Key Caveat:</strong> Interleaving <strong>never removes errors</strong>—the total count is still 4! It only <em>disperses</em> a burst so forward error correction (FEC) can repair every block. The cost is <strong>extra latency (delay)</strong> from buffering the entire matrix at both ends.
        </div>

        <h4>2. Automatic Repeat reQuest (ARQ)</h4>
        <p>When a packet arrives corrupted, the receiver sends back a <strong>NACK</strong> (or detects the error via timeout) and the sender <strong>retransmits</strong> the packet later—ideally once the channel fade has passed. Sequence: <code>Data &rarr; NACK &rarr; Retransmission</code>. Used ubiquitously in <strong>TCP/IP, LTE, and Wi-Fi</strong>.</p>

        <h4>3. Time-Hopping Spread Spectrum (THSS) &amp; TDMA</h4>
        <ul>
          <li><strong>THSS:</strong> Sends narrow signal pulses in hopped, non-consecutive time slots so short bursts of noise/interference hit only a few pulses. Commonly used in <strong>Ultra-Wideband (UWB)</strong> systems.</li>
          <li><strong>TDMA (Multiple Time Slots):</strong> Splits one TDMA frame sequentially across slots (<code>User 1 | User 2 | User 3 | User 4</code>), reducing the chance that all transmissions are hit simultaneously.</li>
        </ul>
      `
    },

    {
      id: "mod-7-space-diversity",
      title: "7.8 Space Diversity: Spacing Rules & Combining Comparison",
      slideRefs: "Lec 7, Slides 37–41",
      content: String.raw`
        <p>With a <strong>single antenna</strong>, multipath copies add directly at that one point in space. Out-of-phase cancellation creates a <strong>deep fade 20–30 dB below normal</strong> that can break the link regardless of transmit power. Yet fades are <strong>highly local in space</strong>: a second spot just half a wavelength away can simultaneously enjoy a strong peak!</p>

        <h4>How Far Apart Must Antennas Be?</h4>
        <ul>
          <li><strong>Mobile handsets:</strong> At least \(\mathbf{d \ge \lambda/2}\) decorrelates branches—for example, at \(2\text{ GHz}\) (\(\lambda = 15\text{ cm}\)), \(\lambda/2 = \mathbf{7.5\text{ cm}}\).</li>
          <li><strong>Rooftop base stations:</strong> Fewer nearby scatterers mean a narrower angular spread, so base stations need much larger spacing—<strong>several to tens of wavelengths</strong>.</li>
          <li><strong>Fade-time payoff:</strong> Because separated branches fade almost independently, deep-fade outage time drops dramatically from <strong>\(10\% \to 1\%\)</strong> going from 1 branch to 2 branches (\(p = 0.1 \implies p^2 = 0.01\))!</li>
        </ul>

        <h4>Side-by-Side Comparison: Branch 1 = 0 dB, Branch 2 = 3 dB (Slide 41)</h4>
        <p>Converting to linear SNR gives \(\gamma_1 = 10^{0/10} = 1\) and \(\gamma_2 = 10^{3/10} \approx 2\). Compare all three combiners on the exact same two branches:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Method</th><th>What the Receiver Does</th><th>Linear Formula</th><th>Output SNR Here</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Selection (SC)</strong></td><td>Keeps only the strongest branch</td><td>\(\max(\gamma_1, \gamma_2) = 2\)</td><td><strong>\(3.0\text{ dB}\)</strong> (best branch)</td></tr>
              <tr><td><strong>Equal-Gain (EGC)</strong></td><td>Co-phases both, adds with equal weights</td><td>\(\tfrac{1}{2}(\sqrt{1}+\sqrt{2})^2 \approx 2.91\)</td><td><strong>\(4.6\text{ dB}\)</strong></td></tr>
              <tr><td><strong>Maximal-Ratio (MRC)</strong></td><td>Co-phases both, weights by SNR/channel</td><td>\(\gamma_1 + \gamma_2 = 1 + 2 = 3\)</td><td><strong>\(4.8\text{ dB}\)</strong> (optimal!)</td></tr>
            </tbody>
          </table>
        </div>
        <p><em>Note on the SC Switch Example (Slide 40):</em> If Branch 1 has SNR = 4 dB and Branch 2 has SNR = 11 dB, SC simply outputs Branch 2 (11 dB) and throws away Branch 1's energy—cheap (one receiver chain), no phase alignment needed, but suboptimal.</p>
      `
    },

    {
      id: "mod-7-simo-mrc",
      title: "7.9 SIMO Architecture, Vector Model & Complex Numbers Primer",
      slideRefs: "Lec 7, Slides 42–49",
      content: String.raw`
        <p><strong>Single Input Multiple Output (SIMO)</strong> uses <strong>1 transmit antenna</strong> and <strong>\(N\) receive antennas</strong>. Each receive antenna \(i\) sees its own independent fading channel \(h_i(t)\) and its own additive white Gaussian noise (AWGN) \(n_i(t)\):</p>

        <h4>Single-Branch &amp; Complete Vector Model</h4>
        <div class="math-block">$$y_i(t) = x(t)\,h_i(t) + n_i(t) \qquad (i = 1, 2, \dots, N)$$</div>
        <p>Stacking all \(N\) receive equations into column vectors gives the compact SIMO vector equation:</p>
        <div class="math-block">$$\mathbf{y}(t) = x(t)\,\mathbf{H}(t) + \mathbf{n}(t)$$</div>
        <div class="math-block">$$\mathbf{y}(t) = \begin{bmatrix} y_1(t) \\ y_2(t) \\ \vdots \\ y_N(t) \end{bmatrix}, \quad \mathbf{H}(t) = \begin{bmatrix} h_1(t) \\ h_2(t) \\ \vdots \\ h_N(t) \end{bmatrix}, \quad \mathbf{n}(t) = \begin{bmatrix} n_1(t) \\ n_2(t) \\ \vdots \\ n_N(t) \end{bmatrix}$$</div>
        <p>Written inline as row transposes: \(\mathbf{y} = [y_1,\dots,y_N]^T\), \(\mathbf{H} = [h_1,\dots,h_N]^T\), \(\mathbf{n} = [n_1,\dots,n_N]^T\), where \(T\) denotes the transpose turning a row into a column vector.</p>

        <div class="callout callout-tip">
          <strong>Gentle Complex Numbers Cheat Sheet (Zero-to-Hero!):</strong>
          Wireless channels both <em>scale</em> (change amplitude) and <em>rotate</em> (shift phase) a wave. We pack both effects into one complex number \(h = a + bj\) (where \(j = \sqrt{-1}\)):
          <ul>
            <li><strong>Conjugate \(h^*\):</strong> Just flip the sign of the \(j\) part! \((a + bj)^* = a - bj\). Physically, this reverses the phase rotation.</li>
            <li><strong>Squared magnitude (channel power) \(|h|^2\):</strong> \(a^2 + b^2\). Always real and non-negative!</li>
            <li><strong>Why \(h^* \cdot h = |h|^2\):</strong> \((a-bj)(a+bj) = a^2 + b^2\) (the \(j\) terms cancel completely!).</li>
            <li><strong>Multiplying two complex numbers:</strong> Use FOIL and remember \(j^2 = -1\): \((a+bj)(c+dj) = (ac - bd) + (ad + bc)j\).</li>
          </ul>
        </div>

        <div class="diagram-slot" data-diagram="simo-mrc-architecture"></div>

        <h4>Splitting Signal &amp; Noise in MRC</h4>
        <p>When we multiply each received signal \(y_i = h_i x + n_i\) by its conjugate weight \(w_i = h_i^*\), the signal and noise stay cleanly separated:</p>
        <div class="math-block">$$w_i y_i = h_i^*(h_i x + n_i) = \underbrace{|h_i|^2\,x}_{\text{in-phase signal}} + \underbrace{h_i^*\,n_i}_{\text{weighted noise}}$$</div>
        <p>Adding across all \(N\) branches gives \(z = \sum w_i y_i = G\,x + \sum h_i^* n_i\), where \(G = \sum |h_i|^2\) is the total channel power. Dividing by \(G\) normalizes the gain so the estimate lands right on top of the transmitted symbol \(x\):</p>
        <div class="math-block">$$\hat{x} = \frac{z}{G} = \frac{\sum_{i=1}^{N} h_i^* y_i}{\sum_{i=1}^{N} |h_i|^2}$$</div>
        <p>See <strong>Worked Example 6</strong> below for the complete line-by-line \(1\times 2\) SIMO MRC numerical solution from Slides 46–49 (\(\hat{x} = 1.0736 - 0.0152j\), \(\text{SNR}_{\text{MRC}} = 12.5 = 10.97\text{ dB}\)).</p>
      `
    }
  ],

  formulas: [
    {
      name: "Path-to-Phase Conversion",
      latex: String.raw`\Delta\phi = \frac{2\pi\,\Delta L}{\lambda} \quad (\text{rad}) \qquad\text{or}\qquad \Delta\phi^\circ = 360^\circ\frac{\Delta L}{\lambda}`,
      variables: [
        { symbol: String.raw`\Delta L`, desc: "Path-length difference (L2 − L1)", unit: "m" },
        { symbol: String.raw`\lambda`, desc: "Wavelength (c / f)", unit: "m" }
      ],
      notes: "0λ, 1λ, 2λ → constructive (2A); 0.25λ → intermediate (√2 A); 0.5λ, 1.5λ → destructive (0)."
    },
    {
      name: "Diversity Failure & Success Probability",
      latex: String.raw`P_{\text{failure}} = p^L, \qquad P_{\text{success}} = 1 - p^L`,
      variables: [
        { symbol: "p", desc: "Single-branch fading probability (0 ≤ p ≤ 1)", unit: "prob." },
        { symbol: "L", desc: "Diversity order (number of independent branches)", unit: "—" }
      ],
      notes: "For non-identical branches: P_failure = P_A × P_B × P_C ..."
    },
    {
      name: "Rayleigh High-SNR BER Scaling",
      latex: String.raw`p \approx \frac{1}{\text{SNR}}, \qquad \text{BER} \propto p^L \approx \frac{1}{\text{SNR}^L}`,
      variables: [
        { symbol: String.raw`\text{SNR}`, desc: "Average linear SNR (NOT dB!)", unit: "ratio" },
        { symbol: "L", desc: "Diversity order", unit: "—" }
      ],
      notes: "Diversity order L sets the slope of log(BER) vs. SNR(dB)."
    },
    {
      name: "Selection Combining (SC) Output SNR",
      latex: String.raw`\text{SNR}_{\text{SC}} = \max_{i \in \{1,\dots,N\}} \frac{|h_i|^2 P}{N_0} = \max_i \gamma_i`,
      variables: [
        { symbol: String.raw`|h_i|^2`, desc: "Channel power gain of branch i", unit: "—" },
        { symbol: "P", desc: "Transmit power", unit: "W" },
        { symbol: "N_0", desc: "Noise power per branch", unit: "W" }
      ],
      notes: "Also y = max_i |y_i|. Keeps only 1 branch; discards N−1 branches."
    },
    {
      name: "Equal Gain Combining (EGC) Output SNR",
      latex: String.raw`\text{SNR}_{\text{EGC}} = \frac{1}{N}\left(\sum_{i=1}^{N}\sqrt{\gamma_i}\right)^2`,
      variables: [
        { symbol: String.raw`\gamma_i`, desc: "Linear SNR of branch i", unit: "ratio" },
        { symbol: "N", desc: "Number of combined branches", unit: "—" }
      ],
      notes: "Co-phases all branches and sums with equal weights (equal noise power)."
    },
    {
      name: "Maximal Ratio Combining (MRC) Weights & SNR",
      latex: String.raw`w_i = h_i^* \;\left(\text{or } \frac{h_i^*}{\sigma_{ni}^2}\right), \qquad \text{SNR}_{\text{MRC}} = \sum_{i=1}^{N}\gamma_i = \sum_{i=1}^{N}\frac{|h_i|^2 P}{N_0}`,
      variables: [
        { symbol: String.raw`h_i^*`, desc: "Complex conjugate of channel h_i", unit: "—" },
        { symbol: String.raw`\sigma_{ni}^2`, desc: "Noise power in branch i (unequal noise case)", unit: "W" }
      ],
      notes: "Optimal linear combiner. Requires accurate real-time CSI."
    },
    {
      name: "SIMO Vector Model & Normalized MRC Estimate",
      latex: String.raw`\mathbf{y}(t) = x(t)\mathbf{H}(t) + \mathbf{n}(t), \qquad \hat{x} = \frac{\sum_{i=1}^{N} h_i^* y_i}{\sum_{i=1}^{N} |h_i|^2}`,
      variables: [
        { symbol: String.raw`\mathbf{y}, \mathbf{H}, \mathbf{n}`, desc: "N × 1 column vectors", unit: "—" },
        { symbol: String.raw`G = \sum |h_i|^2`, desc: "Total channel power normalization factor", unit: "—" }
      ],
      notes: "w_i y_i = |h_i|^2 x + h_i^* n_i cleanly separates signal and noise."
    },
    {
      name: "Space / Frequency / Time Decorrelation Conditions",
      latex: String.raw`\Delta t > T_c, \qquad \Delta f > B_c, \qquad d > d_c \;\;(\approx \lambda/2\text{ on handsets})`,
      variables: [
        { symbol: "T_c, B_c, d_c", desc: "Coherence time, coherence bandwidth, coherence distance", unit: "s, Hz, m" }
      ],
      notes: "Violating these makes branches fade together, erasing diversity gain."
    }
  ],

  workedExamples: [
    {
      id: "we-7-1",
      title: "Path-Length Difference, Phase Shift & Interference Type",
      source: "[Lec 7, Slides 7–11]",
      problem: String.raw`Two waves of equal amplitude \(A = 1\) and wavelength \(\lambda = 2\text{ m}\) reach a receiver. Compare: (a) \(L_1 = 10\text{ m},\; L_2 = 10.5\text{ m}\); (b) \(L_1 = 10\text{ m},\; L_2 = 11\text{ m}\); (c) \(L_1 = 10\text{ m},\; L_2 = 12\text{ m}\). Also evaluate the wave height at phase \(135^\circ\).`,
      steps: [
        String.raw`Use \(\Delta L = L_2 - L_1\) and \(\Delta\phi = 360^\circ \times (\Delta L/\lambda)\) with \(\lambda = 2\text{ m}\).`,
        String.raw`<strong>(a)</strong> \(\Delta L = 0.5\text{ m} = 0.25\lambda \implies \Delta\phi = 90^\circ\) (quadrature) &rarr; <strong>Intermediate</strong>, resultant amplitude \(= \sqrt{2}\,A \approx 1.414\).`,
        String.raw`<strong>(b)</strong> \(\Delta L = 1.0\text{ m} = 0.5\lambda \implies \Delta\phi = 180^\circ\) (out of phase) &rarr; <strong>Destructive</strong>, resultant amplitude \(= 0\).`,
        String.raw`<strong>(c)</strong> \(\Delta L = 2.0\text{ m} = 1.0\lambda \implies \Delta\phi = 360^\circ \equiv 0^\circ\) (in phase) &rarr; <strong>Constructive</strong>, resultant amplitude \(= 2A = 2\).`,
        String.raw`<strong>Point X (\(135^\circ\)):</strong> \(135^\circ = 0.75\pi\text{ rad} = 3/8\) cycle; height \(= \sin(135^\circ) = \sqrt{2}/2 \approx 0.707\). Repeats at \(495^\circ, 855^\circ\).`
      ],
      answer: String.raw`(a) \(90^\circ\), intermediate (\(\approx 1.414\)); (b) \(180^\circ\), destructive (\(0\)); (c) \(360^\circ\), constructive (\(2\)); \(\sin 135^\circ \approx 0.707\).`
    },
    {
      id: "we-7-2",
      title: "Diversity Failure Probability & Reliability Jump",
      source: "[Lec 7, Slides 12 & 17]",
      problem: String.raw`Each independent branch of a wireless link experiences a deep fade with probability \(p = 0.1\) (10% outage). Find \(P_{\text{failure}}\) and \(P_{\text{success}}\) for diversity orders \(L = 1, 2, 3,\) and \(4\).`,
      steps: [
        String.raw`Apply \(P_{\text{failure}} = p^L\) and \(P_{\text{success}} = 1 - p^L\) with \(p = 0.1\).`,
        String.raw`\(L = 1\): \(P_{\text{failure}} = 0.1^1 = 0.10\) (10%), \(P_{\text{success}} = 90\%\).`,
        String.raw`\(L = 2\): \(P_{\text{failure}} = 0.1^2 = 0.01\) (1% — matches Slide 39's \(10\% \to 1\%\)!), \(P_{\text{success}} = 99\%\).`,
        String.raw`\(L = 3\): \(P_{\text{failure}} = 0.1^3 = 0.001\) (0.1%), \(P_{\text{success}} = 99.9\%\).`,
        String.raw`\(L = 4\): \(P_{\text{failure}} = 0.1^4 = 0.0001\) (0.01%), \(P_{\text{success}} = 99.99\%\).`
      ],
      answer: String.raw`Outage drops by 10× per added independent branch: \(10\% \to 1\% \to 0.1\% \to 0.01\%\).`
    },
    {
      id: "we-7-3",
      title: "Rayleigh BER Scaling at High SNR",
      source: "[Lec 7, Slides 19–20]",
      problem: String.raw`In Rayleigh fading (\(\text{BER} \propto 1/\text{SNR}^L\)), suppose average linear \(\text{SNR} = 10\) (\(10\text{ dB}\)). By what factor does \(p^L\) shrink when moving from SISO (\(L = 1\)) to \(L = 3\)? How much happens if SNR doubles (\(+3\text{ dB}\)) for \(L = 1\) vs. \(L = 4\)?`,
      steps: [
        String.raw`Single-branch deep-fade probability: \(p \approx 1/\text{SNR} = 1/10 = 0.1\).`,
        String.raw`Moving from \(L=1\) to \(L=3\): \(p^1 = 10^{-1} \to p^3 = 10^{-3}\), a <strong>\(100\times\) reduction</strong> in error scaling!`,
        String.raw`If SNR doubles (\(\times 2\), i.e., \(+3\text{ dB}\)): for \(L=1\), BER halves (\(\div 2^1 = 2\)). For \(L=4\), BER drops by a factor of \(2^4 = \mathbf{16\times}\)!`
      ],
      answer: String.raw`\(100\times\) smaller scaling from \(L=1 \to 3\); doubling SNR cuts BER by \(2\times\) (\(L=1\)) vs. \(16\times\) (\(L=4\)).`
    },
    {
      id: "we-7-4",
      title: "Combining Comparison: SC vs. EGC vs. MRC (Two Cases)",
      source: "[Lec 7, Slides 26 & 41]",
      problem: String.raw`<strong>Part A (Slide 41):</strong> Branch 1 SNR \(= 0\text{ dB}\), Branch 2 SNR \(= 3\text{ dB}\). Find SC, EGC, and MRC output SNRs in dB.<br><strong>Part B (Slide 26):</strong> Linear branch SNRs are \(\gamma_1 = 10,\; \gamma_2 = 5,\; \gamma_3 = 2\). Compare SC vs. MRC in linear units and dB.`,
      steps: [
        String.raw`<strong>Part A — Convert to linear first!</strong> \(\gamma_1 = 10^{0/10} = 1\), \(\gamma_2 = 10^{3/10} \approx 1.995 \approx 2\).`,
        String.raw`SC: \(\max(1, 2) = 2 \implies 10\log_{10}(2) = \mathbf{3.0\text{ dB}}\).`,
        String.raw`EGC: \(\frac{1}{2}(\sqrt{1} + \sqrt{2})^2 = \frac{1}{2}(2.414)^2 \approx 2.914 \implies 10\log_{10}(2.914) \approx \mathbf{4.6\text{ dB}}\).`,
        String.raw`MRC: \(\gamma_1 + \gamma_2 = 1 + 2 = 3 \implies 10\log_{10}(3) \approx \mathbf{4.8\text{ dB}}\) (optimal!).`,
        String.raw`<strong>Part B:</strong> SC keeps \(\max(10, 5, 2) = 10 \implies 10\log_{10}(10) = \mathbf{10.0\text{ dB}}\).`,
        String.raw`MRC sums \(10 + 5 + 2 = 17 \implies 10\log_{10}(17) \approx \mathbf{12.3\text{ dB}}\) (\(+2.3\text{ dB}\) gain over SC!).`
      ],
      answer: String.raw`Part A: SC = 3.0 dB, EGC = 4.6 dB, MRC = 4.8 dB. Part B: SC = 10 (10.0 dB), MRC = 17 (12.3 dB).`
    },
    {
      id: "we-7-5",
      title: "Minimum Antenna Spacing & Interleaver Burst Tolerance",
      source: "[Lec 7, Slides 32–34 & 39]",
      problem: String.raw`(a) Compute the minimum handset antenna spacing \(d = \lambda/2\) for space diversity at \(2\text{ GHz}\), \(2.4\text{ GHz}\), and \(5\text{ GHz}\) (\(c = 3\times 10^8\text{ m/s}\)).<br>(b) A system interleaves \(6\) coded blocks, each capable of correcting \(2\) errors. What maximum burst length can be fully corrected?`,
      steps: [
        String.raw`<strong>(a)</strong> Use \(\lambda = c/f\) and \(d_{\min} = \lambda/2\):`,
        String.raw`At \(2\text{ GHz}\): \(\lambda = 0.15\text{ m} \implies d_{\min} = \mathbf{0.075\text{ m} = 7.5\text{ cm}}\) (matches Slide 39!).`,
        String.raw`At \(2.4\text{ GHz}\): \(\lambda = 0.125\text{ m} \implies d_{\min} = \mathbf{0.0625\text{ m} = 6.25\text{ cm}}\).`,
        String.raw`At \(5\text{ GHz}\): \(\lambda = 0.06\text{ m} \implies d_{\min} = \mathbf{0.03\text{ m} = 3.0\text{ cm}}\).`,
        String.raw`<strong>(b)</strong> With \(N = 6\) blocks interleaved, every block absorbs 1 error per 6 consecutive burst symbols. Since each block corrects \(t = 2\) errors, max correctable burst length \(= N \times t = 6 \times 2 = \mathbf{12\text{ symbols}}\).`
      ],
      answer: String.raw`(a) 7.5 cm (2 GHz), 6.25 cm (2.4 GHz), 3.0 cm (5 GHz). (b) 12 consecutive symbols.`
    },
    {
      id: "we-7-6",
      title: "Complete 1×2 SIMO MRC Worked Numerical Example",
      source: "[Lec 7, Slides 46–49]",
      problem: String.raw`A \(1\times 2\) SIMO system sends symbol \(x = 1\). Branch 1 has \(h_1 = 0.8 + 0.6j\), \(n_1 = 0.1 + 0.05j\). Branch 2 has \(h_2 = 0.3 - 0.4j\), \(n_2 = -0.02 + 0.03j\).<br>(a) Find received signals \(y_1, y_2\), MRC weights \(w_1, w_2\), combined sum \(z\), total gain \(G\), and normalized estimate \(\hat{x}\). Verify the signal+noise split!<br>(b) Assuming \(P = 1\) and equal uncorrelated noise power \(N_0 = E[|n_i|^2] = 0.1\) per branch, compute \(\text{SNR}_1, \text{SNR}_2, \text{SNR}_{\text{MRC}}\) (linear &amp; dB), and gain over Branch 1.`,
      steps: [
        String.raw`<strong>1. Received signals (\(x = 1\)):</strong><br>\(y_1 = h_1(1) + n_1 = (0.8 + 0.6j) + (0.1 + 0.05j) = \mathbf{0.9 + 0.65j}\)<br>\(y_2 = h_2(1) + n_2 = (0.3 - 0.4j) + (-0.02 + 0.03j) = \mathbf{0.28 - 0.37j}\)`,
        String.raw`<strong>2. MRC weights &amp; squared magnitudes:</strong><br>\(w_1 = h_1^* = \mathbf{0.8 - 0.6j}\), \(\quad |h_1|^2 = 0.8^2 + 0.6^2 = 0.64 + 0.36 = \mathbf{1}\)<br>\(w_2 = h_2^* = \mathbf{0.3 + 0.4j}\), \(\quad |h_2|^2 = 0.3^2 + (-0.4)^2 = 0.09 + 0.16 = \mathbf{0.25}\)`,
        String.raw`<strong>3. Weighted branches (\(w_i y_i\)):</strong><br>\(w_1 y_1 = (0.8 - 0.6j)(0.9 + 0.65j)\): Real \(= 0.72 + 0.39 = 1.11\); Imag \(= 0.52 - 0.54 = -0.02 \implies \mathbf{1.11 - 0.02j}\)<br>\(w_2 y_2 = (0.3 + 0.4j)(0.28 - 0.37j)\): Real \(= 0.084 + 0.148 = 0.232\); Imag \(= -0.111 + 0.112 = 0.001 \implies \mathbf{0.232 + 0.001j}\)`,
        String.raw`<strong>4. Signal + noise split check (\(w_i y_i = |h_i|^2 x + h_i^* n_i\)):</strong><br>Branch 1: \(1x + (0.8 - 0.6j)(0.1 + 0.05j) = 1x + (0.11 - 0.02j) = 1.11 - 0.02j\) &#10003;<br>Branch 2: \(0.25x + (0.3 + 0.4j)(-0.02 + 0.03j) = 0.25x + (-0.018 + 0.001j) = 0.232 + 0.001j\) &#10003;`,
        String.raw`<strong>5. Combine &amp; normalize:</strong><br>\(z = w_1 y_1 + w_2 y_2 = 1.25x + (0.092 - 0.019j) = \mathbf{1.342 - 0.019j}\)<br>\(G = |h_1|^2 + |h_2|^2 = 1 + 0.25 = \mathbf{1.25}\)<br>\(\hat{x} = z / G = (1.342 - 0.019j) / 1.25 = \mathbf{1.0736 - 0.0152j \approx 1}\)`,
        String.raw`<strong>6. Output SNR (\(P = 1,\; N_0 = 0.1\)):</strong><br>\(\text{SNR}_1 = 1 / 0.1 = \mathbf{10}\) (\(10.00\text{ dB}\)), \(\quad \text{SNR}_2 = 0.25 / 0.1 = \mathbf{2.5}\) (\(3.98\text{ dB}\))<br>\(\text{SNR}_{\text{MRC}} = 10 + 2.5 = \mathbf{12.5} \implies 10\log_{10}(12.5) = \mathbf{10.97\text{ dB}}\)<br>Gain over Branch 1: \(12.5/10 = +25\%\) higher linear SNR, or \(\mathbf{+0.97\text{ dB}}\)! <em>(Reminder: \(n_1, n_2\) are individual noise samples, NOT estimates of \(N_0\).)</em>`
      ],
      answer: String.raw`\(\hat{x} = 1.0736 - 0.0152j \approx 1\); \(\text{SNR}_{\text{MRC}} = 12.5 = 10.97\text{ dB}\) (+25% / +0.97 dB over Branch 1).`
    }
  ],

  comparisons: [
    {
      title: "Selection Combining (SC) vs. Equal Gain Combining (EGC) vs. Maximal Ratio Combining (MRC)",
      headers: ["Feature", "Selection Combining (SC)", "Equal Gain Combining (EGC)", "Maximal Ratio Combining (MRC)"],
      rows: [
        ["Combining Rule", "Pick strongest branch only", "Co-phase all & sum equally", "Co-phase & weight by h* (or h*/σ²)"],
        ["RF Receiver Chains", "1 chain + switch (cheapest)", "N chains (one per antenna)", "N chains (one per antenna)"],
        ["CSI Needed", "SNR / power magnitude only", "Channel phase only", "Full complex CSI (amp + phase)"],
        ["Phase Alignment", "None required", "Required", "Required"],
        ["Output SNR", "max(γ_i)", "(1/N)(Σ √γ_i)²", "Σ γ_i (mathematically optimal!)"],
        ["0 dB + 3 dB Example", "3.0 dB", "4.6 dB", "4.8 dB"],
        ["Complexity", "Lowest", "Moderate", "Highest"]
      ]
    },
    {
      title: "4-Quadrant Diversity Techniques",
      headers: ["Diversity Type", "Core Mechanism", "Decorrelation Condition", "Typical Examples / Cost"],
      rows: [
        ["Time Diversity", "Same info at different times", "Δt > T_c (coherence time)", "Interleaving, ARQ, THSS, TDMA (cost: delay)"],
        ["Frequency Diversity", "Same info across different bands", "Δf > B_c (coherence BW)", "FHSS, DSSS, OFDM (cost: extra bandwidth)"],
        ["Space (Antenna)", "Multiple separated antennas", "d > d_c (≥ λ/2 on handsets)", "SIMO, MIMO, BS diversity (cost: size & RF chains)"],
        ["Polarization", "Orthogonal V / H E-fields", "Orthogonal polarization states", "Dual-pol cellular antennas (compact!)"]
      ]
    },
    {
      title: "Time Diversity Techniques Comparison",
      headers: ["Technique", "How It Works", "Primary Strength", "Common Use / Trade-off"],
      rows: [
        ["Interleaving", "Write rows, send columns; reverse at RX", "Turns burst errors into isolated 1-bit errors", "All cellular/Wi-Fi FEC; adds buffering delay"],
        ["ARQ", "RX detects error, sends NACK for resend", "Resends when fade clears", "TCP/IP, LTE, Wi-Fi; adds RTT latency"],
        ["THSS", "Hops narrow pulses across time slots", "Short interference hits few pulses", "Ultra-Wideband (UWB) systems"],
        ["TDMA Slots", "Separates user slots across a frame", "Limits damage per frame instant", "2G GSM, legacy slotted wireless"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Higher Diversity Order L REDUCES Failure (NOT Increases!)",
      detail: String.raw`Old Final 2025–2026 MCQ 28 trap: a student wrongly picked "Increases failure". Because \(0 \le p \le 1\), raising \(p\) to a larger power \(L\) shrinks \(P_{\text{fail}} = p^L\) exponentially.`
    },
    {
      title: "Frequency Diversity Needs Δf > B_c (NOT Δf < B_c!)",
      detail: String.raw`Old Final 2025–2026 MCQ 30 trap: a student wrongly picked \(\Delta f < B_c\). If two carriers sit closer than \(B_c\), they fade <em>together</em>—no diversity! They must be separated by \(\Delta f &gt; B_c\).`
    },
    {
      title: "Multipath vs. Diversity Control",
      detail: String.raw`Multipath is an <strong>uncontrolled natural impairment</strong>; diversity is an <strong>intentionally engineered design</strong>. Never swap them on MCQs!`
    },
    {
      title: "MRC Adds LINEAR SNRs, Never dB Values!",
      detail: String.raw`0 dB + 3 dB does <em>not</em> equal 3 dB, and 10 dB + 10 dB does <em>not</em> equal 20 dB! Always convert dB &rarr; linear (\(\gamma = 10^{\text{dB}/10}\)), add \(\sum \gamma_i\), then convert back: \(10\log_{10}(\gamma_{\text{MRC}})\).`
    },
    {
      title: "Interleaving Does Not Eliminate Errors",
      detail: String.raw`A burst of 4 errors still leaves 4 errors total after de-interleaving—it just spreads them into 1 error per block so FEC can fix them. Cost = extra buffering delay.`
    },
    {
      title: "Noise Samples (n₁, n₂) vs. Noise Power (N₀)",
      detail: String.raw`In the SIMO MRC example (Slide 49), \(n_1, n_2\) are single instantaneous noise realizations, <em>not</em> estimates of average noise power \(N_0 = E[|n_i|^2]\).`
    }
  ],

  keyTakeaways: [
    String.raw`Path difference \(\Delta L\) maps to phase shift \(\Delta\phi = 2\pi\Delta L/\lambda\): \(0\lambda/\lambda \to 2A\) (constructive), \(0.25\lambda \to \sqrt{2}A\) (intermediate), \(0.5\lambda \to 0\) (destructive).`,
    String.raw`Multipath is uncontrolled and harmful; diversity is intentionally engineered to send/receive independent copies so \(P_{\text{fail}} = p^L\) and \(\text{BER} \propto 1/\text{SNR}^L\).`,
    String.raw`Four diversity quadrants: Time (\(\Delta t &gt; T_c\)), Frequency (\(\Delta f &gt; B_c\)), Space (\(d &gt; d_c \approx \lambda/2\)), and Polarization (orthogonal V/H).`,
    String.raw`4×4 block interleaving (write rows, send columns) disperses a 4-symbol burst into 1 error per block—trading buffering delay for FEC recoverability.`,
    String.raw`Combining ranking: <strong>SC</strong> (\(\max \gamma_i\), 1 RF chain) &lt; <strong>EGC</strong> (co-phase, equal weights) &lt; <strong>MRC</strong> (\(\sum \gamma_i\), weights \(w_i = h_i^*\), needs real-time CSI).`,
    String.raw`SIMO vector model \(\mathbf{y} = x\mathbf{H} + \mathbf{n}\) uses \(\hat{x} = \sum h_i^* y_i / \sum |h_i|^2\); in the worked \(1\times 2\) example, \(\hat{x} = 1.0736 - 0.0152j\) and \(\text{SNR}_{\text{MRC}} = 12.5 = 10.97\text{ dB}\).`
  ]
});
