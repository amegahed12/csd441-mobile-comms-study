// Module 2: Signals, Spectrum & Digital Transceivers
// Sources: WN-Lecture-2.pdf (40/40 slides) + QPSK_simulink_project.pdf summary

window.CSD441_DATA.modules.push({
  id: "mod-2",
  number: 2,
  title: "Signals, Spectrum & Digital Transceivers",
  subtitle: "Waveforms, sine parameters, wavelength, ASK/FSK/PSK/QPSK I–Q plane, Fourier odd harmonics, EM spectrum, pulse shaping & full Tx/Rx chain",
  sourceLectures: ["WN-Lecture-2.pdf", "QPSK_simulink_project.pdf"],
  cloTags: ["CLO1", "CLO2", "CLO3"],
  examWeight: "High",
  estimatedMinutes: 45,

  eli5: String.raw`
    <p><strong>Sending data over radio is like putting a quiet message onto a fast train.</strong> Your voice (about 3 kHz) is way too slow and "long" (a 100 km wavelength!) to jump out of a phone antenna on its own. So your phone invents a super-fast, rhythmic wave called a <strong>carrier</strong>—like a steady hummingbird hum at 2.4 billion beats per second—and nudges its <em>height</em> (ASK), <em>speed</em> (FSK), or <em>timing/shift</em> (PSK) to encode your 0s and 1s.</p>
    <p>In fact, with <strong>QPSK</strong>, we send <strong>two</strong> perpendicular waves at the exact same time (cosine = <em>I</em>, sine = <em>Q</em>) that never trip over each other—doubling our speed! Inside the phone, a tidy assembly line of blocks smooths those pulses so they don't blur together (<strong>pulse shaping</strong>), turns numbers into real voltage (<strong>DAC</strong>), shifts them up to the radio station frequency (<strong>Mixer + PLL</strong>), cleans up stray splatter (<strong>BPF</strong>), and boosts the power out the antenna (<strong>PA</strong>). The receiver simply runs the exact same assembly line <em>backward</em>.</p>
  `,

  sections: [
    {
      id: "mod-2-waveforms",
      title: "2.1 Waveforms, Signal Waveforms & the Water Ripple Analogy",
      slideRefs: "Lec 2, Slides 4–6",
      content: String.raw`
        <p>Drop a rock in water and watch one <strong>fixed spot</strong>: the water oscillates up and down over time, gradually shrinking as the ripples fade. A graph of that height over time is a <strong>waveform</strong>:</p>
        <ul>
          <li><strong>Pure sinusoid:</strong> smooth, repeating up-and-down wave with constant peak amplitude.</li>
          <li><strong>Decaying sinusoid:</strong> wave whose amplitude shrinks toward zero over time (exponential envelope).</li>
        </ul>

        <h4>Waveform vs. Signal Waveform (Key Distinction!)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Waveform</th>
              <th>Signal Waveform</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Purpose</strong></td>
              <td>Physical quantity changing with time</td>
              <td>Carries, represents, or measures <strong>information</strong></td>
            </tr>
            <tr>
              <td><strong>Information</strong></td>
              <td>May have no intended meaning</td>
              <td>Has intended meaning or measurement value</td>
            </tr>
            <tr>
              <td><strong>Examples</strong></td>
              <td>Random water ripple, bare 1000 Hz tone, idle DC voltage</td>
              <td>Morse-coded tone (ON/OFF bursts), ECG used for diagnosis, DC HIGH/LOW encoding bits, smartphone RF data</td>
            </tr>
          </tbody>
        </table>
        <div class="callout callout-tip">
          <strong>Rule of Thumb (Slide 6):</strong> <em>Every <strong>signal waveform</strong> is a <strong>waveform</strong>, but not every <strong>waveform</strong> is a <strong>signal</strong>.</em> A constant DC line (e.g., 4–5 V) is still a waveform—it becomes a signal only when used to represent data like digital HIGH/LOW.
        </div>
      `
    },
    {
      id: "mod-2-sine-wavelength",
      title: "2.2 Sine Wave Parameters, Phase Shifts & Wavelength",
      slideRefs: "Lec 2, Slides 7–13",
      content: String.raw`
        <p>Every sinusoidal wave is defined by three knobs—<strong>Amplitude \(A\)</strong> (height), <strong>Frequency \(f\)</strong> (cycles per second), and <strong>Phase \(\phi\) or \(\theta\)</strong> (horizontal shift):</p>
        <div class="math-block">$$x(t) = A \sin(2\pi f t + \phi), \qquad f = \frac{1}{T}$$</div>

        <div class="diagram-slot" data-diagram="sine-wave-params"></div>

        <h4>Phase Concepts &amp; Phase-to-Time Shift (Slides 9–10)</h4>
        <p><strong>Phase (\(\theta\))</strong> is meaningful only when comparing two waveforms of the <strong>same frequency</strong>! Positive phase means Waveform A <strong>leads</strong> B (reaches peaks earlier); negative phase means B leads A.</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Phase Shift (\(\theta\))</th>
              <th>Fraction of Cycle</th>
              <th>Time Shift (\(\Delta t\))</th>
              <th>Relationship</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>\(0^\circ\)</td><td>\(0\)</td><td>\(0\)</td><td>A and B are <strong>in phase</strong> (aligned)</td></tr>
            <tr><td>\(+90^\circ\)</td><td>\(+1/4\) cycle</td><td>\(+T/4\)</td><td><strong>A leads B</strong> by \(T/4\)</td></tr>
            <tr><td>\(-90^\circ\)</td><td>\(-1/4\) cycle</td><td>\(-T/4\)</td><td><strong>B leads A</strong> by \(T/4\)</td></tr>
            <tr><td>\(180^\circ\)</td><td>\(1/2\) cycle</td><td>\(T/2\)</td><td><strong>Opposite phase</strong> (exact opposites: peak meets trough)</td></tr>
          </tbody>
        </table>
        <div class="math-block">$$\Delta t = \left(\frac{\theta}{360^\circ}\right) T$$</div>
        <p><em>Note (Slide 11):</em> In \(x(t) = A\sin(2\pi ft + \theta)\), increasing \(f\) from 1 &rarr; 2 &rarr; 3 &rarr; 4 Hz packs 2, 4, 6, and 8 full cycles into a 2-second window.</p>

        <h4>Frequency Units &amp; Wavelength (Slides 8, 12–13)</h4>
        <p><strong>Frequency units:</strong> <strong>Hz</strong> (\(1\)), <strong>kHz</strong> (\(10^3\)), <strong>MHz</strong> (\(10^6\)), <strong>GHz</strong> (\(10^9\)).</p>
        <p><strong>Wavelength (\(\lambda\))</strong> is the physical distance in space occupied by one full wave cycle (crest to crest). For wave speed \(v\) (\(c = 3 \times 10^8\text{ m/s}\) for EM waves in free space; \(\approx 343\text{ m/s}\) for sound in \(20^\circ\text{C}\) air):</p>
        <div class="math-block">$$v = f\lambda \quad\Longrightarrow\quad \lambda = \frac{c}{f} \qquad (f \uparrow \;\Rightarrow\; \lambda \downarrow)$$</div>

        <h4>Exam-Favorite Wavelength Reference Table (Slide 12)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Wireless Technology</th>
              <th>Frequency</th>
              <th>Approx. Wavelength (\(\lambda\))</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>IoT (Sub-GHz)</td><td>915 MHz</td><td><strong>32.7 cm</strong></td></tr>
            <tr><td>Cellular</td><td>1.7 GHz</td><td>17.6 cm</td></tr>
            <tr><td>Cellular</td><td>2.1 GHz</td><td>14.3 cm</td></tr>
            <tr><td><strong>Bluetooth / Wi-Fi</strong></td><td><strong>2.4 GHz</strong></td><td><strong>12.5 cm (0.125 m)</strong></td></tr>
            <tr><td>Wi-Fi 5 / 6</td><td>5 GHz</td><td><strong>6 cm</strong></td></tr>
            <tr><td>Wi-Fi 6E</td><td>6 GHz</td><td><strong>5 cm</strong></td></tr>
            <tr><td>mmWave 5G</td><td>28 GHz</td><td>1.07 cm</td></tr>
            <tr><td>mmWave 5G</td><td>73 GHz</td><td>4.1 mm</td></tr>
            <tr><td>Terahertz</td><td>1 THz</td><td>0.3 mm</td></tr>
          </tbody>
        </table>
        <p><strong>Practical antenna tie-in (Slide 13):</strong> Antennas resonate best at fractions like \(\lambda/2\) or \(\lambda/4\). At 2.4 GHz (\(\lambda = 12.5\text{ cm}\)), a quarter-wave antenna is just \(\sim 3.1\text{ cm}\)—easily fits inside a smartphone!</p>

        <div class="callout callout-high-yield">
          <strong>5&times; Repeated Exam Fact:</strong> \(\lambda\) at <strong>2.4 GHz</strong> is <strong>\(0.125\text{ m}\) (\(12.5\text{ cm}\))</strong> (<em>Final 2024–2025 MCQ 3 &amp; 16, Testbank Q34, TB L2 Q15</em>).
        </div>
      `
    },
    {
      id: "mod-2-modulation-qpsk",
      title: "2.3 Why Carriers Are Needed, ASK/FSK/PSK & QPSK I–Q Plane",
      slideRefs: "Lec 2, Slides 14–19",
      content: String.raw`
        <h4>Why We Cannot Transmit Baseband Directly (Slides 14–15)</h4>
        <p>A typical human <strong>voice baseband signal</strong> occupies only <strong>up to 3 kHz</strong>. Transmitting it directly fails because <strong>low frequency &rArr; huge wavelength</strong> (\(\lambda = 3\times 10^8 / 3000 = 100\text{ km}\)!), so small practical antennas cannot radiate it efficiently over long distances. Solution: combine (multiply) the slow baseband message with a <strong>high-frequency periodic carrier</strong> to produce a <strong>modulated RF signal</strong> that fits compact antennas and travels far.</p>

        <h4>Three Classic Digital Modulation Schemes (Slide 16)</h4>
        <div class="diagram-slot" data-diagram="ask-fsk-psk-waves"></div>
        <ul>
          <li><strong>ASK (Amplitude Shift Keying):</strong> Varies carrier <em>amplitude</em> (e.g., 0 for bit <code>0</code>, full wave for bit <code>1</code>); frequency stays constant.</li>
          <li><strong>FSK (Frequency Shift Keying):</strong> Varies carrier <em>frequency</em> (lower freq for <code>0</code>, higher freq for <code>1</code>); amplitude stays constant.</li>
          <li><strong>PSK (Phase Shift Keying):</strong> Varies carrier <em>phase</em> (abrupt \(180^\circ\) flip at <code>0 &harr; 1</code> transitions in BPSK); amplitude stays constant.</li>
        </ul>

        <h4>QPSK: Sending 2 Bits per Symbol Using Orthogonal I &amp; Q (Slides 17–19)</h4>
        <p><strong>Quadrature Phase Shift Keying (QPSK)</strong> splits a symbol into two <strong>orthogonal</strong> (\(90^\circ\) apart) projections on the <strong>I–Q plane</strong>: <strong>In-phase \(I\)</strong> (rides on \(\cos(2\pi f_c t)\)) and <strong>Quadrature \(Q\)</strong> (rides on \(\sin(2\pi f_c t)\)). Because cosine and sine are \(90^\circ\) orthogonal, they <strong>do not interfere with each other</strong>—doubling spectral efficiency vs. BPSK!</p>
        <div class="math-block">$$I = A\cos\phi, \qquad Q = A\sin\phi \qquad \xrightarrow{\;\phi=45^\circ\;} \qquad I = Q = \frac{A}{\sqrt{2}}$$</div>

        <div class="diagram-slot" data-diagram="qpsk-iq-constellation"></div>

        <h4>QPSK Gray-Coded Mapping (Slides 18–19 — Exact Convention)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Bits (\(b_1 b_0\))</th>
              <th>Phase (\(\phi\))</th>
              <th>Sign of \(I\)</th>
              <th>Sign of \(Q\)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>00</code></td><td>\(225^\circ\)</td><td><code>−</code></td><td><code>−</code></td></tr>
            <tr><td><code>01</code></td><td>\(135^\circ\)</td><td><code>−</code></td><td><code>+</code></td></tr>
            <tr><td><code>11</code></td><td>\(45^\circ\)</td><td><code>+</code></td><td><code>+</code></td></tr>
            <tr><td><code>10</code></td><td>\(315^\circ\)</td><td><code>+</code></td><td><code>−</code></td></tr>
          </tbody>
        </table>
        <p><em>Why Gray coding?</em> Adjacent constellation points differ by <strong>only 1 bit</strong> (e.g., <code>11 &harr; 01</code> or <code>11 &harr; 10</code>), minimizing bit errors when noise nudges a symbol into a neighbor quadrant.</p>

        <p><strong>4-Step QPSK Modulator Pipeline (Slide 19):</strong> Binary stream &rarr; NRZ encoder &rarr; Serial-to-parallel (group into 2-bit pairs) &rarr; upper branch multiplies \(I(t)\) by \(\cos(2\pi f_c t)\), lower branch multiplies \(Q(t)\) by \(\sin(2\pi f_c t)\) (\(90^\circ\)-shifted oscillator) &rarr; summer (\(\Sigma\)) adds them:</p>
        <div class="math-block">$$s(t) = I(t)\cos(2\pi f_c t) + Q(t)\sin(2\pi f_c t)$$</div>

        <div class="callout callout-trap">
          <strong>Slide 19 Sign Convention Note:</strong> Some standard textbooks write \(s(t) = I\cos - Q\sin\) (real part of \((I+jQ)e^{j2\pi f_c t}\)). <strong>Lecture 2 Slide 19 uses a <code>+</code> sign</strong> to stay consistent with its \(45^\circ = (+I, +Q)\) table. Always state or check the convention an exam question defines (see Section 2.7 for Slide 31's 1-D vs. 2-D QPSK label flag).
        </div>
      `
    },
    {
      id: "mod-2-fourier",
      title: "2.4 Time Domain vs. Frequency Domain & Odd Harmonics",
      slideRefs: "Lec 2, Slides 20–22",
      content: String.raw`
        <p>Every signal has two dual views connected by the <strong>Fourier Transform</strong> (\(\text{Time} \Longleftrightarrow \text{Frequency}\)):</p>
        <ul>
          <li><strong>Time domain \(x(t)\):</strong> how amplitude varies with time \(t\).</li>
          <li><strong>Frequency domain \(X(f)\):</strong> how much of each frequency \(f\) is present inside the signal (its spectrum).</li>
        </ul>
        <p><strong>Fundamental idea:</strong> Any periodic signal with period \(T\) is a sum of sinusoids at integer multiples of the fundamental frequency \(F = 1/T\).</p>

        <div class="diagram-slot" data-diagram="time-freq-harmonics"></div>

        <h4>Single Sine Wave vs. Square Wave Spectrum (Slides 21–22)</h4>
        <ul>
          <li><strong>Pure single sine wave \(A\sin(2\pi ft)\):</strong> Produces <strong>ONE spectral line</strong> at frequency \(f\) with height \(A\). Example Slide 21: \(A\sin(2\pi ft)\) &rarr; line \((f, A)\); \(\frac{A}{2}\sin(2\pi \cdot 3ft)\) &rarr; line \((3f, A/2)\); \(\frac{A}{3}\sin(2\pi \cdot 5ft)\) &rarr; line \((5f, A/3)\).</li>
          <li><strong>Ideal square wave (\(-A\) to \(+A\)):</strong> Contains <strong>ONLY odd harmonics</strong> (\(f, 3f, 5f, 7f, 9f, 11f, \ldots\)). Adding more odd harmonics progressively sharpens the edges toward an ideal square wave!</li>
        </ul>
        <div class="math-block">$$A_{2k-1} = \frac{4A}{(2k - 1)\pi}, \qquad k = 1, 2, 3, \ldots$$</div>
        <p>So amplitudes shrink cleanly as harmonic order grows: \(\frac{4A}{\pi}\) at \(f\), \(\frac{4A}{3\pi}\) at \(3f\), \(\frac{4A}{5\pi}\) at \(5f\), \(\frac{4A}{7\pi}\) at \(7f\), etc.</p>
      `
    },
    {
      id: "mod-2-spectrum",
      title: "2.5 The Wireless EM Spectrum, Propagation Zones & Licensed vs. Unlicensed",
      slideRefs: "Lec 2, Slides 23–25",
      content: String.raw`
        <p>Wireless communications live almost entirely in the <strong>radio waves</strong> slice of the electromagnetic spectrum: <strong>\(3\text{ kHz}\) to \(300\text{ GHz}\)** (followed upward in frequency by Infrared &rarr; Visible Light &rarr; Ultraviolet &rarr; X-rays &rarr; Gamma rays).</p>

        <div class="diagram-slot" data-diagram="em-spectrum-zones"></div>

        <h4>Three Propagation Zones (Slide 24 — Core Tradeoff!)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Zone</th>
              <th>Frequency</th>
              <th>Building / Terrain Penetration</th>
              <th>Data Capacity</th>
              <th>Path Requirement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Permeable Zone</strong></td>
              <td>Lower frequencies</td>
              <td><strong>Excellent</strong> (passes through walls/buildings)</td>
              <td>Lower data capacity</td>
              <td>Travels farthest; bends around obstacles</td>
            </tr>
            <tr>
              <td><strong>Semi-Permeable Zone</strong></td>
              <td>Mid frequencies</td>
              <td>Moderate (attenuated through walls)</td>
              <td>Higher data capacity</td>
              <td>Balanced coverage &amp; speed</td>
            </tr>
            <tr>
              <td><strong>Line-of-Sight (LoS) Zone</strong></td>
              <td>Higher frequencies</td>
              <td><strong>Weak</strong> (blocked easily by obstacles)</td>
              <td><strong>Very high</strong> data capacity</td>
              <td>Requires clearer unobstructed paths</td>
            </tr>
          </tbody>
        </table>
        <p><em>Note on Slide 23 diagram:</em> Slide 23 arranges example services conceptually left-to-right from AM radio through 2.4 GHz Wi-Fi/Bluetooth, satellite radio/radar, Wi-Fi 5 GHz, satellite TV, and police radar. Don't memorize those conceptual icon tick-positions as strict legal allocations (e.g., real GPS is ~1.2–1.5 GHz and cellular is ~700 MHz–3.5+ GHz).</p>

        <h4>Licensed vs. Unlicensed Bands (Slide 25)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Licensed Bands</th>
              <th>Unlicensed (ISM / Unlicensed) Bands</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Access &amp; Exclusivity</strong></td>
              <td>Exclusive regional use after government license / auction fee</td>
              <td>Open to anyone; shared by many users &amp; technologies (must obey power &amp; spectral mask rules)</td>
            </tr>
            <tr>
              <td><strong>Interference &amp; QoS</strong></td>
              <td>Better interference control &amp; managed quality</td>
              <td>Higher chance of interference; lower cost &amp; easy deployment</td>
            </tr>
            <tr>
              <td><strong>Primary Uses</strong></td>
              <td>Cellular mobile networks (4G, 5G)</td>
              <td>Wi-Fi, Bluetooth, IoT</td>
            </tr>
            <tr>
              <td><strong>Common Examples</strong></td>
              <td><strong>700, 800, 1800, 2100, 2600 MHz</strong> (plus 3.5 GHz)</td>
              <td><strong>2.4 GHz, 5 GHz, 6 GHz, 60 GHz</strong></td>
            </tr>
          </tbody>
        </table>
        <div class="callout callout-high-yield">
          <strong>Midterm 2025–2026 Exact MCQ:</strong> <em>"Which band represents unlicensed ISM?"</em> &rarr; <strong>2.4 GHz</strong> (whereas 800 MHz, 1.8 GHz, and 3.5 GHz are licensed cellular bands).
        </div>
      `
    },
    {
      id: "mod-2-system-noise",
      title: "2.6 7-Block Communication System, Noise, Distortion & Digital Advantage",
      slideRefs: "Lec 2, Slides 26–30",
      content: String.raw`
        <p><strong>Midterm 2024–2025 Q1 (Draw, 2 pts) &amp; Q2 (Explain, 3 pts)!</strong> Memorize all <strong>7 blocks</strong> in exact order and what signal leaves each block:</p>
        <p><code>Information Source</code> &rarr; <code>Input Transducer</code> &rarr; <code>Transmitter (Tx)</code> &rarr; <code>Channel</code> &rarr; <code>Receiver (Rx)</code> &rarr; <code>Output Transducer</code> &rarr; <code>Information Sink</code></p>

        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Block</th>
              <th>Function</th>
              <th>Output Signal Form</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Information Source</strong></td><td>Produces the original message (voice, text, video, image)</td><td>Information</td></tr>
            <tr><td>2</td><td><strong>Input Transducer</strong></td><td>Converts physical message into electrical signal (e.g., mic)</td><td>Electrical / Digital Signal</td></tr>
            <tr><td>3</td><td><strong>Transmitter (Tx)</strong></td><td>Prepares signal for channel (encode, modulate, filter, amplify)</td><td>RF Signal</td></tr>
            <tr><td>4</td><td><strong>Channel</strong></td><td>Physical medium (air, fiber, copper) — adds <em>Attenuation, Noise, Interference, Fading, Delay/Distortion</em></td><td>Impaired RF Signal</td></tr>
            <tr><td>5</td><td><strong>Receiver (Rx)</strong></td><td>Filters, amplifies, demodulates, decodes, compensates channel</td><td>Recovered Baseband Signal</td></tr>
            <tr><td>6</td><td><strong>Output Transducer</strong></td><td>Converts electrical signal back to physical form (speaker, display)</td><td>Physical Output Signal</td></tr>
            <tr><td>7</td><td><strong>Information Sink</strong></td><td>Final destination receiving the message (user or device)</td><td>Delivered Information</td></tr>
          </tbody>
        </table>

        <h4>Noise (Additive) vs. Distortion (Non-Additive) (Slides 28–29)</h4>
        <ul>
          <li><strong>Noise (additive corruption):</strong> Random, unwanted signal <em>added</em> to the transmitted waveform—from thermal noise, electronics, or external interference:
            <div class="math-block">$$r(t) = s(t) + n(t)$$</div>
          </li>
          <li><strong>Non-additive distortion:</strong> The channel modifies the <em>signal itself</em> rather than just adding noise. Five classic types (Slide 29):
            <ol>
              <li><strong>Attenuation:</strong> signal amplitude shrinks.</li>
              <li><strong>Filtering / spectral modification:</strong> certain frequencies are weakened more than others.</li>
              <li><strong>Delay / dispersion:</strong> pulses spread out in time.</li>
              <li><strong>Nonlinear distortion:</strong> output is not a scaled copy (e.g., clipped sine wave).</li>
              <li><strong>Fading / phase change:</strong> wireless propagation changes amplitude and phase.</li>
            </ol>
          </li>
        </ul>

        <h4>Why Modern Communication Is Mostly Digital (Slide 30)</h4>
        <p>The killer advantage happens at repeaters over long distances:</p>
        <ul>
          <li><strong>Analog Repeater / Amplifier:</strong> Boosts <strong>BOTH signal AND noise together</strong>—so noise accumulates relentlessly at every hop and degradation is permanent.</li>
          <li><strong>Digital Regenerator / Decision Circuit:</strong> Decides whether each noisy pulse is a <code>0</code> or <code>1</code>, throws away the noise, and <strong>recreates a clean brand-new digital signal</strong>! Plus digital enables <em>error control, compression, storage, encryption, and networking</em>.</li>
        </ul>
      `
    },
    {
      id: "mod-2-tx-rx-chain",
      title: "2.7 Inside the Transceiver: Complete Symmetric Tx & Rx Chain",
      slideRefs: "Lec 2, Slides 31–39",
      content: String.raw`
        <div class="diagram-slot" data-diagram="transceiver-block"></div>

        <h4>Step 1 — Bits-to-Symbols Mapper (Slide 31)</h4>
        <p>Groups input bits into \(n = \log_2 M\) bits per symbol. Higher-order modulation increases <strong>spectral efficiency</strong> (more bits/symbol) but demands a <strong>higher SNR</strong> for the same error rate!</p>

        <div class="diagram-slot" data-diagram="constellations-compare"></div>

        <ul>
          <li><strong>BPSK (1 bit/symbol):</strong> 2 points in 1-D: \(-1\) (<code>1</code>), \(+1\) (<code>0</code>).</li>
          <li><strong>QPSK (2 bits/symbol):</strong> 4 points in <strong>2-D</strong>: Slide 31 green inset gives <code>10 &rarr; +1−j1</code>, <code>11 &rarr; +1+j1</code>, <code>00 &rarr; −1−j1</code>, <code>01 &rarr; −1+j1</code>.</li>
          <li><strong>16-QAM (4 bits/symbol):</strong> 16 points in 2-D on \(I, Q \in \{-3, -1, +1, +3\}\). Gray rule: first 2 bits encode \(I\) (<code>−3&rarr;00, −1&rarr;01, +1&rarr;11, +3&rarr;10</code>); last 2 bits encode \(Q\) (<code>+3&rarr;00, +1&rarr;01, −1&rarr;11, −3&rarr;10</code>).</li>
        </ul>

        <div class="callout callout-trap">
          <strong>Slide 31 Accuracy Flag (Must Know!):</strong> Slide 31's diagram &amp; table accidentally label a <strong>1-D 4-level line</strong> (<code>−3, −1, +1, +3</code>) as "QPSK" and "Pulse-amplitude modulation". Technically, 4 levels on a 1-D line is <strong>4-PAM</strong>! True <strong>QPSK</strong> is the <strong>2-D</strong> 4-point constellation \((\pm 1 \pm j1)\) shown in Slide 31's green inset box. Also notice Slide 31's bit mapping (<code>11=+1+j1, 01=−1+j1, 00=−1−j1, 10=+1−j1</code>) matches Slides 18–19—good! Just note some external textbooks assign different Gray labels.
        </div>

        <h4>Step 2 — Pulse Shaping (Slide 32)</h4>
        <p>Sharp rectangular pulses spill wide bandwidth and overlap in time, causing <strong>Inter-Symbol Interference (ISI)</strong>. Pulse shaping smooths symbols to <strong>limit bandwidth AND reduce ISI</strong>:</p>
        <ul>
          <li><strong>Raised Cosine (RC):</strong> sinc-like main lobe, damped side lobes; balanced BW vs. ISI.</li>
          <li><strong>Root Raised Cosine (RRC):</strong> modern digital systems split filtering (RRC at Tx + RRC at Rx = RC overall!).</li>
          <li><strong>Gaussian filter:</strong> smooth positive bell curve with <em>no side lobes</em>; used in <strong>GSM</strong> for bandwidth efficiency.</li>
        </ul>

        <h4>Steps 3–4 — DAC &amp; Reconstruction Low-Pass Filter (LPF) (Slides 33–35)</h4>
        <ul>
          <li><strong>DAC (Digital-to-Analog Converter):</strong> Turns discrete DSP samples \(x[n]\) (e.g., Slide 34: <code>0, 0.2, 0.7, 1.0, 0.7, 0.2, 0</code>) into a continuous-time analog voltage/current \(x(t)\). <em>Why?</em> Antennas radiate continuous-time analog EM waves, never raw numbers!</li>
          <li><strong>LPF (Reconstruction Filter):</strong> Passes the useful baseband (e.g., Slide 35: ~<strong>1 MHz</strong>) while smoothing the DAC output and attenuating unwanted <strong>high-frequency spectral images/replicas</strong>.</li>
        </ul>

        <h4>Steps 5–6 — Mixer + PLL &amp; Band-Pass Filter (BPF) (Slides 36–37)</h4>
        <ul>
          <li><strong>PLL (Phase-Locked Loop):</strong> Uses an oscillator + loop filter in feedback to generate a <strong>stable, precise local oscillator (LO) / carrier frequency</strong>.</li>
          <li><strong>Mixer (<code>&times;</code>):</strong> Multiplies baseband/IF signal by the PLL carrier to <strong>upconvert</strong> the spectrum from ~0 Hz to \(\pm f_c\) (RF transmit frequency).</li>
          <li><strong>BPF (Band-Pass Filter):</strong> Selects the desired RF passband around \(f_c\) and rejects unwanted mixer products, image frequencies, and out-of-band splatter.</li>
        </ul>
        <div class="callout callout-trap">
          <strong>Slide 37 Typo Flag:</strong> Slide 37's BPF plot prints <code>−f_L</code> on the left passband edge around \(+f_c\)—a typo for <strong>\(f_L\)</strong> (lower cutoff frequency, with upper cutoff \(f_H\)).
        </div>

        <h4>Step 7 — Power Amplifier (PA) &amp; Complete Rx Reverse Chain (Slides 38–39)</h4>
        <ul>
          <li><strong>PA (Power Amplifier):</strong> Final Tx stage boosting RF signal power to overcome path loss and achieve long range. Three key goals: <strong>high output power, high efficiency (battery life), and linearity</strong> (plus thermal stability/reliability). Too much nonlinearity causes distortion and <strong>spectral regrowth</strong>!</li>
          <li><strong>Receiver (Rx) — exact reverse order (Slide 39):</strong>
            <ol>
              <li><strong>LNA (Low Noise Amplifier):</strong> Boosts the tiny weak received RF signal with minimal added noise (always first at Rx!).</li>
              <li><strong>BPF:</strong> Selects desired RF band, rejects out-of-band interference.</li>
              <li><strong>Mixer (+ PLL):</strong> Coherently <strong>downconverts</strong> RF back to baseband.</li>
              <li><strong>LPF:</strong> Removes high-frequency products, leaving baseband.</li>
              <li><strong>ADC (Analog-to-Digital Converter):</strong> Samples analog baseband back into digital values.</li>
              <li><strong>Channel Equalization &amp; Synchronization:</strong> Compensates channel distortion and aligns timing/frequency.</li>
              <li><strong>Symbols-to-Bits Mapper (Decoding):</strong> Recovers the original bitstream!</li>
            </ol>
          </li>
        </ul>
      `
    },
    {
      id: "mod-2-simulink-lab",
      title: "2.8 Lab Note: QPSK Simulink Mini-Project Summary",
      slideRefs: "Sheets/OLD/Task/QPSK_simulink_project.pdf (2 pages)",
      content: String.raw`
        <p><strong>Mini Project Assignment-1</strong> (<em>Implementation of QPSK Modulation and Demodulation using MATLAB Simulink</em>; 10 marks total, groups of 2–3) reinforces Lecture 2's I–Q architecture hands-on:</p>
        <ul>
          <li><strong>Core Objectives:</strong> Model baseband QPSK in Simulink, generate binary data and map into \(I/Q\) components, modulate using a <em>Product Modulator</em> or complex baseband block, add channel impairments (noise), reconstruct bits at Rx, and inspect <strong>constellation diagrams</strong>.</li>
          <li><strong>Key Simulink Tasks:</strong> (1) <code>Random Integer Generator</code> producing 0s and 1s &rarr; (2) Map bit pairs (<code>00, 01, 10, 11</code>) to 4 QPSK constellation points via <code>QPSK Modulator Baseband</code> or custom I/Q mapping.</li>
          <li><strong>Deliverables &amp; Grading (10 pts):</strong> <code>.slx</code> Simulink model + 5–7 page report with block diagram screenshots (2 pts each: QPSK model correctness, Simulink implementation, report quality, simulation plots, oral presentation).</li>
        </ul>
      `
    }
  ],

  formulas: [
    {
      name: "Sinusoidal Signal Equation",
      latex: String.raw`x(t) = A\sin(2\pi f t + \phi), \qquad f = \frac{1}{T}`,
      variables: [
        { symbol: "A", desc: "Peak amplitude (height from center line)", unit: "V (or dimensionless)" },
        { symbol: "f", desc: "Frequency (cycles per second)", unit: "Hz" },
        { symbol: "T", desc: "Period (duration of 1 cycle)", unit: "s" },
        { symbol: String.raw`\phi`, desc: "Phase shift (horizontal shift)", unit: "rad or deg" }
      ],
      notes: "Increasing f packs more cycles into the same time interval."
    },
    {
      name: "Phase-to-Time Shift",
      latex: String.raw`\Delta t = \left(\frac{\theta}{360^\circ}\right) T`,
      variables: [
        { symbol: String.raw`\theta`, desc: "Phase angle difference (same frequency only!)", unit: "degrees" },
        { symbol: "T", desc: "Period of both waveforms", unit: "s" }
      ],
      notes: "90° = T/4; 180° = T/2."
    },
    {
      name: "Wave Speed, Frequency & Wavelength",
      latex: String.raw`v = f\lambda \quad\Longrightarrow\quad \lambda = \frac{c}{f}`,
      variables: [
        { symbol: "c", desc: "Speed of light in free space (3 × 10⁸ m/s); sound ≈ 343 m/s", unit: "m/s" },
        { symbol: String.raw`\lambda`, desc: "Wavelength (spatial distance of 1 cycle)", unit: "m" },
        { symbol: "f", desc: "Carrier frequency", unit: "Hz" }
      ],
      notes: "Inversely proportional: higher f → shorter λ → smaller antenna."
    },
    {
      name: "QPSK I–Q Vector & Transmitted Signal (Slide 19)",
      latex: String.raw`I = A\cos\phi, \quad Q = A\sin\phi, \quad s(t) = I(t)\cos(2\pi f_c t) + Q(t)\sin(2\pi f_c t)`,
      variables: [
        { symbol: "I, Q", desc: "In-phase (cosine) and Quadrature (sine) components", unit: "V" },
        { symbol: "A, \\phi", desc: "Symbol amplitude and phase angle (45°, 135°, 225°, 315°)", unit: "V, deg" }
      ],
      notes: "At φ = 45°, I = Q = A/√2. Note Slide 19 uses '+' convention."
    },
    {
      name: "Square-Wave Odd Harmonic Amplitudes",
      latex: String.raw`A_{2k-1} = \frac{4A}{(2k-1)\pi}, \qquad k = 1, 2, 3, \ldots`,
      variables: [
        { symbol: "A", desc: "Peak amplitude of the ±A square wave", unit: "V" },
        { symbol: "2k-1", desc: "Odd harmonic order (1, 3, 5, 7, ...)", unit: "dimensionless" }
      ],
      notes: "Only odd harmonics exist; amplitudes decay as 1/(2k−1)."
    },
    {
      name: "Additive Noise Channel Model",
      latex: String.raw`r(t) = s(t) + n(t)`,
      variables: [
        { symbol: "s(t)", desc: "Transmitted signal", unit: "V" },
        { symbol: "n(t)", desc: "Unwanted additive random noise", unit: "V" },
        { symbol: "r(t)", desc: "Received corrupted signal", unit: "V" }
      ],
      notes: "Non-additive distortion modifies s(t) itself (attenuation, filtering, dispersion, clipping, fading)."
    }
  ],

  workedExamples: [
    {
      id: "we-2-1",
      title: "Wavelength of 2.4 GHz Wi-Fi & Practical Antenna Lengths",
      source: "[Final 2024–2025 MCQ 3 & 16 / Slide 13]",
      problem: String.raw`Calculate the free-space wavelength \(\lambda\) of an IEEE 802.11b/Bluetooth signal at \(f = 2.4\text{ GHz}\), plus the ideal half-wave (\(\lambda/2\)) and quarter-wave (\(\lambda/4\)) antenna lengths.`,
      steps: [
        String.raw`Convert frequency to Hz: \(f = 2.4\text{ GHz} = 2.4 \times 10^9\text{ Hz}\).`,
        String.raw`Compute wavelength: \(\lambda = \frac{c}{f} = \frac{3 \times 10^8}{2.4 \times 10^9} = \mathbf{0.125\text{ m} = 12.5\text{ cm}}\).`,
        String.raw`Half-wave dipole length: \(\frac{\lambda}{2} = \frac{12.5\text{ cm}}{2} = \mathbf{6.25\text{ cm}}\) (\(0.0625\text{ m}\)).`,
        String.raw`Quarter-wave monopole length: \(\frac{\lambda}{4} = \frac{12.5\text{ cm}}{4} = \mathbf{3.125\text{ cm}}\) (\(0.03125\text{ m}\)).`
      ],
      answer: String.raw`\(\lambda = \mathbf{0.125\text{ m}}\) (\(12.5\text{ cm}\)); \(\lambda/2 = 6.25\text{ cm}\); \(\lambda/4 = 3.125\text{ cm}\)`
    },
    {
      id: "we-2-2",
      title: "Wavelength of a 100 MHz Radio Station & Frequency from 5 mm Wave",
      source: "[Midterm 2024–2025 Q6 & Slide 13]",
      problem: String.raw`<strong>(a)</strong> Find \(\lambda\) for a radio station transmitting at \(100\text{ MHz}\). <strong>(b)</strong> Find frequency \(f\) for a millimeter-wave signal with \(\lambda = 5\text{ mm}\).`,
      steps: [
        String.raw`<strong>(a):</strong> \(\lambda = \frac{3 \times 10^8}{100 \times 10^6} = \frac{3 \times 10^8}{10^8} = \mathbf{3\text{ m}}\).`,
        String.raw`<strong>(b):</strong> Convert \(5\text{ mm} = 5 \times 10^{-3}\text{ m}\).`,
        String.raw`Compute frequency: \(f = \frac{c}{\lambda} = \frac{3 \times 10^8}{5 \times 10^{-3}} = 6 \times 10^{10}\text{ Hz} = \mathbf{60\text{ GHz}}\).`
      ],
      answer: String.raw`(a) <strong>\(\lambda = 3\text{ m}\)</strong> &middot; (b) <strong>\(f = 60\text{ GHz}\)</strong>`
    },
    {
      id: "we-2-3",
      title: "Period & Phase-to-Time Shift Calculation",
      source: "[Midterm 2025–2026 & Slide 10]",
      problem: String.raw`A sine wave has frequency \(f = 2\text{ kHz}\). <strong>(a)</strong> Find its period \(T\). <strong>(b)</strong> If Waveform A leads B by \(\theta = +90^\circ\), how many milliseconds earlier does A reach its peak?`,
      steps: [
        String.raw`<strong>(a) Period:</strong> \(T = \frac{1}{f} = \frac{1}{2000\text{ Hz}} = 0.0005\text{ s} = \mathbf{0.5\text{ ms}}\).`,
        String.raw`<strong>(b) Time shift:</strong> \(\Delta t = \left(\frac{\theta}{360^\circ}\right)T = \left(\frac{90^\circ}{360^\circ}\right)(0.5\text{ ms}) = \frac{1}{4}(0.5\text{ ms}) = \mathbf{0.125\text{ ms}}\).`
      ],
      answer: String.raw`(a) <strong>\(T = 0.5\text{ ms}\)</strong> &middot; (b) A leads B by <strong>\(0.125\text{ ms}\)</strong>`
    },
    {
      id: "we-2-4",
      title: "Why Baseband Voice (3 kHz) Cannot Be Radiated Directly",
      source: "[Midterm 2025–2026 / Slide 14]",
      problem: String.raw`Find the wavelength and required quarter-wave antenna size for an unmodulated \(f = 3\text{ kHz}\) voice signal in free space.`,
      steps: [
        String.raw`Compute wavelength: \(\lambda = \frac{3 \times 10^8}{3 \times 10^3} = 10^5\text{ m} = \mathbf{100\text{ km}}\).`,
        String.raw`Quarter-wave antenna length: \(L = \frac{\lambda}{4} = \frac{100\text{ km}}{4} = \mathbf{25\text{ km}}\)!`,
        String.raw`A 25 km tall antenna is completely impossible—so we modulate voice onto a high-frequency carrier (e.g., 900 MHz &rarr; \(\lambda/4 \approx 8.3\text{ cm}\)).`
      ],
      answer: String.raw`\(\lambda = \mathbf{100\text{ km}}\), \(\lambda/4 = \mathbf{25\text{ km}}\) (impractical &rarr; modulation required!)`
    },
    {
      id: "we-2-5",
      title: "QPSK I–Q Components & Square-Wave Harmonics",
      source: "[Lec 2, Slides 17–18 & 22]",
      problem: String.raw`<strong>(a)</strong> A QPSK symbol has amplitude \(A = 2\) and phase \(\phi = 45^\circ\). Find \(I\), \(Q\), and its 2-bit label (Slide 18–19 table). <strong>(b)</strong> A square wave swings between \(-5\text{ V}\) and \(+5\text{ V}\) at \(f = 1\text{ kHz}\). Find the frequencies and amplitudes of the first three harmonics.`,
      steps: [
        String.raw`<strong>(a) QPSK:</strong> \(I = A\cos 45^\circ = \frac{2}{\sqrt{2}} = \sqrt{2} \approx \mathbf{1.414}\), \(Q = A\sin 45^\circ = \sqrt{2} \approx \mathbf{1.414}\). Since \((I, Q) = (+, +)\), Slide 18–19 maps \(45^\circ\) to <strong><code>11</code></strong>.`,
        String.raw`<strong>(b) Odd harmonics only:</strong> \(f_1 = 1\text{ kHz}\), \(f_3 = 3\text{ kHz}\), \(f_5 = 5\text{ kHz}\) (even harmonics 2 kHz, 4 kHz are zero!).`,
        String.raw`<strong>Amplitudes (\(A = 5\text{ V}\)):</strong> \(A_1 = \frac{4(5)}{1\pi} = \frac{20}{\pi} \approx \mathbf{6.37\text{ V}}\); \(A_3 = \frac{20}{3\pi} \approx \mathbf{2.12\text{ V}}\); \(A_5 = \frac{20}{5\pi} \approx \mathbf{1.27\text{ V}}\).`
      ],
      answer: String.raw`(a) \(I = Q = \sqrt{2} \approx 1.414\), bits <code>11</code> &middot; (b) 1 kHz (6.37 V), 3 kHz (2.12 V), 5 kHz (1.27 V)`
    }
  ],

  comparisons: [
    {
      title: "Analog vs. Digital Transmission (Lec 2, Slide 30)",
      headers: ["Aspect", "Analog Transmission", "Digital Transmission"],
      rows: [
        ["Signal representation", "Continuously varying waveform", "Discrete bits (0 and 1)"],
        ["Repeater behavior", "Amplifies BOTH signal AND noise together", "Regenerator decides 0/1 & rebuilds clean signal"],
        ["Noise immunity", "Degrades gradually; noise accumulates", "High noise immunity over long distances"],
        ["Extra features", "Simple for basic audio/radio", "Supports error control, compression, storage, encryption, networking"]
      ]
    },
    {
      title: "BPSK vs. QPSK vs. 16-QAM (Lec 2, Slide 31)",
      headers: ["Modulation", "Bits / Symbol", "Constellation Dimension", "Spectral Efficiency vs. SNR Tradeoff"],
      rows: [
        ["BPSK", "1 bit/sym (2 pts)", "1-D (−1, +1)", "Lowest rate, MOST robust (lowest SNR needed)"],
        ["QPSK (4-QAM)", "2 bits/sym (4 pts)", "2-D (±1 ± j1)*", "2× rate of BPSK, good balance"],
        ["16-QAM", "4 bits/sym (16 pts)", "2-D ({±1, ±3} on I & Q)", "Highest rate, requires HIGHEST SNR"]
      ]
    },
    {
      title: "Tx vs. Rx Mirror Blocks (Lec 2, Slide 39)",
      headers: ["Stage", "Transmitter (Tx)", "Receiver (Rx — Reverse Order)"],
      rows: [
        ["RF Amplification", "PA (Power Amplifier) — high power out", "LNA (Low Noise Amplifier) — boost weak signal quietly"],
        ["RF Band Selection", "BPF — reject mixer images/out-of-band", "BPF — reject out-of-band interference"],
        ["Frequency Translation", "Mixer + PLL — upconvert to RF", "Mixer + PLL — downconvert to baseband"],
        ["Baseband Filtering", "LPF — remove DAC high-freq images", "LPF — remove mixer high-freq products"],
        ["Data Conversion", "DAC — digital samples → analog wave", "ADC — analog wave → digital samples"],
        ["Baseband DSP", "Bits-to-Symbols + Pulse Shaping", "Equalization/Sync + Symbols-to-Bits"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Every Signal Is a Waveform, NOT Vice Versa",
      detail: String.raw`A pure bare tone or random ripple is only a <strong>waveform</strong>. It becomes a <strong>signal waveform</strong> only when it conveys, represents, or measures information.`
    },
    {
      title: "Slide 31 QPSK Label Error (1-D vs. 2-D!)",
      detail: String.raw`Slide 31 calls a 1-D 4-level line (<code>−3, −1, +1, +3</code>) "QPSK". In real telecom, that 1-D line is <strong>4-PAM</strong>. Standard <strong>QPSK</strong> is <strong>2-D</strong>: 4 points at \((\pm 1 \pm j1)\) (shown in the green inset box on Slide 31).`
    },
    {
      title: "Slide 19 '+' Convention & Slide 37 '−f_L' Typo",
      detail: String.raw`Slide 19 uses \(s(t) = I\cos(2\pi f_c t) + Q\sin(2\pi f_c t)\) (positive Q branch, unlike textbooks that subtract). Slide 37 labels the left BPF cutoff around \(+f_c\) as <code>−f_L</code> instead of <strong>\(f_L\)</strong>.`
    },
    {
      title: "PA vs. LNA Placement",
      detail: String.raw`<strong>PA (Power Amplifier)</strong> goes <em>last</em> in the <strong>Transmitter</strong> (before Tx antenna). <strong>LNA (Low Noise Amplifier)</strong> goes <em>first</em> in the <strong>Receiver</strong> (right after Rx antenna) so noise is minimized.`
    },
    {
      title: "Square Wave Has ONLY Odd Harmonics",
      detail: String.raw`Don't list \(2f, 4f, 6f\)! A symmetric square wave has <strong>zero even harmonics</strong>—only \(f, 3f, 5f, 7f, \ldots\) with height \(\frac{4A}{(2k-1)\pi}\).`
    },
    {
      title: "Phase Comparison Requires Equal Frequencies",
      detail: String.raw`Two waves can only have a constant phase difference \(\Delta\phi\) if they share the <strong>same frequency</strong>!`
    },
    {
      title: "Unlicensed Band ≠ Free-for-All",
      detail: String.raw`Unlicensed ISM bands (2.4, 5, 6, 60 GHz) require no individual license, <strong>but devices MUST still obey regulatory transmit-power and spectral-mask limits</strong>.`
    }
  ],

  keyTakeaways: [
    "Waveform = quantity changing in time; Signal waveform = waveform carrying/measuring information (every signal is a waveform).",
    String.raw`\(x(t)=A\sin(2\pi ft+\phi)\), \(f=1/T\), \(\Delta t=(\theta/360^\circ)T\), and \(\lambda=c/f\) (memorize 2.4 GHz &rarr; <strong>0.125 m = 12.5 cm</strong>; 5 GHz &rarr; 6 cm; 100 MHz &rarr; 3 m).`,
    "Baseband voice (up to 3 kHz) has λ = 100 km—impossible to radiate directly—so we modulate it onto a high-frequency carrier (ASK, FSK, PSK, QPSK, QAM).",
    "QPSK puts 2 bits/symbol onto orthogonal cos (I) and sin (Q) carriers 90° apart, using Gray coding so adjacent symbols differ by 1 bit.",
    "Time &harr; Frequency via Fourier Transform: pure sine = 1 spectral line; square wave = odd harmonics only, decaying as 4A/((2k−1)π).",
    "EM radio spectrum spans 3 kHz–300 GHz: lower frequencies penetrate well (lower capacity); higher frequencies carry more data (LoS needed). Licensed = cellular; Unlicensed = 2.4/5/6/60 GHz.",
    "7-Block system: Source &rarr; Input Transducer &rarr; Tx &rarr; Channel (+impairments) &rarr; Rx &rarr; Output Transducer &rarr; Sink. Digital regenerators beat analog repeaters by discarding noise.",
    "Tx chain: Mapper &rarr; Pulse Shaping (RC/RRC/Gaussian) &rarr; DAC &rarr; LPF &rarr; Mixer+PLL &rarr; BPF &rarr; PA &rarr; Antenna. Rx runs in exact reverse starting with LNA."
  ]
});
