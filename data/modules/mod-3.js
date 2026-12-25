// Module 3: Decibels, Modulation, Capacity & Multiple Access
// Covers WN-Lecture-3.pdf (Slides 1–55) + Mini Project 2 (Project-DSSS.pdf)

window.CSD441_DATA.modules.push({
  id: "mod-3",
  number: 3,
  title: "Decibels, Modulation, Capacity & Multiple Access",
  subtitle: "From dB math and carrier up-conversion to Nyquist/Shannon limits, FDD/TDD, CDMA, and Spread Spectrum",
  sourceLectures: ["WN-Lecture-3.pdf", "Project-DSSS.pdf"],
  cloTags: ["CLO1", "CLO2"],
  examWeight: "Very High",
  estimatedMinutes: 55,

  eli5: String.raw`
    <p>Think of wireless communication like running a busy radio station during rush hour:</p>
    <ul>
      <li><strong>Decibels (dB, dBm, dBW)</strong> are the shorthand scorecard engineers use so multiplying huge gains and tiny losses turns into simple addition and subtraction (add 3 dB ≈ double the power; subtract 3 dB ≈ cut it in half).</li>
      <li><strong>Modulation (Up-Conversion)</strong> puts your slow voice or data onto a super-fast carrier wave—like strapping a heavy postcard to a jet plane—so it can fly through the air using a pocket-sized antenna instead of a kilometer-tall tower.</li>
      <li><strong>Nyquist &amp; Shannon Capacity</strong> tell you the speed limit of that highway: Nyquist gives the dream speed limit with zero potholes (no noise), while Shannon gives the real-world speed limit when static noise is present.</li>
      <li><strong>Duplexing (FDD/TDD)</strong> sets how two people talk back and forth (two separate lanes vs. taking turns on one lane).</li>
      <li><strong>Multiple Access (FDMA, TDMA, CDMA) &amp; Spread Spectrum (FHSS, DSSS)</strong> let dozens of people share the same room: different rooms (FDMA), taking turns speaking (TDMA), speaking different secret languages at the same time (CDMA/DSSS), or rapidly jumping from room to room together (FHSS).</li>
    </ul>
  `,

  sections: [
    {
      id: "mod-3-db",
      title: "3.1 Decibels (dB): Relative Power Ratios & Quick Laws",
      slideRefs: "Lec 3, Slides 4–10",
      content: String.raw`
        <p>A <strong>decibel (dB)</strong> is a <em>logarithmic, dimensionless unit</em> expressing the <strong>relative ratio</strong> between two quantities—such as power (\(P\)), intensity (\(I\)), or voltage/current (\(V, I\)). It does <em>not</em> represent an absolute amount; it tells you how many times larger or smaller a final level is compared to an initial level.</p>

        <h4>Why Engineers Use dB</h4>
        <ul>
          <li><strong>Handles huge dynamic ranges:</strong> Wireless signals routinely span ratios of \(10^{6}\) to \(10^{12}\) (milliwatts to picowatts). Logs compress those into manageable numbers like \(60\text{ dB}\) or \(120\text{ dB}\).</li>
          <li><strong>Turns multiplication/division into addition/subtraction:</strong> Cascading amplifiers and cables becomes simple arithmetic instead of chaining huge ratios.</li>
        </ul>

        <div class="math-block">$$\text{dB (Power Ratio)} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right)$$</div>

        <div class="callout callout-trap">
          <strong>Slide 4 Erratum — Voltage &amp; Current Ratio:</strong> Lecture 3 Slide 4 prints the voltage/current ratio formula as \(10\log_{10}(V_2/V_1)\). In standard electrical engineering (assuming equal impedance \(R\)), because power scales with the <em>square</em> of voltage or current (\(P = V^2/R = I^2 R\)), the true formula is:
          <div class="math-block">$$\text{dB (Voltage / Current Ratio)} = 20\log_{10}\!\left(\frac{V_2}{V_1}\right) = 20\log_{10}\!\left(\frac{I_2}{I_1}\right)$$</div>
          Always use <strong>\(10\log_{10}\)</strong> for power and <strong>\(20\log_{10}\)</strong> for amplitude/voltage/field quantities!
        </div>

        <h4>Practical Examples in Electronics &amp; Telecommunications</h4>
        <table class="data-table">
          <thead>
            <tr><th>Domain / Application</th><th>Typical Value</th><th>Physical Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Wi-Fi signal strength</strong></td><td>\(-30\text{ dBm}\) to \(-90\text{ dBm}\)</td><td>\(-30\text{ dBm}\) is very strong (close to AP); \(-90\text{ dBm}\) is very weak.</td></tr>
            <tr><td><strong>Amplifier gain</strong></td><td>\(+10\text{ dB}\)</td><td>Output power is \(10\times\) the input power.</td></tr>
            <tr><td><strong>Fiber-optic attenuation</strong></td><td>\(-3\text{ dB}\)</td><td>Power is reduced by <strong>50%</strong> (cut in half).</td></tr>
            <tr><td><strong>Mobile cellular signal</strong></td><td>\(-50\text{ dBm}\) to \(-120\text{ dBm}\)</td><td>\(-50\text{ dBm}\) is excellent; \(-120\text{ dBm}\) is poor/near outage.</td></tr>
            <tr><td><strong>Reference level (dBm)</strong></td><td>\(0\text{ dBm} = 1\text{ mW}\)</td><td>Baseline used for RF signal strength measurements.</td></tr>
          </tbody>
        </table>

        <div class="callout callout-high-yield">
          <strong>High-Yield Exam Fact (Fiber Optics \(-3\text{ dB}\)):</strong> Past exams repeatedly ask: <em>"What does \(-3\text{ dB}\) attenuation in fiber optics mean?"</em> Answer: <strong>Power is reduced by 50% (halved)</strong>, since \(10^{-3/10} \approx 0.501 \approx 1/2\). Negative dB means <em>loss (attenuation)</em>—the actual power stays strictly positive!
        </div>

        <h4>Large Power Ratios (Amplification) vs. Small Power Ratios (Attenuation)</h4>
        <table class="data-table">
          <thead>
            <tr><th>Amplification (\(P_2 / P_1\))</th><th>dB Gain</th><th>Attenuation (\(P_2 / P_1\))</th><th>dB Loss</th></tr>
          </thead>
          <tbody>
            <tr><td>\(1\times\) (same power)</td><td>\(0\text{ dB}\)</td><td>\(1\) (\(100\%\))</td><td>\(0\text{ dB}\)</td></tr>
            <tr><td>\(10\times\)</td><td>\(+10\text{ dB}\)</td><td>\(1/10\) (\(10\%\))</td><td>\(-10\text{ dB}\)</td></tr>
            <tr><td>\(100\times\)</td><td>\(+20\text{ dB}\)</td><td>\(1/100\) (\(1\%\))</td><td>\(-20\text{ dB}\)</td></tr>
            <tr><td>\(1{,}000\times\) (e.g., \(1\text{ mW} \to 1\text{ W}\))</td><td>\(+30\text{ dB}\)</td><td>\(1/1{,}000\) (\(0.1\%\))</td><td>\(-30\text{ dB}\)</td></tr>
            <tr><td>\(10{,}000\times\)</td><td>\(+40\text{ dB}\)</td><td>\(1/10{,}000\) (\(0.01\%\))</td><td>\(-40\text{ dB}\)</td></tr>
            <tr><td>\(1{,}000{,}000\times\)</td><td>\(+60\text{ dB}\)</td><td>\(1/1{,}000{,}000\) (\(0.0001\%\))</td><td>\(-60\text{ dB}\)</td></tr>
          </tbody>
        </table>

        <h4>The Three Golden dB Rules (Mental Math Shortcuts)</h4>
        <ul>
          <li><strong>Law of Zero:</strong> \(0\text{ dB} \iff P_2 = P_1\) (no change, \(\times 1\)).</li>
          <li><strong>Law of 3s:</strong> \(+3\text{ dB} \approx 2P_1\) (power <em>doubles</em>); \(-3\text{ dB} \approx 0.5P_1\) (power <em>halves</em>). Exact: \(10\log_{10}(2) \approx 3.0103\text{ dB}\), \(10^{0.3} \approx 1.9953\).</li>
          <li><strong>Law of 10s:</strong> \(+10\text{ dB} = 10P_1\) (\(10\times\) power); \(-10\text{ dB} = 0.1P_1\) (one tenth).</li>
        </ul>

        <p><strong>Slide 10 Quick Checks (sign tells Gain vs. Loss):</strong></p>
        <ul>
          <li><strong>Amplifier:</strong> \(P_1 = 2\text{ W},\; P_2 = 6\text{ W} \implies A = 10\log_{10}(6/2) = 10\log_{10}(3) \approx \mathbf{+4.77\text{ dB}}\) (positive = <strong>Gain</strong>; <em>Slide 10 truncates to 4.7 dB</em>).</li>
          <li><strong>Cable:</strong> \(P_1 = 10\text{ mW},\; P_2 = 8\text{ mW} \implies A = 10\log_{10}(8/10) = 10\log_{10}(0.8) \approx \mathbf{-0.969\text{ dB}}\) (negative = <strong>Loss</strong>; <em>Slide 10 truncates to \(-0.96\text{ dB}\)</em>).</li>
          <li><strong>Tower link:</strong> \(P_1 = 1\text{ mW}\) with \(+3\text{ dB}\) gain \(\implies P_2 = 10^{3/10}\times 1\text{ mW} = 10^{0.3}\text{ mW} \approx \mathbf{1.995\text{ mW}}\) (\(\approx 2\text{ mW}\)).</li>
        </ul>
      `
    },
    {
      id: "mod-3-dbm-dbw",
      title: "3.2 Absolute Power Levels: dBm, dBW & Combining with dB",
      slideRefs: "Lec 3, Slides 11–12",
      content: String.raw`
        <p>Plain <strong>dB</strong> only tells you a <em>ratio</em>. When you attach a fixed reference power level, you get an <strong>absolute power unit</strong>:</p>
        <div class="math-block">$$P(\text{dBm}) = 10\log_{10}\!\left(\frac{P}{1\text{ mW}}\right) = 10\log_{10}\!\left(\frac{P}{0.001\text{ W}}\right)$$</div>
        <div class="math-block">$$P(\text{dBW}) = 10\log_{10}\!\left(\frac{P}{1\text{ W}}\right)$$</div>
        <div class="math-block">$$P(\text{dBm}) = P(\text{dBW}) + 30$$</div>

        <table class="data-table">
          <thead>
            <tr><th>Power (Watts / mW)</th><th>Value in dBm</th><th>Value in dBW</th><th>Interpretation</th></tr>
          </thead>
          <tbody>
            <tr><td>\(10\ \mu\text{W} = 0.01\text{ mW} = 0.00001\text{ W}\)</td><td>\(-20\text{ dBm}\)</td><td>\(-50\text{ dBW}\)</td><td>\(20\text{ dB}\) below \(1\text{ mW}\) (NOT negative power!)</td></tr>
            <tr><td>\(1\text{ mW} = 0.001\text{ W}\)</td><td>\(0\text{ dBm}\)</td><td>\(-30\text{ dBW}\)</td><td>The dBm reference level</td></tr>
            <tr><td>\(50\text{ mW} = 0.05\text{ W}\)</td><td>\(+17\text{ dBm}\)</td><td>\(-13\text{ dBW}\)</td><td>Half of \(100\text{ mW}\) (\(20\text{ dBm} - 3\text{ dB}\))</td></tr>
            <tr><td>\(100\text{ mW} = 0.1\text{ W}\)</td><td>\(+20\text{ dBm}\)</td><td>\(-10\text{ dBW}\)</td><td>\(100\times\) larger than \(1\text{ mW}\)</td></tr>
            <tr><td>\(1\text{ W} = 1{,}000\text{ mW}\)</td><td>\(+30\text{ dBm}\)</td><td>\(0\text{ dBW}\)</td><td>The dBW reference level</td></tr>
            <tr><td>\(10\text{ W} = 10{,}000\text{ mW}\)</td><td>\(+40\text{ dBm}\)</td><td>\(+10\text{ dBW}\)</td><td>\(10\times\) larger than \(1\text{ W}\)</td></tr>
          </tbody>
        </table>

        <div class="callout callout-tip">
          <strong>Intuition Check — Unit Arithmetic Rules:</strong>
          <ul>
            <li><strong>\(\text{dBm} \pm \text{dB} = \text{dBm}\)</strong> (a <em>level</em> plus a <em>change</em> gives a new <em>level</em>, e.g., \(20\text{ dBm} - 3\text{ dB} = 17\text{ dBm} \approx 50\text{ mW}\)).</li>
            <li><strong>\(\text{dBm} - \text{dBm} = \text{dB}\)</strong> (difference between two levels gives a <em>ratio/gain/loss</em>).</li>
            <li><strong>NEVER add \(\text{dBm} + \text{dBm}\)!</strong> To sum two powers in watts, convert back to linear mW/W first.</li>
          </ul>
        </div>

        <p><strong>Slide 12 Two Key Examples:</strong></p>
        <ul>
          <li><strong>50% power reduction:</strong> \(10\log_{10}(0.5P_1/P_1) = 10\log_{10}(1/2) = 10\log_{10}(1) - 10\log_{10}(2) = 0 - 3 = \mathbf{-3\text{ dB}}\).</li>
          <li><strong>\(100\text{ mW}\) Tx, \(1\text{ mW}\) Rx:</strong> \(10\log_{10}(1/100) = 10\log_{10}(0.01) = 10(-2) = \mathbf{-20\text{ dB}}\) (\(20\text{ dB}\) loss).</li>
        </ul>

        <div class="diagram-slot" data-diagram="db-link-budget"></div>
      `
    },
    {
      id: "mod-3-coding",
      title: "3.3 Coding Terminologies: Symbol, Baud Rate & Bit Rate",
      slideRefs: "Lec 3, Slide 13",
      content: String.raw`
        <p>Digital modulation transmits groups of bits using physical signal shapes called <strong>symbols</strong>. Mastering the distinction between <em>baud rate</em> and <em>bit rate</em> is guaranteed points on both the Midterm and Final.</p>

        <ul>
          <li><strong>Symbol:</strong> The smallest detectable element of a signal with a defined amplitude, frequency, and/or phase. Shorter symbol duration \(T_s\) allows faster transmission.</li>
          <li><strong>Baud Rate (Symbol Rate, \(R_s\)):</strong> The number of <em>symbols</em> transmitted per second (unit: baud or symbols/s). Inversely proportional to symbol duration:
            <div class="math-block">$$R_s = \frac{1}{T_s}$$</div>
          </li>
          <li><strong>Number of Bits per Symbol (\(n\)):</strong> For an \(M\)-ary modulation scheme with \(M\) distinct signal levels / constellation points:
            <div class="math-block">$$n = \log_2(M) \iff M = 2^n$$</div>
          </li>
          <li><strong>Data Rate (Bit Rate, \(R_b\)):</strong> The number of <em>bits</em> transmitted per second (unit: bps):
            <div class="math-block">$$R_b = R_s \times n = R_s \log_2(M) = \frac{\log_2(M)}{T_s}$$</div>
          </li>
        </ul>

        <table class="data-table">
          <thead>
            <tr><th>Constellation Size (\(M\))</th><th>Bits per Symbol (\(n = \log_2 M\))</th><th>Example Scheme</th><th>Data Rate at \(R_s = 250\text{ kbaud}\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(M = 2\) (binary)</td><td>\(1\text{ bit/symbol}\)</td><td>BPSK, BFSK, OOK</td><td>\(250\text{ kbps}\) (\(R_b = R_s\))</td></tr>
            <tr><td>\(M = 4\)</td><td>\(2\text{ bits/symbol}\)</td><td>QPSK / 4-QAM</td><td>\(500\text{ kbps}\)</td></tr>
            <tr><td>\(M = 8\)</td><td>\(3\text{ bits/symbol}\)</td><td>8-PSK</td><td>\(750\text{ kbps}\)</td></tr>
            <tr><td>\(M = 16\)</td><td>\(4\text{ bits/symbol}\)</td><td>16-QAM</td><td>\(1\text{ Mbps}\)</td></tr>
            <tr><td>\(M = 32\)</td><td>\(5\text{ bits/symbol}\)</td><td>32-level PAM / QAM</td><td>\(1.25\text{ Mbps}\)</td></tr>
            <tr><td>\(M = 64\)</td><td>\(6\text{ bits/symbol}\)</td><td>64-QAM</td><td>\(1.5\text{ Mbps}\)</td></tr>
            <tr><td>\(M = 256\)</td><td>\(8\text{ bits/symbol}\)</td><td>256-QAM</td><td>\(2\text{ Mbps}\)</td></tr>
          </tbody>
        </table>

        <div class="callout callout-high-yield">
          <strong>High-Yield Rule:</strong> For <strong>binary</strong> signals (\(M=2\)), \(\log_2(2) = 1\), so <strong>data rate = baud rate</strong>. In multilevel (\(M\)-ary) modulation, one symbol carries multiple bits, boosting data rate <em>without</em> increasing baud rate or symbol rate!
        </div>
      `
    },
    {
      id: "mod-3-fourier",
      title: "3.4 Review of Fourier Transforms & Trigonometric Identities",
      slideRefs: "Lec 3, Slides 14–15",
      content: String.raw`
        <h4>Key Trigonometric Identities</h4>
        <p><em>(Slide 14 prints argument \(f\); mathematically it applies to any angle/phase argument \(\theta = 2\pi f t\).)</em></p>
        <div class="math-block">$$\cos^2(\theta) = \frac{1 + \cos(2\theta)}{2}, \qquad \sin^2(\theta) = \frac{1 - \cos(2\theta)}{2}, \qquad \cos(\theta)\sin(\theta) = \frac{\sin(2\theta)}{2}$$</div>
        <p>Also keep the product-to-sum identity handy for mixing/up-conversion problems:</p>
        <div class="math-block">$$\cos(2\pi f_m t)\cos(2\pi f_c t) = \frac{1}{2}\bigl[\cos(2\pi(f_c - f_m)t) + \cos(2\pi(f_c + f_m)t)\bigr]$$</div>

        <h4>Fourier Transform Pair</h4>
        <p>The Fourier transform converts a time-domain signal \(s(t)\) into its frequency-domain spectrum \(S(f)\), revealing how signal energy is distributed across frequencies:</p>
        <div class="math-block">$$S(f) = \mathcal{F}\{s(t)\} = \int_{-\infty}^{\infty} s(t)\,e^{-j2\pi f t}\,dt \qquad \Longleftrightarrow \qquad s(t) = \mathcal{F}^{-1}\{S(f)\} = \int_{-\infty}^{\infty} S(f)\,e^{j2\pi f t}\,df$$</div>

        <h4>Five Illustrative Signal–Spectrum Pairs (Slide 15)</h4>
        <table class="data-table">
          <thead>
            <tr><th>#</th><th>Signal</th><th>Time Domain \(s(t)\)</th><th>Frequency Domain \(S(f)\)</th><th>Key Insight</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><strong>Rectangular Pulse</strong></td>
              <td>\(\Pi\!\left(\dfrac{t}{T}\right)\)</td>
              <td>\(T\,\operatorname{sinc}(\pi T f)\)</td>
              <td>Zeros at \(\pm 1/T, \pm 2/T, \dots\); peak height \(T\). <strong>Wider pulse (larger \(T\)) \(\to\) narrower spectrum</strong>; narrower pulse \(\to\) wider spectrum.</td>
            </tr>
            <tr>
              <td>2</td>
              <td><strong>Shifted Impulse</strong></td>
              <td>\(\delta(t - a)\)</td>
              <td>\(e^{-j2\pi f a}\)</td>
              <td>Time delay keeps flat magnitude \(|S(f)| = 1\) for all \(f\); only adds a linear phase shift.</td>
            </tr>
            <tr>
              <td>3</td>
              <td><strong>Cosine</strong></td>
              <td>\(\cos(2\pi f_c t)\)</td>
              <td>\(\dfrac{1}{2}\delta(f - f_c) + \dfrac{1}{2}\delta(f + f_c)\)</td>
              <td>Two equal real impulses at \(f = \pm f_c\), each of magnitude \(1/2\).</td>
            </tr>
            <tr>
              <td>4</td>
              <td><strong>Sine</strong></td>
              <td>\(\sin(2\pi f_c t)\)</td>
              <td>\(\dfrac{1}{2j}\delta(f - f_c) - \dfrac{1}{2j}\delta(f + f_c)\)</td>
              <td>Two impulses at \(f = \pm f_c\) with opposite imaginary phases (\(\pm 1/2j\)), magnitude \(1/2\).</td>
            </tr>
            <tr>
              <td>5</td>
              <td><strong>Complex Exponential</strong></td>
              <td>\(e^{-j2\pi f_c t}\)</td>
              <td>\(\delta(f + f_c)\)*</td>
              <td>Single frequency impulse. <em>*See erratum below!</em></td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-trap">
          <strong>Slide 15 Row 5 Erratum (Sign Error):</strong> Slide 15 prints \(s(t) = e^{-j2\pi f_c t} \leftrightarrow \delta(f - f_c)\). Under the standard forward transform \(\int e^{-j2\pi f_c t} e^{-j2\pi f t}\,dt\), the true pair is:
          <div class="math-block">$$e^{-j2\pi f_c t} \xleftrightarrow{\;\mathcal{F}\;} \delta(f + f_c) \qquad \text{and} \qquad e^{+j2\pi f_c t} \xleftrightarrow{\;\mathcal{F}\;} \delta(f - f_c)$$</div>
          (Also note minor visual drawing inaccuracies on Slide 15: Row 1 pulse height looks ~0.65 instead of 1, and Rows 3/4 impulse stems appear unequal even though mathematically both have magnitude \(0.5\).)
        </div>

        <p><strong>Golden Time–Frequency Principle:</strong> <em>The more time-limited (sharper/shorter) a signal is in time, the wider its spectrum is in frequency!</em></p>
      `
    },
    {
      id: "mod-3-updown",
      title: "3.5 Up-Conversion, Down-Conversion & Antenna Scaling",
      slideRefs: "Lec 3, Slides 16–23",
      content: String.raw`
        <h4>The Baseband Signal (Starting Point)</h4>
        <p>A <strong>baseband signal</strong> is the original, low-frequency information-bearing signal (audio, video, digital data) before modulation. Its energy is concentrated near <strong>\(0\text{ Hz}\) (DC)</strong>, spanning \([-f_m, +f_m]\).</p>
        <ul>
          <li><strong>Typical ranges (Slide 17):</strong> Audio: \(0\) to \(20\text{ kHz}\). Video: printed on slide as <em>"0 to 55 kHz"</em> <em>(erratum: real analog broadcast video bandwidth is ~4–6 MHz, e.g., NTSC 4.2 MHz / PAL 5–6 MHz)</em>.</li>
          <li><strong>Best suited for (Slide 18):</strong> Wired systems (copper, fiber, internal buses), short distances (low attenuation), and low power (no high-frequency carrier oscillator needed).</li>
          <li><strong>Major vulnerability:</strong> Directly affected by <strong>low-frequency noise</strong> such as 50/60 Hz power-line hum and ground loops—this is a repeated exam MCQ!</li>
        </ul>

        <h4>The Engineering Problem: Antenna Size</h4>
        <p>For efficient radiation, an antenna's physical length \(l\) must be a significant fraction of the signal wavelength \(\lambda = c/f\):</p>
        <div class="math-block">$$l \propto \lambda = \frac{c}{f_m} \implies l \propto \frac{1}{f_m}$$</div>
        <p>At low baseband frequencies (\(f_m \sim \text{kHz}\)), antennas would be <em>kilometers</em> tall—completely impossible for smartphones! Shifting the signal up to a high carrier frequency \(f_c\) (MHz or GHz) shrinks the antenna to centimeters or millimeters.</p>

        <h4>Frequency Shifting (Up-Conversion &amp; Down-Conversion)</h4>
        <p><strong>Modulation (Up-Conversion)</strong> multiplies the baseband message \(x(t)\) by a high-frequency carrier wave:</p>
        <div class="math-block">$$s(t) = x(t)\,e^{j2\pi f_c t} \xleftrightarrow{\;\mathcal{F}\;} X(f - f_c) \quad \text{(complex carrier, shifts right to } +f_c\text{)}$$</div>
        <div class="math-block">$$s(t) = x(t)\cos(2\pi f_c t) \xleftrightarrow{\;\mathcal{F}\;} \frac{1}{2}\bigl[X(f - f_c) + X(f + f_c)\bigr] \quad \text{(real carrier, creates copies at } \pm f_c\text{)}$$</div>

        <p>When a single baseband tone \(f_m\) is mixed with a real carrier \(f_c\), energy appears at the <strong>sidebands \(f_c - f_m\) and \(f_c + f_m\)</strong> (tested on Midterm 2025-2026 MCQ 12!). At the receiver, <strong>Demodulation (Down-Conversion)</strong> multiplies by \(e^{-j2\pi f_c t}\) (or local \(\cos/\sin\) oscillators followed by a low-pass filter) to shift the spectrum back down to \(0\text{ Hz}\) and recover \(x(t)\).</p>

        <div class="callout callout-trap">
          <strong>Slide 20 Graphic Quirk:</strong> Slide 20 draws a <code>+</code> icon between the baseband signal and carrier wave. That is a graphic typo—<strong>modulation multiplies/mixes (\(\times\))</strong> the two signals (as shown accurately on Slides 21 and 23), it does <em>not</em> add them!
        </div>

        <div class="diagram-slot" data-diagram="baseband-passband-shift"></div>

        <h4>Three Core Benefits of Up-Conversion (Slide 22)</h4>
        <ol>
          <li><strong>Smaller Antennas:</strong> \(L \propto 1/f_c\) enables compact mobile/Wi-Fi antennas.</li>
          <li><strong>Better Radiation Efficiency:</strong> Antennas radiate energy much more effectively at RF frequencies.</li>
          <li><strong>Enables Wireless Multiplexing:</strong> Multiple stations can occupy different carrier frequencies simultaneously without colliding.</li>
        </ol>
      `
    },
    {
      id: "mod-3-modulation",
      title: "3.6 Digital Modulation Types: ASK, FSK, PSK & QAM",
      slideRefs: "Lec 3, Slides 24–28",
      content: String.raw`
        <p>Digital modulation encodes binary bits (0s and 1s) onto a high-frequency carrier wave by varying its <strong>amplitude</strong>, <strong>frequency</strong>, <strong>phase</strong>, or a <strong>combination of amplitude and phase</strong>.</p>

        <h4>1. ASK — Amplitude Shift Keying (Slide 24)</h4>
        <ul>
          <li>Varies the carrier <strong>amplitude</strong> (bit <code>1</code> = high amplitude, bit <code>0</code> = low/zero amplitude). Binary On–Off Keying (OOK) is a special case of ASK.</li>
          <li><strong>Used in:</strong> RFID, remote controls, key fobs, optical fiber communication (OOK), low-cost short-range links.</li>
          <li><strong>Key Limitation:</strong> Very <strong>sensitive to noise and amplitude fading</strong>—anything altering amplitude directly causes bit errors.</li>
        </ul>

        <h4>2. FSK — Frequency Shift Keying (Slide 25)</h4>
        <ul>
          <li>Encodes bits by switching between distinct carrier <strong>frequencies</strong> while keeping <strong>amplitude constant</strong>:
            <div class="math-block">$$s(t) = \begin{cases} A\cos(2\pi f_1 t), & \text{bit } 1 \\ A\cos(2\pi f_2 t), & \text{bit } 0 \end{cases}$$</div>
          </li>
          <li><strong>Advantages:</strong> Better noise immunity than ASK; <strong>constant envelope</strong> allows more efficient (nonlinear) power amplifiers; simple demodulation using frequency discriminators or PLLs.</li>
          <li><strong>Used in:</strong> Walkie-talkies, pagers, FSK modems, telemetry, robust low-rate links.</li>
        </ul>

        <h4>3. PSK — Phase Shift Keying (Slide 26)</h4>
        <ul>
          <li>Keeps both amplitude and frequency constant; varies <strong>only the phase</strong>. \(M\)-PSK places \(M\) equally spaced points on a circle with angular spacing \(\Delta\phi = \frac{2\pi}{M}\), carrying \(\log_2(M)\) bits/symbol.</li>
          <li><strong>BPSK (\(M=2\), 1 bit/sym):</strong> \(0^\circ\;(0)\) and \(180^\circ\;(1)\).</li>
          <li><strong>QPSK / 4-PSK (\(M=4\), 2 bits/sym):</strong> \(45^\circ\;(00),\; 135^\circ\;(10),\; 225^\circ\;(11),\; 315^\circ\;(01)\) — valid Gray code (adjacent symbols differ by 1 bit).</li>
          <li><strong>8-PSK (\(M=8\), 3 bits/sym):</strong> 8 phase states spaced every \(45^\circ\).</li>
          <li><strong>Used in:</strong> Wi-Fi, LTE/5G, satellite communications (spectrally efficient, constant envelope).</li>
        </ul>

        <div class="callout callout-trap">
          <strong>Slide 26 Erratum (8-PSK Gray Code):</strong> Slide 26 prints the 8-PSK labels around the circle as \(0^\circ(111), 45^\circ(000), 90^\circ(010), 135^\circ(001), 180^\circ(011), 225^\circ(101), 270^\circ(100), 315^\circ(110)\). That is <strong>not</strong> a valid Gray code: going from \(0^\circ(111)\) to \(45^\circ(000)\) flips all <strong>3 bits</strong>, and \(90^\circ(010)\) to \(135^\circ(001)\) flips <strong>2 bits</strong>! A valid Gray-coded 8-PSK sequence (e.g., <code>000, 001, 011, 010, 110, 111, 101, 100</code>) flips exactly <strong>1 bit</strong> between every adjacent pair.
        </div>

        <h4>4. QAM — Quadrature Amplitude Modulation (Slides 27–28)</h4>
        <ul>
          <li>Encodes data by changing <strong>both amplitude and phase</strong> simultaneously on a 2-D In-phase (\(I\)) and Quadrature (\(Q\)) plane.</li>
          <li><strong>Core Trade-off:</strong> Larger \(M\) packs more bits per symbol (\(\log_2 M\)) and boosts spectral efficiency, but shrinks the spacing between points—so it <strong>requires higher SNR</strong> to maintain a low bit error rate (BER).</li>
        </ul>

        <table class="data-table">
          <thead>
            <tr><th>Modulation</th><th>Constellation Grid</th><th>Symbols (\(M\))</th><th>Bits/Symbol (\(\log_2 M\))</th><th>SNR Requirement</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>4-QAM (QPSK)</strong></td><td>\(2 \times 2\)</td><td>\(4\)</td><td>\(2\)</td><td>Low (most robust)</td></tr>
            <tr><td><strong>16-QAM</strong></td><td>\(4 \times 4\)</td><td>\(16\)</td><td>\(4\)</td><td>Moderate</td></tr>
            <tr><td><strong>64-QAM</strong></td><td>\(8 \times 8\)</td><td>\(64\)</td><td>\(6\)</td><td>High</td></tr>
            <tr><td><strong>256-QAM</strong></td><td>\(16 \times 16\)</td><td>\(256\)</td><td>\(8\)</td><td>Very High</td></tr>
          </tbody>
        </table>

        <div class="callout callout-trap">
          <strong>Slide 28 Erratum (4-QAM Plot vs. Equations Mismatch):</strong> On Slide 28, the 4-QAM I–Q constellation plot labels the quadrants as \(+45^\circ = \texttt{01},\; +135^\circ = \texttt{11},\; -135^\circ = \texttt{10},\; -45^\circ = \texttt{00}\). Yet the time-domain signal-set equations on the same slide swap them to \(+\pi/4 \leftrightarrow \texttt{11},\; +3\pi/4 \leftrightarrow \texttt{01},\; -3\pi/4 \leftrightarrow \texttt{00},\; -\pi/4 \leftrightarrow \texttt{10}\). Both are valid cyclic Gray codes individually, just inconsistent with each other! Note also that decision boundaries for 4-QAM sit along the \(I\) and \(Q\) axes (quadrants), not the diagonal radii drawn through the dots.
        </div>
      `
    },
    {
      id: "mod-3-capacity",
      title: "3.7 Channel Capacity: SNR, Nyquist & Shannon Theorems",
      slideRefs: "Lec 3, Slides 30–33",
      content: String.raw`
        <p><strong>Channel capacity</strong> is the maximum data rate a communication channel can reliably carry under given physical conditions. The key limiting factors are <strong>bandwidth (\(B\))</strong> and <strong>Signal-to-Noise Ratio (SNR)</strong>:</p>
        <div class="math-block">$$(\text{SNR})_{\text{dB}} = 10\log_{10}\!\left(\frac{S}{N}\right) \iff \left(\frac{S}{N}\right)_{\text{linear}} = 10^{(\text{SNR})_{\text{dB}}/10}$$</div>

        <h4>Nyquist Theorem (Noiseless Channel Limit)</h4>
        <p>Gives the theoretical upper bound on data rate assuming <strong>zero noise</strong> and \(M\) discrete signal levels:</p>
        <div class="math-block">$$R_{\max} = 2 B \log_2(M) \quad [\text{bps}]$$</div>

        <h4>Shannon Capacity Theorem (Noisy Channel Limit)</h4>
        <p>Gives the practical error-free upper bound when <strong>noise is present</strong>. <em>Critical rule:</em> always plug in the <strong>linear</strong> ratio \(S/N\), never dB!</p>
        <div class="math-block">$$C = B \log_2\!\left(1 + \frac{S}{N}\right) \quad [\text{bps}]$$</div>

        <div class="callout callout-high-yield">
          <strong>Classic Slide 33 Benchmark (3100 Hz Voice Line, 64-QAM, 30 dB SNR):</strong>
          <ul>
            <li><strong>Nyquist (noiseless):</strong> \(R_{\max} = 2 \times 3100 \times \log_2(64) = 2 \times 3100 \times 6 = \mathbf{37{,}200\text{ bps}}\) (\(37.2\text{ kbps}\)).</li>
            <li><strong>Shannon (noisy):</strong> First convert \(30\text{ dB} \to S/N = 10^{30/10} = 1000\). Then \(C = 3100 \times \log_2(1 + 1000) = 3100 \times \log_2(1001) \approx \mathbf{30{,}898.4\text{ bps}}\) (\(\approx 30.9\text{ kbps}\)).</li>
            <li><strong>Interpretation:</strong> Even though 64-QAM theoretically pushes \(37.2\text{ kbps}\) in a noiseless wire, thermal noise caps reliable capacity at \(\approx 30.9\text{ kbps}\)—so 64-QAM exceeds Shannon's limit at 30 dB SNR and will suffer errors unless SNR rises or \(M\) drops!</li>
          </ul>
        </div>

        <div class="callout callout-trap">
          <strong>Slide 33 Erratum (\(\log_2(1000)\) vs. \(\log_2(1001)\)):</strong> Slide 33 writes \(3100 \times \log_2(1001) \approx 3100 \times 9.9658 = 30{,}894\text{ bps}\). Notice \(9.9658\) is actually \(\log_2(1000)\), not \(\log_2(1001) \approx 9.967226\). The exact value is <strong>\(30{,}898.4\text{ bps}\)</strong> (both round to \(30.9\text{ kbps}\) on MCQs!).
        </div>
      `
    },
    {
      id: "mod-3-duplex",
      title: "3.8 Broadcast Channels & Duplexing (FDD vs. TDD)",
      slideRefs: "Lec 3, Slides 34–38",
      content: String.raw`
        <h4>The Broadcast Channel (Downlink / Forward Link)</h4>
        <p>In a wireless LAN or cellular downlink, one <strong>Access Point (AP) / Base Station</strong> transmits data to multiple stations simultaneously using multiplexing schemes (<strong>FDM, TDM, CDM, OFDM</strong>). Because wireless is a shared broadcast medium, Wi-Fi APs send frames into the air seen by all devices; each receiver inspects the destination address and selectively keeps only frames addressed to it.</p>

        <h4>Two-Way Duplexing Schemes: FDD vs. TDD</h4>
        <ul>
          <li><strong>FDD (Frequency Division Duplexing):</strong> Uplink (UL) and Downlink (DL) occupy <strong>two separate frequency bands</strong> separated by a frequency guard band. No time-sync issues between Tx/Rx; widely used in commercial cellular systems.</li>
          <li><strong>TDD (Time Division Duplexing):</strong> UL and DL share the <strong>same frequency band</strong> by alternating in time slots, separated by a brief <strong>guard time</strong> to prevent overlap between switching directions.</li>
        </ul>

        <h4>Half-Duplex FDD vs. Full-Duplex FDD</h4>
        <ul>
          <li><strong>Half-Duplex FDD:</strong> Uses two separate frequencies (\(f_1\) for Tx, \(f_2\) for Rx), but does <em>not</em> transmit and receive at the exact same instant (alternates slots). Lower complexity &amp; cost. Used in walkie-talkies, some satellite links, and LTE/IoT power-saving devices.</li>
          <li><strong>Full-Duplex FDD:</strong> Transmits on \(f_1\) and receives on \(f_2\) <strong>simultaneously</strong>. Requires duplexer filters to isolate strong Tx from weak Rx \(\implies\) higher complexity &amp; cost.</li>
        </ul>

        <div class="diagram-slot" data-diagram="fdd-tdd-duplex"></div>
      `
    },
    {
      id: "mod-3-ma",
      title: "3.9 Multiple Access Channels: FDMA, TDMA & CDMA",
      slideRefs: "Lec 3, Slides 39–47",
      content: String.raw`
        <h4>1. FDMA — Frequency Division Multiple Access (Slide 40)</h4>
        <p>Divides the channel spectrum into fixed, non-overlapping frequency bands—one per user. <em>Analogy:</em> Different groups talk at the same time in <strong>different rooms</strong>. All active users transmit simultaneously, but if a user goes silent, its assigned band sits <strong>IDLE</strong> (e.g., Bands 2, 5, and 6 on Slide 40), wasting spectrum.</p>

        <h4>2. TDMA — Time Division Multiple Access (Slides 41–42)</h4>
        <p>All users share the <strong>same frequency band</strong> by taking sequential turns inside repeating rounds called <strong>frames</strong>.</p>
        <ul>
          <li><strong>Fixed TDMA:</strong> Every station keeps a permanently reserved slot. Idle stations leave empty slots (Slots 2, 5, 6), wasting utilization just like FDMA.</li>
          <li><strong>Dynamic (Demand-Assigned) TDMA:</strong> A scheduler assigns slots <em>only</em> to active stations with packets to send. Greatly boosts channel utilization for bursty/uneven traffic at the cost of a small <strong>control/scheduling overhead</strong> per frame.</li>
        </ul>

        <h4>3. CDMA — Code Division Multiple Access (Slides 43–47)</h4>
        <p>All users transmit <strong>simultaneously on the same frequency band</strong> using unique orthogonal/pseudo-random spreading codes (chipping sequences). <em>Analogy:</em> Groups talk at the same time in the <strong>same room</strong>, each speaking a <strong>different language</strong>.</p>

        <p><strong>Encoding (Spreading) for one bit \(b_i \in \{+1, -1\}\) with length-\(L\) code \(\mathbf{c} = [c_1, \dots, c_L]\):</strong></p>
        <div class="math-block">$$\mathbf{z}_i = b_i\,\mathbf{c} = [b_i c_1,\; b_i c_2,\; \dots,\; b_i c_L]$$</div>

        <p><strong>Decoding (Despreading / Correlation) at the receiver:</strong></p>
        <div class="math-block">$$s_i = \frac{1}{L}\sum_{k=1}^{L} r_{i,k}\,c_k \qquad \begin{cases} s_i > 0 \implies \hat{b}_i = +1 \\ s_i < 0 \implies \hat{b}_i = -1 \end{cases}$$</div>

        <p><strong>Slide 46–47 Mini Check (\(L = 4\), \(\mathbf{c} = [+1,-1,+1,-1]\)):</strong></p>
        <ul>
          <li>Bit \(d_1 = +1 \implies \mathbf{z}_1 = [+1,-1,+1,-1]\). Correlate: \(\frac{1}{4}[(+1)(+1)+(-1)(-1)+(+1)(+1)+(-1)(-1)] = \frac{4}{4} = \mathbf{+1}\).</li>
          <li>Bit \(d_0 = -1 \implies \mathbf{z}_0 = [-1,+1,-1,+1]\). Correlate: \(\frac{1}{4}[(-1)(+1)+(+1)(-1)+(-1)(+1)+(+1)(-1)] = \frac{-4}{4} = \mathbf{-1}\).</li>
        </ul>

        <div class="diagram-slot" data-diagram="multiple-access-grid"></div>
      `
    },
    {
      id: "mod-3-ss",
      title: "3.10 Spread Spectrum: FHSS, DSSS & 3-User Worked Example",
      slideRefs: "Lec 3, Slides 48–54",
      content: String.raw`
        <p><strong>Spread Spectrum</strong> deliberately expands a narrowband information signal over a <strong>much wider bandwidth</strong> than needed for the data rate. In exchange for bandwidth, you gain four major advantages: <strong>(1) interference &amp; noise resistance</strong>, <strong>(2) anti-jamming capability</strong>, <strong>(3) privacy / low probability of interception</strong> (looks like noise to eavesdroppers), and <strong>(4) multi-user sharing (CDMA)</strong>.</p>

        <h4>FHSS — Frequency Hopping Spread Spectrum (Slide 49)</h4>
        <ul>
          <li>Transmitter and receiver stay synchronized and rapidly hop among carrier frequencies (\(f_1, f_2, \dots, f_k\)) using a <strong>shared pseudo-random hopping sequence</strong>.</li>
          <li>The signal stays on one frequency for a short <strong>dwell time</strong> (e.g., 50 ms) before hopping.</li>
          <li>Provides built-in <strong>frequency diversity</strong> and strong jamming resistance. Used in <strong>Bluetooth</strong>, military radios, cordless devices, and industrial wireless links.</li>
        </ul>

        <h4>DSSS — Direct-Sequence Spread Spectrum (Slide 50)</h4>
        <ul>
          <li>Each data bit \(b_i\) is multiplied by a high-rate pseudo-random chip code \(\mathbf{c}\) of length \(N\) (the <strong>spreading factor</strong>).</li>
          <li>Resulting chip rate is \(R_c = N \times R_b\), spreading the signal into a wide bandwidth \(W_{\text{ss}}\). Higher \(N\) yields wider bandwidth and greater processing gain.</li>
          <li>At the receiver, multiplying by the <em>same</em> synchronized code and integrating collapses the desired signal back to narrowband while spreading interferers out as noise.</li>
        </ul>

        <div class="diagram-slot" data-diagram="fhss-vs-dsss"></div>

        <h4>Complete 3-User Orthogonal DSSS Worked Example (Slides 51–54)</h4>
        <p>Three users transmit <strong>simultaneously on the exact same frequency</strong> using 4-chip mutually orthogonal Walsh-Hadamard spreading codes (mapping: <code>0 → +1 V</code>, <code>1 → −1 V</code>). First, XOR each expanded bit (4 copies per bit) with the user's repeated code:</p>

        <table class="data-table">
          <thead>
            <tr><th>User</th><th>Data Bits</th><th>Expanded Data</th><th>Spreading Code</th><th>XOR Output (Chips 1–8)</th><th>Polar NRZ Voltage (V)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>User #1</strong></td><td><code>0 0</code></td><td><code>0000 0000</code></td><td><code>0 1 0 1</code></td><td><code>0101 0101</code></td><td><code>+1, -1, +1, -1, +1, -1, +1, -1</code></td></tr>
            <tr><td><strong>User #2</strong></td><td><code>1 0</code></td><td><code>1111 0000</code></td><td><code>0 0 1 1</code></td><td><code>1100 0011</code></td><td><code>-1, -1, +1, +1, +1, +1, -1, -1</code></td></tr>
            <tr><td><strong>User #3</strong></td><td><code>1 1</code></td><td><code>1111 1111</code></td><td><code>0 0 0 0</code></td><td><code>1111 1111</code></td><td><code>-1, -1, -1, -1, -1, -1, -1, -1</code></td></tr>
          </tbody>
        </table>

        <p><strong>Superposition on the Shared Channel (Chip-by-Chip Voltage Sum):</strong></p>
        <table class="data-table">
          <thead>
            <tr><th>Chip #</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
          </thead>
          <tbody>
            <tr><td>User #1</td><td>\(+1\)</td><td>\(-1\)</td><td>\(+1\)</td><td>\(-1\)</td><td>\(+1\)</td><td>\(-1\)</td><td>\(+1\)</td><td>\(-1\)</td></tr>
            <tr><td>User #2</td><td>\(-1\)</td><td>\(-1\)</td><td>\(+1\)</td><td>\(+1\)</td><td>\(+1\)</td><td>\(+1\)</td><td>\(-1\)</td><td>\(-1\)</td></tr>
            <tr><td>User #3</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td><td>\(-1\)</td></tr>
            <tr><td><strong>Composite Sum</strong></td><td><strong>\(-1\text{ V}\)</strong></td><td><strong>\(-3\text{ V}\)</strong></td><td><strong>\(+1\text{ V}\)</strong></td><td><strong>\(-1\text{ V}\)</strong></td><td><strong>\(+1\text{ V}\)</strong></td><td><strong>\(-1\text{ V}\)</strong></td><td><strong>\(-1\text{ V}\)</strong></td><td><strong>\(-3\text{ V}\)</strong></td></tr>
          </tbody>
        </table>

        <p><strong>Recovering User #1 (Code <code>0 1 0 1</code> \(\equiv\) <code>+1, -1, +1, -1</code>):</strong></p>
        <table class="data-table">
          <thead>
            <tr><th>Step</th><th>Bit 1 (Chips 1–4)</th><th>Bit 2 (Chips 5–8)</th></tr>
          </thead>
          <tbody>
            <tr><td>Composite Signal</td><td>\([-1,\; -3,\; +1,\; -1]\)</td><td>\([+1,\; -1,\; -1,\; -3]\)</td></tr>
            <tr><td>User #1 Code</td><td>\([+1,\; -1,\; +1,\; -1]\)</td><td>\([+1,\; -1,\; +1,\; -1]\)</td></tr>
            <tr><td>Multiply (<em>Slide 54 typo: "Multiple"</em>)</td><td>\([-1,\; +3,\; +1,\; +1]\)</td><td>\([+1,\; +1,\; -1,\; +3]\)</td></tr>
            <tr><td>Sum (Add)</td><td>\(+4\text{ V}\)</td><td>\(+4\text{ V}\)</td></tr>
            <tr><td>Average (\(\div 4\))</td><td>\(+4/4 = \mathbf{+1\text{ V}}\)</td><td>\(+4/4 = \mathbf{+1\text{ V}}\)</td></tr>
            <tr><td><strong>Decoded Bit</strong> (<code>+1V→0, -1V→1</code>)</td><td><strong><code>0</code></strong></td><td><strong><code>0</code></strong></td></tr>
          </tbody>
        </table>
        <p><strong>Result:</strong> User #1's data is cleanly recovered as <strong><code>0 0</code></strong>—interference from Users #2 and #3 cancels to <strong>exact zero</strong> because the codes are orthogonal! (See Worked Example 6 below to verify User #2 = <code>1 0</code>!)</p>

        <div class="diagram-slot" data-diagram="dsss-3user-recovery"></div>
      `
    },
    {
      id: "mod-3-lab-dsss",
      title: "3.11 Lab Corner: Mini Project 2 — DSSS Simulation (Project-DSSS.pdf)",
      slideRefs: "Project-DSSS.pdf (pp. 1–2)",
      content: String.raw`
        <p>The course lab assignment (<strong>Mini Project 2</strong>) asks you to implement and visualize a single-user <strong>DSSS transmitter/receiver</strong> in Python (<code>numpy</code>, <code>matplotlib</code>), MATLAB, or C++:</p>
        <ol>
          <li><strong>Generate Data Bits:</strong> e.g., <code>[1, 0, 1, 1, 0, 1]</code>.</li>
          <li><strong>Map to Polar Form:</strong> <code>1 → +1</code>, <code>0 → −1</code>.</li>
          <li><strong>Generate Chip Code:</strong> pseudo-random \(\pm 1\) sequence of length \(N\) (e.g., 10 chips/bit: <code>[1, -1, 1, 1, -1, -1, 1, -1, 1, 1]</code>).</li>
          <li><strong>Spread Signal:</strong> repeat each polar bit \(N\) times and multiply elementwise by the chip code.</li>
          <li><strong>Channel (Optional):</strong> add zero-mean white Gaussian noise via <code>numpy.random.normal</code>.</li>
          <li><strong>Despread &amp; Recover:</strong> multiply received chips by the same code, sum over each \(N\)-chip block, and threshold sign to recover bits.</li>
          <li><strong>Deliverables:</strong> source code, 2–3 page report (theory, flowchart/pseudocode, time-domain plots of data/chips/spread/recovered signals, discussion), and comparison figure.</li>
        </ol>
        <div class="callout callout-trap">
          <strong>Watch the Polar Mapping Convention!</strong> Notice that <strong><code>Project-DSSS.pdf</code></strong> uses <code>1 → +1, 0 → −1</code>, whereas <strong>Lecture 3 Slides 52–54</strong> use the opposite convention <code>0 → +1 V, 1 → −1 V</code>! Both are mathematically valid as long as Tx and Rx use the <em>same</em> mapping. Always state your convention explicitly on exams and in lab reports!
        </div>
      `
    }
  ],

  formulas: [
    {
      name: "Power Ratio in Decibels",
      latex: String.raw`\text{dB} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right)`,
      variables: [
        { symbol: "P_1", desc: "Initial/input power", unit: "W or mW" },
        { symbol: "P_2", desc: "Final/output power", unit: "same as P₁" }
      ],
      notes: "Positive = Gain, Negative = Loss. Use 20 log₁₀(V₂/V₁) for voltage/current (fixes Slide 4 typo)."
    },
    {
      name: "Absolute Power: dBm & dBW",
      latex: String.raw`P(\text{dBm}) = 10\log_{10}\!\left(\frac{P}{1\text{ mW}}\right), \quad P(\text{dBW}) = 10\log_{10}\!\left(\frac{P}{1\text{ W}}\right)`,
      variables: [
        { symbol: "P", desc: "Absolute power", unit: "mW or W" }
      ],
      notes: "Conversion shortcut: dBm = dBW + 30. Combine levels with dB via dBm ± dB = dBm."
    },
    {
      name: "Baud Rate & M-ary Data Rate",
      latex: String.raw`R_s = \frac{1}{T_s}, \qquad n = \log_2(M), \qquad R_b = R_s \log_2(M)`,
      variables: [
        { symbol: "R_s", desc: "Baud (symbol) rate", unit: "symbols/s (baud)" },
        { symbol: "T_s", desc: "Symbol duration", unit: "s" },
        { symbol: "M", desc: "Number of signal levels / constellation points", unit: "levels" },
        { symbol: "R_b", desc: "Data (bit) rate", unit: "bps" }
      ],
      notes: "Rearrange to find required levels: M = 2ⁿ."
    },
    {
      name: "Fourier Modulation (Frequency Shift)",
      latex: String.raw`x(t)\,e^{j2\pi f_c t} \xleftrightarrow{\;\mathcal{F}\;} X(f - f_c)`,
      variables: [
        { symbol: "f_c", desc: "Carrier frequency", unit: "Hz" },
        { symbol: "X(f)", desc: "Baseband spectrum", unit: "—" }
      ],
      notes: "Real cosine carrier produces two half-amplitude sidebands centered at ±f_c."
    },
    {
      name: "Nyquist Capacity (Noiseless)",
      latex: String.raw`R_{\max} = 2 B \log_2(M)`,
      variables: [
        { symbol: "B", desc: "Channel bandwidth", unit: "Hz" },
        { symbol: "M", desc: "Number of signal levels", unit: "levels" }
      ],
      notes: "Theoretical noiseless upper bound (bps)."
    },
    {
      name: "Shannon Capacity (Noisy)",
      latex: String.raw`C = B \log_2\!\left(1 + \frac{S}{N}\right)`,
      variables: [
        { symbol: "B", desc: "Channel bandwidth", unit: "Hz" },
        { symbol: "S/N", desc: "Linear Signal-to-Noise Ratio = 10^(SNR_dB/10)", unit: "dimensionless" }
      ],
      notes: "ALWAYS convert SNR from dB to linear before plugging in!"
    },
    {
      name: "CDMA / DSSS Correlation Despreading",
      latex: String.raw`s_i = \frac{1}{L}\sum_{k=1}^{L} r_{i,k}\,c_k`,
      variables: [
        { symbol: "L", desc: "Spreading factor (chips per bit)", unit: "chips" },
        { symbol: "r_{i,k}", desc: "Received composite chip k", unit: "V or ±1" },
        { symbol: "c_k", desc: "User's spreading chip k", unit: "±1" }
      ],
      notes: "Threshold sign of s_i to recover the original data bit; chip rate R_c = N · R_b."
    }
  ],

  workedExamples: [
    {
      id: "we-3-1",
      title: "Interpreting +20 dBm and −20 dBm in Watts/Milliwatts",
      source: "[Midterm 2024-2025 Q7 / Lec 3 Slide 11]",
      problem: String.raw`What is the exact physical power represented by \(+20\text{ dBm}\) and \(-20\text{ dBm}\)?`,
      steps: [
        String.raw`Use the dBm definition: \(P(\text{dBm}) = 10\log_{10}\!\left(\frac{P}{1\text{ mW}}\right) \implies P = 1\text{ mW} \times 10^{P(\text{dBm})/10}\).`,
        String.raw`For \(+20\text{ dBm}\): \(P = 1\text{ mW} \times 10^{20/10} = 1\text{ mW} \times 10^2 = \mathbf{100\text{ mW} = 0.1\text{ W}}\).`,
        String.raw`For \(-20\text{ dBm}\): \(P = 1\text{ mW} \times 10^{-20/10} = 1\text{ mW} \times 10^{-2} = \mathbf{0.01\text{ mW} = 10\ \mu\text{W} = 0.00001\text{ W}}\).`
      ],
      answer: String.raw`\(+20\text{ dBm} = 100\text{ mW}\;(0.1\text{ W})\); \(-20\text{ dBm} = 0.01\text{ mW}\;(10\ \mu\text{W})\).`
    },
    {
      id: "we-3-2",
      title: "Received Power After −8 dB System Loss",
      source: "[Midterm 2024-2025 Q8]",
      problem: String.raw`A transmitter sends \(P_1 = 10\text{ W}\) and the system experiences a \(-8\text{ dB}\) loss. Find the received power \(P_2\).`,
      steps: [
        String.raw`Write the power ratio equation: \(-8 = 10\log_{10}\!\left(\frac{P_2}{10\text{ W}}\right)\).`,
        String.raw`Divide by 10 and exponentiate: \(\frac{P_2}{10} = 10^{-0.8} \approx 0.15849\).`,
        String.raw`Multiply by \(P_1\): \(P_2 = 10 \times 0.15849 = \mathbf{1.5849\text{ W}}\) (rounded to \(1.58\text{ W}\) in the official answer key).`,
        String.raw`<strong>dBW sanity check:</strong> \(10\text{ W} = +10\text{ dBW}\). Then \(+10\text{ dBW} - 8\text{ dB} = +2\text{ dBW} \implies 10^{0.2} \approx 1.585\text{ W}\). ✓`
      ],
      answer: String.raw`\(P_2 \approx \mathbf{1.58\text{ W}}\) (exact: \(1.5849\text{ W}\)).`
    },
    {
      id: "we-3-3",
      title: "Loss in dB (100 mW Tx → 1 mW Rx)",
      source: "[Midterm 2025-2026 W2 / Lec 3 Slide 12]",
      problem: String.raw`Compute the loss in dB if a transmitted signal of \(100\text{ mW}\) arrives at the receiver with only \(1\text{ mW}\).`,
      steps: [
        String.raw`Apply the dB power ratio formula: \(\text{dB} = 10\log_{10}\!\left(\frac{P_{\text{rx}}}{P_{\text{tx}}}\right) = 10\log_{10}\!\left(\frac{1\text{ mW}}{100\text{ mW}}\right)\).`,
        String.raw`Simplify the fraction: \(10\log_{10}(10^{-2}) = 10 \times (-2) = \mathbf{-20\text{ dB}}\).`,
        String.raw`Notice both powers share the same unit (\(\text{mW}\)), so units cancel cleanly. Negative sign denotes loss/attenuation (magnitude of path loss = \(20\text{ dB}\)).`
      ],
      answer: String.raw`\(\mathbf{-20\text{ dB}}\) (\(20\text{ dB}\) attenuation/loss).`
    },
    {
      id: "we-3-4",
      title: "M-ary Signal Levels & Data Rate from Baud Rate",
      source: "[Midterm 2024-2025 Q9 / Midterm 2025-2026 MCQ 11 / Final 24-25 MCQ 8]",
      problem: String.raw`(a) How many signal levels are needed for \(4\text{ bits/symbol}\) and \(5\text{ bits/symbol}\)? (b) An \(M = 16\) system runs at \(250\text{ kbaud}\). Find its data rate.`,
      steps: [
        String.raw`<strong>(a)</strong> Use \(M = 2^n\): for \(n = 4\), \(M = 2^4 = \mathbf{16\text{ levels}}\). For \(n = 5\), \(M = 2^5 = \mathbf{32\text{ levels}}\).`,
        String.raw`<strong>(b)</strong> First find bits per symbol: \(n = \log_2(16) = 4\text{ bits/symbol}\).`,
        String.raw`Multiply by baud rate: \(R_b = R_s \times n = 250{,}000\text{ symbols/s} \times 4\text{ bits/symbol} = 1{,}000{,}000\text{ bps} = \mathbf{1\text{ Mbps}}\).`
      ],
      answer: String.raw`(a) \(16\text{ levels}\) (4 bits), \(32\text{ levels}\) (5 bits); (b) \(\mathbf{1\text{ Mbps}}\).`
    },
    {
      id: "we-3-5",
      title: "Nyquist vs. Shannon on a 3100 Hz Telephone Line",
      source: "[Lec 3 Slide 33 / Sheet TB.pdf L3 Q32–Q33]",
      problem: String.raw`A phone channel has bandwidth \(B = 3100\text{ Hz}\), uses 64-QAM (\(M = 64\)), and has \(\text{SNR} = 30\text{ dB}\). Compare the Nyquist and Shannon limits.`,
      steps: [
        String.raw`<strong>Nyquist (noiseless):</strong> \(R_{\max} = 2 B \log_2(M) = 2(3100)\log_2(64) = 6200 \times 6 = \mathbf{37{,}200\text{ bps}}\).`,
        String.raw`<strong>Convert SNR to linear:</strong> \(10\log_{10}(S/N) = 30 \implies S/N = 10^{30/10} = 10^3 = 1000\).`,
        String.raw`<strong>Shannon (noisy):</strong> \(C = 3100\log_2(1 + 1000) = 3100\log_2(1001) \approx 3100 \times 9.967226 = \mathbf{30{,}898.4\text{ bps}}\).`,
        String.raw`<em>Erratum check:</em> Slide 33 approximates \(\log_2(1001)\) using \(\log_2(1000) = 9.9658 \implies 30{,}894\text{ bps}\); either rounds to \(\mathbf{30.9\text{ kbps}}\).`
      ],
      answer: String.raw`Nyquist: \(\mathbf{37.2\text{ kbps}}\); Shannon: \(\mathbf{30.9\text{ kbps}}\) (exact \(30{,}898.4\text{ bps}\)).`
    },
    {
      id: "we-3-6",
      title: "Recovering User #2 from the 3-User DSSS Composite Signal",
      source: "[Extension of Lec 3 Slides 51–54]",
      problem: String.raw`Using the exact same composite signal \([-1, -3, +1, -1,\; +1, -1, -1, -3]\text{ V}\) from Slides 53–54 and mapping <code>0→+1V, 1→−1V</code>, recover <strong>User #2</strong> (spreading code <code>0 0 1 1</code>).`,
      steps: [
        String.raw`Map User #2's spreading code <code>0 0 1 1</code> to polar voltage: \(\mathbf{c}_2 = [+1,\; +1,\; -1,\; -1]\).`,
        String.raw`<strong>Bit 1 (Chips 1–4):</strong> \([-1, -3, +1, -1] \odot [+1, +1, -1, -1] = [-1, -3, -1, +1]\). Sum \(= -4\text{ V}\). Average \(= -4/4 = \mathbf{-1\text{ V}} \implies \textbf{bit 1}\).`,
        String.raw`<strong>Bit 2 (Chips 5–8):</strong> \([+1, -1, -1, -3] \odot [+1, +1, -1, -1] = [+1, -1, +1, +3]\). Sum \(= +4\text{ V}\). Average \(= +4/4 = \mathbf{+1\text{ V}} \implies \textbf{bit 0}\).`,
        String.raw`Matches User #2's original transmitted data (<code>1 0</code>) in Slide 51 with zero multi-user interference! ✓`
      ],
      answer: String.raw`User #2 recovered data = <strong><code>1 0</code></strong>.`
    }
  ],

  comparisons: [
    {
      title: "dB vs. dBm vs. dBW",
      headers: ["Unit", "Reference", "Type", "Formula", "Typical Use"],
      rows: [
        ["dB", "None (another signal)", "Relative (ratio)", "10 log₁₀(P₂/P₁) or 20 log₁₀(V₂/V₁)", "Gain, loss, SNR, attenuation"],
        ["dBm", "1 mW (0.001 W)", "Absolute power level", "10 log₁₀(P / 1 mW)", "Wi-Fi, cellular Rx power, RF link budgets"],
        ["dBW", "1 W", "Absolute power level", "10 log₁₀(P / 1 W)", "High-power Tx, satellites (dBm − 30)"]
      ]
    },
    {
      title: "ASK vs. FSK vs. PSK vs. QAM",
      headers: ["Scheme", "Property Varied", "Constant Envelope?", "Bits/Symbol", "Noise Immunity / Key Trade-off"],
      rows: [
        ["ASK / OOK", "Amplitude", "No", "1 (binary) / log₂M", "Poor — very sensitive to noise & fading; low cost"],
        ["FSK (BFSK)", "Frequency", "Yes", "1 (binary) / log₂M", "Good — efficient PA; wider bandwidth"],
        ["PSK (B/Q/8-PSK)", "Phase", "Yes", "log₂M (1, 2, 3…)", "Very good — compact spectrum; used in Wi-Fi/LTE/sat"],
        ["QAM (16/64/256)", "Amplitude + Phase", "No", "log₂M (4, 6, 8…)", "Highest spectral efficiency; needs high SNR"]
      ]
    },
    {
      title: "Nyquist vs. Shannon Channel Capacity",
      headers: ["Feature", "Nyquist Theorem", "Shannon Capacity"],
      rows: [
        ["Channel Condition", "Noiseless (ideal)", "Noisy (AWGN, real-world)"],
        ["Formula", "R_max = 2B log₂(M)", "C = B log₂(1 + S/N)"],
        ["Key Parameter", "Number of signal levels M", "Linear SNR (S/N, NOT dB)"],
        ["Effect of Increasing M", "Grows indefinitely with M", "Bounded by SNR — errors spike above C"]
      ]
    },
    {
      title: "Half-Duplex FDD vs. Full-Duplex FDD vs. TDD",
      headers: ["Feature", "Half-Duplex FDD", "Full-Duplex FDD", "TDD"],
      rows: [
        ["Frequency Usage", "Two separate bands (UL, DL)", "Two separate bands (UL, DL)", "Single shared band"],
        ["Simultaneous Tx/Rx", "No (alternating slots)", "Yes (simultaneous)", "No (alternating slots)"],
        ["Guard Mechanism", "Frequency separation", "Frequency separation + duplexer", "Guard time between UL/DL"],
        ["Sync Needed?", "Low", "No UL/DL slot sync", "Strict time synchronization"],
        ["Complexity & Cost", "Lower", "Higher", "Moderate"]
      ]
    },
    {
      title: "Multiple Access & Spread Spectrum Comparison",
      headers: ["Technique", "How Users Share", "Simultaneous Tx?", "Idle Waste Risk", "Primary Strength / Example"],
      rows: [
        ["FDMA", "Separate frequency bands", "Yes", "Yes (empty bands)", "Simple isolation; AM/FM radio"],
        ["Fixed TDMA", "Fixed time slots in frames", "No (turn-taking)", "Yes (empty slots)", "No frequency guard per user"],
        ["Dynamic TDMA", "Demand-assigned slots", "No (turn-taking)", "Low (small ctrl overhead)", "High utilization on bursty traffic"],
        ["CDMA", "Unique orthogonal codes", "Yes (same f & t)", "Very low", "High capacity & interference rejection"],
        ["FHSS", "Pseudo-random freq hopping", "With distinct hop seqs", "Low", "Anti-jamming, freq diversity (Bluetooth)"],
        ["DSSS", "High-rate chip spreading", "Yes (via CDMA codes)", "Very low", "Processing gain, LPI/privacy, noise immunity"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Voltage dB uses 20 log₁₀, NOT 10 log₁₀",
      detail: String.raw`Slide 4 erroneously prints \(10\log_{10}(V_2/V_1)\). Standard engineering always uses \(20\log_{10}(V_2/V_1)\) for voltage/current/field and \(10\log_{10}(P_2/P_1)\) for power.`
    },
    {
      title: "Plugging SNR in dB directly into Shannon's formula",
      detail: String.raw`Never write \(C = B\log_2(1 + 30)\)! Always convert dB to linear first: \(S/N = 10^{30/10} = 1000\), then \(C = B\log_2(1001)\).`
    },
    {
      title: "Confusing Baud Rate with Bit Rate",
      detail: String.raw`Baud rate = <em>symbols/sec</em> (\(1/T_s\)). Bit rate = <em>bits/sec</em> (\(R_s \log_2 M\)). They are equal <strong>only</strong> for binary modulation (\(M = 2\)).`
    },
    {
      title: "Thinking negative dB or dBm means negative power",
      detail: String.raw`Power in Watts is <strong>always positive</strong>! \(-20\text{ dBm} = 0.01\text{ mW}\), and \(-3\text{ dB}\) means half the original power (50% loss), not negative energy.`
    },
    {
      title: "Mixing up Slide 26 (8-PSK) & Slide 28 (4-QAM) labels",
      detail: String.raw`Slide 26's 8-PSK labels aren't true Gray code (3-bit jump between <code>111</code> and <code>000</code>). Slide 28's 4-QAM equations swap bit labels relative to the plot. Always verify adjacent symbols differ by <strong>exactly 1 bit</strong>.`
    },
    {
      title: "DSSS Polar Mapping Reversal (Slides vs. Lab PDF)",
      detail: String.raw`Lecture 3 Slides 52–54 map <code>0 → +1V, 1 → −1V</code>, while <code>Project-DSSS.pdf</code> maps <code>1 → +1, 0 → −1</code>. Check which rule a problem specifies before decoding!`
    },
    {
      title: "Forgetting the Slide 20 Modulation Operation",
      detail: String.raw`Modulation <strong>multiplies</strong> baseband by carrier (\(x(t)\cos(2\pi f_c t)\)), shifting the spectrum to \(f_c \pm f_m\). Do not get fooled by the graphic <code>+</code> icon on Slide 20.`
    }
  ],

  keyTakeaways: [
    String.raw`Memorize the Law of 3s (\(\pm 3\text{ dB} \approx 2\times / 0.5\times\)) and Law of 10s (\(\pm 10\text{ dB} = 10\times / 0.1\times\)), plus \(\text{dBm} = \text{dBW} + 30\) and \(\text{dBm} \pm \text{dB} = \text{dBm}\).`,
    String.raw`Remember fiber-optic \(-3\text{ dB}\) attenuation = 50% power loss (cut in half).`,
    String.raw`\(M = 2^n\) and \(R_b = R_s \log_2 M\); binary means \(R_b = R_s\).`,
    String.raw`Baseband sits near \(0\text{ Hz}\) (vulnerable to low-frequency hum, requires huge antennas \(l \propto 1/f_m\)); up-conversion multiplies by \(f_c\) to shrink antennas and create sidebands at \(f_c \pm f_m\).`,
    String.raw`Sharper in time \(\iff\) wider in frequency; \(\Pi(t/T) \leftrightarrow T\operatorname{sinc}(\pi Tf)\) and \(e^{-j2\pi f_c t} \leftrightarrow \delta(f+f_c)\).`,
    String.raw`Nyquist (\(2B\log_2 M\)) ignores noise; Shannon (\(B\log_2(1+S/N)\)) requires <strong>linear</strong> \(S/N\). At 3100 Hz / 64-QAM / 30 dB: Nyquist = 37.2 kbps, Shannon ≈ 30.9 kbps.`,
    String.raw`Half-duplex FDD uses 2 frequencies (not simultaneous); Full-duplex FDD uses 2 frequencies (simultaneous, costlier); TDD uses 1 frequency + guard time.`,
    String.raw`Dynamic TDMA fixes Fixed TDMA's idle-slot waste via a scheduler. CDMA/DSSS lets users share time &amp; frequency simultaneously using orthogonal codes (correlate &amp; average to recover).`
  ]
});
