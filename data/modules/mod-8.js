// Module 8 — MIMO, Alamouti STC, Beamforming, OFDM & Wi-Fi (IEEE 802.11)
// Source: WN-Lecture-8.pdf (66 slides) — Prof. Dr. Hassan Al-Mahdi, Suez Canal University
// + Exam-Essential Supplement: Wi-Fi MAC, CSMA/CA, Hidden Node Problem & RTS/CTS

window.CSD441_DATA.modules.push({
  id: "mod-8",
  number: 8,
  title: "MIMO, Alamouti STC, Beamforming, OFDM & Wi-Fi",
  subtitle: "Multi-antenna capacity & reliability, orthogonal subcarriers, IEEE 802.11 bands, channels, and Hidden Node MAC protection",
  sourceLectures: ["WN-Lecture-8.pdf"],
  cloTags: ["CLO1", "CLO2"],
  examWeight: "Very High",
  estimatedMinutes: 60,

  eli5: String.raw`
    <p><strong>MIMO</strong> upgrades a single-lane radio road into a multi-lane highway using multiple antennas at <em>both</em> ends. Depending on how you drive it, you can either send <strong>different lanes of data at once</strong> for faster speed (<em>Spatial Multiplexing</em>), send <strong>cleverly mirrored backup copies</strong> across two antennas and two time slots so a fade can't kill your bits (<em>Alamouti Space-Time Coding</em>), or aim your antennas like a <strong>laser flashlight instead of a bare lightbulb</strong> (<em>Beamforming</em>).</p>
    <p>Meanwhile, wideband single-carrier signals suffer smear-overlap (<strong>ISI</strong>) from multipath echoes. <strong>OFDM</strong> solves that by chopping one fast lane into dozens of slow, narrow parallel lanes whose spectra are allowed to <em>overlap cleanly</em> without interfering—because each hum peaks exactly where every neighbor crosses zero (<strong>orthogonality</strong>, \(\Delta f = 1/T\)).</p>
    <p>Finally, <strong>Wi-Fi (IEEE 802.11)</strong> puts MIMO and OFDM in your pocket on unlicensed 2.4 GHz (14 overlapping channels, only <strong>1, 6, 11</strong> non-overlapping; routers usually default to <strong>6</strong>) and 5 GHz (clean 20 MHz channels, some shared with radar via <strong>DFS</strong>). Because two laptops on opposite sides of a router can't always hear each other (the <strong>Hidden Node Problem</strong>), Wi-Fi uses an <strong>RTS/CTS</strong> polite handshake before transmitting.</p>
  `,

  sections: [
    {
      id: "mod-8-mimo-basics",
      title: "8.1 MIMO Fundamentals, Standards & Taxonomy",
      slideRefs: "Lec 8, Slides 1–8",
      content: String.raw`
        <p><em>(Minor deck note: the Slide 2 cover image prints "LECTURE 7" even though the PDF file is <code>WN-Lecture-8.pdf</code>.)</em></p>
        <p>A <strong>MIMO (Multiple Input Multiple Output)</strong> system deploys <strong>multiple antennas at both the transmitter (Tx) and receiver (Rx)</strong> to improve three core metrics: <strong>data rate</strong>, <strong>reliability</strong>, and <strong>spectral efficiency</strong>. For example, a \(3\times 3\) MIMO link creates \(3\times 3 = 9\) distinct propagation paths linking every Tx port to every Rx port.</p>
        <p><strong>Modern wireless standards built on MIMO:</strong></p>
        <ul>
          <li><strong>4G LTE, LTE-Advanced, 5G, and 6G</strong> cellular systems</li>
          <li><strong>Wi-Fi (IEEE 802.11n / ac / ax / be)</strong></li>
          <li><em>Massive MIMO</em> (dozens to hundreds of antennas; mentioned as an advanced/out-of-scope extension)</li>
        </ul>

        <h4>Three Independent MIMO Techniques</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Technique</th><th>Core Action</th><th>Primary Benefit</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Spatial Multiplexing (SM)</strong></td><td>Sends multiple independent data streams in parallel</td><td><strong>Increases data rate</strong> (&amp; spectral efficiency)</td></tr>
              <tr><td><strong>Space-Time Coding (STC)</strong></td><td>Sends related redundant copies across antennas &amp; time</td><td><strong>Increases reliability &amp; link quality</strong></td></tr>
              <tr><td><strong>Beamforming</strong></td><td>Steers energy toward the user via amplitude/phase weights</td><td><strong>Increases coverage &amp; capacity</strong></td></tr>
            </tbody>
          </table>
        </div>

        <h4>Beamforming-Based MIMO Taxonomy (Slide 8)</h4>
        <ul>
          <li><strong>Single-User MIMO (SU-MIMO) with Beamforming:</strong> Focuses signal energy toward <em>one</em> user at a time.</li>
          <li><strong>Multi-User MIMO (MU-MIMO) with Beamforming:</strong> Serves <em>multiple</em> users simultaneously on the same time/frequency resource.</li>
          <li><strong>Massive MIMO with Beamforming:</strong> Uses a very large antenna array for dramatic capacity and coverage gains.</li>
        </ul>
      `
    },

    {
      id: "mod-8-mimo-model-sm",
      title: "8.2 MIMO Matrix Model, Spatial Multiplexing & 4 Limitations",
      slideRefs: "Lec 8, Slides 9–18",
      content: String.raw`
        <p>Consider a MIMO system with <strong>\(N\) transmit antennas</strong> and <strong>\(L\) receive antennas</strong>. Each channel gain \(h_{k,m}\) describes the path from Tx antenna \(m\) (\(m = 1,\dots,N\)) to Rx antenna \(k\) (\(k = 1,\dots,L\)). The signal arriving at receive antenna \(k\) is the sum of all \(N\) transmitted signals plus AWGN noise:</p>
        <div class="math-block">$$y_k = \sum_{m=1}^{N} h_{k,m}\,x_m + n_k \qquad (k = 1, 2, \dots, L)$$</div>
        <p>Stacking all \(L\) equations produces the iconic <strong>MIMO vector-matrix equation</strong>:</p>
        <div class="math-block">$$\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}$$</div>
        <div class="math-block">$$\begin{bmatrix} y_1 \\ \vdots \\ y_L \end{bmatrix}_{L\times 1} = \begin{bmatrix} h_{11} & \cdots & h_{1N} \\ \vdots & \ddots & \vdots \\ h_{L1} & \cdots & h_{LN} \end{bmatrix}_{L\times N} \begin{bmatrix} x_1 \\ \vdots \\ x_N \end{bmatrix}_{N\times 1} + \begin{bmatrix} n_1 \\ \vdots \\ n_L \end{bmatrix}_{L\times 1}$$</div>

        <div class="callout callout-trap">
          <strong>Index Convention Notice (Slides 9–10 vs. Slide 11):</strong> Slides 9–10 define \(\mathbf{H}\) using <strong>RX-first</strong> indexing (\(h_{k,m}\) = from TX \(m\) to RX \(k\), so \(\mathbf{H}\) is \(L\times N\)). The embedded graphic on Slide 11 flips this to <strong>TX-first</strong> labels (\(h_{12}\) from TX 1 to RX 2, \(h_{NL}\) from TX \(N\) to RX \(L\)). Always use the standard matrix convention \(\mathbf{H}_{L\times N}\) from Slides 9–10 in calculations!
        </div>

        <div class="diagram-slot" data-diagram="mimo-spatial-multiplexing"></div>

        <h4>Spatial Multiplexing (SM)</h4>
        <p><strong>Spatial Multiplexing</strong> sends separate, independent data streams simultaneously over parallel spatial paths:</p>
        <ul>
          <li>If one stream carries rate \(R\), two parallel streams deliver <strong>\(2R\)</strong>.</li>
          <li>With \(N\) transmit antennas (and \(L \ge N\) receive antennas), data rate scales up to <strong>\(N \times R\)</strong>.</li>
          <li><strong>Spectral efficiency grows linearly</strong> with the number of independent spatial streams—bounded by the <strong>channel rank, \(\min(N, L)\)</strong>, and favorable channel conditions.</li>
        </ul>

        <h4>Four Key Limitations of MIMO (Slides 13–18)</h4>
        <ol>
          <li><strong>Channel Correlation, Spacing &amp; Device Size:</strong> Placing antennas too close creates heavily overlapping propagation paths (high spatial correlation), stripping away both diversity and multiplexing gains. Solution: keep antennas spaced at least <strong>\(d \ge \lambda/2\)</strong>. Practical catch: small devices like smartphones have tight chassis space (fewer antennas) compared to Wi-Fi routers with external whip antennas.</li>
          <li><strong>Hardware Complexity &amp; Cost:</strong> Every antenna generally requires its own RF chain, raising cost, power draw, and deployment complexity—especially in mobile/IoT devices. Solution: smart antenna design and <em>hybrid beamforming</em>.</li>
          <li><strong>Power &amp; Energy Consumption:</strong> Every antenna burns transmission, reception, and signal-processing power, challenging battery-powered gear. Solution: energy-efficient precoding and power allocation.</li>
          <li><strong>Signal Processing Complexity:</strong> Recovering \(\mathbf{x}\) from \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\) requires high-dimensional matrix computations—essentially <strong>inverting the effect of \(\mathbf{H}\)</strong>—which grows rapidly with array size.</li>
        </ol>
      `
    },

    {
      id: "mod-8-alamouti",
      title: "8.3 Space-Time Coding (STC) & Alamouti 2×1 Scheme",
      slideRefs: "Lec 8, Slides 19–31 (Sub-deck 1–13)",
      content: String.raw`
        <p><strong>Space-Time Coding (STC)</strong> boosts <strong>link reliability and quality</strong> by sending mathematically related copies of symbols across both <em>space</em> (multiple antennas) and <em>time</em> (multiple symbol slots). The most famous scheme is the <strong>Alamouti \(2\times 1\) Space-Time Block Code</strong>: 2 Tx antennas, 1 Rx antenna, 2 symbols, 2 time slots.</p>

        <h4>Symbol Glossary</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(x_1, x_2\) (or \(s_1, s_2\))</td><td>Transmitted data symbols (BPSK in examples: \(+1\) or \(-1\))</td></tr>
              <tr><td>\(h_1, h_2\)</td><td>Channel gains from Antenna 1 &amp; Antenna 2 to Rx (assumed constant over both slots)</td></tr>
              <tr><td>\(n_1, n_2\)</td><td>Random receiver noise in time slots \(t_1, t_2\)</td></tr>
              <tr><td>\(y_1, y_2\) (or \(r_1, r_2\))</td><td>Received blended signals in time slots \(t_1, t_2\)</td></tr>
              <tr><td>\(x^*\)</td><td>Complex conjugate: \((a + bj)^* = a - bj\) (for real numbers, \(x^* = x\))</td></tr>
            </tbody>
          </table>
        </div>

        <div class="diagram-slot" data-diagram="alamouti-2x1-stc"></div>

        <h4>Alamouti Transmission Matrix (Same Time &amp; Frequency)</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Time Slot</th><th>Antenna 1</th><th>Antenna 2</th></tr></thead>
            <tbody>
              <tr><td><strong>Time slot 1 (\(t_1\))</strong></td><td>\(x_1\)</td><td>\(x_2\)</td></tr>
              <tr><td><strong>Time slot 2 (\(t_2\))</strong></td><td>\(-x_2^*\)</td><td>\(x_1^*\)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Because both antennas transmit simultaneously on the same frequency, the single receive antenna observes two blended equations:</p>
        <div class="math-block">$$y_1 = h_1 x_1 + h_2 x_2 + n_1 \qquad\qquad y_2 = -h_1 x_2^* + h_2 x_1^* + n_2$$</div>

        <h4>Combining Derivation: Untangling Both Symbols!</h4>
        <p>Knowing \(h_1, h_2\) (CSI), the receiver takes the conjugate of \(y_2\): \(y_2^* = -h_1^* x_2 + h_2^* x_1 + n_2^*\), then applies the two Alamouti combining equations:</p>
        <div class="math-block">$$\hat{x}_1 = h_1^* y_1 + h_2 y_2^* \qquad\qquad \hat{x}_2 = h_2^* y_1 - h_1 y_2^*$$</div>
        <p>Dropping noise to see the magic algebra:</p>
        <div class="math-block">$$\hat{x}_1 = |h_1|^2 x_1 + \cancel{h_1^* h_2 x_2} - \cancel{h_1^* h_2 x_2} + |h_2|^2 x_1 = \bigl(|h_1|^2 + |h_2|^2\bigr)x_1$$</div>
        <div class="math-block">$$\hat{x}_2 = \cancel{h_2^* h_1 x_1} + |h_2|^2 x_2 - \cancel{h_2^* h_1 x_1} + |h_1|^2 x_2 = \bigl(|h_1|^2 + |h_2|^2\bigr)x_2$$</div>
        <ul>
          <li><strong>Why conjugate?</strong> \(h^* h = |h|^2\) removes the channel phase rotation (strictly real &amp; positive) <em>and</em> makes the cross-symbol interference terms cancel identically!</li>
          <li><strong>Why divide by \(G = |h_1|^2 + |h_2|^2\)?</strong> Combining leaves each symbol scaled by total channel power \(G\), so dividing yields the true symbol estimate: \(x_i \approx \hat{x}_i / G\).</li>
          <li><strong>Why it achieves diversity:</strong> For BPSK detection, take the sign of the real part. <em>Both</em> channels \(h_1\) and \(h_2\) must fade deeply at the same time to lose the signal!</li>
        </ul>
        <p>Check <strong>Worked Examples 2 &amp; 3</strong> below for full line-by-line walkthroughs of both the real noiseless case and the complex noisy case from Slides 25–31!</p>
      `
    },

    {
      id: "mod-8-beamforming",
      title: "8.4 Beamforming: Weights, Steering, Array Gain & CSI",
      slideRefs: "Lec 8, Slides 32–37 (Sub-deck 1–6)",
      content: String.raw`
        <p>A single omnidirectional antenna blasts power evenly in all directions—most of it wasted away from the user. <strong>Beamforming</strong> uses an antenna array where each element transmits the same symbol \(s\) multiplied by its own complex weight \(w_i\) (sending \(w_i \cdot s\)) to <strong>focus energy toward the user</strong>.</p>
        <ul>
          <li><strong>Amplitude of \(w\):</strong> Controls wave strength (height). Larger \(|w|\) = stronger copy.</li>
          <li><strong>Phase of \(w\):</strong> Controls cycle position (timing delay). Shifts the wave relative to neighbors.</li>
        </ul>

        <div class="diagram-slot" data-diagram="beamforming-array"></div>

        <h4>Constructive Main Beam vs. Destructive Nulls</h4>
        <ol>
          <li><strong>Set the weights:</strong> Adjust amplitude and phase of \(w_1, \dots, w_N\).</li>
          <li><strong>Toward the user (equal effective path, \(\Delta\phi = 0^\circ\)):</strong> Peaks meet peaks &rarr; <strong>constructive interference</strong> (double amplitude for 2 waves) forms the <strong>main beam</strong>.</li>
          <li><strong>Other directions (\(\Delta L = \lambda/2,\; \Delta\phi = 180^\circ\)):</strong> Peaks meet troughs &rarr; <strong>destructive interference</strong> cancels the waves (sum = 0), creating nulls and suppressing side lobes.</li>
        </ol>
        <div class="callout callout-tip">
          <strong>Key Intuition:</strong> <em>Beamforming does not create energy—it steers it!</em>
        </div>

        <h4>Array Gain Derivation (\(N = 2\) Antennas, Slide 36)</h4>
        <p>Keep total transmit power fixed at \(1\), split equally across \(N = 2\) antennas arriving in phase:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Quantity</th><th>Value</th></tr></thead>
            <tbody>
              <tr><td>Power &amp; amplitude per antenna</td><td>Power \(= 1/2 \implies\) amplitude \(= 1/\sqrt{2}\)</td></tr>
              <tr><td>In-phase sum at receiver</td><td>\(1/\sqrt{2} + 1/\sqrt{2} = \sqrt{2}\)</td></tr>
              <tr><td>Received power</td><td>\((\sqrt{2})^2 = \mathbf{2}\)</td></tr>
              <tr><td>Single antenna baseline</td><td>Amplitude \(= 1\), power \(= 1\)</td></tr>
              <tr><td><strong>Array Gain</strong></td><td><strong>\(2 / 1 = 2 = N \approx +3\text{ dB}\)</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p>In general, for \(N\) coherently aligned antennas, received power is \(N\times\) higher: <strong>\(G_{\text{array}} = N\)</strong>, or <strong>\(+3\text{ dB}\) for every doubling of antennas</strong>!</p>

        <h4>Why CSI Is Essential</h4>
        <p><strong>CSI (Channel State Information)</strong> tells the transmitter how each antenna path \(h_1, \dots, h_N\) alters amplitude and phase. <strong>With CSI</strong>, weights match the channels and the beam lands squarely on the user. <strong>Without CSI</strong>, the weights mismatch, the beam points the wrong way, and the user receives a weak signal.</p>
      `
    },

    {
      id: "mod-8-ofdm",
      title: "8.5 OFDM: From Single-Carrier ISI to Orthogonal Subcarriers",
      slideRefs: "Lec 8, Slides 38–52",
      content: String.raw`
        <p>Compare a signal's bandwidth \(B_s\) to the channel's coherence bandwidth \(B_c\):</p>
        <ul>
          <li><strong>Narrowband channel (\(B_s \le B_c\)):</strong> Flat fading, <em>no pulse distortion</em>.</li>
          <li><strong>Wideband channel (\(B_s &gt; B_c\)):</strong> Frequency-selective fading &amp; severe <strong>Inter-Symbol Interference (ISI)</strong>.</li>
        </ul>

        <h4>The Evolution Path to OFDM (7 Steps — Slide 47)</h4>
        <ol>
          <li><strong>Single-carrier transmission:</strong> High-rate short pulses (e.g., blackboard example \(T = 6\text{ s},\; \text{BW} = 1/6\text{ Hz}\)) smear across multipath echoes and overlap &rarr; <strong>ISI!</strong></li>
          <li><strong>Early fix — Guard Space:</strong> Inserting silent gaps between pulses (e.g., \(T = 8\text{ s},\; \text{BW} = 1/8\text{ Hz}\)) keeps smears apart, <em>but</em> wastes time, slows data rate, and still fails if delay spread exceeds the gap.</li>
          <li><strong>Multi-carrier FDM:</strong> Split one wideband carrier \(F\) into many narrowband <strong>sub-carriers</strong> \(f_1, f_2, \dots, f_n\) sent in parallel. Each symbol lasts much longer (wide duration beats multipath ISI!) while parallel transfer keeps total data rate high. Receiver uses tuned oscillators + <strong>band-pass filters</strong>.</li>
          <li><strong>New problem — ICI (Inter-Carrier Interference):</strong> Doppler shift or oscillator phase noise spreads sub-carriers beyond their allotted slots, causing overlap &rarr; <strong>ICI</strong> (higher error rate).</li>
          <li><strong>FDM fix — Frequency Guard Bands:</strong> Wide empty gaps between sub-carriers reduce ICI, <em>but</em> waste precious bandwidth (poor spectral efficiency).</li>
          <li><strong>OFDM Breakthrough — Orthogonality!</strong> Let sub-carriers <strong>overlap cleanly</strong> with zero guard bands between them—saving massive bandwidth while maintaining <strong>zero ICI</strong> at the exact sampling points!</li>
        </ol>

        <div class="diagram-slot" data-diagram="ofdm-vs-fdm-spectra"></div>

        <h4>Mathematical Definition of Orthogonality</h4>
        <p>Two signals \(x(t)\) and \(y(t)\) are <strong>orthogonal</strong> over period \(T\) if their inner product (integral of their product) is zero:</p>
        <div class="math-block">$$\int_0^T x(t)\,y(t)\,dt = 0$$</div>
        <p>Think of it like one vector pointing <em>North</em> and another pointing <em>East</em>: they don't overlap, so they carry completely independent information without interfering—the same superpower behind OFDM and CDMA.</p>

        <p><strong>Two Lecture Proofs:</strong></p>
        <ul>
          <li><strong>Harmonics (Slide 50):</strong> \(x(t) = \sin(2\pi t)\) (1 Hz) and \(y(t) = \sin(4\pi t)\) (2 Hz) over \(T = 1\text{ s}\). Using \(\sin A\sin B = \tfrac{1}{2}[\cos(A-B)-\cos(A+B)]\):
            $$\int_0^1 \sin(2\pi t)\sin(4\pi t)\,dt = \frac{1}{2}\int_0^1 [\cos(2\pi t) - \cos(6\pi t)]\,dt = 0$$</li>
          <li><strong>Sine &amp; Cosine, same frequency (Slide 51):</strong> \(\int_0^T \sin(2\pi ft)\cos(2\pi ft)\,dt = 0\).</li>
        </ul>

        <h4>Subcarrier Spacing &amp; Sinc Zero-Crossings (Slide 52)</h4>
        <p>OFDM places subcarriers at \(f_k = f_0 + k\,\Delta f\). They remain strictly orthogonal if and only if the spacing equals the reciprocal of the useful symbol duration \(T\):</p>
        <div class="math-block">$$f_k = f_0 + k\,\Delta f \qquad\text{with}\qquad \Delta f = \frac{1}{T}$$</div>
        <p>In frequency, each rectangular time-domain symbol produces a <strong>\(\operatorname{sinc}\)-shaped spectrum</strong>. With spacing \(\Delta f = 1/T\), <em>at the peak of the Green (or Red or Blue) subcarrier, every other subcarrier passes through zero!</em> So sampling the summed composite spectrum at the exact subcarrier peak recovers that subcarrier's value with zero ICI.</p>

        <div class="callout callout-high-yield">
          <strong>Exam Link (Repeated on Finals 2024–2025 MCQ 55 &amp; 2025–2026 MCQ 20 — see also Module 6):</strong>
          In real multipath channels, OFDM eliminates residual ISI by prepending a <strong>Cyclic Prefix (CP)</strong>—a <strong>copy of the end (tail) of the OFDM symbol inserted at its start</strong>, longer than the maximum delay spread. Meanwhile, <strong>ICI</strong> in OFDM happens when <strong>Doppler shift or carrier frequency offset (CFO) breaks orthogonality</strong>.
        </div>
      `
    },

    {
      id: "mod-8-wifi-standards",
      title: "8.6 Wi-Fi & IEEE 802.11: Standards, Certification & Numbering",
      slideRefs: "Lec 8, Slides 53–61",
      content: String.raw`
        <p><strong>Wi-Fi (Wireless Fidelity)</strong> powers wireless internet connectivity in homes, airports, malls, parks, and campuses. Under the hood sits <strong>IEEE 802.11</strong>, specifying both the <strong>Physical (PHY) layer</strong> (radio frequencies, modulation) and the <strong>Data Link / MAC layer</strong> (addressing, medium access control) for WLANs.</p>

        <h4>IEEE 802.11 (Standard) vs. Wi-Fi (Certification)</h4>
        <ul>
          <li><strong>IEEE 802.11</strong> is the <strong>technical standard</strong> published by IEEE (<code>ieee802.org/11/</code>). Because it includes many optional features, Brand A's router and Brand B's laptop can implement different options and suffer compatibility problems.</li>
          <li><strong>Wi-Fi</strong> is a <strong>certification</strong> granted by the <strong>Wi-Fi Alliance</strong>. It mandates a consistent bundle of IEEE 802.11 features so certified devices from different brands work together seamlessly (indicated by the <em>Wi-Fi CERTIFIED</em> logo).</li>
        </ul>

        <h4>IEEE 802 Numbering Hierarchy &amp; Letter Rules (Slides 58–59)</h4>
        <p>Formed in the early 1980s, IEEE 802 placed common upper rules over every LAN family: <strong>802 Overview</strong>, <strong>802.2 LLC</strong> (Logical Link Control), <strong>802.1 Bridging &amp; Management</strong>, and <strong>802.10 Security</strong>—shared by <strong>802.3 Ethernet</strong>, <strong>802.11 Wi-Fi</strong>, <strong>802.17 RPR</strong>, etc.</p>
        <ul>
          <li>Appended letters apply <strong>only</strong> to that network (e.g., 802.11i is Wi-Fi security, not Ethernet).</li>
          <li><strong>Lowercase letters</strong> = temporary <em>amendments</em> (disappear after merging into a base standard, e.g., <code>802.1w-2001</code> merged into <code>802.1D-2004</code>).</li>
          <li><strong>Uppercase letters</strong> = permanent <em>base standards</em>. Modern naming keeps the base letter during amendments (e.g., <code>802.1Qau-2010</code>: <code>Q</code> = base, <code>au</code> = amendment).</li>
          <li>Sequential lettering ran <code>a–z</code>, then <code>aa, ab, …</code></li>
        </ul>

        <h4>Wi-Fi Alliance Generation Numbers vs. IEEE 802.11 Standards</h4>
        <p>IEEE uses <strong>letters</strong>; the Wi-Fi Alliance uses friendly <strong>numbers</strong> (Slide 60 highlights Wi-Fi 4–7; earlier legacy versions shown for completeness):</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Wi-Fi Alliance Name</th><th>IEEE Standard</th><th>Typical Band(s)</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td>Legacy (Wi-Fi 0)</td><td>802.11 (1997)</td><td>2.4 GHz</td><td>1 &amp; 2 Mbps original standard</td></tr>
              <tr><td>Wi-Fi 1 / 2 / 3 (retro)</td><td>802.11b / a / g</td><td>2.4 / 5 / 2.4 GHz</td><td>11 Mbps (b) &amp; 54 Mbps (a/g)</td></tr>
              <tr><td><strong>Wi-Fi 4</strong></td><td><strong>802.11n</strong></td><td>2.4 &amp; 5 GHz</td><td>Introduces MIMO + OFDM</td></tr>
              <tr><td><strong>Wi-Fi 5</strong></td><td><strong>802.11ac</strong></td><td>5 GHz</td><td>Wider channels, MU-MIMO DL</td></tr>
              <tr><td><strong>Wi-Fi 6</strong></td><td><strong>802.11ax</strong></td><td>2.4 &amp; 5 GHz (6E: 6)</td><td>OFDMA, efficiency, BSS coloring</td></tr>
              <tr><td><strong>Wi-Fi 7</strong></td><td><strong>802.11be</strong></td><td>2.4, 5 &amp; 6 GHz</td><td>Ultra-high throughput (MLO, 320 MHz)</td></tr>
            </tbody>
          </table>
        </div>

        <h4>Key IEEE 802.11 Features (Slide 61)</h4>
        <ul>
          <li>Speed evolution: 1 &amp; 2 Mbps (1997) &rarr; 11, 54, 108, 200+ Mbps and multi-Gbps today.</li>
          <li>Operates in <strong>license-free ISM bands</strong> using <strong>Direct Sequence (DS)</strong> and <strong>Frequency Hopping (FH)</strong> spread spectrum in early PHYs to combat interference.</li>
          <li><strong>Supports traffic priority:</strong> handles time-critical voice alongside regular data on the same LAN.</li>
          <li><strong>Power management:</strong> idle nodes can enter <strong>sleep mode</strong> to save battery.</li>
        </ul>
      `
    },

    {
      id: "mod-8-wifi-spectrum",
      title: "8.7 Unlicensed Spectrum: 2.4 GHz & 5 GHz Channels + Table 4",
      slideRefs: "Lec 8, Slides 62–65",
      content: String.raw`
        <p><strong>Unlicensed spectrum</strong> can be used without buying a license—provided devices obey local regulations (max transmit power, spectrum mask, duty cycle, max Tx time; availability varies by country). <em>(Note: Slide 62's excerpted chart shows Korean regulatory labels marking 2400–2483.5 MHz and 5.15–5.35 / 5.47–5.85 GHz.)</em></p>
        <ul>
          <li><strong>2.4 GHz band (2400–2483.5 MHz):</strong> Shared with Wi-Fi, Bluetooth, ZigBee, cordless phones, and microwave ovens.</li>
          <li><strong>5 GHz band (5.15–5.35 &amp; 5.47–5.85 GHz):</strong> Shared with Wi-Fi, radar systems, and potentially unlicensed LTE (LAA/LTE-U).</li>
        </ul>

        <div class="diagram-slot" data-diagram="wifi-24ghz-5ghz-channels"></div>

        <h4>2.4 GHz Channels (802.11b/g/n) — High-Yield Exam Facts!</h4>
        <ul>
          <li><strong>14 channels total</strong> defined (not all available in every country; e.g., US stops at Ch 11, Europe 13, Japan 14).</li>
          <li>Each channel is <strong>22 MHz wide</strong>, with center frequencies <strong>5 MHz apart</strong> (exception: Ch 14 is <strong>12 MHz</strong> above Ch 13!).</li>
          <li>Because 22 MHz &gt; 5 MHz, adjacent channels overlap heavily—only <strong>3 non-overlapping channels exist: Channels 1, 6, and 11!</strong></li>
          <li><strong>Most Wi-Fi routers default to Channel 6</strong> (tested on Old Final 2024–2025 MCQ 59!).</li>
        </ul>

        <h4>Table 4 — Complete 2.4 GHz Wi-Fi Channel Frequencies (Slide 65)</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Channel</th><th>Lower (MHz)</th><th>Center (MHz)</th><th>Upper (MHz)</th><th>Non-Overlapping Set?</th></tr></thead>
            <tbody>
              <tr><td><strong>1</strong></td><td>2401</td><td><strong>2412</strong></td><td>2423</td><td><span class="badge badge-green">Yes (Set 1-6-11)</span></td></tr>
              <tr><td>2</td><td>2406</td><td>2417</td><td>2428</td><td>Overlaps Ch 1 &amp; 6</td></tr>
              <tr><td>3</td><td>2411</td><td>2422</td><td>2433</td><td>Overlaps Ch 1 &amp; 6</td></tr>
              <tr><td>4</td><td>2416</td><td>2427</td><td>2438</td><td>Overlaps Ch 1 &amp; 6</td></tr>
              <tr><td>5</td><td>2421</td><td>2432</td><td>2443</td><td>Overlaps Ch 1 &amp; 6</td></tr>
              <tr><td><strong>6</strong></td><td>2426</td><td><strong>2437</strong></td><td>2448</td><td><span class="badge badge-green">Yes (Default!)</span></td></tr>
              <tr><td>7</td><td>2431</td><td>2442</td><td>2453</td><td>Overlaps Ch 6 &amp; 11</td></tr>
              <tr><td>8</td><td>2436</td><td>2447</td><td>2458</td><td>Overlaps Ch 6 &amp; 11</td></tr>
              <tr><td>9</td><td>2441</td><td>2452</td><td>2463</td><td>Overlaps Ch 6 &amp; 11</td></tr>
              <tr><td>10</td><td>2446</td><td>2457</td><td>2468</td><td>Overlaps Ch 6 &amp; 11</td></tr>
              <tr><td><strong>11</strong></td><td>2451</td><td><strong>2462</strong></td><td>2473</td><td><span class="badge badge-green">Yes (Set 1-6-11)</span></td></tr>
              <tr><td>12</td><td>2456</td><td>2467</td><td>2478</td><td>Regional (EU/JP)</td></tr>
              <tr><td>13</td><td>2461</td><td>2472</td><td>2483</td><td>Regional (EU/JP)</td></tr>
              <tr><td>14</td><td>2473</td><td>2484</td><td>2495</td><td>+12 MHz jump (JP 11b)</td></tr>
            </tbody>
          </table>
        </div>

        <h4>5 GHz Channels (802.11a/n/ac/ax) &amp; DFS</h4>
        <p>The 5 GHz band offers clean <strong>20 MHz non-overlapping</strong> channels grouped into four U-NII bands:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>U-NII Band</th><th>20 MHz Channel Numbers</th><th>Center Freq. Range</th><th>Radar / DFS?</th></tr></thead>
            <tbody>
              <tr><td><strong>U-NII-1</strong></td><td>36, 40, 44, 48</td><td>5.180 – 5.240 GHz</td><td>Always available</td></tr>
              <tr><td><strong>U-NII-2</strong></td><td>52, 56, 60, 64</td><td>5.260 – 5.320 GHz</td><td><strong>DFS required</strong></td></tr>
              <tr><td><strong>U-NII-2 Extended</strong></td><td>100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140</td><td>5.500 – 5.700 GHz</td><td><strong>DFS required</strong></td></tr>
              <tr><td><strong>U-NII-3</strong></td><td>149, 153, 157, 161</td><td>5.745 – 5.825 GHz</td><td>Always available</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Dynamic Frequency Selection (DFS):</strong> Because radar systems share U-NII-2 and U-NII-2 Extended, a Wi-Fi AP using DFS must monitor for radar pulses and <strong>immediately switch channels</strong> if radar is detected. Connected clients must follow, which can cause <strong>momentary connection drops</strong>.</p>
      `
    },

    {
      id: "mod-8-wifi-hidden-node",
      title: "8.8 Exam-Essential Supplement: Wi-Fi MAC, CSMA/CA, Hidden Node & RTS/CTS",
      slideRefs: "Exam Supplement (Old Final 2024–2025 MCQ 60)",
      content: String.raw`
        <div class="callout callout-high-yield">
          <strong>Exam-Essential Supplement (Not in Lec 8 Slides, Directly Tested on Final 2024–2025 MCQ 60!):</strong>
          Wired Ethernet detects collisions while transmitting (<strong>CSMA/CD</strong>). Wireless radios cannot easily transmit and listen on the same channel simultaneously—so Wi-Fi uses <strong>CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)</strong> plus <strong>ACK</strong> frames and optional <strong>RTS/CTS</strong>.
        </div>

        <div class="diagram-slot" data-diagram="wifi-hidden-node"></div>

        <h4>The Hidden Node Problem</h4>
        <ul>
          <li>Imagine <strong>Station A</strong> and <strong>Station C</strong> on opposite sides of an Access Point <strong>B</strong>.</li>
          <li>Both A and C are in range of <strong>B</strong>, but <strong>A and C are out of range of each other</strong> (blocked by distance or walls).</li>
          <li>When A transmits to B, C senses the air around C as <em>idle</em> and transmits too &rarr; <strong>their packets collide at B!</strong></li>
        </ul>

        <h4>Solution: RTS/CTS Virtual Carrier Sensing</h4>
        <ol>
          <li><strong>RTS (Request-to-Send):</strong> A sends a tiny RTS frame to B announcing how long its transmission needs.</li>
          <li><strong>CTS (Clear-to-Send):</strong> B replies with CTS—which <em>both</em> A and hidden node C can hear!</li>
          <li><strong>NAV Timer (Network Allocation Vector):</strong> C reads the duration inside CTS and sets its <strong>NAV timer</strong> to stay silent until A's transfer completes.</li>
          <li><strong>Data &amp; ACK:</strong> A sends its Data frame collision-free; B confirms with an ACK.</li>
        </ol>
        <p><em>Quick contrast — <strong>Exposed Node Problem:</strong></em> Node B wants to send to A while neighboring Node C is sending to D. B wrongly defers because it hears C, even though B&rarr;A wouldn't collide with C&rarr;D—wasting throughput rather than causing collisions.</p>
      `
    }
  ],

  formulas: [
    {
      name: "MIMO Vector-Matrix Channel Model",
      latex: String.raw`\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}, \qquad y_k = \sum_{m=1}^{N} h_{k,m}\,x_m + n_k`,
      variables: [
        { symbol: String.raw`\mathbf{H}`, desc: "L × N channel response matrix (TX m → RX k)", unit: "—" },
        { symbol: String.raw`\mathbf{x}, \mathbf{y}, \mathbf{n}`, desc: "Tx (N×1), Rx (L×1), and Noise (L×1) vectors", unit: "—" }
      ],
      notes: "Max independent Spatial Multiplexing streams = min(N, L)."
    },
    {
      name: "Alamouti 2×1 Received & Combining Equations",
      latex: String.raw`y_1 = h_1 x_1 + h_2 x_2 + n_1, \quad y_2 = -h_1 x_2^* + h_2 x_1^* + n_2`,
      latexDb: String.raw`\hat{x}_1 = h_1^* y_1 + h_2 y_2^*, \quad \hat{x}_2 = h_2^* y_1 - h_1 y_2^*, \quad x_i \approx \frac{\hat{x}_i}{|h_1|^2 + |h_2|^2}`,
      variables: [
        { symbol: String.raw`G = |h_1|^2 + |h_2|^2`, desc: "Total channel power normalization factor", unit: "—" }
      ],
      notes: "Conjugation cancels phase rotation AND cross-symbol interference terms."
    },
    {
      name: "Beamforming Array Gain",
      latex: String.raw`G_{\text{array}} = N \qquad\Longrightarrow\qquad G_{\text{array}}(\text{dB}) = 10\log_{10}(N)`,
      variables: [
        { symbol: "N", desc: "Number of phase-aligned antennas", unit: "—" }
      ],
      notes: "+3 dB for every doubling of antennas (requires accurate CSI)."
    },
    {
      name: "OFDM Orthogonality & Subcarrier Spacing",
      latex: String.raw`\int_0^T x(t)\,y(t)\,dt = 0, \qquad f_k = f_0 + k\,\Delta f, \qquad \Delta f = \frac{1}{T}`,
      variables: [
        { symbol: "T", desc: "Useful OFDM symbol duration", unit: "s" },
        { symbol: String.raw`\Delta f`, desc: "Orthogonal subcarrier spacing", unit: "Hz" }
      ],
      notes: "CP (copy of tail prepended to start) removes ISI; CFO/Doppler causes ICI."
    },
    {
      name: "2.4 GHz Wi-Fi Channel Center Frequencies",
      latex: String.raw`f_c(\text{Ch } k) = 2407 + 5k \text{ MHz} \quad (k = 1, \dots, 13); \qquad f_c(\text{Ch } 14) = 2484 \text{ MHz}`,
      variables: [
        { symbol: "k", desc: "Channel number (22 MHz wide each)", unit: "1–14" }
      ],
      notes: "Only 3 non-overlapping channels: 1 (2412), 6 (2437, default), 11 (2462)."
    }
  ],

  workedExamples: [
    {
      id: "we-8-1",
      title: "MIMO 2×2 Matrix Model & Max Spatial Streams",
      source: "[Lec 8, Slides 9–12]",
      problem: String.raw`A \(2\times 2\) MIMO link sends \(\mathbf{x} = [1, -1]^T\) through channel \(\mathbf{H} = \begin{bmatrix} 1 & 0.5 \\ -0.5 & 1 \end{bmatrix}\) with zero noise. Find \(\mathbf{y}\). Also find the maximum spatial multiplexing streams for a \(4\times 2\) MIMO link.`,
      steps: [
        String.raw`Compute \(y_1 = h_{11}x_1 + h_{12}x_2 = (1)(1) + (0.5)(-1) = 1 - 0.5 = \mathbf{0.5}\).`,
        String.raw`Compute \(y_2 = h_{21}x_1 + h_{22}x_2 = (-0.5)(1) + (1)(-1) = -0.5 - 1 = \mathbf{-1.5}\).`,
        String.raw`Result vector: \(\mathbf{y} = [0.5,\; -1.5]^T\).`,
        String.raw`For a \(4\times 2\) system (\(N=4, L=2\)), max independent SM streams \(= \min(N, L) = \min(4, 2) = \mathbf{2\text{ streams}}\) (rate up to \(2R\)).`
      ],
      answer: String.raw`\(\mathbf{y} = [0.5,\; -1.5]^T\); max SM streams for \(4\times 2\) is \(2\) (rate up to \(2R\)).`
    },
    {
      id: "we-8-2",
      title: "Alamouti 2×1 — Example 1 (Real, Noiseless)",
      source: "[Lec 8, Slides 25–27]",
      problem: String.raw`BPSK symbols \(s_1 = +1,\; s_2 = -1\) are sent over real channels \(h_1 = 1.0,\; h_2 = 0.5\) with no noise (\(n_1 = n_2 = 0\)). Show the transmitted table, received signals \(y_1, y_2\), combined outputs \(\hat{s}_1, \hat{s}_2\), and recovered symbols.`,
      steps: [
        String.raw`<strong>Transmit:</strong> Slot \(t_1\): Ant 1 sends \(s_1 = +1\), Ant 2 sends \(s_2 = -1\). Slot \(t_2\): Ant 1 sends \(-s_2^* = -(-1) = +1\), Ant 2 sends \(s_1^* = +1\).`,
        String.raw`<strong>Receive:</strong><br>\(y_1 = (1.0)(+1) + (0.5)(-1) + 0 = \mathbf{0.5}\)<br>\(y_2 = -(1.0)(-1) + (0.5)(+1) + 0 = 1.0 + 0.5 = \mathbf{1.5}\)`,
        String.raw`<strong>Combine (real values &rarr; \(y_2^* = y_2\)):</strong><br>\(\hat{s}_1 = h_1 y_1 + h_2 y_2 = (1.0)(0.5) + (0.5)(1.5) = 0.5 + 0.75 = \mathbf{1.25}\)<br>\(\hat{s}_2 = h_2 y_1 - h_1 y_2 = (0.5)(0.5) - (1.0)(1.5) = 0.25 - 1.5 = \mathbf{-1.25}\)`,
        String.raw`<strong>Total channel power &amp; normalize:</strong> \(G = |h_1|^2 + |h_2|^2 = 1.0^2 + 0.5^2 = \mathbf{1.25}\).<br>\(s_1 = 1.25 / 1.25 = \mathbf{+1}\), \(\quad s_2 = -1.25 / 1.25 = \mathbf{-1}\) &#10003;`
      ],
      answer: String.raw`\(y_1 = 0.5,\; y_2 = 1.5\); \(G = 1.25\); exact recovery: \(s_1 = +1,\; s_2 = -1\).`
    },
    {
      id: "we-8-3",
      title: "Alamouti 2×1 — Example 2 (Complex, Noisy)",
      source: "[Lec 8, Slides 28–31]",
      problem: String.raw`BPSK symbols \(s_1 = +1,\; s_2 = -1\) pass through complex channels \(h_1 = 0.8 + 0.6j,\; h_2 = 0.5 - 0.5j\) with noise \(n_1 = 0.1 + 0.05j,\; n_2 = -0.05 + 0.1j\). Recover both symbols using Alamouti combining and BPSK decision.`,
      steps: [
        String.raw`<strong>Transmit:</strong> \(t_1: (+1, -1)\), \(t_2: (+1, +1)\) (real symbols equal their own conjugates).`,
        String.raw`<strong>Slot 1 received:</strong> \(y_1 = h_1(+1) + h_2(-1) + n_1 = (0.8 + 0.6j) + (-0.5 + 0.5j) + (0.1 + 0.05j) = \mathbf{0.4 + 1.15j}\).`,
        String.raw`<strong>Slot 2 received:</strong> \(y_2 = -h_1(-1) + h_2(+1) + n_2 = (0.8 + 0.6j) + (0.5 - 0.5j) + (-0.05 + 0.1j) = \mathbf{1.25 + 0.2j}\).`,
        String.raw`<strong>Conjugates needed:</strong> \(y_2^* = 1.25 - 0.2j\), \(\; h_1^* = 0.8 - 0.6j\), \(\; h_2^* = 0.5 + 0.5j\).`,
        String.raw`<strong>Extract \(s_1\):</strong> \(\hat{s}_1 = h_1^* y_1 + h_2 y_2^* = (1.01 + 0.68j) + (0.525 - 0.725j) = \mathbf{1.535 - 0.045j}\).`,
        String.raw`<strong>Extract \(s_2\):</strong> \(\hat{s}_2 = h_2^* y_1 - h_1 y_2^* = (-0.375 + 0.775j) - (1.12 + 0.59j) = \mathbf{-1.495 + 0.185j}\).`,
        String.raw`<strong>Normalize (\(G = |h_1|^2 + |h_2|^2 = (0.64+0.36) + (0.25+0.25) = \mathbf{1.5}\)):</strong><br>\(\hat{s}_1/1.5 \approx \mathbf{1.023 - 0.030j}\), \(\quad \hat{s}_2/1.5 \approx \mathbf{-0.997 + 0.123j}\).`,
        String.raw`<strong>BPSK decide (sign of real part only):</strong> \(+1.023 &gt; 0 \implies \mathbf{s_1 = +1}\); \(-0.997 &lt; 0 \implies \mathbf{s_2 = -1}\) &#10003;`
      ],
      answer: String.raw`Normalized estimates \(1.023 - 0.030j\) &amp; \(-0.997 + 0.123j\) &rarr; decoded as \(s_1 = +1,\; s_2 = -1\).`
    },
    {
      id: "we-8-4",
      title: "Beamforming Array Gain Scaling (N = 2, 4, 8, 16)",
      source: "[Lec 8, Slide 36]",
      problem: String.raw`With total transmit power fixed at \(1\) and accurate CSI aligning all \(N\) antennas in phase at the user, compute the array gain (linear &amp; dB) for \(N = 2, 4, 8,\) and \(16\) antennas.`,
      steps: [
        String.raw`Using \(G_{\text{array}} = N\) and \(G(\text{dB}) = 10\log_{10}(N)\):`,
        String.raw`\(N = 2\): linear \(= 2\), dB \(= 10\log_{10}(2) \approx \mathbf{+3.0\text{ dB}}\).`,
        String.raw`\(N = 4\): linear \(= 4\), dB \(= 10\log_{10}(4) \approx \mathbf{+6.0\text{ dB}}\).`,
        String.raw`\(N = 8\): linear \(= 8\), dB \(= 10\log_{10}(8) \approx \mathbf{+9.0\text{ dB}}\).`,
        String.raw`\(N = 16\): linear \(= 16\), dB \(= 10\log_{10}(16) \approx \mathbf{+12.0\text{ dB}}\).`
      ],
      answer: String.raw`Every doubling of antennas adds \(\mathbf{+3\text{ dB}}\) of array gain: +3, +6, +9, +12 dB.`
    },
    {
      id: "we-8-5",
      title: "OFDM Subcarrier Spacing, Orthogonality & Wi-Fi 20 MHz Check",
      source: "[Lec 8, Slides 50–52 + Standard Check]",
      problem: String.raw`(a) Verify mathematically that \(\sin(2\pi t)\) and \(\sin(4\pi t)\) are orthogonal over \([0, 1]\).<br>(b) In an OFDM system resembling Wi-Fi (802.11a/g), useful symbol duration is \(T = 3.2\,\mu\text{s}\) with \(64\) FFT subcarriers. Find subcarrier spacing \(\Delta f\) and total occupied bandwidth.`,
      steps: [
        String.raw`<strong>(a)</strong> Apply \(\sin A\sin B = \tfrac{1}{2}[\cos(A-B)-\cos(A+B)]\):<br>\(\int_0^1 \sin(2\pi t)\sin(4\pi t)\,dt = \tfrac{1}{2}\int_0^1 [\cos(2\pi t) - \cos(6\pi t)]\,dt = \tfrac{1}{2}\left[\tfrac{\sin(2\pi t)}{2\pi} - \tfrac{\sin(6\pi t)}{6\pi}\right]_0^1 = \mathbf{0}\) &#10003;`,
        String.raw`<strong>(b)</strong> Subcarrier spacing: \(\Delta f = \frac{1}{T} = \frac{1}{3.2\times 10^{-6}\text{ s}} = \mathbf{312.5\text{ kHz}}\).`,
        String.raw`Total FFT bandwidth: \(64 \times 312.5\text{ kHz} = \mathbf{20\text{ MHz}}\)!`
      ],
      answer: String.raw`(a) Integral \(= 0\) (orthogonal); (b) \(\Delta f = 312.5\text{ kHz}\), total BW \(= 20\text{ MHz}\).`
    },
    {
      id: "we-8-6",
      title: "Verify 2.4 GHz Non-Overlapping Channels Using Table 4",
      source: "[Lec 8, Slides 63 & 65]",
      problem: String.raw`Using Table 4 channel edges, prove that Channels 1, 6, and 11 do not overlap—whereas Channel 1 and Channel 5 <em>do</em> overlap.`,
      steps: [
        String.raw`<strong>Channel 1:</strong> \(2401\text{–}2423\text{ MHz}\) (upper edge = 2423 MHz).`,
        String.raw`<strong>Channel 6:</strong> \(2426\text{–}2448\text{ MHz}\). Gap above Ch 1 \(= 2426 - 2423 = \mathbf{3\text{ MHz}}\) (no overlap!).`,
        String.raw`<strong>Channel 11:</strong> \(2451\text{–}2473\text{ MHz}\). Gap above Ch 6 \(= 2451 - 2448 = \mathbf{3\text{ MHz}}\) (no overlap!).`,
        String.raw`<strong>Check Ch 1 vs. Ch 5:</strong> Ch 5 starts at \(2421\text{ MHz} &lt; 2423\text{ MHz}\) &rarr; overlaps Ch 1 by \(\mathbf{2\text{ MHz}}\)!`
      ],
      answer: String.raw`Ch 1, 6, and 11 have clean 3 MHz buffers between them; Ch 1 &amp; Ch 5 overlap by 2 MHz.`
    }
  ],

  comparisons: [
    {
      title: "MIMO Techniques: Spatial Multiplexing vs. Space-Time Coding vs. Beamforming",
      headers: ["Dimension", "Spatial Multiplexing (SM)", "Space-Time Coding (STC)", "Beamforming"],
      rows: [
        ["Primary Goal", "Increase data rate", "Increase reliability / quality", "Increase coverage & capacity"],
        ["What Antennas Send", "Different independent streams", "Coded redundant copies (e.g., Alamouti)", "Same symbol scaled & phased"],
        ["Gain Type", "Multiplexing gain (up to min(N,L)·R)", "Diversity gain", "Array gain (+3 dB per doubling)"],
        ["Tx CSI Needed?", "Optional (benefits with precoding)", "No (Alamouti needs RX CSI only!)", "Yes! Essential to aim beam"]
      ]
    },
    {
      title: "SU-MIMO vs. MU-MIMO vs. Massive MIMO",
      headers: ["Feature", "SU-MIMO", "MU-MIMO", "Massive MIMO"],
      rows: [
        ["Users Served Simultaneously", "1 user", "Multiple users", "Many users (spatial separation)"],
        ["Antenna Count", "Moderate (e.g., 2×2, 4×4)", "Moderate–High (e.g., 4×4, 8×8)", "Very large (e.g., 64T64R+)"],
        ["Main Benefit", "Peak single-user throughput", "Multi-user cell capacity", "Huge capacity, coverage & energy efficiency"]
      ]
    },
    {
      title: "Single-Carrier vs. Conventional FDM vs. OFDM",
      headers: ["Feature", "Single-Carrier (Wideband)", "Conventional FDM", "OFDM"],
      rows: [
        ["Dominant Interference", "ISI (from multipath delay)", "ICI (if Doppler/no guard band)", "Near-zero ISI (CP) & zero ICI (if orthogonal)"],
        ["Subcarrier Spacing", "N/A (1 carrier)", "Wide + empty guard bands", "Δf = 1/T (overlapping sincs)"],
        ["Spectral Efficiency", "Moderate (poor w/ guard time)", "Low (guard bands wasted)", "Very High (tight orthogonal packing)"],
        ["Receiver Complexity", "Complex equalizer needed", "Bank of BPFs + tuned oscillators", "Efficient FFT/IFFT + 1-tap equalizer"]
      ]
    },
    {
      title: "2.4 GHz vs. 5 GHz Wi-Fi Bands",
      headers: ["Property", "2.4 GHz Band", "5 GHz Band"],
      rows: [
        ["Spectrum Range", "2400 – 2483.5 MHz", "5.15–5.35 & 5.47–5.85 GHz"],
        ["Channel Width (Base)", "22 MHz (centers 5 MHz apart)", "20 MHz non-overlapping"],
        ["Total / Non-Overlapping", "14 total / 3 non-overlapping (1, 6, 11)", "Many clean channels (U-NII-1/2/2-Ext/3)"],
        ["Default Router Channel", "Channel 6 (most routers)", "Auto / U-NII-1 or U-NII-3"],
        ["Other Band Users", "Bluetooth, ZigBee, cordless phones, microwaves", "Radar systems (DFS), unlicensed LTE"],
        ["Range vs. Speed", "Better wall penetration, more crowded", "Shorter range, much cleaner & faster"]
      ]
    },
    {
      title: "Wi-Fi 1 through Wi-Fi 7 Mapping",
      headers: ["Wi-Fi Name", "IEEE Standard", "Key Milestone"],
      rows: [
        ["Wi-Fi 1 / 2 / 3", "802.11b / a / g", "11 Mbps (b), 54 Mbps OFDM (a/g)"],
        ["Wi-Fi 4", "802.11n", "MIMO + OFDM (2.4 & 5 GHz)"],
        ["Wi-Fi 5", "802.11ac", "5 GHz gigabit, DL MU-MIMO"],
        ["Wi-Fi 6", "802.11ax", "OFDMA, high-density efficiency"],
        ["Wi-Fi 7", "802.11be", "Extreme throughput (320 MHz, MLO)"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Single-Carrier Suffers ISI — NOT ICI!",
      detail: String.raw`Old Final 2024–2025 MCQ 54 trap: a student wrongly circled C (ICI). A single-carrier system has <em>no multiple subcarriers</em>, so it cannot have Inter-Carrier Interference! Its enemy is <strong>ISI (Inter-Symbol Interference)</strong>.`
    },
    {
      title: "Spatial Multiplexing Increases DATA RATE — NOT Range!",
      detail: String.raw`Old Final 2025–2026 MCQ 37 trap: a student wrongly circled C (Range). <strong>SM</strong> &rarr; data rate / spectral efficiency; <strong>STC</strong> &rarr; reliability / quality; <strong>Beamforming</strong> &rarr; coverage (range) &amp; capacity.`
    },
    {
      title: "OFDM Cyclic Prefix & ICI Exact Definitions",
      detail: String.raw`Cyclic Prefix (CP) = copy of the <strong>END</strong> of the OFDM symbol prepended to the <strong>START</strong> (fights ISI). <strong>ICI</strong> = caused by loss of orthogonality from Doppler shift or carrier frequency offset (CFO).`
    },
    {
      title: "2.4 GHz Wi-Fi Numbers Trio: 14, 1-6-11, and Default 6",
      detail: String.raw`Don't mix these up! Total defined channels = <strong>14</strong>; non-overlapping channels = <strong>3 (Ch 1, 6, 11)</strong>; most routers' default channel = <strong>Channel 6</strong>. Channel 14 breaks the 5 MHz rule (+12 MHz jump).`
    },
    {
      title: "Wi-Fi Hidden Node Solution = RTS/CTS (NOT CSMA/CD!)",
      detail: String.raw`Old Final 2024–2025 MCQ 60: Ethernet uses CSMA/CD, whereas Wi-Fi uses CSMA/CA and solves the Hidden Node Problem with the <strong>RTS/CTS handshake</strong> (setting NAV timers around both Tx and Rx).`
    },
    {
      title: "MIMO Channel Matrix Index Flip (Slide 9 vs. Slide 11)",
      detail: String.raw`Slides 9–10 define \(h_{k,m}\) RX-first (TX \(m \to\) RX \(k\), \(\mathbf{H}\) is \(L\times N\)), whereas Slide 11's diagram labels crossing paths TX-first. Keep RX-first for all matrix equations!`
    }
  ],

  keyTakeaways: [
    String.raw`MIMO (\(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\)) boosts data rate via <strong>SM</strong> (up to \(\min(N,L)\cdot R\)), reliability via <strong>STC</strong>, and coverage/capacity via <strong>Beamforming</strong> (\(+3\text{ dB}\) per doubling of antennas with CSI).`,
    String.raw`Four MIMO limitations: channel correlation (needs \(d \ge \lambda/2\), tough on phones), hardware/RF chain cost, power draw, and matrix-inversion processing complexity.`,
    String.raw`Alamouti \(2\times 1\) transmits \((x_1, x_2)\) in \(t_1\) and \((-x_2^*, x_1^*)\) in \(t_2\); conjugate combining cancels cross terms and divides by \(G = |h_1|^2 + |h_2|^2\) without needing Tx CSI.`,
    String.raw`OFDM beats both single-carrier ISI and FDM guard-band waste via orthogonal overlapping \(\operatorname{sinc}\) subcarriers spaced at \(\Delta f = 1/T\); CP removes ISI, while Doppler/CFO causes ICI.`,
    String.raw`IEEE 802.11 = technical standard; Wi-Fi = Wi-Fi Alliance interoperability certification. Wi-Fi 4/5/6/7 = 802.11n/ac/ax/be.`,
    String.raw`2.4 GHz has 14 channels (22 MHz wide, non-overlapping <strong>1, 6, 11</strong>, default <strong>6</strong>); 5 GHz has 20 MHz non-overlapping channels (U-NII-1/2/2-Ext/3) with <strong>DFS</strong> radar switching. Hidden Node collisions are solved via <strong>RTS/CTS</strong>.`
  ]
});
