// Module 4: EM Propagation & Antenna Fundamentals
// Covers WN-Lecture-4.pdf (Slides 1–56)

window.CSD441_DATA.modules.push({
  id: "mod-4",
  number: 4,
  title: "EM Propagation & Antenna Fundamentals",
  subtitle: "Electromagnetic waves, propagation modes, wavelength scaling, radiation patterns, gain, efficiency & polarization",
  sourceLectures: ["WN-Lecture-4.pdf"],
  cloTags: ["CLO1", "CLO2"],
  examWeight: "Very High",
  estimatedMinutes: 50,

  eli5: String.raw`
    <p>Imagine throwing a stone into a pond—and then learning how to turn that ripple into a focused laser beam:</p>
    <ul>
      <li><strong>EM Waves</strong> are self-sustaining ripples of electric and magnetic fields oscillating at right angles to each other and racing forward at the speed of light (\(c = 3\times 10^8\text{ m/s}\)).</li>
      <li><strong>Propagation Modes</strong> describe the three highways radio waves take: hugging the curved ground (<em>Ground Wave</em>, low freq), bouncing off the sky's mirror/ionosphere (<em>Sky Wave</em>, HF 3–30 MHz), or shooting straight like a flashlight beam (<em>Line-of-Sight</em>, &gt;30 MHz).</li>
      <li><strong>An Antenna</strong> is the bridge (transducer) between electrons trapped in a wire and waves flying freely through space—and its length must match a fraction of the wavelength (\(\lambda/2\) or \(\lambda/4\)).</li>
      <li><strong>Radiation Pattern &amp; Gain</strong> show <em>where</em> the energy goes. A megaphone (<em>directional antenna</em>) doesn't magically invent extra loudness—it simply squeezes the same power into one tighter beam instead of spraying it everywhere!</li>
      <li><strong>Efficiency &amp; Polarization</strong> measure how much power escapes as radio waves vs. heating up the metal, and whether the electric wave shakes vertically, horizontally, or in a spiral.</li>
    </ul>
  `,

  sections: [
    {
      id: "mod-4-em-waves",
      title: "4.1 Electromagnetic Waves, Near Field vs. Far Field",
      slideRefs: "Lec 4, Slides 4–5",
      content: String.raw`
        <p><strong>Electromagnetic (EM) waves</strong> are coupled oscillations of <strong>electric (\(\mathbf{E}\))</strong> and <strong>magnetic (\(\mathbf{H}\))</strong> fields that carry energy and information through space without needing a physical medium.</p>

        <h4>Four Fundamental Properties (Slide 4)</h4>
        <ul>
          <li><strong>Mutual Generation:</strong> A changing electric field creates a magnetic field, and a changing magnetic field creates an electric field—allowing the wave to self-propagate.</li>
          <li><strong>Orthogonal Geometry:</strong> \(\mathbf{E}\) and \(\mathbf{H}\) are mutually perpendicular (\(\mathbf{E} \perp \mathbf{H}\)) and oscillate in phase.</li>
          <li><strong>Transverse Direction:</strong> Both \(\mathbf{E}\) and \(\mathbf{H}\) are perpendicular to the direction of wave propagation (e.g., if \(\mathbf{E}\) is along \(y\) and \(\mathbf{H}\) is along \(z\), propagation is along \(x\)).</li>
          <li><strong>Speed in Vacuum:</strong> \(c \approx 3 \times 10^8\text{ m/s}\).</li>
        </ul>

        <h4>Three Stages from Source to Receiver (Slide 5)</h4>
        <ol>
          <li><strong>The Source:</strong> Accelerating charges inside an antenna produce time-varying currents that launch EM waves into space.</li>
          <li><strong>Near Field:</strong> Immediately surrounding the antenna, reactive and radiative fields mix into a complex, rapidly changing curved pattern.</li>
          <li><strong>Far Field:</strong> Far from the antenna (\(d \gg \lambda\)), expanding spherical wavefronts flatten locally and behave like simple <strong>plane waves</strong>—this is the standard assumption in wireless link analysis!</li>
        </ol>

        <div class="diagram-slot" data-diagram="em-wave-eh-fields"></div>
      `
    },
    {
      id: "mod-4-quantum",
      title: "4.2 Classical vs. Quantum View & The Signal Strength Myth",
      slideRefs: "Lec 4, Slides 6–12",
      content: String.raw`
        <p>Physics offers two complementary views of EM radiation: wireless engineers model continuous waves (<strong>classical view</strong>), while particle physics models discrete energy packets called <strong>photons</strong> (<strong>quantum view</strong>).</p>

        <div class="math-block">$$E_{\text{photon}} = h f, \qquad P = N h f$$</div>
        <ul>
          <li>\(P\) = total transmitted power (W)</li>
          <li>\(N\) = number of photons emitted per second (\(\text{s}^{-1}\))</li>
          <li>\(h\) = Planck's constant (\(\approx 6.626 \times 10^{-34}\text{ J}\cdot\text{s}\))</li>
          <li>\(f\) = wave frequency (Hz)</li>
        </ul>

        <div class="callout callout-high-yield">
          <strong>Busting the Signal Strength Myth (Slides 8–11):</strong><br>
          <em>Myth:</em> "Higher frequency \(\implies\) higher photon energy (\(hf\)) \(\implies\) stronger total signal power (\(P\))."<br>
          <em>Reality:</em> <strong>Total power depends on BOTH \(hf\) AND photon rate \(N\)!</strong> At the same total power \(P = 1\text{ W}\), a <strong>\(1\text{ GHz}\)</strong> transmitter sends <strong>\(10\times\) more photons per second</strong> than a <strong>\(10\text{ GHz}\)</strong> transmitter (\(N_A = 10 N_B\))! Think of carrying the same volume of water using <em>many small cups</em> (low \(f\)) vs. <em>fewer large jugs</em> (high \(f\)).
        </div>

        <h4>Summary of Relative Wireless Trends (Slide 12)</h4>
        <table class="data-table">
          <thead>
            <tr><th>Technology</th><th>Relative Frequency</th><th>Relative Photon Energy</th><th>General Propagation Behavior</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>AM Radio</strong></td><td>Low</td><td>Low</td><td>Longest range, best obstacle penetration, lower data capacity.</td></tr>
            <tr><td><strong>FM Radio</strong></td><td>Medium</td><td>Medium</td><td>Moderate range, terrain-sensitive, higher audio quality.</td></tr>
            <tr><td><strong>Wi-Fi (2.4 &amp; 5 GHz)</strong></td><td>Medium / High</td><td>Medium / High</td><td>2.4 GHz: better wall penetration. 5 GHz: shorter range, higher capacity.</td></tr>
            <tr><td><strong>Cellular / Satellite</strong></td><td>Varies</td><td>Varies</td><td>Lower bands = wider coverage. Higher bands = more bandwidth/capacity.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: "mod-4-propagation",
      title: "4.3 EM Wave Propagation Modes: Ground, Sky & Line-of-Sight",
      slideRefs: "Lec 4, Slides 13–18",
      content: String.raw`
        <p>Depending on frequency, radio waves travel from transmitter to receiver via three distinct propagation modes:</p>

        <h4>1. Ground Wave Propagation (Slide 14)</h4>
        <ul>
          <li>Travels closely along the Earth's surface and bends around the planet's curvature via <strong>diffraction</strong>.</li>
          <li><em>Key Advantage:</em> Reaches beyond the visual horizon and wraps around some terrain obstacles. Typical at low frequencies (&lt; 2 MHz, e.g., AM radio).</li>
        </ul>

        <h4>2. Sky Wave Propagation (Slides 15–16)</h4>
        <ul>
          <li>Waves launched upward into the sky are bent back to Earth by the <strong>ionosphere</strong> through <strong>ionospheric refraction</strong> (often loosely called reflection). Multiple Earth–ionosphere bounces ("multi-hop") achieve global reach!</li>
          <li><strong>Frequency Band:</strong> Best in the <strong>HF band (3 to 30 MHz)</strong>.</li>
          <li><strong>Uses:</strong> Shortwave radio, international broadcasting, military HF communications.</li>
          <li><strong>Environmental Variables Affecting the Ionosphere:</strong> (1) <strong>Time of day</strong>, (2) <strong>Season</strong>, and (3) <strong>Solar activity</strong>.</li>
        </ul>

        <h4>3. Line-of-Sight (LOS) Propagation (Slides 17–18)</h4>
        <ul>
          <li>Signals travel essentially in <strong>straight lines</strong> and require a clear direct path between Tx and Rx antennas.</li>
          <li><strong>Frequency Band:</strong> Dominant above <strong>30 MHz</strong> (VHF, UHF, and microwave bands).</li>
          <li><strong>Key Limitations:</strong> <strong>Earth curvature</strong> caps terrestrial LOS distance; <strong>physical obstacles</strong> (buildings, hills, walls) block/weaken waves; <strong>atmospheric factors</strong> (rain, humidity, temperature) degrade links.</li>
          <li><strong>Uses:</strong> TV broadcasting, mobile cellular networks, satellite links, radar, and microwave backhaul.</li>
        </ul>

        <div class="diagram-slot" data-diagram="propagation-modes"></div>
      `
    },
    {
      id: "mod-4-fundamentals",
      title: "4.4 Antenna Fundamentals: Transducer, Reciprocity & Dipole Evolution",
      slideRefs: "Lec 4, Slides 19–24",
      content: String.raw`
        <h4>What Is an Antenna? (Slide 20)</h4>
        <p>An antenna is a <strong>metallic transducer</strong> serving as the interface between a <em>guided electrical RF signal</em> (on a transmission line/coax) and a <em>radiated electromagnetic wave</em> propagating through free space (and vice versa on reception).</p>

        <h4>Principle of Reciprocity (Slide 21)</h4>
        <p>Most linear, passive antennas exhibit the <strong>exact same characteristics</strong> (radiation pattern, gain, directivity, impedance) in both <strong>transmit</strong> and <strong>receive</strong> modes. Thus, one physical antenna can handle both—though usually not at the exact same instant without a <strong>duplexing</strong> mechanism.</p>

        <h4>How Radiation Escapes the Circuit: Open Line \(\to\) Dipole (Slides 22–23)</h4>
        <p><strong>Radiation</strong> happens when time-varying currents and charges create E and H fields that <em>detach</em> from the conductor and travel away. Consider a three-step evolution:</p>
        <ol>
          <li><strong>Open-Ended Two-Wire Line:</strong> Fields weakly "fringe out" at the open gap, but opposite currents cancel and most energy remains trapped near the wires (poor efficiency).</li>
          <li><strong>Flared/Bent Conductors (~45°):</strong> Bending the ends outward reduces cancellation so fields begin to add constructively and escape.</li>
          <li><strong>Center-Fed Dipole (90° Bent Arms):</strong> Two equal-length straight conductors bent perpendicular to the feed line radiate strongly in the <strong>broadside</strong> direction (perpendicular to the wire), launching high power into space!</li>
        </ol>

        <div class="diagram-slot" data-diagram="dipole-antenna-evolution"></div>
        <p>The resulting idealized 3D radiation pattern of a straight dipole is a <strong>toroid (doughnut)</strong> wrapped around the rod: maximum power radiates around the horizontal equator, with <strong>zero radiation (nulls)</strong> straight off the top and bottom tips.</p>
      `
    },
    {
      id: "mod-4-wavelength",
      title: "4.5 Antenna Length & Wavelength Scaling (CRITICAL Slide 27 Erratum!)",
      slideRefs: "Lec 4, Slides 25–27",
      content: String.raw`
        <p>An antenna's physical length is engineered as a precise fraction or multiple of the target signal wavelength \(\lambda\):</p>
        <div class="math-block">$$L = k \lambda = k \frac{c}{f}, \qquad c \approx 3 \times 10^8\text{ m/s}$$</div>
        <ul>
          <li><strong>Full-wave dipole (\(k = 1\)):</strong> \(L = \lambda\)</li>
          <li><strong>Half-wave dipole (\(k = 0.5\)):</strong> \(L = \lambda / 2\)</li>
          <li><strong>Quarter-wave monopole (\(k = 0.25\)):</strong> \(L = \lambda / 4\) (mounted vertically above a ground plane)</li>
        </ul>

        <p>Notice the direct exam rule: <strong>if frequency \(f\) doubles, \(\lambda\) and antenna length \(L\) both halve!</strong></p>

        <h4>Numerical Scaling Across Wireless Bands (Slides 26–27)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>System / Band</th>
              <th>Frequency (\(f\))</th>
              <th>Wavelength (\(\lambda = c/f\))</th>
              <th>Full-Wave (\(\lambda\))</th>
              <th>Half-Wave Dipole (\(\lambda/2\))</th>
              <th>Quarter-Wave Monopole (\(\lambda/4\))</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>AM Radio (MW)</strong></td>
              <td>\(1\text{ MHz}\)</td>
              <td>\(300\text{ m}\)</td>
              <td>\(300\text{ m}\)</td>
              <td>\(150\text{ m}\)</td>
              <td>\(75\text{ m}\)</td>
            </tr>
            <tr>
              <td><strong>VHF Broadcast</strong></td>
              <td>\(100\text{ MHz}\)</td>
              <td>\(3\text{ m}\)</td>
              <td>\(3\text{ m}\)</td>
              <td>\(1.5\text{ m}\)</td>
              <td>\(0.75\text{ m}\)</td>
            </tr>
            <tr>
              <td><strong>UHF / Mobile</strong></td>
              <td>\(1\text{ GHz}\)</td>
              <td>\(0.30\text{ m}\) (\(30\text{ cm}\))</td>
              <td>\(0.30\text{ m}\)</td>
              <td>\(0.15\text{ m}\)</td>
              <td>\(0.075\text{ m}\)</td>
            </tr>
            <tr>
              <td><strong>Wi-Fi 2.4 GHz (TRUE)</strong></td>
              <td>\(2.4\text{ GHz}\)</td>
              <td>\(\mathbf{0.125\text{ m}}\) (\(12.5\text{ cm}\))</td>
              <td>\(\mathbf{0.125\text{ m}}\) (\(12.5\text{ cm}\))</td>
              <td>\(\mathbf{0.0625\text{ m}}\) (\(6.25\text{ cm}\))</td>
              <td>\(\mathbf{0.03125\text{ m}}\) (\(3.125\text{ cm}\))</td>
            </tr>
            <tr>
              <td><em>Wi-Fi 2.4 GHz (Slide 27 Typo!)</em></td>
              <td><em>\(2.4\text{ GHz}\)</em></td>
              <td><em>\(0.125\text{ m}\)</em></td>
              <td><em>\(0.25\text{ m}\) (wrong: \(2\lambda\))</em></td>
              <td><em>\(0.125\text{ m}\) (wrong: \(\lambda\))</em></td>
              <td><em>\(0.0625\text{ m}\) (wrong: \(\lambda/2\))</em></td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-trap">
          <strong>CRITICAL ERRATUM — Lec 4 Slide 27 Doubled Table!</strong><br>
          Slide 27 correctly calculates Wi-Fi's wavelength at \(2.4\text{ GHz}\) as \(\lambda = 0.125\text{ m}\) (\(12.5\text{ cm}\)), <strong>but erroneously doubles all three length rows</strong>—printing \(0.25\text{ m}\) (Full-wave), \(0.125\text{ m}\) (Half-wave), and \(0.0625\text{ m}\) (Quarter-wave)!<br>
          <strong>True physics:</strong> Full-wave = <strong>\(0.125\text{ m}\)</strong>, Half-wave dipole = <strong>\(0.0625\text{ m}\)</strong> (6.25 cm), Quarter-wave monopole = <strong>\(0.03125\text{ m}\)</strong> (3.125 cm).<br>
          This exact trap showed up on <strong>Final 2024-2025 MCQ 16</strong>—always compute from \(\lambda = c/f\) directly!
        </div>
      `
    },
    {
      id: "mod-4-types",
      title: "4.6 Antenna Types: Omni-Directional vs. Directional",
      slideRefs: "Lec 4, Slides 28–37",
      content: String.raw`
        <h4>Omni-Directional Antennas (Slides 29–32)</h4>
        <p>Radiate approximately <strong>equally in all \(360^\circ\) horizontal (azimuth) directions</strong>, making them ideal when users are scattered around the station. Crucially, "omni-directional" does <strong>NOT</strong> mean a perfect 3D sphere—in 3D, real vertical omni antennas form a <strong>doughnut (toroid)</strong> with strong horizontal radiation and deep nulls straight up/down along the axis!</p>
        <ul>
          <li><strong>Five Omni-Directional Types (Slide 31):</strong>
            <ol>
              <li><strong>Monopole (Whip):</strong> Single vertical rod mounted over a ground plane.</li>
              <li><strong>Dipole:</strong> Center-fed two equal-length conducting arms (T-shape).</li>
              <li><strong>Folded Dipole:</strong> Closed parallel wire loop/stadium shape.</li>
              <li><strong>Loop:</strong> Circular wire loop with feed box at the base.</li>
              <li><strong>Discone:</strong> Flat circular disc suspended above an inverted open cone (wideband).</li>
            </ol>
          </li>
          <li><strong>Real-World Uses (Slide 32):</strong> AM/FM &amp; TV broadcast reception, mobile phones, VHF/UHF base stations, RF scanning/monitoring, general-purpose indoor Wi-Fi coverage.</li>
        </ul>

        <h4>Directional Antennas (Slides 33–37)</h4>
        <p>Concentrate RF energy into one preferred direction—achieving <strong>higher gain</strong>, <strong>narrower beamwidth</strong>, longer range, and reduced interference. <strong>Physics trade-off (Slide 35):</strong> Gain and beamwidth are <strong>inversely related</strong>—focusing energy tighter boosts gain but shrinks coverage angle.</p>
        <ul>
          <li><strong>Anatomy of a Directional Pattern (Slide 34):</strong>
            <ul>
              <li><strong>Main Lobe:</strong> Largest forward lobe carrying maximum radiated power.</li>
              <li><strong>Side Lobes:</strong> Smaller unintended lobes radiating off to the sides (wasted/interference energy).</li>
              <li><strong>Back Lobe:</strong> Minor lobe pointing \(180^\circ\) behind the antenna.</li>
              <li><strong>Nulls:</strong> Angles with nearly zero radiated power—ideal for suppressing interferers!</li>
            </ul>
          </li>
          <li><strong>Six Directional Types (Slides 36–37):</strong>
            <ol>
              <li><strong>Yagi-Uda Array:</strong> Boom with one longer <em>reflector</em> (back), one <em>driven element</em> (fed), and shorter <em>directors</em> (front) forming a narrow forward beam.</li>
              <li><strong>Helical:</strong> Corkscrew wire helix over a ground plane; VHF/UHF &amp; satellite links (circular polarization).</li>
              <li><strong>Cell-Site Sector:</strong> Flat vertical panel antenna covering a \(60^\circ\text{–}120^\circ\) cellular sector.</li>
              <li><strong>Microstrip Patch:</strong> Low-profile flat metal patch on dielectric substrate; WLAN/Wi-Fi, GPS, smartphones.</li>
              <li><strong>Horn (Aperture):</strong> Flared rectangular waveguide; high-gain microwave radar, measurements, &amp; dish feeds.</li>
              <li><strong>Parabolic Reflector (Dish):</strong> Curved dish focusing energy at a focal feed horn; razor-narrow pencil beam, very high gain for satellites &amp; radio astronomy.</li>
            </ol>
          </li>
        </ul>

        <div class="diagram-slot" data-diagram="omni-vs-directional"></div>
      `
    },
    {
      id: "mod-4-patterns",
      title: "4.7 Radiation Patterns, Isotropic Baseline & Polar Plots",
      slideRefs: "Lec 4, Slides 38–47",
      content: String.raw`
        <h4>The Theoretical Baseline: Isotropic Antenna (Slide 39)</h4>
        <p>An <strong>isotropic antenna</strong> is a hypothetical, idealized point source that radiates equally in <em>every</em> 3D direction (perfect sphere). At any fixed radius \(r\), power density is identical everywhere on the sphere. Its directivity is \(D = 1\) (unity) and its gain is <strong>\(0\text{ dBi}\)</strong>. Spherical coordinates specify any direction \(P(r, \theta, \phi)\): radial distance \(r\), polar/elevation angle \(\theta \in [0^\circ, 180^\circ]\) down from \(+z\), and azimuth angle \(\phi \in [0^\circ, 360^\circ]\) in the \(x\text{–}y\) plane.</p>

        <h4>Anatomy of a Polar Plot &amp; Normalized dB Rings (Slides 40–43)</h4>
        <ul>
          <li><strong>Center:</strong> Location of the antenna itself.</li>
          <li><strong>Angle (\(0^\circ\text{–}360^\circ\)):</strong> Direction in space.</li>
          <li><strong>Radius (dB):</strong> <em>Relative</em> radiation level compared to the antenna's own peak—outer ring is <strong>\(0\text{ dB}\)</strong> because \(P_{\max}/P_{\max} = 1 \implies 10\log_{10}(1) = 0\text{ dB}\) (and for E-field, \(20\log_{10}(E_{\max}/E_{\max}) = 0\text{ dB}\)). <strong>\(0\text{ dB}\) does NOT mean zero signal!</strong></li>
        </ul>

        <table class="data-table">
          <thead>
            <tr><th>Polar Ring</th><th>Relative Power (\(P/P_{\max}\))</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td>\(0\text{ dB}\)</td><td>\(100\%\) (\(1\))</td><td>Maximum peak radiation reference</td></tr>
            <tr><td>\(-10\text{ dB}\)</td><td>\(10\%\) (\(0.1\))</td><td>\(10\times\) weaker than peak</td></tr>
            <tr><td>\(-20\text{ dB}\)</td><td>\(1\%\) (\(0.01\))</td><td>\(100\times\) weaker than peak</td></tr>
            <tr><td>\(-30\text{ dB}\)</td><td>\(0.1\%\) (\(0.001\))</td><td>\(1{,}000\times\) weaker than peak</td></tr>
            <tr><td>\(-40\text{ dB}\)</td><td>\(0.01\%\) (\(0.0001\))</td><td>\(10{,}000\times\) weaker than peak</td></tr>
          </tbody>
        </table>

        <div class="callout callout-trap">
          <strong>Classic Misconception (Slide 43):</strong> A polar radiation pattern plots <strong>strength vs. direction</strong> at a <em>fixed observation distance</em>—it does <strong>NOT</strong> show physical distance or range in meters!
        </div>

        <h4>2D Plane Cuts: Half-Wave Dipole vs. Yagi-Uda (Slides 44–47)</h4>
        <ul>
          <li><strong>Half-Wave Dipole (Slides 44–45):</strong> 3D shape is a <em>toroid (doughnut)</em>.
            <ul>
              <li><em>Azimuth plane (horizontal cut, \(\theta = 90^\circ\)):</em> <strong>Perfect circle</strong> (omnidirectional).</li>
              <li><em>Elevation plane (vertical cut):</em> <strong>Symmetric figure-8</strong> — peak gain broadside to the wire, deep nulls straight along the wire axis! <em>(Exam tip: check how the dipole axis is oriented—if vertical, peaks are at \(0^\circ/180^\circ\) and nulls at \(90^\circ/270^\circ\), as in Midterm 24-25 Q5; if horizontal, peaks are at \(90^\circ/270^\circ\), as on Slide 45!)</em></li>
            </ul>
          </li>
          <li><strong>Yagi-Uda Array (Slides 46–47):</strong> Reflector pushes energy forward, directors focus it. Produces a <strong>sharp, narrow main lobe</strong> pointing forward, small side lobes, and a tiny back lobe behind the reflector.</li>
        </ul>
        <p><em>Minor Slide Rendering Quirks (Slides 45 &amp; 47):</em> Slide 45 prints duplicated inner dB ring labels (<code>0 -20</code>); cleanly read concentric rings outward as \(-30, -20, -10, 0\text{ dB}\). Slide 47's left azimuth plot prints <code>0°</code> twice and skips <code>90°/270°</code>, and its right E-plane cut looks like a symmetric vertical broadside double-lobe rather than a single forward Yagi beam.</p>

        <div class="diagram-slot" data-diagram="antenna-lobe-hpbw"></div>
      `
    },
    {
      id: "mod-4-params",
      title: "4.8 Basic Antenna Parameters: Gain, Beamwidth, F/B, Efficiency, BW & Polarization",
      slideRefs: "Lec 4, Slides 48–55",
      content: String.raw`
        <h4>1. Antenna Gain (Slides 48–49)</h4>
        <p>Measures how well an antenna <strong>focuses</strong> input power in a specific direction compared to an isotropic radiator. <strong>An antenna does NOT create extra power!</strong></p>
        <div class="math-block">$$G = \frac{P_{\text{antenna}}}{P_{\text{isotropic}}}, \qquad G_{\text{dBi}} = 10\log_{10}(G)$$</div>
        <ul>
          <li><strong>Isotropic Antenna:</strong> \(G = 1 \implies \mathbf{0\text{ dBi}}\) (reference standard).</li>
          <li><strong>Half-Wave Dipole:</strong> \(G = 1.64 \implies \mathbf{2.15\text{ dBi}}\) (doughnut focuses energy horizontally).</li>
          <li><strong>Parabolic Dish:</strong> e.g., \(G = 1000 \implies \mathbf{30\text{ dBi}}\) (sharp pencil beam for satellites).</li>
        </ul>

        <h4>2. Beamwidth &amp; Front-to-Back (F/B) Ratio (Slide 50 + TB.pdf)</h4>
        <ul>
          <li><strong>HPBW (Half-Power Beamwidth):</strong> Angular width between the two directions on the main lobe where radiated power drops to <strong>half (\(-3\text{ dB}\))</strong> of the peak.</li>
          <li><strong>FNBW (First Null Beamwidth):</strong> Angular width between the first nulls on either side of the main lobe. <em>(Slide 50 graphic quirk: two different right-pointing axes are both labeled <code>y</code>.)</em></li>
          <li><strong>Front-to-Back (F/B) Ratio</strong> <em>(from TB.pdf L4 Q35–Q36)</em>: Ratio (often in dB) of peak <strong>forward</strong> main-lobe power to <strong>rear (\(180^\circ\))</strong> back-lobe power. A <strong>high F/B ratio</strong> means strong directional performance and good rejection of rear interference!</li>
        </ul>

        <h4>3. Radiation Resistance &amp; Equivalent Circuit (Slide 51)</h4>
        <p>An antenna looks to the transmitter like two series resistances carrying feed current \(I_{\text{rms}}\):</p>
        <div class="math-block">$$P_{\text{rad}} = I_{\text{rms}}^2\,R_r, \qquad P_{\text{loss}} = I_{\text{rms}}^2\,R_L, \qquad P_{\text{in}} = P_{\text{rad}} + P_{\text{loss}} = I_{\text{rms}}^2(R_r + R_L)$$</div>
        <ul>
          <li><strong>\(R_r\) (Radiation Resistance):</strong> Virtual/equivalent resistance modeling power converted into useful EM waves. <em>It is NOT a physical hot resistor!</em></li>
          <li><strong>\(R_L\) (Loss Resistance):</strong> Real ohmic/dielectric resistance that wastes power as heat.</li>
          <li><em>Slide 51 Diagram Note:</em> Standard textbook schematics place \(R_r\) and \(R_L\) in <strong>series</strong> in one closed loop so the exact same current \(I_{\text{rms}}\) flows through both.</li>
        </ul>

        <h4>4. Radiation Efficiency (Slide 52)</h4>
        <p>Fraction of total input power actually radiated into space rather than lost as heat (always optimize for high \(R_r\) and low \(R_L\)!):</p>
        <div class="math-block">$$\eta = \frac{P_r}{P_r + P_l} = \frac{R_r}{R_r + R_L} \quad (\times 100\%)$$</div>
        <p>For example, \(R_r = 50\ \Omega,\; R_L = 10\ \Omega \implies \eta = 50/60 = \mathbf{83.3\%}\) (high efficiency); \(R_r = 10\ \Omega,\; R_L = 10\ \Omega \implies \eta = 10/20 = \mathbf{50\%}\) (half wasted as heat!).</p>

        <h4>5. Bandwidth (Slide 53)</h4>
        <p>The frequency range over which the antenna operates efficiently (outside it, reactance climbs sharply and performance collapses):</p>
        <div class="math-block">$$BW = F_H - F_L$$</div>
        <p>Example: \(F_L = 700\text{ MHz},\; F_H = 2.5\text{ GHz} \implies BW = 2500 - 700 = \mathbf{1.8\text{ GHz}}\). Physical size constrains \(BW\): small router antennas (\(2.4/5\text{ GHz}\)) are physically too small to efficiently receive \(700\text{ MHz}\) TV signals!</p>

        <h4>6. Polarization (Slide 54)</h4>
        <p>Orientation of the wave's <strong>electric field (\(\mathbf{E}\)-vector)</strong> relative to the ground plane. <strong>Tx and Rx antennas must match polarization</strong> to maximize received signal power and avoid severe mismatch loss.</p>
        <ul>
          <li><strong>Linear Polarization:</strong> \(\mathbf{E}\) oscillates in a single plane — <em>Vertical</em> or <em>Horizontal</em>.</li>
          <li><strong>Circular Polarization:</strong> \(\mathbf{E}\) rotates in a circle as the wave travels — <em>RHCP</em> (Right-Hand) or <em>LHCP</em> (Left-Hand); immune to antenna tilt/rotation (great for satellites &amp; GPS!).</li>
          <li><strong>Elliptical Polarization:</strong> General asymmetrical rotation tracing an ellipse.</li>
          <li><em>Slide 54 Axis Quirks:</em> Original graphic prints duplicate <code>y</code> labels on the vertical-linear plot and duplicate <code>z</code> labels on the second elliptical plot.</li>
        </ul>

        <div class="diagram-slot" data-diagram="antenna-polarization"></div>

        <h4>7. Seven Major Antenna Applications (Slide 55)</h4>
        <ol>
          <li><strong>Radio Broadcasting</strong> (AM/FM audio)</li>
          <li><strong>Broadcast Television</strong> (rooftop Yagi + broadcast towers)</li>
          <li><strong>Two-Way Radio</strong> (handheld walkie-talkies)</li>
          <li><strong>Communication Receivers</strong> (general RF reception)</li>
          <li><strong>Radar</strong> (object detection, tracking, speed)</li>
          <li><strong>Cell Phones</strong> (voice, text, mobile data)</li>
          <li><strong>Satellite Communications</strong> (orbiting TV, GPS, voice, broadband)</li>
        </ol>
      `
    }
  ],

  formulas: [
    {
      name: "Photon Energy & Total Transmitted Power",
      latex: String.raw`E = hf, \qquad P = N h f \implies N = \frac{P}{hf}`,
      variables: [
        { symbol: "P", desc: "Total transmitted power", unit: "W" },
        { symbol: "N", desc: "Photons emitted per second", unit: "s⁻¹" },
        { symbol: "h", desc: "Planck's constant (6.626×10⁻³⁴)", unit: "J·s" },
        { symbol: "f", desc: "Wave frequency", unit: "Hz" }
      ],
      notes: "At constant P, higher frequency means fewer photons per second (N ∝ 1/f)."
    },
    {
      name: "Wavelength & Proportional Antenna Length",
      latex: String.raw`\lambda = \frac{c}{f}, \qquad L = k\lambda`,
      variables: [
        { symbol: "c", desc: "Speed of light (3×10⁸)", unit: "m/s" },
        { symbol: "k", desc: "1 (full-wave), 0.5 (half-wave dipole), 0.25 (quarter-wave monopole)", unit: "—" }
      ],
      notes: "Doubling f halves λ and L. Slide 27 erratum doubled the 2.4 GHz Wi-Fi lengths!"
    },
    {
      name: "Antenna Gain (Linear & dBi)",
      latex: String.raw`G = \frac{P_{\text{antenna}}}{P_{\text{isotropic}}}, \qquad G_{\text{dBi}} = 10\log_{10}(G)`,
      variables: [
        { symbol: "G", desc: "Directional gain ratio", unit: "dimensionless" }
      ],
      notes: "Isotropic = 0 dBi (G=1); Half-wave dipole = 2.15 dBi (G=1.64); Dish ≈ 30 dBi (G=1000)."
    },
    {
      name: "Normalized Polar Pattern Level (dB)",
      latex: String.raw`P_{\text{dB}} = 10\log_{10}\!\left(\frac{P}{P_{\max}}\right), \qquad E_{\text{dB}} = 20\log_{10}\!\left(\frac{E}{E_{\max}}\right)`,
      variables: [
        { symbol: "P_{\\max}, E_{\\max}", desc: "Peak main-lobe power or E-field", unit: "W or V/m" }
      ],
      notes: "Outer circle equals 0 dB (reference maximum, NOT zero signal)."
    },
    {
      name: "Radiation Power, Loss & Resistance",
      latex: String.raw`P_{\text{rad}} = I_{\text{rms}}^2 R_r, \qquad P_{\text{loss}} = I_{\text{rms}}^2 R_L`,
      variables: [
        { symbol: "R_r", desc: "Radiation resistance (equivalent, not heat)", unit: "Ω" },
        { symbol: "R_L", desc: "Loss resistance (ohmic heat)", unit: "Ω" }
      ],
      notes: "Solve R_r = P_rad / I_rms² directly."
    },
    {
      name: "Radiation Efficiency",
      latex: String.raw`\eta = \frac{P_r}{P_r + P_l} = \frac{R_r}{R_r + R_L}`,
      variables: [
        { symbol: "\\eta", desc: "Fraction of input power radiated", unit: "% or 0..1" }
      ],
      notes: "Current I² cancels out! Higher R_r and lower R_L maximize η."
    },
    {
      name: "Antenna Bandwidth",
      latex: String.raw`BW = F_H - F_L`,
      variables: [
        { symbol: "F_H", desc: "Upper operating frequency", unit: "Hz" },
        { symbol: "F_L", desc: "Lower operating frequency", unit: "Hz" }
      ],
      notes: "Beyond F_L or F_H, reactance rises sharply."
    }
  ],

  workedExamples: [
    {
      id: "we-4-1",
      title: "Quarter-Wave Antenna Length: 10 kHz Baseband vs. 100 MHz Carrier",
      source: "[Midterm 2024-2025 Q10]",
      problem: String.raw`A system transmits a \(10\text{ kHz}\) baseband signal using a quarter-wave monopole (\(L = \lambda/4\)). (a) Calculate the required antenna length directly at baseband. (b) Compare with modulating onto a \(100\text{ MHz}\) carrier.`,
      steps: [
        String.raw`<strong>(a) Baseband (\(10\text{ kHz}\)):</strong> \(\lambda = \frac{c}{f} = \frac{3\times 10^8}{10\times 10^3} = 30{,}000\text{ m}\).`,
        String.raw`Quarter-wave length: \(L = \frac{\lambda}{4} = \frac{30{,}000}{4} = \mathbf{7{,}500\text{ m} = 7.5\text{ km}}\) — utterly impractical!`,
        String.raw`<strong>(b) Modulated (\(100\text{ MHz}\)):</strong> \(\lambda = \frac{3\times 10^8}{100\times 10^6} = 3\text{ m} \implies L = \frac{3}{4} = \mathbf{0.75\text{ m} = 75\text{ cm}}\) — a portable whip antenna!`
      ],
      answer: String.raw`Baseband: \(\mathbf{7{,}500\text{ m}}\); Modulated (\(100\text{ MHz}\)): \(\mathbf{0.75\text{ m}}\).`
    },
    {
      id: "we-4-2",
      title: "Wi-Fi 2.4 GHz Dipole & Monopole Lengths (Catching Slide 27!)",
      source: "[Final 2024-2025 MCQ 16 / Lec 4 Slide 27]",
      problem: String.raw`Calculate the wavelength, half-wave dipole length, and quarter-wave monopole length for IEEE 802.11 Wi-Fi operating at \(f = 2.4\text{ GHz}\).`,
      steps: [
        String.raw`Wavelength: \(\lambda = \frac{3\times 10^8\text{ m/s}}{2.4\times 10^9\text{ Hz}} = \mathbf{0.125\text{ m}\;(12.5\text{ cm})}\).`,
        String.raw`Half-wave dipole (\(k = 0.5\)): \(L = \frac{0.125}{2} = \mathbf{0.0625\text{ m}\;(6.25\text{ cm})}\).`,
        String.raw`Quarter-wave monopole (\(k = 0.25\)): \(L = \frac{0.125}{4} = \mathbf{0.03125\text{ m}\;(3.125\text{ cm})}\).`,
        String.raw`<em>Erratum reminder:</em> Slide 27 erroneously doubled these to \(0.25\text{ m}, 0.125\text{ m}, 0.0625\text{ m}\).`
      ],
      answer: String.raw`\(\lambda = 0.125\text{ m}\); half-wave = \(\mathbf{0.0625\text{ m}}\); quarter-wave = \(\mathbf{0.03125\text{ m}}\).`
    },
    {
      id: "we-4-3",
      title: "Finding Radiation Resistance from Power and Current",
      source: "[Midterm 2024-2025 Q11]",
      problem: String.raw`A transmitting antenna radiates \(100\text{ W}\) into free space when an RMS current of \(2\text{ A}\) flows through it. Find its radiation resistance \(R_r\).`,
      steps: [
        String.raw`Use \(P_{\text{rad}} = I_{\text{rms}}^2 R_r\).`,
        String.raw`Substitute: \(100 = (2)^2 R_r = 4 R_r\).`,
        String.raw`Solve: \(R_r = \frac{100}{4} = \mathbf{25\ \Omega}\).`
      ],
      answer: String.raw`\(R_r = \mathbf{25\ \Omega}\).`
    },
    {
      id: "we-4-4",
      title: "Radiation Efficiency of a Series-Modeled Antenna",
      source: "[Midterm 2025-2026 W1 / Lec 4 Slide 52]",
      problem: String.raw`An antenna has radiation resistance \(R_r = 50\ \Omega\) in series with loss resistance \(R_L = 10\ \Omega\), driven by \(I_{\text{rms}} = 2\text{ A}\). Find \(P_{\text{rad}}, P_{\text{loss}}, P_{\text{in}}\), and radiation efficiency \(\eta\).`,
      steps: [
        String.raw`Radiated power: \(P_{\text{rad}} = I_{\text{rms}}^2 R_r = (2)^2(50) = \mathbf{200\text{ W}}\).`,
        String.raw`Heat loss power: \(P_{\text{loss}} = I_{\text{rms}}^2 R_L = (2)^2(10) = \mathbf{40\text{ W}}\).`,
        String.raw`Total input power: \(P_{\text{in}} = 200 + 40 = \mathbf{240\text{ W}}\).`,
        String.raw`Efficiency: \(\eta = \frac{200}{240} = 0.8333 = \mathbf{83.3\%}\). (Check via resistance ratio: \(\frac{50}{50+10} = 83.3\%\) ✓)`
      ],
      answer: String.raw`\(P_{\text{rad}} = 200\text{ W},\; P_{\text{loss}} = 40\text{ W},\; P_{\text{in}} = 240\text{ W},\; \eta = \mathbf{83.3\%}\).`
    },
    {
      id: "we-4-5",
      title: "Photon Emission Rate Comparison at Equal Power",
      source: "[Lec 4 Slide 11]",
      problem: String.raw`Two transmitters both radiate \(P = 1\text{ W}\): Signal A at \(f_A = 1\text{ GHz}\) and Signal B at \(f_B = 10\text{ GHz}\). Which sends more photons per second, and by what factor?`,
      steps: [
        String.raw`From \(P = Nhf\), photon rate is \(N = \frac{P}{hf}\).`,
        String.raw`Take the ratio: \(\frac{N_A}{N_B} = \frac{P/(hf_A)}{P/(hf_B)} = \frac{f_B}{f_A} = \frac{10\text{ GHz}}{1\text{ GHz}} = \mathbf{10}\).`,
        String.raw`Because each \(10\text{ GHz}\) photon carries \(10\times\) more energy, the \(1\text{ GHz}\) transmitter must emit \(10\times\) more photons per second to deliver the exact same \(1\text{ W}\)!`
      ],
      answer: String.raw`Signal A (\(1\text{ GHz}\)) emits <strong>\(10\times\) more photons/second</strong>.`
    },
    {
      id: "we-4-6",
      title: "Reading a Polar Plot Ring & Computing Antenna Bandwidth",
      source: "[Lec 4 Slides 41 & 53]",
      problem: String.raw`(a) A Yagi side lobe touches the \(-20\text{ dB}\) circle on a normalized polar plot. What fraction of peak main-lobe power is radiated there? (b) An antenna operates from \(F_L = 700\text{ MHz}\) to \(F_H = 2.5\text{ GHz}\). Find its bandwidth.`,
      steps: [
        String.raw`<strong>(a)</strong> Use \(\frac{P}{P_{\max}} = 10^{\text{dB}/10} = 10^{-20/10} = 10^{-2} = \mathbf{0.01 = 1\%}\) (\(100\times\) weaker than the main lobe peak).`,
        String.raw`<strong>(b)</strong> Convert to matching units: \(F_H = 2.5\text{ GHz} = 2500\text{ MHz}\).`,
        String.raw`\(BW = F_H - F_L = 2500 - 700 = \mathbf{1800\text{ MHz} = 1.8\text{ GHz}}\).`
      ],
      answer: String.raw`(a) <strong>\(1\%\) (\(1/100\))</strong> of peak power; (b) \(BW = \mathbf{1.8\text{ GHz}}\).`
    }
  ],

  comparisons: [
    {
      title: "Classical vs. Quantum EM Wave Perspectives",
      headers: ["Perspective", "How Energy Is Modeled", "Role of Frequency f", "Where Used"],
      rows: [
        ["Classical (Engineering)", "Continuous E & H fields", "Sets λ, antenna size, propagation", "RF/wireless system design & link budgets"],
        ["Quantum (Physics)", "Discrete photons (E = hf)", "Sets energy per photon (NOT total P!)", "Explaining photo-interactions & photon rates"]
      ]
    },
    {
      title: "Ground Wave vs. Sky Wave vs. Line-of-Sight (LOS)",
      headers: ["Mode", "Physical Mechanism", "Typical Band", "Range / Limit", "Examples"],
      rows: [
        ["Ground Wave", "Surface-hugging + diffraction", "< 2 MHz (LF/MF)", "Beyond visual horizon", "AM radio, maritime beacons"],
        ["Sky Wave", "Ionospheric refraction (multi-hop)", "HF (3–30 MHz)", "Global; varies w/ day/season/solar", "Shortwave, military HF"],
        ["Line-of-Sight (LOS)", "Direct straight ray", "> 30 MHz (VHF/UHF/µW)", "Limited by Earth curvature & obstacles", "TV, cellular, Wi-Fi, satellite, radar"]
      ]
    },
    {
      title: "Omni-Directional vs. Directional Antennas",
      headers: ["Feature", "Omni-Directional", "Directional"],
      rows: [
        ["Azimuth Coverage", "360° uniform horizontal", "Focused in one main direction"],
        ["Gain & Beamwidth", "Moderate gain, wide beam", "High gain, narrow beam (inverse!)"],
        ["Interference Rejection", "Low (receives from all sides)", "High (suppresses off-axis / rear signals)"],
        ["Examples", "Whip, Dipole, Folded Dipole, Loop, Discone", "Yagi, Helical, Sector, Patch, Horn, Dish"],
        ["Best Use Case", "Broadcast, mobile phones, scattered users", "PtP links, TV reception, satellites, radar"]
      ]
    },
    {
      title: "Gain & Pattern Profiles of Benchmark Antennas",
      headers: ["Antenna", "3D Pattern Shape", "Linear Gain G", "Gain (dBi)", "Notes"],
      rows: [
        ["Isotropic (theoretical)", "Perfect sphere", "1", "0 dBi", "Reference baseline; D = 1 (unity)"],
        ["Half-Wave Dipole", "Toroid (doughnut)", "1.64", "2.15 dBi", "Broadside max; nulls along axis"],
        ["Parabolic Dish", "Sharp pencil beam", "1000 (typical)", "30 dBi", "Satellite & microwave long-range links"]
      ]
    },
    {
      title: "EM Wave Polarization Types",
      headers: ["Type", "E-Vector Trajectory", "Variants", "Key Advantage / Example"],
      rows: [
        ["Linear", "Single plane", "Vertical, Horizontal", "Simple antennas (dipoles, TV); sensitive to tilt"],
        ["Circular", "Circle helix", "RHCP, LHCP", "Orientation-independent; GPS & satellites"],
        ["Elliptical", "Asymmetrical ellipse", "Left/Right tilted", "General real-world case (linear & circular are special cases)"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Slide 27 Wi-Fi 2.4 GHz Doubled Lengths Trap!",
      detail: String.raw`Slide 27 states \(\lambda = 0.125\text{ m}\) then wrongly prints <code>0.25 / 0.125 / 0.0625 m</code>. <strong>True values:</strong> full-wave = <code>0.125 m</code>, half-wave dipole = <code>0.0625 m</code>, quarter-wave monopole = <code>0.03125 m</code>. Directly tested on Final 2024-2025 MCQ 16!`
    },
    {
      title: "Higher Frequency ≠ Stronger Total Signal Power",
      detail: String.raw`\(E = hf\) is energy per <em>photon</em>, not total power! Total power is \(P = Nhf\). Higher \(f\) only means fewer photons/sec for the same wattage.`
    },
    {
      title: "Omni-Directional ≠ Spherical (Isotropic)",
      detail: String.raw`An <strong>isotropic</strong> antenna is a theoretical 3D sphere (\(0\text{ dBi}\)). A practical <strong>omni-directional</strong> dipole is a 3D <em>doughnut</em>—equal across \(360^\circ\) horizontally, but zero (nulls) along its vertical axis!`
    },
    {
      title: "Polar Plot Radius ≠ Physical Distance",
      detail: String.raw`A polar plot displays <strong>relative strength vs. angle</strong> at a fixed distance. The outer ring is \(0\text{ dB}\) (100% peak power), NOT "farthest distance" and NOT "zero signal".`
    },
    {
      title: "Dipole = TWO Equal Conductors (Not Single Wire)",
      detail: String.raw`On Final 2024-2025 MCQ 18, students confused dipole with monopole. A <strong>dipole</strong> has <em>two equal-length conductors</em> fed at the center; a <strong>monopole</strong> (whip) is a single wire over a ground plane.`
    },
    {
      title: "Radiation Resistance R_r Does NOT Produce Heat",
      detail: String.raw`\(R_r\) represents power usefully <strong>radiated as EM waves</strong>; only loss resistance \(R_L\) dissipates heat. A good antenna has high \(R_r\) and very low \(R_L\).`
    },
    {
      title: "Nulls Are Useful (Interference Suppression)",
      detail: String.raw`A null is the angle of near-zero power—not a flaw! Engineers intentionally aim antenna nulls toward interfering transmitters (tested on Midterm 2025-2026 MCQ 15).`
    }
  ],

  keyTakeaways: [
    String.raw`EM waves have \(\mathbf{E} \perp \mathbf{H} \perp \text{propagation}\), travel at \(c = 3\times 10^8\text{ m/s}\), and become locally <strong>plane waves</strong> in the far field.`,
    String.raw`Total power is \(P = Nhf\) (higher \(f\) reduces photon count \(N\) for fixed \(P\)).`,
    String.raw`Ground wave (&lt;2 MHz, diffraction), Sky wave (HF 3–30 MHz, ionospheric refraction), and LOS (&gt;30 MHz, straight ray, limited by Earth curvature &amp; obstacles).`,
    String.raw`An antenna is a reciprocal metallic transducer; \(L = k\lambda\) (doubling \(f\) halves \(L\)). At 2.4 GHz: \(\lambda = 0.125\text{ m}\), \(\lambda/2 = 0.0625\text{ m}\), \(\lambda/4 = 0.03125\text{ m}\).`,
    String.raw`Gain focuses energy without creating power: Isotropic \(0\text{ dBi}\), Dipole \(2.15\text{ dBi}\), Dish \(\approx 30\text{ dBi}\). Gain and beamwidth are inversely related.`,
    String.raw`Memorize polar rings: \(0\text{ dB} = 100\%\), \(-10\text{ dB} = 10\%\), \(-20\text{ dB} = 1\%\), \(-30\text{ dB} = 0.1\%\), \(-40\text{ dB} = 0.01\%\).`,
    String.raw`Key parameters: HPBW (\(-3\text{ dB}\) points), FNBW (first nulls), high F/B ratio = strong forward directivity, \(\eta = R_r/(R_r+R_L)\), \(BW = F_H - F_L\), and match Tx/Rx polarization.`
  ]
});
