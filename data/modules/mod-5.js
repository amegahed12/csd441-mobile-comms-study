window.CSD441_DATA.modules.push({
  id: "mod-5",
  number: 5,
  title: "Channel Modeling, Noise, Friis & 2-Ray Path Loss",
  subtitle: "From physical media and 7 noise sources to AWGN, tapped-delay-line multipath, Friis law, 2-ray ground reflection, link budgets, and mitigation stacks",
  sourceLectures: ["WN-Lecture-5.pdf"],
  cloTags: ["CLO1", "CLO2", "CLO3"],
  examWeight: "Very High",
  estimatedMinutes: 55,
  eli5: String.raw`
    <p>Imagine shouting a secret message across a busy city plaza to a friend. Three frustrating things happen before the sound reaches their ears:</p>
    <ul>
      <li><strong>It gets quieter with distance</strong> — the sound spreads out like ripples on a pond (<em>path loss</em>). If you are out in an open field, volume drops smoothly with the square of distance (<strong>Friis' law</strong>, \(d^{-2}\)). Over a flat road where sound bounces off the pavement and partly cancels the direct wave, it drops even faster—with the fourth power of distance (<strong>2-ray model</strong>, \(d^{-4}\)).</li>
      <li><strong>It arrives as multiple echoes</strong> — waves bounce off buildings, bend over rooftops, and scatter off trees. Your friend hears the original shout plus slightly delayed, weaker copies overlapping on top of each other (<em>multipath propagation</em>).</li>
      <li><strong>Background chaos drowns it out</strong> — traffic, electronics, thunderstorms, and even the microscopic jiggling of electrons inside your friend's earpiece add random hiss (<em>noise</em>).</li>
    </ul>
    <p>A <strong>wireless channel model</strong> is simply the math recipe engineers write down to predict all three effects—so they can design antennas, transmitters, and receivers (Wi-Fi, 4G, 5G, Bluetooth) that keep your message intelligible <em>above</em> the receiver's minimum hearing threshold (<strong>receiver sensitivity</strong>).</p>
  `,
  sections: [
    {
      id: "mod-5-channel-basics",
      title: "5.1 What Is a Channel? Media, Variability & Regimes",
      slideRefs: "Lec 5, Slides 1–12",
      content: String.raw`
        <p>A <strong>communication channel</strong> is the medium used to convey information signals from a <strong>sender (source)</strong> to a <strong>receiver (destination)</strong>. Channels are classified in two complementary ways:</p>
        <div class="callout callout-high-yield"><strong>High-Yield Exam Fact:</strong> In <em>Old Final 2025–2026</em>, students were tested directly on the channel definition ("a medium of transmission") and identifying which medium is <strong>not</strong> wireless (<em>coaxial cable</em>).</div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Classification Lens</th>
              <th>Category</th>
              <th>Subtypes &amp; Examples</th>
              <th>How It Shares / Carries the Signal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="2"><strong>Physical Medium</strong><br>(Slide 5)</td>
              <td><strong>Wireless (Unguided)</strong></td>
              <td>Radio waves (Wi-Fi, Bluetooth), Microwaves (parabolic dish), Infrared light (remote control)</td>
              <td>EM waves radiate freely through air, vacuum, or atmosphere with no cable.</td>
            </tr>
            <tr>
              <td><strong>Wired (Guided)</strong></td>
              <td>Twisted-pair, Coaxial cable, Fiber-optic cable</td>
              <td>Signals stay physically confined inside a conductor or glass core.</td>
            </tr>
            <tr>
              <td rowspan="3"><strong>Logical Medium</strong><br>(Multiplexing, Slide 6)</td>
              <td><strong>FDM</strong> (Frequency-Division)</td>
              <td>Separated frequency bands (\(\text{Ch }1, \text{Ch }2, \text{Ch }3, \text{Ch }4\))</td>
              <td>Each user owns a distinct frequency slice continuously in time.</td>
            </tr>
            <tr>
              <td><strong>TDM</strong> (Time-Division)</td>
              <td>Repeating time slots (\(\text{Ch }1, 2, 3, 4, 1, 2, \dots\))</td>
              <td>Users share the same band by taking turns in dedicated time slots.</td>
            </tr>
            <tr>
              <td><strong>CDM</strong> (Code-Division)</td>
              <td>Unique codes overlapping simultaneously</td>
              <td>All users transmit at the same time and frequency using distinct codes. <em>(Slide 6 draws overlapping sine waves as a conceptual icon; real CDMA uses orthogonal/pseudorandom spreading codes.)</em></td>
            </tr>
          </tbody>
        </table>

        <h4>Why Wireless Channels Are Unpredictable: 4 Variability Factors (Slide 7)</h4>
        <ol>
          <li><strong>Buildings:</strong> Cause reflection, shadowing, or complete blockage.</li>
          <li><strong>Weather conditions:</strong> Rain, humidity, and atmospheric changes attenuate waves.</li>
          <li><strong>Movement of users or objects:</strong> Causes Doppler frequency shifts and rapid fading.</li>
          <li><strong>Interference:</strong> Unwanted energy from other electronic devices or neighboring networks.</li>
        </ol>
        <div class="callout callout-trap"><strong>Exam Trap (Old Final 2025–2026):</strong> "Channel variability occurs due to all EXCEPT ___" → <strong>Higher transmit power</strong>! Raising transmit power boosts signal level; it does <em>not</em> cause channel variability.</div>

        <h4>The 4 Wireless Channel Regimes (Slide 8, \(2 \times 2\) Grid)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Environment</th>
              <th>Fixed Tx &amp; Rx</th>
              <th>Moving Tx or Rx</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Free Space</strong><br>(no reflectors)</td>
              <td><strong>Free Space, Fixed:</strong> Direct line-of-sight (LoS) path; signal is strong, stable, and predictable.</td>
              <td><strong>Free Space, Moving:</strong> Movement introduces Doppler shifts and time-varying phase/fading.</td>
            </tr>
            <tr>
              <td><strong>Reflecting Wall</strong><br>(buildings/obstacles)</td>
              <td><strong>Reflecting Wall, Fixed:</strong> Signals bounce off buildings, creating multiple delayed paths (static multipath).</td>
              <td><strong>Reflecting Wall, Moving:</strong> Combined reflection + motion produces <em>severe</em> time-varying fading.</td>
            </tr>
          </tbody>
        </table>

        <h4>Physical Propagation &amp; Signal Degradation Effects (Slides 9–11)</h4>
        <p>A <strong>wireless channel model</strong> is a mathematical or simulation-based "virtual environment" that predicts how the clean input signal is transformed into a distorted, noisy output. It captures two groups of effects:</p>
        <ul>
          <li><strong>Spatial &amp; Physical Propagation Mechanisms (Slide 10):</strong>
            <ul>
              <li><strong>Reflection:</strong> Signal bounces off <em>large smooth surfaces</em> (relative to wavelength \(\lambda\)), such as walls or buildings.</li>
              <li><strong>Diffraction:</strong> Signal <em>bends around sharp edges</em> and over obstacles (e.g., building rooftops, hills) — enabling coverage behind blockages.</li>
              <li><strong>Scattering:</strong> Signal spreads in <em>many directions</em> when striking rough or small objects (e.g., trees, foliage, lampposts, rocks).</li>
            </ul>
          </li>
          <li><strong>Signal Degradation Effects (Slide 11):</strong>
            <ul>
              <li><strong>Attenuation / Path Loss:</strong> Signal weakens with distance and obstacles.</li>
              <li><strong>Noise:</strong> Unwanted random disturbance added to the signal.</li>
              <li><strong>Interference:</strong> Other transmitters/systems disturb the desired signal (e.g., two base stations transmitting toward one phone).</li>
              <li><strong>Fading:</strong> Rapid fluctuation of received amplitude/phase caused by multipath and motion.</li>
            </ul>
          </li>
        </ul>
        <p><strong>Why Channel Models Matter (Slide 12):</strong> They predict received strength, delay, and distortion; let engineers test designs without measuring every street; optimize links; and power simulations for <strong>Wi-Fi/WLAN</strong>, <strong>Cellular 4G/5G</strong>, <strong>IoT &amp; Smart Devices</strong>, and <strong>Satellite &amp; Indoor</strong> systems.</p>
      `
    },
    {
      id: "mod-5-noise-sources",
      title: "5.2 Noise in Wireless Communications: The 7 Sources & Mitigation",
      slideRefs: "Lec 5, Slides 13–21",
      content: String.raw`
        <p><strong>Noise</strong> is an <em>unwanted random disturbance</em> superimposed on the desired signal, making detection and decoding significantly harder:</p>
        <div class="math-block">$$\text{Degraded Output} = \text{Desired Signal} + \text{Random Disturbance}$$</div>
        <div class="callout callout-high-yield"><strong>Exam Favorite:</strong> Noise \(n(t)\) is always modeled as a <strong>random process</strong>—never a fixed waveform, periodic signal, or constant value (<em>Old Final 2024–2025</em>).</div>

        <div class="diagram-slot" data-diagram="noise-sources-taxonomy"></div>

        <h4>Deep Dive into the 7 Noise Sources (Slides 15–20)</h4>
        <ol>
          <li><strong>Thermal Noise (Johnson–Nyquist Noise):</strong> Caused by random thermal motion of electrons inside conductors and resistors—present in <em>every</em> electronic device even with zero transmitted signal. Follows a <strong>Gaussian distribution</strong> and is the primary physical basis of the AWGN channel.</li>
          <li><strong>Shot Noise:</strong> Caused by discrete, random arrival of charge carriers crossing semiconductor junctions (diodes, transistors). Follows a <strong>Poisson distribution</strong> (often approximated as Gaussian at high carrier rates).</li>
          <li><strong>Atmospheric Noise (Natural Noise):</strong> Generated by lightning, thunderstorms, and solar activity. Primarily affects radio and shortwave communications, especially during bad weather.</li>
          <li><strong>Man-Made Noise (Industrial Noise):</strong> Generated by electric motors, vehicle ignition systems, industrial machinery, and high-voltage power lines. Very common in urban areas; interferes heavily with radio and mobile signals.</li>
          <li><strong>Intermodulation Noise:</strong> Occurs when two or more signals at frequencies \(f_1\) and \(f_2\) pass through a <strong>nonlinear device</strong> (such as an amplifier) and mix to create new unwanted spurious frequencies—such as \(f_1 + f_2\), \(2f_1 - f_2\), and \(2f_2 - f_1\)—that fall inside the desired band.</li>
          <li><strong>Crosstalk:</strong> Unwanted signal leakage from one communication channel (transmitter) into an adjacent channel (receiver), caused by <strong>improper shielding or electromagnetic coupling</strong> between wires or antennas.</li>
          <li><strong>Impulse Noise:</strong> Short bursts of very <strong>high-amplitude</strong> noise spikes caused by switching circuits, electrical discharges, or faulty equipment. Devastating to digital systems because each spike can flip transitions and trigger burst <strong>bit errors</strong>.</li>
        </ol>

        <h4>System Impacts &amp; the 4 Noise Mitigation Strategies (Slide 21)</h4>
        <p>Together, noise reduces <strong>signal quality</strong>, lowers <strong>reliability</strong>, and limits <strong>overall performance</strong> (capacity and range). Engineers combat it using four core defenses:</p>
        <ul>
          <li><strong>Filtering:</strong> Rejects out-of-band noise and spurious intermodulation products.</li>
          <li><strong>Shielding:</strong> Physically isolates circuits/cables to block crosstalk and man-made pickup.</li>
          <li><strong>Error Correction (ECC):</strong> Detects and repairs bit errors caused by thermal or impulse noise.</li>
          <li><strong>Power Control:</strong> Keeps received signal strength sufficiently above the noise floor (raising SNR).</li>
        </ul>
      `
    },
    {
      id: "mod-5-awgn-shannon",
      title: "5.3 The AWGN Channel Model & Shannon Capacity",
      slideRefs: "Lec 5, Slides 22–29",
      content: String.raw`
        <p>Slide 23 organizes mathematical wireless channel models into three escalating tiers of realism:</p>
        <ol>
          <li><strong>Additive Noise Channel (AWGN):</strong> Simplest model—isolates <em>only</em> noise.</li>
          <li><strong>Linear Time-Invariant (LTI) Filter Channel:</strong> Adds multipath dispersion assuming a static channel.</li>
          <li><strong>Linear Time-Variant (LTV) Filter Channel:</strong> Full reality—multipath <em>plus</em> time variation from motion.</li>
        </ol>

        <h4>Core Purpose &amp; the 3 Foundational Assumptions of AWGN (Slides 24–27)</h4>
        <p>The <strong>Additive White Gaussian Noise (AWGN)</strong> model isolates the impact of noise alone while deliberately <em>ignoring</em> complex environmental effects such as fading and interference. Every word in its acronym means something exact:</p>
        <ul>
          <li><strong>Additive:</strong> Noise is <em>added</em> directly onto the scaled signal: \(r(t) = \alpha s(t) + n(t)\), where \(s(t)\) is the transmitted signal, \(\alpha\) is the channel gain/loss factor, \(n(t)\) is noise, and \(r(t)\) is the received signal.</li>
          <li><strong>White:</strong> Flat power spectral density (PSD) across frequency—meaning it contributes <strong>equal power across all frequencies</strong> (tested verbatim in <em>Old Final 2025–2026</em>).</li>
          <li><strong>Gaussian:</strong> Amplitude follows a normal (bell-curve) distribution \(n(t) \sim \mathcal{N}(0, \sigma^2)\):
            <ul>
              <li><strong>Mean \(\mu = 0\):</strong> No DC bias; noise is equally likely to be positive or negative.</li>
              <li><strong>Variance \(\sigma^2\):</strong> Equals the actual <strong>noise power</strong> in the system (\(N_0 B\)).</li>
            </ul>
          </li>
        </ul>
        <div class="math-block">$$r(t) = \alpha s(t) + n(t), \qquad n(t) \sim \mathcal{N}(0, \sigma^2)$$</div>

        <h4>Channel Capacity — Shannon–Hartley Theorem (Slide 28)</h4>
        <div class="callout callout-trap"><strong>CRITICAL SLIDE ERROR — Slide 28 Formula Bug!</strong><br>
          Slide 28 literally prints:
          $$C_{\text{slide (WRONG)}} = B\log_2\!\left(1 + \frac{P}{N_0 B \cdot \text{SNR}}\right)$$
          That denominator is mathematically broken! Because \(\text{SNR} = \dfrac{P}{N_0 B}\), multiplying the denominator by \(\text{SNR}\) forces \(\dfrac{P}{N_0 B \cdot \text{SNR}} = 1\) identically, which would falsely give \(C = B\log_2(2) = B\) regardless of transmit power!
          <br><strong>ALWAYS use the true Shannon–Hartley Theorem:</strong>
          $$C = B\log_2\!\left(1 + \frac{P}{N_0 B}\right) = B\log_2(1 + \text{SNR})$$
          where \(P\) is received signal power (W), \(N_0\) is noise PSD (W/Hz), \(B\) is bandwidth (Hz), \(N_0 B\) is total noise power (W), and \(\text{SNR}\) is in <strong>linear scale</strong> (never plug in dB directly!).
        </div>
        <div class="callout callout-tip"><strong>Intuition Check (Slide 29):</strong> If \(s(t)\) is a clean sine wave oscillating between \(-1\) and \(+1\), adding white Gaussian noise turns it into a fuzzy, spiky wave roughly spanning \(-2\) to \(+2\). Larger variance \(\sigma^2\) means bigger random spikes and lower \(\text{SNR}\), shrinking the maximum error-free bit rate \(C\).</div>
      `
    },
    {
      id: "mod-5-ltv-lti-tdl",
      title: "5.4 Multipath Channel Models: LTV, LTI & Tapped Delay Line",
      slideRefs: "Lec 5, Slides 30–43",
      content: String.raw`
        <p>Real wireless channels are inherently <strong>Linear Time-Variant (LTV)</strong> systems: they are <em>linear</em> (different frequency components can be analyzed by superposition) and <em>time-variant</em> (changing multipath sources—moving vehicles, people, trees, mobile users—cause their impulse response to change over time). <em>(Old Final 2024–2025: "Why is a wireless channel time-varying?" → <strong>Changing multipath sources</strong>.)</em></p>

        <h4>Origin of Distortion: 4 Multipath Mechanisms &amp; Temporal Dispersion (Slides 32–33)</h4>
        <p>A transmitted wave travels via multiple routes simultaneously through <strong>reflection</strong>, <strong>penetration</strong> (direct path passing through obstacles), <strong>diffraction</strong>, and <strong>scattering</strong>. Because different paths have different lengths, copies arrive with different delays, attenuations, and phases. A single crisp impulse sent at the transmitter arrives spread out as multiple weaker, overlapping echoes — this spreading in time is called <strong>temporal dispersion</strong>.</p>

        <h4>Superposition Principle — Linearity (Slide 34)</h4>
        <p>Linearity guarantees two exact rules (<em>note: Slide 34 Rule 1 mixes labels \(x_1(t)\) and \(g x(t)\) — read both as generic input \(x(t)\)</em>):</p>
        <ol>
          <li><strong>Scaling (Homogeneity):</strong> If you double the input, the output doubles: \(H\{a\,x(t)\} = a\,H\{x(t)\}\).</li>
          <li><strong>Additivity:</strong> If you send two signals together, the output is the sum of their individual outputs:</li>
        </ol>
        <div class="math-block">$$H\{a\,x_1(t) + b\,x_2(t)\} = a\,H\{x_1(t)\} + b\,H\{x_2(t)\}$$</div>

        <h4>Continuous-Time vs. Discrete-Time Tapped Delay Line (Slides 35–38, 43)</h4>
        <p>In continuous time, the noiseless output is a superposition integral with the <strong>time-varying impulse response</strong> \(h(t, \tau)\) — representing the channel gain at observation time \(t\) for a path arriving with delay \(\tau\) (<em>Old Final 2024–2025: \(h_c(t,\tau)\) represents <strong>channel variation</strong></em>). Adding noise gives:</p>
        <div class="math-block">$$y(t) = \int_{-\infty}^{\infty} h(t, \tau)\,x(t - \tau)\,d\tau + n(t)$$</div>
        <p>Digital receivers cannot integrate continuously or track infinitely many delays. Instead, they sample the channel into <strong>\(L\) discrete multipath taps</strong> (a Finite Impulse Response / FIR filter called a <strong>Tapped Delay Line</strong>):</p>
        <div class="math-block">$$y[n] = \sum_{l=0}^{L-1} h_l[n]\,x[n - l] + w[n]$$</div>
        <p>Here, \(h_l[n]\) is the complex gain of tap \(l\) at sample time \(n\), each \(z^{-1}\) block delays the input by one sample period, and \(w[n]\) is additive discrete-time noise.</p>

        <div class="diagram-slot" data-diagram="tapped-delay-line"></div>

        <div class="callout callout-trap"><strong>Slide 38 Diagram Quirk:</strong> Slide 37 shows the <em>correct</em> cascaded tapped delay line (\(z^{-1} \to z^{-1} \to z^{-1}\)). Slide 38 accidentally draws parallel \(z^{-1}\) blocks after a single \(z^{-1}\), which would give every tap the same delay! Trust the <strong>equation</strong> and Slide 37's cascaded architecture shown in the diagram above. (Also, a small slide watermark clips the final letters of Slide 38's and Slide 42's bottom notes.)</div>

        <h4>The Engineering Workaround: Coherence Time &amp; Short Bursts (Slides 39–42)</h4>
        <p>Continuously tracking \(h(t,\tau)\) requires three tough tasks: <strong>Estimate → Track → Equalize</strong>. Engineers simplify the problem by transmitting in <strong>short bursts</strong> strictly shorter than the channel's <strong>coherence time</strong> (the duration over which the channel stays approximately constant). Inside a short burst, time variation becomes negligible, turning the hard LTV channel into a tractable <strong>LTI channel</strong>:</p>
        <ul>
          <li><strong>Linearity:</strong> \(H\{a x_1(t) + b x_2(t)\} = a H\{x_1(t)\} + b H\{x_2(t)\}\).</li>
          <li><strong>Time-Invariance:</strong> \(H\{x(t - t_0)\} = y(t - t_0)\). <em>(Slide 41 note: the graphic labels the shifted axis position \(t_0 + t_0\); read it generically as \(t_1 + t_0\) or \(0 \to t_0\).)</em></li>
        </ul>
        <p>The impulse response drops its \(t\)-dependence (\(h(t,\tau) \to h(\tau)\)), collapsing to standard convolution plus noise: <em>(restoring the watermark-clipped note on Slide 42)</em></p>
        <div class="math-block">$$y(t) = \int_{-\infty}^{\infty} h(\tau)\,x(t - \tau)\,d\tau + n(t) = (h * x)(t) + n(t)$$</div>
      `
    },
    {
      id: "mod-5-channel-estimation",
      title: "5.5 Channel Effects & Pilot-Based Channel Estimation",
      slideRefs: "Lec 5, Slides 44–47",
      content: String.raw`
        <p>Before diving into path-loss formulas, Slides 44–47 bridge abstract channel models to what a real receiver actually measures and fixes. A signal traversing the wireless channel undergoes four simultaneous effects (Slide 44): <strong>Attenuation</strong> (reduced strength), <strong>Phase-Shift</strong> (rotated phase alignment), <strong>Noise Addition</strong> (thermal/interference randomness), and <strong>Multipath Fading</strong> (delayed reflections).</p>

        <h4>Goal of Channel Estimation (Slide 45)</h4>
        <p><strong>Channel estimation</strong> predicts how much attenuation, phase-shift, and noise the channel adds at a specific frequency and time—so the receiver can <em>predict the received signal</em> (<em>Old Final 2024–2025</em>). This improves reliability, enables accurate equalization/detection, and powers modern adaptive modulation &amp; MIMO systems.</p>

        <h4>How Pilot (Reference) Signals Work (Slides 46–47)</h4>
        <p>Think of sending a known "color test card" across a distorted TV cable: by comparing the known pristine pattern against the distorted received pattern (<strong>cross-correlation</strong>), the receiver measures exactly how the channel warped amplitude and phase. In 4G/5G/Wi-Fi, these known symbols are embedded in an 8×8 time-frequency grid (Slide 46) and follow a <strong>7-step execution loop</strong>:</p>
        <ol>
          <li><strong>Insert:</strong> Transmitter inserts a predefined pilot/reference signal into the frame.</li>
          <li><strong>Known Reference:</strong> Receiver already stores the exact copy of that pilot locally.</li>
          <li><strong>Propagate:</strong> Pilot travels through the channel and suffers attenuation, phase shifts, noise, and fading.</li>
          <li><strong>Capture:</strong> Receiver captures the distorted version of the pilot signal.</li>
          <li><strong>Pilot Extraction / Detection:</strong> System locates and extracts the pilot symbols from data symbols.</li>
          <li><strong>Compare:</strong> Receiver correlates the distorted received pilot with the known reference pilot.</li>
          <li><strong>Estimate Channel:</strong> Output yields the estimated channel parameters (\(\hat{h}\)) used to equalize the real user data.</li>
        </ol>
      `
    },
    {
      id: "mod-5-friis-fspl",
      title: "5.6 Free-Space Propagation & Friis' Transmission Law",
      slideRefs: "Lec 5, Slides 48–61",
      content: String.raw`
        <p><strong>Path Loss (Signal Attenuation)</strong> is the reduction in signal power as an electromagnetic wave travels across distance \(d\). Slide 50 contrasts the two core path-loss models in this course: <strong>Friis' model</strong> (ideal free space, zero reflections) and the <strong>2-Ray model</strong> (more practical terrestrial model that includes ground reflection). <em>(Slide 3 spells it "Frii's law"; standard spelling is <strong>Friis' law</strong>, named after Harald T. Friis.)</em></p>

        <h4>Isotropic Spreading &amp; the Inverse-Square Law (Slides 51–52)</h4>
        <p>An ideal <strong>isotropic antenna</strong> radiates RF power equally in every direction across the surface of an expanding sphere of area \(4\pi d^2\). Because the same total power spreads over a sphere growing as \(d^2\), signal power density falls with the inverse square of distance:</p>
        <div class="math-block">$$\text{Signal level} = \frac{k}{d^2}$$</div>

        <h4>Friis' Law — Linear Form (Slides 53–54)</h4>
        <p>In free space with no absorbing or reflecting objects, the link chain is \(\text{PA} \to P_T \to G_T \xrightarrow{\;d\;} G_R \to P_R \to \text{LNA}\). Using \(\lambda = c / f\) (\(c = 3 \times 10^8\text{ m/s}\)):</p>
        <div class="math-block">$$P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = P_T G_T G_R \left(\frac{c}{4\pi f d}\right)^2$$</div>
        <ul>
          <li>\(P_R, P_T\): Received and transmitted powers (<strong>Watts</strong> — or matching mW units).</li>
          <li>\(G_T, G_R\): Tx and Rx antenna gains in <strong>linear scale</strong> (unit gain = \(1\)).</li>
          <li>\(\lambda\): Wavelength (m); \(f\): Carrier frequency (Hz); \(d\): Distance (m).</li>
        </ul>

        <h4>Friis' Law — Logarithmic (dB) Form &amp; Universal Constant (Slides 55–57)</h4>
        <p><em>(Slide 55 heading typo prints "Logariow Logarithmic (dB) Scale".)</em> Taking \(10\log_{10}(\cdot)\) converts multiplication into easy addition/subtraction:</p>
        <div class="math-block">$$P_R^{\text{dB}} = P_T^{\text{dB}} + G_T^{\text{dB}} + G_R^{\text{dB}} + 10\log_{10}\!\left(\frac{\lambda}{4\pi d}\right)^2$$</div>
        <div class="math-block">$$\text{Path Loss (dB)} = P_T^{\text{dB}} - P_R^{\text{dB}} = -G_T^{\text{dB}} - G_R^{\text{dB}} + 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right)$$</div>
        <p>For <strong>isotropic (unit-gain) antennas</strong>, \(G_T^{\text{dB}} = G_R^{\text{dB}} = 0\text{ dBi}\) (note: Slide 60 prints the typo <code>0 dBm</code> for antenna gain—dimensionless gain is always <strong>dB</strong> or <strong>dBi</strong>, never dBm!). Substituting \(\lambda = c/f\) and evaluating \(20\log_{10}(4\pi / c) \approx -147.55\text{ dB}\) gives the famous exam shortcut:</p>
        <div class="math-block">$$\text{FSPL (dB)} = 20\log_{10}(d) + 20\log_{10}(f) - 147.55 \qquad (d\text{ in m},\; f\text{ in Hz})$$</div>
        <div class="callout callout-high-yield"><strong>Unit Alert!</strong> Use \(-147.55\) <em>only</em> when \(d\) is in <strong>meters</strong> and \(f\) is in <strong>Hz</strong>! (Equivalently, with \(d\) in km and \(f\) in MHz, the constant is \(+32.44\text{ dB}\) — check: \(20\log_{10}(10^3) + 20\log_{10}(10^6) - 147.55 = 60 + 120 - 147.55 = +32.45\text{ dB}\).)</div>

        <div class="diagram-slot" data-diagram="friis-fspl-curve"></div>
      `
    },
    {
      id: "mod-5-two-ray",
      title: "5.7 The 2-Ray Ground Reflection Model (d⁻⁴ Decay)",
      slideRefs: "Lec 5, Slides 62–67",
      content: String.raw`
        <p>In real outdoor wireless links (cellular, vehicle-to-roadside, Wi-Fi outdoors), the wave rarely travels in empty space. The <strong>2-Ray Ground Reflection Model</strong> adds a second dominant path bouncing off the flat Earth's surface (<em>Old Final 2024–2025: "Which model includes ground reflections?" → <strong>2-ray model</strong></em>).</p>

        <div class="diagram-slot" data-diagram="two-ray-ground-model"></div>

        <h4>How the Two Rays Interfere (Slides 63–64)</h4>
        <p>The direct LoS ray and the ground-reflected ray (which also suffers a \(180^\circ\) phase reversal upon reflection at grazing angles) arrive with a path-length difference \(\Delta d\). Slide 63 highlights three interference regimes:</p>
        <ul>
          <li><strong>In Phase (Constructive):</strong> Peaks align \(\to\) power doubles (amplitude doubles, <strong>\(+6\text{ dB}\)</strong> peak).</li>
          <li><strong>\(180^\circ\) Out of Phase (Destructive):</strong> Peaks oppose troughs \(\to\) waves cancel toward zero (<strong>\(-\infty\text{ dB}\)</strong> theoretical null).</li>
          <li><strong>Different Waves (Mismatched periods):</strong> Irregular distorted composite wave with reduced useful power.</li>
        </ul>
        <p>Because \(\Delta d\) changes with distance \(d\), plotting received power vs. distance reveals a <strong>Critical Point</strong> (\(d_c \approx \dfrac{4 h_t h_r}{\lambda}\)):</p>
        <ul>
          <li><strong>Near Region (\(d &lt; d_c\)):</strong> Rapidly oscillating sawtooth power swinging between peaks (\(\text{Max} = +6\text{ dB}\)) and deep nulls (\(\text{Min} = -\infty\text{ dB}\)).</li>
          <li><strong>Far-Field Region (\(d &gt; d_c\)):</strong> Smooth, steep monotonic decay proportional to the <strong>inverse fourth power of distance</strong>: \(P_r \propto d^{-4}\) (i.e., <strong>\(-40\text{ dB/decade}\)</strong>, twice as steep as Friis' \(-20\text{ dB/decade}\)!).</li>
        </ul>

        <h4>2-Ray Far-Field Path Loss Equation (Slide 65)</h4>
        <div class="math-block">$$P_r = P_t G_t G_r \frac{h_t^2 h_r^2}{d^4}$$</div>
        <div class="math-block">$$\text{PL (dB)} = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t) - 20\log_{10}(h_r)$$</div>
        <div class="callout callout-tip"><strong>Surprising Exam Fact!</strong> Notice that carrier frequency \(f\) (and wavelength \(\lambda\)) <strong>completely cancels out</strong> in the far-field 2-ray path loss equation! Only distance \(d\), antenna gains \(G_t, G_r\), and antenna heights \(h_t, h_r\) remain. Raising an antenna doubles its height and gives \(20\log_{10}(2) = +6\text{ dB}\) of extra signal!</div>
      `
    },
    {
      id: "mod-5-sensitivity-link-budget",
      title: "5.8 Receiver Sensitivity, Maximum Range & Link Budget",
      slideRefs: "Lec 5, Slides 68–72",
      content: String.raw`
        <p><strong>Receiver Sensitivity (\(S_{\min}\))</strong> is the <strong>minimum Received Signal Strength Indicator (RSSI)</strong> required for a receiver to successfully detect and decode a signal (<em>Old Final 2024–2025</em>). If received power drops below \(S_{\min}\), the signal enters the <strong>unintelligible zone</strong> (Slide 69) and decoding fails.</p>

        <h4>3 Factors Determining Receiver Sensitivity (Slide 68)</h4>
        <ul>
          <li><strong>Noise:</strong> Higher thermal/receiver noise floor forces a higher minimum required signal.</li>
          <li><strong>Bandwidth (\(B\)):</strong> Wider bandwidth collects more thermal noise power (\(N = N_0 B\)), degrading sensitivity.</li>
          <li><strong>Modulation:</strong> Robust schemes (e.g., BPSK) decode at lower SNR than dense schemes (e.g., 64-QAM).</li>
        </ul>
        <div class="callout callout-high-yield"><strong>Lecture Benchmark (Slide 68):</strong> Typical <strong>Bluetooth</strong> chipsets have a receiver sensitivity of <strong>\(-70\text{ dBm}\) to \(-82\text{ dBm}\)</strong>. (More negative = <em>better</em>/more sensitive receiver!)</div>

        <h4>The Link Budget Inequality &amp; Fade Margin (Slides 70–72)</h4>
        <div class="math-block">$$P_t - P_L = P_r \ge S_{\min} \qquad (\text{with gains: } P_r = P_t + G_t + G_r - P_L - L_{\text{sys}})$$</div>
        <p>The gap between actual received power \(P_r\) and the threshold \(S_{\min}\) is the <strong>Fade Margin</strong> (\(M = P_r - S_{\min}\text{ dB}\))—the extra cushion protecting the link during rain, shadowing, or multipath dips. Setting \(P_r = S_{\min}\) in Friis' law solves directly for <strong>maximum free-space communication range</strong>:</p>
        <div class="math-block">$$d_{\max} = \frac{c}{4\pi f}\sqrt{\frac{P_t G_t G_r}{S_{\min}}} \qquad (\text{all powers \&amp; gains in linear scale!})$$</div>

        <div class="diagram-slot" data-diagram="link-budget-margin"></div>
      `
    },
    {
      id: "mod-5-multipath-mitigation",
      title: "5.9 Multipath Propagation Models, Effects & Mitigation Stack",
      slideRefs: "Lec 5, Slides 73–85",
      content: String.raw`
        <p>Slides 73–81 formalize the multipath problem using pulse transmission notation \(p(t)\) between a Base Station (BS) and Mobile Station (MS), progressing from ideal single-path to full mobile time-varying channels:</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Model Tier</th>
              <th>Slide</th>
              <th>Equation</th>
              <th>Physical Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Single-Path Baseline</strong></td>
              <td>75</td>
              <td>\(r(t) = h_0\,p(t - \tau_0)\)</td>
              <td>One gain \(h_0\) (medium, \(f\), gains, distance) and one delay \(\tau_0 \approx d/c\).</td>
            </tr>
            <tr>
              <td><strong>Static Multipath</strong></td>
              <td>76</td>
              <td>\(r(t) = \displaystyle\sum_{n=0}^{N} h_n\,p(t - \tau_n)\)</td>
              <td>\(N+1\) fixed paths (buildings, vehicles, trees, scatterers) each with distinct \(h_n, \tau_n\); stretches/compresses signal in time.</td>
            </tr>
            <tr>
              <td><strong>Dynamic Time-Varying</strong></td>
              <td>77</td>
              <td>\(r(t) = \displaystyle\sum_{l=0}^{L} h_l^{(t)}\,p(t - \tau_l^{(t)})\)</td>
              <td>MS mobility makes both attenuation \(h_l^{(t)}\) and delay \(\tau_l^{(t)}\) change continuously with time \(t\).</td>
            </tr>
          </tbody>
        </table>
        <div class="callout callout-trap"><strong>Slide 77 Label Typo:</strong> On the outgoing building reflection segment (Building → MS), Slide 77 accidentally prints \(h_5^{(t)} p(t - \tau_1^{(t)})\) instead of \(h_1^{(t)} p(t - \tau_1^{(t)})\); \(h_5\) already labels the Scatterer Tower path.</div>

        <h4>The 4 Key Effects of Multipath Propagation (Slides 78–81)</h4>
        <p>Driven by constructive (peaks align) and destructive (peaks oppose) interference:</p>
        <ol>
          <li><strong>Fading (Temporal):</strong> Rapid fluctuations in received strength—e.g., swinging from \(+15\text{ dB}\) peaks down to \(-18\text{ dB}\) deep fades (Slide 80).</li>
          <li><strong>Inter-Symbol Interference (ISI, Temporal):</strong> Delayed echoes of \(\text{Symbol }k-1\) spill into \(\text{Symbol }k\) and \(\text{Symbol }k+1\), confusing detection.</li>
          <li><strong>Reduced Signal Quality (Spectral):</strong> Lower SNR drives up bit error rate (BER).</li>
          <li><strong>Channel Dispersion (Spectral):</strong> Frequency-selective attenuation produces deep notches/nulls (e.g., \(-21\text{ dB}\) and \(-27\text{ dB}\) notches in \(|H(f)|\) on Slide 81), distorting wideband signals.</li>
        </ol>

        <h4>The Layered Multipath Mitigation Stack (Slides 82–84)</h4>
        <p>Modern wireless systems combine defenses across <em>four</em> architectural layers to reduce fading, minimize ISI, improve SNR, and maximize reliability &amp; capacity:</p>
        <div class="diagram-slot" data-diagram="multipath-mitigation-stack"></div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Layer</th>
              <th>Technique</th>
              <th>How It Defeats Multipath</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="3"><strong>1. Physical Layer</strong><br>(Slide 82)</td>
              <td><strong>Diversity</strong></td>
              <td>Provides multiple independent copies of the signal so deep fades rarely hit all copies at once.</td>
            </tr>
            <tr>
              <td><strong>Beamforming</strong></td>
              <td>Antenna arrays focus energy directly toward the user, suppressing scattered rays and interference.</td>
            </tr>
            <tr>
              <td><strong>OFDM</strong></td>
              <td>Splits a wideband frequency-selective channel into tightly packed overlapping orthogonal narrowband <em>flat</em> subcarriers.</td>
            </tr>
            <tr>
              <td rowspan="2"><strong>2. Signal Processing</strong><br>(Slide 82)</td>
              <td><strong>Equalizer / Rake Receiver</strong></td>
              <td>Equalizer inverts channel distortion/ISI; a <strong>Rake receiver</strong> aligns delayed paths (\(T_0 \dots T_L\)), weights them (\(W_0 \dots W_L\)), and sums them (\(\Sigma\)) constructively.</td>
            </tr>
            <tr>
              <td><strong>Channel Estimation &amp; ECC</strong></td>
              <td>Pilot symbols map the channel response; error-correction coding repairs residual bit errors.</td>
            </tr>
            <tr>
              <td rowspan="2"><strong>3. System-Level</strong><br>(Slide 83)</td>
              <td><strong>FHSS &amp; DSSS</strong></td>
              <td>FHSS hops carriers across \(f_1, f_2, f_3, f_4\) to escape notches; DSSS spreads bits into chips for interference immunity. <em>(Slide 83 draws 7 bits → 9 chips schematically.)</em></td>
            </tr>
            <tr>
              <td><strong>Adaptive Modulation &amp; Coding (AMC)</strong></td>
              <td>Dynamically shifts rate based on channel quality: <em>poor channel → lower rate / stronger code</em>; <em>good channel → higher rate / weaker code</em>.</td>
            </tr>
            <tr>
              <td rowspan="3"><strong>4. Advanced Tech</strong><br>(Slide 83)</td>
              <td><strong>Massive MIMO</strong></td>
              <td>Large 2D antenna arrays (e.g., \(3\times 6\)+) steer many simultaneous razor-sharp beams.</td>
            </tr>
            <tr>
              <td><strong>Millimeter-Wave (mmWave)</strong></td>
              <td>High frequencies offer huge bandwidth and tight directional dish/array links with low interference.</td>
            </tr>
            <tr>
              <td><strong>Machine Learning (ML)</strong></td>
              <td>Neural networks predict changing channel state and select optimal transmission parameters automatically.</td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  formulas: [
    {
      name: "AWGN Received Signal Model",
      latex: String.raw`r(t) = \alpha s(t) + n(t), \quad n(t) \sim \mathcal{N}(0, \sigma^2)`,
      variables: [
        { symbol: "s(t)", desc: "Transmitted signal", unit: "V" },
        { symbol: String.raw`\alpha`, desc: "Channel gain or attenuation factor", unit: "linear" },
        { symbol: "n(t)", desc: "Zero-mean Gaussian noise process", unit: "V" },
        { symbol: String.raw`\sigma^2`, desc: "Noise power (variance)", unit: "W" }
      ],
      notes: "Isolates noise only; ignores fading and interference. 'White' = flat PSD across all frequencies."
    },
    {
      name: "Shannon–Hartley Channel Capacity (CORRECTED Slide 28)",
      latex: String.raw`C = B\log_2\!\left(1 + \frac{P}{N_0 B}\right) = B\log_2(1 + \text{SNR})`,
      variables: [
        { symbol: "C", desc: "Maximum error-free data rate", unit: "bits/s" },
        { symbol: "B", desc: "Channel bandwidth", unit: "Hz" },
        { symbol: "P", desc: "Received signal power", unit: "W" },
        { symbol: "N_0", desc: "Noise power spectral density", unit: "W/Hz" },
        { symbol: String.raw`\text{SNR}`, desc: "Signal-to-Noise Ratio (LINEAR, not dB!)", unit: "ratio" }
      ],
      notes: "Slide 28 erroneously prints N0·B·SNR in the denominator. Always omit the redundant SNR factor!"
    },
    {
      name: "Continuous-Time LTV / LTI Channel Model",
      latex: String.raw`y(t) = \int_{-\infty}^{\infty} h(t,\tau)\,x(t-\tau)\,d\tau + n(t) \xrightarrow{\text{LTI}} \int_{-\infty}^{\infty} h(\tau)\,x(t-\tau)\,d\tau + n(t)`,
      variables: [
        { symbol: String.raw`h(t,\tau)`, desc: "Time-varying impulse response at time t, delay τ", unit: "—" },
        { symbol: String.raw`h(\tau)`, desc: "Time-invariant impulse response (valid over short burst < Tc)", unit: "—" }
      ],
      notes: "Convolution form y(t) = (h * x)(t) + n(t) applies when burst duration is shorter than coherence time."
    },
    {
      name: "Discrete-Time Tapped Delay Line (FIR)",
      latex: String.raw`y[n] = \sum_{l=0}^{L-1} h_l[n]\,x[n-l] + w[n]`,
      variables: [
        { symbol: "L", desc: "Number of multipath taps", unit: "taps" },
        { symbol: "h_l[n]", desc: "Complex gain of tap l at sample n", unit: "—" },
        { symbol: "w[n]", desc: "Additive discrete-time noise", unit: "—" }
      ],
      notes: "Canonical cascaded z⁻¹ tapped-delay-line structure (Lec 5, Slide 37)."
    },
    {
      name: "Friis' Free-Space Transmission Equation",
      latex: String.raw`P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = P_T G_T G_R \left(\frac{c}{4\pi f d}\right)^2`,
      latexDb: String.raw`P_R^{\text{dB}} = P_T^{\text{dB}} + G_T^{\text{dB}} + G_R^{\text{dB}} + 10\log_{10}\!\left(\frac{\lambda}{4\pi d}\right)^2`,
      variables: [
        { symbol: "P_T, P_R", desc: "Transmit and receive power", unit: "W (or dBm)" },
        { symbol: "G_T, G_R", desc: "Tx and Rx antenna gains", unit: "linear (or dBi)" },
        { symbol: String.raw`\lambda`, desc: "Wavelength = c / f", unit: "m" },
        { symbol: "d", desc: "Tx–Rx separation distance", unit: "m" }
      ],
      notes: "Assumes free space (no reflections/absorption) and far-field conditions. Decay follows d⁻² (−20 dB/decade)."
    },
    {
      name: "Free-Space Path Loss (FSPL, Isotropic Gains = 0 dBi)",
      latex: String.raw`\text{FSPL (dB)} = 20\log_{10}\!\left(\frac{4\pi f d}{c}\right) = 20\log_{10}(d_{\text{m}}) + 20\log_{10}(f_{\text{Hz}}) - 147.55`,
      variables: [
        { symbol: String.raw`d_{\text{m}}`, desc: "Distance in meters", unit: "m" },
        { symbol: String.raw`f_{\text{Hz}}`, desc: "Frequency in Hertz", unit: "Hz" }
      ],
      notes: "Derived using c = 3×10⁸ m/s: 20·log₁₀(4π / c) ≈ −147.55 dB. (In km & MHz, constant is +32.44 dB.)"
    },
    {
      name: "2-Ray Ground Reflection Path Loss (Far-Field)",
      latex: String.raw`\text{PL (dB)} = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t) - 20\log_{10}(h_r)`,
      variables: [
        { symbol: "d", desc: "Horizontal distance (d > 4·ht·hr / λ)", unit: "m" },
        { symbol: "h_t, h_r", desc: "Transmitter and receiver antenna heights", unit: "m" },
        { symbol: "G_t, G_r", desc: "Linear antenna gains", unit: "linear" }
      ],
      notes: "Decay follows d⁻⁴ (−40 dB/decade). Carrier frequency f cancels out completely in far field!"
    },
    {
      name: "Maximum Free-Space Range & Link Budget",
      latex: String.raw`P_t - P_L = P_r \ge S_{\min}, \qquad d_{\max} = \frac{c}{4\pi f}\sqrt{\frac{P_t G_t G_r}{S_{\min}}}`,
      variables: [
        { symbol: String.raw`S_{\min}`, desc: "Receiver sensitivity (min decodable RSSI)", unit: "W (linear) / dBm" },
        { symbol: String.raw`d_{\max}`, desc: "Maximum free-space link distance", unit: "m" }
      ],
      notes: "Convert dBm to mW via P(mW) = 10^(P(dBm)/10) before plugging into the square root!"
    }
  ],
  workedExamples: [
    {
      id: "we-5-1",
      title: "Friis' Law — Linear Scale Calculation (900 MHz)",
      source: "[Lec 5, Slides 58–59 — Example 2]",
      problem: String.raw`If \(50\text{ W}\) power is applied at a \(900\text{ MHz}\) transmitter, find the received power at a distance of \(100\text{ m}\). Assume free-space path loss with unit antenna gains (\(G_T = G_R = 1\)).`,
      steps: [
        String.raw`<strong>Extract parameters:</strong> \(P_T = 50\text{ W}\), \(f = 900 \times 10^6\text{ Hz}\), \(d = 100\text{ m}\), \(G_T = G_R = 1\), \(c = 3 \times 10^8\text{ m/s}\).`,
        String.raw`<strong>Substitute into linear Friis' equation:</strong> $$P_R = P_T G_T G_R \left(\frac{c}{4\pi f d}\right)^2 = 50 \left(\frac{3 \times 10^8}{4\pi \times 9 \times 10^8 \times 100}\right)^2$$`,
        String.raw`<strong>Simplify fraction:</strong> \(\dfrac{3 \times 10^8}{4\pi \times 9 \times 10^{10}} = \dfrac{1}{1200\pi} \approx 2.6526 \times 10^{-4}\).`,
        String.raw`<strong>Square &amp; multiply:</strong> \(P_R = 50 \times (2.6526 \times 10^{-4})^2 = 50 \times 7.0362 \times 10^{-8} \approx 3.518 \times 10^{-6}\text{ W} \approx 3.52\;\mu\text{W}\).`
      ],
      answer: String.raw`\(P_R \approx 3.5\;\mu\text{W}\) (exact \(3.518\;\mu\text{W}\), or \(-24.54\text{ dBm}\)).`
    },
    {
      id: "we-5-2",
      title: "Friis' Law — dBm Scale (2.4 GHz Wi-Fi Router)",
      source: "[Lec 5, Slides 60–61 — Example 3]",
      problem: String.raw`What is the received power in \(\text{dBm}\) at \(10\text{ m}\) from a \(2.4\text{ GHz}\) Wi-Fi router transmitting with \(100\text{ mW}\) of power? Assume free-space path loss with unit antenna gains.`,
      steps: [
        String.raw`<strong>Convert Tx power to dBm:</strong> \(P_T = 10\log_{10}(100\text{ mW}) = 20\text{ dBm}\). Unit antenna gains give \(G_T^{\text{dB}} = G_R^{\text{dB}} = 0\text{ dBi}\) (note Slide 60 typo: written as <code>0 dBm</code>).`,
        String.raw`<strong>Compute FSPL in dB:</strong> $$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi \times 2.4 \times 10^9 \times 10}{3 \times 10^8}\right) = 20\log_{10}(1005.31) \approx 60.05\text{ dB} \approx 60\text{ dB}$$`,
        String.raw`<strong>Shortcut cross-check:</strong> \(20\log_{10}(10) + 20\log_{10}(2.4\times 10^9) - 147.55 = 20 + 187.60 - 147.55 = 60.05\text{ dB}\). ✓`,
        String.raw`<strong>Subtract path loss:</strong> \(P_R = P_T - \text{FSPL} = 20 - 60 = -40\text{ dBm}\) (exact \(-40.05\text{ dBm}\)).`
      ],
      answer: String.raw`\(P_R = -40\text{ dBm}\) (exact \(-40.05\text{ dBm}\)).`
    },
    {
      id: "we-5-3",
      title: "Final Exam Q2.1 — Friis Free-Space Received Power",
      source: "[Old Final 2025–2026 Q2.1 — 6 Marks]",
      problem: String.raw`A transmitter sends a signal with transmit power \(P_T = 10\text{ W}\) using unit-gain antennas. The carrier frequency is \(2\text{ GHz}\), and the distance between transmitter and receiver is \(200\text{ m}\). Using Friis' free-space propagation model, compute the received power \(P_R\).`,
      steps: [
        String.raw`<strong>Step 1 — Wavelength:</strong> $$\lambda = \frac{c}{f} = \frac{3 \times 10^8}{2 \times 10^9} = 0.15\text{ m}$$`,
        String.raw`<strong>Step 2 — Plug into Friis' equation (\(G_T = G_R = 1\)):</strong> $$P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = 10 \times 1 \times 1 \times \left(\frac{0.15}{4\pi \times 200}\right)^2$$`,
        String.raw`<strong>Step 3 — Evaluate inner ratio:</strong> \(4\pi d = 800\pi \approx 2513.274\text{ m}\), so \(\dfrac{0.15}{2513.274} = 5.9683 \times 10^{-5}\).`,
        String.raw`<strong>Step 4 — Square &amp; multiply:</strong> $$P_R = 10 \times (5.9683 \times 10^{-5})^2 = 10 \times 3.5621 \times 10^{-9} = 3.562 \times 10^{-8}\text{ W}$$`,
        String.raw`<strong>Bonus dB verification:</strong> \(P_T = 40\text{ dBm}\); \(\text{FSPL} = 20\log_{10}(200) + 20\log_{10}(2\times 10^9) - 147.55 = 46.02 + 186.02 - 147.55 = 84.49\text{ dB}\); \(P_R = 40 - 84.49 = -44.49\text{ dBm} = -74.49\text{ dBW}\). ✓`
      ],
      answer: String.raw`\(P_R = 3.562 \times 10^{-8}\text{ W} = 35.62\text{ nW} \approx -74.48\text{ dBW} \approx -44.48\text{ dBm}\).`
    },
    {
      id: "we-5-4",
      title: "2-Ray Ground Reflection Path Loss (Smartphone at 500 m)",
      source: "[Lec 5, Slides 66–67]",
      problem: String.raw`A \(2\text{ m}\) tall user holds a smartphone at half of his height (\(h_r = 1\text{ m}\)), standing \(500\text{ m}\) from a \(10\text{ m}\)-high base station transmitting a \(1.8\text{ GHz}\) signal at \(30\text{ dBm}\). What is the received power? Assume unit-gain antennas.`,
      steps: [
        String.raw`<strong>Check far-field condition:</strong> \(\lambda = \dfrac{3\times 10^8}{1.8\times 10^9} = 0.1667\text{ m}\). Critical distance \(d_c \approx \dfrac{4 h_t h_r}{\lambda} = \dfrac{4(10)(1)}{0.1667} = 240\text{ m}\). Since \(500\text{ m} &gt; 240\text{ m}\), the 2-ray far-field formula applies!`,
        String.raw`<strong>Apply 2-Ray PL formula (\(G_t = G_r = 1 \Rightarrow 0\text{ dB}\)):</strong> $$\text{PL (dB)} = 40\log_{10}(500) - 0 - 0 - 20\log_{10}(10) - 20\log_{10}(1)$$`,
        String.raw`<strong>Simplify logs:</strong> \(\log_{10}(500) \approx 2.6990\) (Slide 67 rounds to \(2.7\)), \(\log_{10}(10)=1\), \(\log_{10}(1)=0\).<br>Slide calculation: \(\text{PL} = 40(2.7) - 20(1) = 108 - 20 = 88\text{ dB}\) (exact: \(87.96\text{ dB}\)).`,
        String.raw`<strong>Find received power:</strong> \(P_r = P_t - \text{PL} = 30 - 88 = -58\text{ dBm}\) (exact: \(-57.96\text{ dBm}\)).`
      ],
      answer: String.raw`\(P_r = -58\text{ dBm}\) (exact \(-57.96\text{ dBm}\)). Note that \(f = 1.8\text{ GHz}\) was only needed to verify \(d &gt; d_c\)!`
    },
    {
      id: "we-5-5",
      title: "Maximum Bluetooth Communication Range",
      source: "[Lec 5, Slides 70–71]",
      problem: String.raw`A Bluetooth chipset has a receiver sensitivity of \(-80\text{ dBm}\). The transmitter outputs \(1\text{ mW}\) at \(2.4\text{ GHz}\). Assume free-space path loss and unit antenna gains. Find the maximum communication range \(d_{\max}\).`,
      steps: [
        String.raw`<strong>Convert sensitivity to linear power (matching \(P_t\) units):</strong> \(S_{\min} = -80\text{ dBm} = 10^{-80/10}\text{ mW} = 10^{-8}\text{ mW}\). Transmit power \(P_t = 1\text{ mW}\), \(G_t = G_r = 1\).`,
        String.raw`<strong>Invert Friis' law for \(d\):</strong> $$d_{\max} = \frac{c}{4\pi f}\sqrt{\frac{P_t G_t G_r}{S_{\min}}}$$`,
        String.raw`<strong>Substitute numbers:</strong> $$d_{\max} = \frac{3 \times 10^8}{4\pi \times 2.4 \times 10^9}\sqrt{\frac{1}{10^{-8}}} = \frac{1}{32\pi} \times 10^4 = \frac{10000}{100.531} \approx 99.47\text{ m}$$`
      ],
      answer: String.raw`\(d_{\max} \approx 99.5\text{ m}\) (exact \(99.47\text{ m}\)) in ideal free space.`
    },
    {
      id: "we-5-6",
      title: "Link Budget Fade Margin & Corrected Shannon Capacity",
      source: "[Synthesis Practice — Lec 5, Slides 28 & 72]",
      problem: String.raw`A directional wireless link transmits \(P_t = 20\text{ dBm}\) through Tx antenna gain \(G_t = 12\text{ dBi}\), cable loss \(L_{\text{cable}} = 2\text{ dB}\), free-space path loss \(\text{FSPL} = 92\text{ dB}\), and Rx antenna gain \(G_r = 2\text{ dBi}\). (a) If receiver sensitivity is \(S_{\min} = -82\text{ dBm}\), find \(P_r\) and the fade margin. (b) In a \(B = 20\text{ MHz}\) channel with \(\text{SNR} = 20\text{ dB}\), compute the true Shannon capacity (and contrast with Slide 28's buggy formula).`,
      steps: [
        String.raw`<strong>(a) Received power:</strong> \(P_r = P_t + G_t + G_r - L_{\text{cable}} - \text{FSPL} = 20 + 12 + 2 - 2 - 92 = -60\text{ dBm}\).`,
        String.raw`<strong>Fade margin:</strong> \(M = P_r - S_{\min} = -60 - (-82) = +22\text{ dB}\) (link is viable with \(22\text{ dB}\) cushion!).`,
        String.raw`<strong>(b) Convert SNR to linear:</strong> \(\text{SNR}_{\text{lin}} = 10^{20/10} = 100\) (never plug \(20\) into \(\log_2\)!).`,
        String.raw`<strong>True Shannon–Hartley capacity:</strong> $$C = 20\times 10^6 \log_2(1 + 100) = 20\text{ MHz} \times 6.6582 \approx 133.16\text{ Mbps}$$`,
        String.raw`<strong>Why Slide 28 fails:</strong> Putting \(N_0 B \cdot \text{SNR}\) in the denominator collapses \(\frac{P}{N_0 B \cdot \text{SNR}} = 1\), giving a nonsense answer of \(20\log_2(2) = 20\text{ Mbps}\) regardless of SNR!`
      ],
      answer: String.raw`(a) \(P_r = -60\text{ dBm}\), Fade Margin \(= 22\text{ dB}\); (b) \(C \approx 133.16\text{ Mbps}\).`
    }
  ],
  comparisons: [
    {
      title: "The 7 Sources of Noise — Diagnostic Matrix (Lec 5, Slide 20)",
      headers: ["Noise Type", "Primary Cause", "Distribution / Key Characteristic", "Primary Mitigation"],
      rows: [
        ["Thermal (Johnson–Nyquist)", "Random motion of electrons in conductors (even with no signal)", "Gaussian — main basis of AWGN model", "Filtering, cooling, narrow BW"],
        ["Shot", "Random movement of charge carriers in semiconductors (diodes/transistors)", "Poisson distribution (Gaussian at high rate)", "Low-noise device design (LNA)"],
        ["Atmospheric (Natural)", "Lightning, storms, and solar activity", "Impacts radio & shortwave; worsens in bad weather", "Error coding, band selection"],
        ["Man-Made (Industrial)", "Motors, vehicles, high-voltage power lines", "Heavy in urban areas; hits radio & mobile", "Shielding, filtering, power control"],
        ["Intermodulation", "Signals mixing in nonlinear devices (e.g., amplifier)", "Creates new spurious freqs: 2f₁−f₂, 2f₂−f₁, f₁+f₂", "Linear amplifiers, back-off, BPF"],
        ["Crosstalk", "Improper shielding or coupling between lines/antennas", "Signal leakage from one channel into another", "Shielding, twisted-pair, spacing"],
        ["Impulse", "Switching circuits, electrical discharges, faulty gear", "Short, high-amplitude bursts causing digital bit errors", "Interleaving + ECC, spike clippers"]
      ]
    },
    {
      title: "Channel Models: AWGN vs. LTI vs. LTV (Continuous & Discrete)",
      headers: ["Feature", "AWGN", "LTI Filter Channel", "LTV Filter Channel"],
      rows: [
        ["Core Equation", "r(t) = αs(t) + n(t)", "y(t) = ∫h(τ)x(t−τ)dτ + n(t)", "y(t) = ∫h(t,τ)x(t−τ)dτ + n(t)"],
        ["Discrete Form", "r[n] = αs[n] + w[n]", "y[n] = Σ h_l x[n−l] + w[n]", "y[n] = Σ h_l[n] x[n−l] + w[n]"],
        ["Captures Noise?", "Yes (Gaussian, white)", "Yes", "Yes"],
        ["Captures Multipath?", "No", "Yes (fixed delays/gains)", "Yes (time-varying delays/gains)"],
        ["Captures Mobility / Time Variation?", "No", "No (valid only inside short burst < Tc)", "Yes (full dynamic reality)"],
        ["Estimation Effort", "Trivial (just SNR / σ²)", "Moderate (single pilot estimate)", "Hard (estimate → track → equalize)"]
      ]
    },
    {
      title: "Friis' Free-Space Model vs. 2-Ray Ground Reflection Model",
      headers: ["Property", "Friis' Free-Space Model", "2-Ray Ground Reflection Model"],
      rows: [
        ["Paths Considered", "1 direct LoS path only (no reflections)", "2 paths: direct LoS + ground-reflected ray"],
        ["Best Environment", "Open space, satellite, short clear LoS", "Practical flat terrestrial / outdoor links"],
        ["Power Decay Law", "P_r ∝ d⁻² (−20 dB/decade)", "Oscillates for d < d_c; P_r ∝ d⁻⁴ (−40 dB/decade) far field"],
        ["Frequency Dependence", "Yes — higher f gives higher FSPL (20 log₁₀ f)", "No — f cancels out in far-field PL formula!"],
        ["Antenna Height Dependence", "None (only separation d)", "Strong — −20 log₁₀(h_t) − 20 log₁₀(h_r) (+6 dB per doubling)"],
        ["Key dB Equation", "20 log₁₀(d) + 20 log₁₀(f) − 147.55 (d in m, f in Hz)", "40 log₁₀(d) − 10 log₁₀(G_t G_r) − 20 log₁₀(h_t h_r)"]
      ]
    }
  ],
  examTraps: [
    {
      title: "Slide 28 Shannon Formula Trap",
      detail: String.raw`Slide 28 prints \(C = B\log_2\!\left(1 + \frac{P}{N_0 B \cdot \text{SNR}}\right)\). That \(\cdot\,\text{SNR}\) in the denominator is a serious typo! Always use \(C = B\log_2\!\left(1 + \frac{P}{N_0 B}\right) = B\log_2(1 + \text{SNR})\), with \(\text{SNR}\) converted from dB to <strong>linear</strong> first.`
    },
    {
      title: "Units Mismatch in Friis Constant (−147.55 vs +32.44)",
      detail: String.raw`Use \(-147.55\) strictly when \(d\) is in <strong>meters</strong> and \(f\) is in <strong>Hz</strong>. If you plug in km and MHz with \(-147.55\), you will be off by \(180\text{ dB}\)! With km and MHz, use \(+32.44\text{ dB}\).`
    },
    {
      title: "Antenna Gain Is dBi / dB, NOT dBm (Slide 60 Typo)",
      detail: String.raw`Power is measured in \(\text{W}\), \(\text{mW}\), \(\text{dBW}\), or \(\text{dBm}\). Dimensionless antenna gain is linear (e.g., \(1\)) or logarithmic in \(\text{dB}/\text{dBi}\) (e.g., \(0\text{ dBi}\)). Slide 60 accidentally wrote <code>0 dBm</code> for unit antenna gain.`
    },
    {
      title: "2-Ray Distance Decay & Frequency Independence",
      detail: String.raw`In the 2-ray far-field formula, \(P_r\) falls as <strong>\(d^{-4}\)</strong> (\(-40\text{ dB/decade}\)) and <strong>does NOT depend on carrier frequency \(f\)</strong>! Students often waste time trying to insert \(f = 1.8\text{ GHz}\) into the PL formula (it is only for checking \(d &gt; d_c = 4h_th_r/\lambda\)).`
    },
    {
      title: "More Negative Sensitivity = BETTER Receiver",
      detail: String.raw`A receiver with \(-82\text{ dBm}\) sensitivity is <strong>\(12\text{ dB}\) more sensitive</strong> (and achieves ~\(4\times\) longer free-space range!) than one with \(-70\text{ dBm}\) sensitivity. Never treat \(-70 &gt; -82\) as "better sensitivity."`
    },
    {
      title: "Other Minor Slide Deck Quirks to Watch",
      detail: String.raw`<strong>Slide 3:</strong> "Frii's law" (proper: Friis' law). <strong>Slide 38:</strong> parallel \(z^{-1}\) graphic is wrong—use Slide 37's cascaded tapped delay line. <strong>Slide 41:</strong> shifted axis reads \(t_0+t_0\) instead of \(t_1+t_0\). <strong>Slide 55:</strong> title says "Logariow Logarithmic." <strong>Slide 67:</strong> \(\log_{10}(500)\approx 2.699\) rounded to \(2.7\). <strong>Slide 77:</strong> outgoing upper path says \(h_5^{(t)}\) instead of \(h_1^{(t)}\).`
    }
  ],
  keyTakeaways: [
    String.raw`<strong>Channel basics:</strong> Medium from sender to receiver; unguided (wireless) vs guided (wired: coax, twisted-pair, fiber); logical sharing via FDM, TDM, CDM.`,
    String.raw`<strong>7 Noise sources:</strong> Thermal (Gaussian/AWGN), Shot (Poisson/semiconductors), Atmospheric (lightning/solar), Man-Made (urban/motors), Intermodulation (nonlinear mixing: \(2f_1-f_2, 2f_2-f_1, f_1+f_2\)), Crosstalk (leakage/shielding), Impulse (spikes → digital bit errors).`,
    String.raw`<strong>AWGN &amp; Shannon:</strong> \(r(t) = \alpha s(t) + n(t)\), zero-mean Gaussian with flat ("white") PSD; true capacity is \(C = B\log_2(1 + \text{SNR}_{\text{lin}})\) (ignore Slide 28 typo!).`,
    String.raw`<strong>Multipath &amp; TDL:</strong> Real channels are LTV (\(h(t,\tau)\)), modeled digitally as an \(L\)-tap FIR filter \(y[n] = \sum_{l=0}^{L-1} h_l[n]x[n-l]+w[n]\). Sending short bursts shorter than coherence time lets engineers treat the channel as LTI and estimate it via known <strong>pilot signals</strong>.`,
    String.raw`<strong>Path loss duo:</strong> Friis' free-space model falls as \(d^{-2}\) (\(\text{FSPL}=20\log_{10}d_{\text{m}}+20\log_{10}f_{\text{Hz}}-147.55\)); 2-ray ground reflection falls as \(d^{-4}\) (\(\text{PL}=40\log_{10}d - 10\log_{10}(G_t G_r) - 20\log_{10}(h_t h_r)\), independent of \(f\)).`,
    String.raw`<strong>Link budget:</strong> Reliable decoding requires \(P_r = P_t + G_t + G_r - P_L \ge S_{\min}\). Bluetooth benchmark: \(-70\) to \(-82\text{ dBm}\).`,
    String.raw`<strong>Mitigation stack:</strong> Combine Physical Layer (Diversity, Beamforming, OFDM), Signal Processing (Equalizer/Rake, Pilots/ECC), System-Level (FHSS/DSSS, AMC), and Advanced Tech (Massive MIMO, mmWave, ML) to defeat fading, ISI, low SNR, and dispersion.`
  ]
});
