// Module 1: Wireless Foundations, Evolution & Cellular Concepts
// Sources: MobCom-Lecture-1.pdf (27/27 slides) + Exam-Essential Supplement (Cellular Reuse & Queueing Theory)

window.CSD441_DATA.modules.push({
  id: "mod-1",
  number: 1,
  title: "Wireless Foundations, Evolution & Cellular Concepts",
  subtitle: "From 1G analog voice to 5G-Advanced, Wi-Fi 7, IoT, channel gain, network topologies — plus high-yield Cellular Reuse & Queueing Theory",
  sourceLectures: ["MobCom-Lecture-1.pdf", "Exam-Essential Supplement (Finals 2024–2025 & 2025–2026)"],
  cloTags: ["CLO1", "CLO2", "CLO6"],
  examWeight: "Very High",
  estimatedMinutes: 50,

  eli5: String.raw`
    <p><strong>Think of wireless communication like throwing paper airplanes with messages instead of passing notes along a string.</strong> With a cable (Ethernet or fiber), your message travels inside a private tunnel. With wireless (Wi-Fi, 4G/5G, Bluetooth), your message flies through the open air as invisible electromagnetic waves—so you can walk around freely without tripping over cables, and millions of cheap sensors can connect without digging up streets.</p>
    <p>The catch? <strong>The air is messy and shared by everyone.</strong> Signals get weaker the farther they travel (like a voice fading across a football field), walls and trees cast shadows, reflections off buildings collide and interfere, and strangers nearby can hear the same wave unless you lock it with encryption. That is why engineers evolved mobile networks from clunky <strong>1G</strong> voice-only bricks to ultra-fast <strong>5G</strong> smartphones, and why they slice cities into a honeycomb of <strong>cellular hexagons</strong> so the same radio frequencies can be reused safely across town without everyone talking over each other.</p>
    <p>Finally, when hundreds of users try to call at once over limited radio channels, engineers use <strong>queueing theory</strong>—the exact same math used to decide how many cashiers a supermarket needs so lines stay short without paying idle staff to stand around.</p>
  `,

  sections: [
    {
      id: "mod-1-syllabus-demand",
      title: "1.1 Course Context, Rising Demand & Why Wireless Dominates",
      slideRefs: "Lec 1, Slides 3–10",
      content: String.raw`
        <p><strong>Course Snapshot (CSD441 — Mobile Communication Systems):</strong> Fourth Level Computer Science, 1st Semester (Prerequisite: CSD338). Total <strong>100 marks</strong>: Final Exam <strong>50</strong> (2 h), Practical Exam <strong>20</strong>, Mid-Term Exam <strong>10</strong>, Course Activities <strong>15</strong>, Oral Exam <strong>5</strong> (2 h lecture + 2 h practical, 3 credit hours).</p>

        <h4>Why Wireless Traffic Exploded (2005 vs. 2025)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Past (~2005)</th>
              <th>Now (2025)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Devices at public events</strong></td>
              <td>Only a few mobile devices visible; standalone digital cameras or camcorders were common</td>
              <td>Almost everyone holds a connected smartphone</td>
            </tr>
            <tr>
              <td><strong>Access technologies</strong></td>
              <td>Wi-Fi and 3G were limited, slower, and more expensive</td>
              <td>Ubiquitous 4G, 5G, Wi-Fi, and Bluetooth</td>
            </tr>
            <tr>
              <td><strong>User behavior</strong></td>
              <td>Mostly offline; low overall traffic demand</td>
              <td>Always online: photos, social media uploads, live streaming, instant messaging &amp; sharing</td>
            </tr>
            <tr>
              <td><strong>Network demand</strong></td>
              <td>Small total traffic volume</td>
              <td>Massive demand requiring higher <strong>speed, capacity, reliability, and coverage</strong></td>
            </tr>
          </tbody>
        </table>
        <p><strong>Four demand drivers:</strong> <em>More Users &middot; More Data &middot; Always Connected &middot; Higher Network Demand.</em></p>

        <h4>What Is a Wireless Network?</h4>
        <p>A <strong>wireless network</strong> connects devices without physical cables using <strong>electromagnetic waves</strong>—such as <strong>radio</strong>, <strong>microwave</strong>, or <strong>infrared</strong> signals. Devices send and receive data through the air, usually managed by an <strong>access point (AP)</strong> or <strong>base station (BS)</strong> that connects them to the wider Internet.</p>
        <ul>
          <li><strong>Main features:</strong> No physical cables, mobility &amp; flexibility, easy installation, supports many devices.</li>
          <li><strong>Common types:</strong> Wi-Fi (WLAN), cellular networks, Bluetooth, satellite wireless links.</li>
          <li><strong>Examples of use:</strong> Home/office internet, mobile communication, smart homes &amp; IoT, campus/public hotspots.</li>
        </ul>

        <h4>Six Reasons Why Wireless Connectivity Dominates Today</h4>
        <ol>
          <li><strong>Mobility and Convenience:</strong> Connect anywhere, anytime with no cables—ideal for phones, laptops, tablets, and wearables.</li>
          <li><strong>Explosion of Mobile Devices:</strong> Billions of devices depend on Wi-Fi, LTE/4G, 5G, and emerging 6G—plus IoT sensors, appliances, and smartwatches.</li>
          <li><strong>High-Speed Wireless Technologies:</strong> Wi-Fi 6/6E/7 and 5G deliver multi-Gbps speeds and millisecond latency, sometimes rivaling wired links.</li>
          <li><strong>Cost-Effective Infrastructure:</strong> Faster and cheaper to deploy than trenching/laying cables—practical in rural, remote, and dense urban areas.</li>
          <li><strong>Support for Modern Applications:</strong> Video streaming, cloud services, cloud gaming, AR/VR, IoT, and smart cities.</li>
          <li><strong>Enterprise &amp; Industrial Adoption:</strong> Logistics, remote work, business automation, and sensor-based industrial monitoring.</li>
        </ol>

        <div class="callout callout-high-yield">
          <strong>High-Yield Midterm MCQ:</strong> When asked why organizations roll out wireless quickly (<em>Midterm 2025–2026</em>), the winning reason is <strong>cost &amp; speed of deployment</strong> (no trenching or physical cabling).
        </div>

        <h4>Eight Wireless Network Ecosystem Examples (Slide 10)</h4>
        <p>Wireless is no longer just phones—it powers entire ecosystems: <strong>(1) Smart Home</strong> (Wi-Fi lights, TVs, cameras, appliances), <strong>(2) Wireless Sensors</strong> (agriculture, environment, industry), <strong>(3) Cellular Networks</strong> (4G/5G towers), <strong>(4) Wearables</strong> (smartwatches &amp; health monitors via Bluetooth/Wi-Fi), <strong>(5) Drones</strong> (control, video, navigation), <strong>(6) Wireless Data Centers</strong> (servers &amp; edge systems), <strong>(7) AR/VR</strong> (immersive experiences), and <strong>(8) Connected Vehicles</strong> (safety, traffic management, smart transport).</p>
      `
    },
    {
      id: "mod-1-generations",
      title: "1.2 Mobile Generations: 1G to 5G & 5G-Advanced",
      slideRefs: "Lec 1, Slides 11–14",
      content: String.raw`
        <p>Every new mobile generation pushes five core improvement pillars: <strong>Speed</strong> (higher peak rates), <strong>Device Quality</strong> (smaller, lighter, longer battery, smarter hardware), <strong>More Functions</strong> (internet, video, IoT, AI, AR/VR), <strong>Transmission Quality</strong> (better signal, lower latency/jitter, wider coverage, reliability), and <strong>Security</strong> (stronger encryption, privacy, authentication). Looking ahead to <strong>2025 and beyond</strong>, newer goals add <em>Ultra High Speed</em>, <em>Ultra Low Latency</em>, <em>High Reliability</em>, <em>Energy Efficiency</em>, <em>Massive Connectivity</em>, <em>Security &amp; Privacy-by-Design</em>, and <em>Better Coverage</em> (indoors, outdoors, remote).</p>

        <p><strong>Five user-facing goals ("Delivers More", Slide 12):</strong> (1) <em>Connect Fast</em> (data rate), (2) <em>Connect in Real Time</em> (low latency), (3) <em>Connect Reliably</em> (coverage &amp; fewer drops), (4) <em>Connect On the Go</em> (seamless mobility), and (5) <em>Connect Longer</em> (battery &amp; energy efficiency).</p>

        <div class="diagram-slot" data-diagram="generations-timeline"></div>

        <h4>Generation-by-Generation Summary (1G–5G &amp; 5G-A)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Generation</th>
              <th>Era / Period</th>
              <th>Headline</th>
              <th>Key Characteristics &amp; Services</th>
              <th>Standards / Technologies</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1G</strong></td>
              <td>1980s</td>
              <td>Analog voice</td>
              <td>Voice only (analog FM voice); no data services; early analog cellular systems</td>
              <td>AMPS, NMT, TACS</td>
            </tr>
            <tr>
              <td><strong>2G</strong></td>
              <td>1990s (2001 stats: &#36;300B+, 0.8B connections)</td>
              <td>Digital voice &amp; SMS</td>
              <td>Clearer digital calls; SMS text messaging; basic mobile data (&lt;0.5 Mbps)</td>
              <td>GSM, D-AMPS, PDC, GPRS, EDGE</td>
            </tr>
            <tr>
              <td><strong>3G</strong></td>
              <td>2000s (2011 stats: &#36;800B, 5B+ connections)</td>
              <td>Mobile internet</td>
              <td>Faster wireless data; web browsing &amp; email; video calling; early mobile apps &amp; games</td>
              <td>UMTS, HSPA (3.5G), CDMA2000</td>
            </tr>
            <tr>
              <td><strong>4G</strong></td>
              <td>2010s (2021 stats: &#36;1.0T, 8B connections)</td>
              <td>Mobile broadband</td>
              <td>Much faster than 3G; HD video streaming; video calls; lower latency &amp; smoother gaming</td>
              <td>LTE, LTE-Advanced</td>
            </tr>
            <tr>
              <td><strong>5G</strong></td>
              <td>2020–2025 (&#36;1.1T+, 10B connections)</td>
              <td>Gigabit connectivity</td>
              <td>Very high rates; ultra-low latency; FWA, Edge Compute, Network Slicing, Massive IoT, AI/AR/VR, smart cities</td>
              <td>5G NR, 5G Advanced</td>
            </tr>
            <tr>
              <td><strong>5G-A</strong></td>
              <td>2025 onward</td>
              <td>Advanced 5G</td>
              <td>AI-Enhanced Networks, Ambient IoT, <strong>RedCap</strong>, <strong>NTN / Satellite Support</strong>, better XR &amp; uplink, higher efficiency</td>
              <td>3GPP 5G-Advanced</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-tip">
          <strong>Status Check (Slides 13–14):</strong> Commercial <strong>6G is NOT yet deployed in 2025</strong>; research is ongoing. Also remember the progression chain shown on Slide 11: <em>2G &rarr; 3G &rarr; 3.5G/HSPA &rarr; 4G &rarr; 4G LTE &rarr; 5G &rarr; 5G Advanced &rarr; Future (6G and Beyond)</em>.
        </div>

        <div class="callout callout-high-yield">
          <strong>Repeated Exam Fact (Final 2025–2026 MCQ 46):</strong> <em>"1G introduced:"</em> &rarr; <strong>Analog FM voice</strong> (not digital, not OFDM, not video!).
        </div>
      `
    },
    {
      id: "mod-1-wifi-5g",
      title: "1.3 Wi-Fi Standards (1999–2025) & How Wi-Fi 6 Complements 5G",
      slideRefs: "Lec 1, Slides 15–16",
      content: String.raw`
        <p>While cellular networks evolved for wide-area mobile coverage, IEEE <strong>802.11 (Wi-Fi)</strong> evolved for high-speed local wireless access—jumping more than <strong>4,000&times;</strong> in peak theoretical throughput from 11 Mbps (1999) to 46 Gbps (2024–2025).</p>

        <div class="diagram-slot" data-diagram="wifi-rates-chart"></div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Standard / Generation</th>
              <th>Year</th>
              <th>Max Theoretical Rate</th>
              <th>Frequency Band(s)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>802.11b</strong> (Wi-Fi 1)</td><td>1999</td><td>Up to <strong>11 Mbps</strong></td><td>2.4 GHz</td></tr>
            <tr><td><strong>802.11a</strong> (Wi-Fi 2)</td><td>1999</td><td>Up to <strong>54 Mbps</strong></td><td>5 GHz</td></tr>
            <tr><td><strong>802.11g</strong> (Wi-Fi 3)</td><td>2003</td><td>Up to <strong>54 Mbps</strong></td><td>2.4 GHz</td></tr>
            <tr><td><strong>802.11n / Wi-Fi 4</strong></td><td>2009</td><td>Up to <strong>600 Mbps</strong></td><td>2.4 / 5 GHz</td></tr>
            <tr><td><strong>802.11ac Wave 1 / Wi-Fi 5</strong></td><td>2014</td><td>Up to <strong>1.3 Gbps</strong></td><td>5 GHz</td></tr>
            <tr><td><strong>802.11ac Wave 2 / Wi-Fi 5</strong></td><td>2015</td><td>Up to <strong>3.5 Gbps</strong></td><td>5 GHz</td></tr>
            <tr><td><strong>802.11ax / Wi-Fi 6</strong></td><td>2019</td><td>Up to <strong>9.6 Gbps</strong></td><td>2.4 / 5 GHz</td></tr>
            <tr><td><strong>Wi-Fi 6E</strong></td><td>2020</td><td>Up to <strong>9.6 Gbps</strong></td><td>2.4 / 5 / 6 GHz</td></tr>
            <tr><td><strong>802.11be / Wi-Fi 7</strong></td><td>2024–2025</td><td>Up to <strong>46 Gbps</strong></td><td>2.4 / 5 / 6 GHz</td></tr>
          </tbody>
        </table>
        <p><em>Note:</em> All rates above are maximum theoretical physical-layer rates; real-world user throughput is lower due to overhead, interference, and distance.</p>

        <h4>5G &amp; Wi-Fi 6 Are Complements — NOT Competitors (Slide 16)</h4>
        <p><strong>5G</strong> owns <em>wide-area outdoor mobility</em> with licensed spectrum and carrier-grade QoS. <strong>Wi-Fi 6 (802.11ax)</strong> owns <em>dense, low-cost indoor capacity</em> using unlicensed spectrum. Together they deliver seamless indoor + outdoor connectivity.</p>
        <ul>
          <li><strong>5G Service Pillars (MUST memorize acronyms!):</strong>
            <ul>
              <li><strong>eMBB</strong> = <em>enhanced Mobile Broadband</em> (high throughput: streaming, AR/VR)</li>
              <li><strong>URLLC</strong> = <em>Ultra-Reliable Low-Latency Communication</em> (autonomous cars, remote surgery, robotics)</li>
              <li><strong>mMTC</strong> = <em>massive Machine-Type Communications</em> (millions of low-power IoT sensors)</li>
            </ul>
          </li>
          <li><strong>Wi-Fi 6 Signature Technologies:</strong> <strong>OFDMA</strong> (multi-user subcarrier sharing), <strong>MU-MIMO</strong>, <strong>BSS Coloring</strong> (reduces co-channel interference in dense areas), and <strong>TWT</strong> (Target Wake Time, saves IoT/device battery).</li>
        </ul>

        <div class="callout callout-trap">
          <strong>Exam Trap:</strong> Do NOT say Wi-Fi 6 replaces 5G (or vice versa). Testbank Q10–Q14 and TB L1 Q5–Q7 repeatedly test that <strong>they complement each other</strong>: 5G = licensed / wide-area / outdoor / mobility; Wi-Fi 6 = unlicensed / indoor / local / high capacity.
        </div>
      `
    },
    {
      id: "mod-1-iot",
      title: "1.4 Internet of Things (IoT): Domains & Connectivity Matrix",
      slideRefs: "Lec 1, Slides 17–18",
      content: String.raw`
        <p>The <strong>Internet of Things (IoT)</strong> connects everyday physical objects—sensors, appliances, vehicles, and machines—to the internet so they can <strong>collect, share, and use data</strong>.</p>
        <p><strong>How IoT works (3-step pipeline):</strong> <strong>1. Sense</strong> (collect data with sensors) &rarr; <strong>2. Connect</strong> (send data over a network) &rarr; <strong>3. Analyze &amp; Act</strong> (software processes data and triggers actions).</p>

        <h4>The 10 IoT Application Domains (Slide 17)</h4>
        <ol>
          <li><strong>Smart Home:</strong> comfort, safety &amp; efficiency (smart lights, thermostats)</li>
          <li><strong>Smart City:</strong> intelligent urban infrastructure (streetlights, parking, traffic)</li>
          <li><strong>Healthcare &amp; Telemedicine:</strong> remote patient monitoring &amp; diagnosis</li>
          <li><strong>Industry / Smart Factory:</strong> automation, asset tracking &amp; predictive maintenance</li>
          <li><strong>Energy &amp; Smart Meters:</strong> energy monitoring &amp; load management</li>
          <li><strong>Security &amp; Surveillance:</strong> cameras, access control &amp; threat detection</li>
          <li><strong>Environmental Monitoring:</strong> air quality, weather &amp; water quality</li>
          <li><strong>Wearables:</strong> fitness bands, health tracking &amp; lifestyle devices</li>
          <li><strong>Transportation &amp; Logistics:</strong> fleet tracking, route optimization &amp; delivery</li>
          <li><strong>Agriculture:</strong> smart irrigation, crop monitoring &amp; precision farming</li>
        </ol>

        <h4>IoT Connectivity Technologies: Range vs. Data Rate/Power vs. Cost (Slide 18)</h4>
        <p>Choosing an IoT radio is always a tradeoff among <strong>range</strong> (horizontal axis: 1 m to 10+ km), <strong>data rate / power consumption</strong> (vertical axis: 1 kbps to 100+ Mbps), and <strong>cost</strong>:</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Technology</th>
              <th>Approx. Range</th>
              <th>Data Rate / Power</th>
              <th>Cost Tier</th>
              <th>Typical Use Cases</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>RFID / NFC</strong></td><td>~1 m</td><td>~1 kbps (ultra-low power)</td><td>Low</td><td>ID &amp; access cards, contactless payment</td></tr>
            <tr><td><strong>BLE (Bluetooth LE)</strong></td><td>~1–10 m</td><td>~10–100 kbps</td><td>Medium-Low</td><td>Wearables, fitness bands, beacons</td></tr>
            <tr><td><strong>Zigbee / Thread / Z-Wave</strong></td><td>~10–50 m</td><td>~10–250 kbps</td><td>Medium</td><td>Smart home mesh sensors, bulbs, locks</td></tr>
            <tr><td><strong>Bluetooth Classic</strong></td><td>~5–15 m</td><td>~1–3 Mbps</td><td>High</td><td>Audio streaming, headsets</td></tr>
            <tr><td><strong>UWB</strong></td><td>~10–40 m</td><td>~100 kbps–1 Mbps</td><td>Medium-High</td><td>Precise indoor positioning &amp; asset tags</td></tr>
            <tr><td><strong>Wi-Fi 4/5/6</strong></td><td>~20–100+ m</td><td>~10–100+ Mbps</td><td>High</td><td>Security cameras, gateways, smart TVs</td></tr>
            <tr><td><strong>Wi-Fi HaLow (802.11ah)</strong></td><td>~100 m–1 km</td><td>~1–10 Mbps</td><td>Medium-High</td><td>Extended-range smart campus / industrial IoT</td></tr>
            <tr><td><strong>Unlicensed LPWAN</strong> (LoRaWAN, Sigfox, MIOTY)</td><td>~100 m–10+ km</td><td>~1–50 kbps (very low power)</td><td>Low</td><td>Smart metering, agriculture, remote sensors</td></tr>
            <tr><td><strong>Licensed LPWAN</strong> (LTE-M, NB-IoT, RedCap)</td><td>~100 m–10+ km</td><td>~50 kbps–5 Mbps</td><td>Medium</td><td>Utility meters, logistics trackers, city sensors</td></tr>
            <tr><td><strong>Cellular Broadband</strong> (4G LTE, 5G NR; <em>3G legacy / phased out</em>)</td><td>~1 km–10+ km</td><td>~1–100+ Mbps (high power)</td><td>Highest</td><td>Connected cars, HD mobile cameras, gateways</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: "mod-1-channel-gain",
      title: "1.5 Wireless Channel Characteristics & Channel Gain",
      slideRefs: "Lec 1, Slides 19–22",
      content: String.raw`
        <p><strong>Channel gain</strong> describes how much of the transmitted signal survives the trip through the wireless channel and reaches the receiver. Higher channel gain means a stronger signal and better link quality; lower channel gain means heavier attenuation and a weaker, noisier link.</p>

        <h4>Channel Gain in Decibels (dB) — Intuition Check</h4>
        <p>Because channel gain is usually a tiny fraction (less than 1), wireless engineers express it in <strong>negative dB</strong>. A <strong>less negative</strong> number means a <strong>stronger</strong> signal!</p>
        <ul>
          <li>Example (<em>Midterm 2025–2026</em>): Link A = \(-60\text{ dB}\) vs. Link B = \(-80\text{ dB}\). Since \(-60 > -80\), Link A is <strong>\(20\text{ dB}\) (\(100\times\)) stronger</strong> than Link B!</li>
        </ul>

        <h4>Four Factors Influencing Channel Gain (Midterm 2024–2025 Q3 — 2 pts!)</h4>
        <ol>
          <li><strong>Path Loss:</strong> Signal attenuation caused by the <strong>distance</strong> between transmitter and receiver (waves spread out over area).</li>
          <li><strong>Shadowing:</strong> Additional signal loss caused by <strong>large obstacles</strong> such as buildings, hills, or trees.</li>
          <li><strong>Multipath Fading:</strong> Reflections, refractions, and diffraction create multiple arriving copies that cause <strong>constructive and destructive interference</strong>.</li>
          <li><strong>Doppler Shift:</strong> <strong>Relative motion</strong> between transmitter and receiver shifts the received frequency and causes time-varying signal fluctuations.</li>
        </ol>

        <div class="diagram-slot" data-diagram="channel-gain-distance"></div>

        <h4>Large-Scale vs. Small-Scale Channel Gain (Slides 20–21)</h4>
        <ul>
          <li><strong>Large-Scale Gain (slow changes over long distances):</strong> Equals <strong>Path Loss + Shadowing</strong>. Determines average coverage area and cell range.</li>
          <li><strong>Small-Scale Gain (rapid fluctuations over short distances/time):</strong> Caused by <strong>Multipath Fading</strong> (plus Doppler motion). Causes sudden signal dips over distances of just half a wavelength.</li>
        </ul>

        <div class="callout callout-high-yield">
          <strong>Repeated Exam Question (Final 2024–2025 MCQ 2, Midterm &amp; Testbank):</strong> <em>"What does large-scale wireless gain account for?"</em> &rarr; <strong>Path loss and shadowing</strong> (NOT multipath or Doppler—those are small-scale!).
        </div>

        <h4>Six Applications of Channel Gain (Slide 21)</h4>
        <p>Knowing channel gain matters because it: (1) affects <strong>SNR</strong>, (2) influences <strong>data rate</strong>, (3) impacts <strong>error performance</strong> (BER), (4) enables <strong>link adaptation</strong> (AMC), (5) guides <strong>beamforming</strong>, and (6) drives <strong>power control</strong>.</p>

        <h4>Four Fundamental Characteristics of Wireless Environments (Slide 22)</h4>
        <ol>
          <li><strong>Time-Varying Environment:</strong> Channel quality changes over time with mobility, obstacles, interference, and location.</li>
          <li><strong>Broadcast Nature of the Channel:</strong> Signals radiate openly through the air; many users share the same medium, so <strong>multiple access methods</strong> are needed to prevent collisions.</li>
          <li><strong>Less-Secure Environment:</strong> Open-air signals are much easier to intercept/eavesdrop than wired cables, requiring <strong>encryption and authentication</strong>.</li>
          <li><strong>Static or Mobile Nodes:</strong> Networks must simultaneously support fixed nodes (base station towers, security cameras) and moving nodes (smartphones, drones, cars).</li>
        </ol>
      `
    },
    {
      id: "mod-1-topologies",
      title: "1.6 Wireless System Types, Topologies & the 2×2 Taxonomy",
      slideRefs: "Lec 1, Slides 23–26",
      content: String.raw`
        <h4>Nomadic vs. Mobile Systems (Slide 23)</h4>
        <ul>
          <li><strong>Nomadic Systems:</strong> User/device is mostly <strong>stationary</strong> during communication. Emphasizes fast short-range local links (<strong>WLAN</strong>, <strong>WPAN</strong>). Examples: Wi-Fi hotspots, Bluetooth, home/office WLAN.</li>
          <li><strong>Mobile Systems:</strong> Communication continues <strong>while moving</strong>, designed for wide-area <strong>handoff</strong> between cells. Examples: 3G, 4G, 5G, 6G cellular networks, connected vehicles.</li>
        </ul>

        <h4>Four Elements of a Wireless Network (Slide 25)</h4>
        <p>Flow: <strong>Wireless Host</strong> (smartphone, laptop, tablet, IoT sensor) &rarr; <strong>Wireless Link</strong> (radio signal through air) &rarr; <strong>Base Station / Access Point</strong> (coordinates coverage area) &rarr; <strong>Network Infrastructure</strong> (core network, Internet, WAN, cloud).</p>

        <div class="diagram-slot" data-diagram="network-topologies"></div>

        <h4>The 2&times;2 Wireless Network Taxonomy (Slide 26 — Classic Exam Matrix!)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th></th>
              <th>Single Hop (1 direct wireless link)</th>
              <th>Multiple Hops (relayed through nodes)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>With Infrastructure</strong><br><em>(Uses AP / BS)</em></td>
              <td><strong>Infrastructure Single-Hop</strong><br>Host &rarr; AP/BS &rarr; Internet<br><em>Examples:</em> Wi-Fi with AP, Cellular (4G/5G), WiMAX</td>
              <td><strong>Infrastructure Multi-Hop</strong><br>Host &rarr; Relay &rarr; Relay &rarr; Gateway/AP &rarr; Internet<br><em>Examples:</em> Wireless Mesh with gateway, Multi-hop backhaul, Community mesh</td>
            </tr>
            <tr>
              <td><strong>Without Infrastructure</strong><br><em>(No AP / BS)</em></td>
              <td><strong>Ad Hoc Single-Hop</strong><br>Device &harr; Device directly<br><em>Examples:</em> Bluetooth, Wi-Fi Direct, simple ad hoc links</td>
              <td><strong>Ad Hoc Multi-Hop</strong><br>Device &harr; Device &harr; Device (no fixed BS)<br><em>Examples:</em> <strong>MANET</strong>, <strong>VANET</strong>, multi-hop sensor networks</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-high-yield">
          <strong>Midterm 2025–2026 Exact Scenarios:</strong>
          <ul>
            <li>Phone connected to a Wi-Fi AP wired to an ISP &rarr; <strong>Infrastructure, single hop</strong>.</li>
            <li>Cars exchanging safety messages in a <strong>VANET</strong> with no base station &rarr; <strong>No infrastructure, multiple hops</strong> (Ad Hoc Multi-Hop).</li>
          </ul>
        </div>
      `
    },
    {
      id: "mod-1-cellular-supplement",
      title: "1.7 Exam-Essential Supplement: Cellular Concepts & Frequency Reuse",
      slideRefs: "Out-of-Deck Supplement — Tested in Final 2024–2025 (10 pts!) & Final 2025–2026 (11.5 pts!)",
      content: String.raw`
        <div class="callout callout-trap">
          <strong>CRITICAL EXAM ALERT (Not in Lecture 1 PDF!):</strong> Cellular architecture, frequency reuse math, and queueing theory did <strong>NOT</strong> appear in the 8 uploaded lecture decks—yet they accounted for <strong>16.5 / 50 marks (33%!)</strong> of <em>Mobile Final 2025–2026</em> and <strong>10 / 80 marks</strong> of <em>Final 2024–2025</em>! Master every definition and formula in Sections 1.7 and 1.8.
        </div>

        <h4>Why Cellular? (From Early Systems to Hexagons)</h4>
        <p>Early pre-cellular mobile systems used a single high-power transmitter covering an entire city with very few channels. Result: <strong>severe congestion and limited capacity</strong> (<em>Final 2025–2026 MCQ 41</em>). The cellular breakthrough splits the geographic area into smaller zones called <strong>cells</strong> (<em>MCQ 42</em>), each served by a low-power base station (BS), allowing the <strong>same radio frequencies to be reused</strong> at a safe distance—dramatically multiplying total capacity!</p>

        <h4>Why Regular Hexagons?</h4>
        <p>A real omnidirectional antenna approximates a circle, but circles leave gaps or overlap when tiled. A <strong>regular hexagon</strong> is chosen because it closely approximates a circle while <strong>tessellating (tiling) a flat plane perfectly with no gaps or overlaps</strong> (<em>Final 2025–2026 MCQ 48</em>). For a hexagon of radius \(R\) (center to vertex):</p>
        <div class="math-block">$$A_{\text{cell}} = \frac{3\sqrt{3}}{2}\,R^2 \approx 2.598\,R^2$$</div>

        <div class="diagram-slot" data-diagram="cellular-reuse"></div>

        <h4>Frequency Reuse, Clusters &amp; Co-Channel Cells</h4>
        <ul>
          <li><strong>Cluster (size \(N\)):</strong> A group of \(N\) <em>adjacent</em> cells that collectively use <strong>ALL available system frequencies with NO reuse inside the cluster</strong>—every cell in a cluster gets a <strong>unique</strong> subset of channels! Valid cluster sizes satisfy:
            <div class="math-block">$$N = i^2 + ij + j^2 \qquad (i, j \in \{0, 1, 2, \ldots\}) \;\Rightarrow\; N \in \{1, 3, 4, 7, 9, 12, 13, 16, 19, \ldots\}$$</div>
            <em>(\(N = 7\) is the most common exam value: \(i=2, j=1 \Rightarrow 4 + 2 + 1 = 7\).)</em>
          </li>
          <li><strong>Co-Channel Cells:</strong> Cells in <em>different</em> clusters that <strong>reuse the exact same frequency set</strong>. They are separated by the <strong>reuse distance \(D\)</strong>:
            <div class="math-block">$$D = R\sqrt{3N}, \qquad Q = \frac{D}{R} = \sqrt{3N}$$</div>
            where \(Q\) is the <strong>co-channel reuse ratio</strong> (higher \(N \Rightarrow\) larger \(D\) &amp; \(Q \Rightarrow\) lower co-channel interference, but fewer channels per cell!).
          </li>
          <li><strong>Channels per Cell &amp; System Capacity:</strong> If total available channels \(= S\) and there are \(K_{\text{cells}}\) total cells in the service area:
            <div class="math-block">$$k = \frac{S}{N} \text{ (channels/cell)}, \qquad M = \frac{K_{\text{cells}}}{N} \text{ (clusters)}, \qquad C = M \cdot S = K_{\text{cells}} \cdot k \text{ (max simultaneous calls)}$$</div>
          </li>
        </ul>

        <div class="callout callout-trap">
          <strong>Two Costly Final 2025–2026 Student Mistakes:</strong>
          <ol>
            <li><strong>Cluster vs. Co-Channel Trap (MCQ 49):</strong> A <em>cluster</em> is cells using <strong>UNIQUE</strong> frequencies (NOT the same frequency—that defines <em>co-channel</em> cells!).</li>
            <li><strong>Total Area Trap (Q2.2):</strong> Don't forget to multiply the area of <strong>one</strong> hexagon \(\left(\frac{3\sqrt{3}}{2}R^2\right)\) by the <strong>TOTAL number of cells</strong> (\(K_{\text{cells}}\))!</li>
          </ol>
        </div>

        <h4>Cellular Architecture, Channels, Cell Sizes &amp; Handoff (Final 2025–2026 MCQs 43–50)</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Concept</th>
              <th>Exam-Tested Definition &amp; Key Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Forward Channel (Downlink)</strong></td>
              <td>Carries info from <strong>Base Station (BS) &rarr; Mobile Station (MS)</strong> (<em>MCQ 43</em>).</td>
            </tr>
            <tr>
              <td><strong>Reverse Channel (Uplink)</strong></td>
              <td>Carries info from <strong>Mobile Station (MS) &rarr; Base Station (BS)</strong>.</td>
            </tr>
            <tr>
              <td><strong>Control Channel vs. Traffic Channel</strong></td>
              <td><strong>Control channels</strong> carry signaling: <strong>call setup &amp; initiation</strong>, registration, paging (<em>MCQ 44</em>). <strong>Traffic channels</strong> carry actual user voice or data.</td>
            </tr>
            <tr>
              <td><strong>MSC (Mobile Switching Center)</strong></td>
              <td>Central coordinator that connects multiple BSs, manages handoffs, and is primarily responsible for <strong>routing/switching calls</strong> to/from the PSTN and other mobile users (<em>MCQ 45</em>).</td>
            </tr>
            <tr>
              <td><strong>Cell Size Hierarchy</strong></td>
              <td>
                <strong>Macrocell</strong> (km–tens of km): wide-area outdoor/highways/rural.<br>
                <strong>Microcell</strong> (hundreds of m–1 km): dense urban streets.<br>
                <strong>Picocell</strong> (tens of m): high-density indoor areas like <strong>shopping malls</strong>, offices, airports, stadiums (<em>MCQ 47</em>).<br>
                <strong>Femtocell</strong> (10–30 m): homes &amp; small offices (user-deployed).
              </td>
            </tr>
            <tr>
              <td><strong>Hard Handoff</strong></td>
              <td><strong>"Break-before-make"</strong>: disconnects from old BS before connecting to new BS (typical in FDMA/TDMA/GSM).</td>
            </tr>
            <tr>
              <td><strong>Soft Handoff</strong></td>
              <td><strong>"Make-before-break"</strong>: connects to the target BS <em>before</em> dropping the serving BS (used in CDMA/WCDMA; smoother, fewer dropped calls) (<em>MCQ 50</em>).</td>
            </tr>
          </tbody>
        </table>

        <h4>1G–5G Quick Cellular Reference (Cheat Strip)</h4>
        <p><strong>1G</strong> = Analog FM voice (AMPS) &middot; <strong>2G</strong> = Digital voice + SMS (GSM, TDMA/FDMA) &middot; <strong>3G</strong> = Mobile internet (UMTS/WCDMA, CDMA2000; soft handoff) &middot; <strong>4G</strong> = All-IP LTE/OFDMA broadband &middot; <strong>5G</strong> = 5G NR (eMBB, URLLC, mMTC).</p>
      `
    },
    {
      id: "mod-1-queueing-supplement",
      title: "1.8 Exam-Essential Supplement: Traffic Engineering & Queueing Theory",
      slideRefs: "Out-of-Deck Supplement — Tested in Final 2025–2026 (10 MCQs = 5 pts!)",
      content: String.raw`
        <div class="callout callout-high-yield">
          <strong>High-Yield Alert:</strong> Ten consecutive MCQs (51–60) on <em>Mobile Final 2025–2026</em> tested Traffic Engineering, <code>M/M/1</code> queues, and <code>M/M/c/c</code> Erlang-B loss systems! Understand the intuition and Kendall notation cold.
        </div>

        <h4>Origins, Purpose &amp; Provisioning Tradeoffs (MCQs 51–54)</h4>
        <ul>
          <li><strong>Origin:</strong> Teletraffic engineering was originally developed in the early 1900s by A. K. Erlang for <strong>telephone switches</strong> (sizing trunk lines/operators) (<em>MCQ 51</em>).</li>
          <li><strong>What queueing theory analyzes:</strong> arrival rates (\(\lambda\)), service times (\(\mu\)), number of servers/channels (\(c\)), queue/system capacity (\(K\)), waiting times, and blocking probabilities—it does <strong>NOT</strong> analyze physical-layer <strong>SNR</strong>! (<em>MCQ 52</em>).</li>
          <li><strong>Main benefit:</strong> <strong>Capacity planning</strong>—choosing the right number of channels to hit delay or blocking targets (<em>MCQ 53</em>).</li>
          <li><strong>Over-provisioning vs. Under-provisioning:</strong> Allocating <em>too many</em> channels causes <strong>wasted resources &amp; higher cost</strong> (idle capacity) (<em>MCQ 54</em>). Allocating <em>too few</em> causes congestion, long queues, and high call blocking/dropping.</li>
        </ul>

        <h4>Kendall Notation: <code>A / B / c / K</code></h4>
        <p>Every queue is summarized by four (sometimes three, omitting \(K=\infty\)) symbols:</p>
        <ul>
          <li><strong>A</strong> = Arrival process (<strong>M</strong> = Markovian / Memoryless &rArr; <strong>Poisson</strong> arrivals, exponential inter-arrival times)</li>
          <li><strong>B</strong> = Service time distribution (<strong>M</strong> = Markovian / Memoryless &rArr; <strong>Exponential</strong> service times)</li>
          <li><strong>c</strong> = Number of parallel servers (e.g., radio channels)</li>
          <li><strong>K</strong> = Total system capacity (servers + waiting buffer). If omitted, \(K = \infty\) (infinite waiting room).</li>
        </ul>

        <div class="diagram-slot" data-diagram="mm1-queue-model"></div>

        <h4>Model 1: <code>M/M/1</code> Single-Server Infinite Queue (MCQs 55–58)</h4>
        <ul>
          <li><strong>Arrivals:</strong> <strong>Poisson</strong> with average rate \(\lambda\) (arrivals per unit time).</li>
          <li><strong>Service times:</strong> <strong>Exponential</strong> with average service rate \(\mu\) (served per unit time; mean service time \(= 1/\mu\)).</li>
          <li><strong>"1":</strong> Exactly <strong>one server</strong> (and infinite waiting buffer, since \(K\) is omitted).</li>
          <li><strong>Utilization factor (traffic intensity):</strong>
            <div class="math-block">$$\rho = \frac{\lambda}{\mu} \qquad (\text{Stability requires } \rho < 1)$$</div>
            If \(\rho \ge 1\), arrivals outpace service and the queue grows without bound!
          </li>
          <li><strong>Key Steady-State Metrics (for \(\rho < 1\)):</strong>
            <div class="math-block">$$L = \frac{\rho}{1-\rho}, \qquad L_q = \frac{\rho^2}{1-\rho}, \qquad W = \frac{1}{\mu-\lambda} = \frac{L}{\lambda}, \qquad W_q = \frac{\lambda}{\mu(\mu-\lambda)} = \frac{L_q}{\lambda}$$</div>
            <em>Little's Law connects counts and times: \(L = \lambda W\) and \(L_q = \lambda W_q\).</em>
          </li>
        </ul>

        <h4>Model 2: <code>M/M/c/c</code> Erlang-B Loss System (MCQs 59–60)</h4>
        <ul>
          <li><strong>System type:</strong> Pure <strong>Loss System</strong> (NOT an infinite queue!). It has \(c\) channels and total system capacity \(K = c\)—meaning <strong>ZERO waiting room</strong> (no queue buffer).</li>
          <li>If an incoming call finds all \(c\) channels busy, it is <strong>blocked (lost/dropped)</strong> immediately! This models circuit-switched cellular voice trunks accurately.</li>
          <li><strong>Offered Traffic (in Erlangs):</strong> \(A = \frac{\lambda}{\mu}\) (dimensionless unit: <strong>Erlangs</strong>; 1 Erlang = 1 channel continuously occupied for 100% of the observation period).</li>
          <li><strong>Erlang-B Blocking Probability:</strong>
            <div class="math-block">$$P_B(c, A) = \frac{A^c / c!}{\displaystyle\sum_{k=0}^{c} A^k / k!}$$</div>
            Carried traffic \(= A(1 - P_B)\); blocked traffic \(= A \cdot P_B\).
          </li>
        </ul>

        <div class="callout callout-trap">
          <strong>Final 2025–2026 Exam Traps (MCQs 59–60):</strong>
          <ul>
            <li><strong>MCQ 59:</strong> <code>M/M/c/c</code> is a <strong>Loss system</strong> (students mistakenly picked "Infinite queue"!).</li>
            <li><strong>MCQ 60:</strong> <em>"In M/M/c/c, the second c represents:"</em> Formally in Kendall notation \(A/B/c/K\), the 4th field \(K=c\) is <strong>total system capacity</strong> (\(c\) channels + 0 waiting spots). On the professor's paper, the accepted answer key is <strong>Queue size</strong> (watch that phrasing!).</li>
          </ul>
        </div>
      `
    }
  ],

  formulas: [
    {
      name: "Hexagonal Cell Area",
      latex: String.raw`A_{\text{cell}} = \frac{3\sqrt{3}}{2}\,R^2 \approx 2.598\,R^2`,
      variables: [
        { symbol: "R", desc: "Hexagon radius (center to vertex)", unit: "km or m" },
        { symbol: String.raw`A_{\text{cell}}`, desc: "Area of one regular hexagonal cell", unit: "km² or m²" }
      ],
      notes: "Multiply by total number of cells for total covered area!"
    },
    {
      name: "Total Geographic Coverage Area",
      latex: String.raw`A_{\text{total}} = K_{\text{cells}} \cdot A_{\text{cell}} = K_{\text{cells}} \cdot \frac{3\sqrt{3}}{2}\,R^2`,
      variables: [
        { symbol: String.raw`K_{\text{cells}}`, desc: "Total number of cells in the system", unit: "cells" }
      ],
      notes: "Tested verbatim in Final 2024–2025 Q1.2 and Final 2025–2026 Q2.2."
    },
    {
      name: "Valid Cluster Size",
      latex: String.raw`N = i^2 + ij + j^2 \quad (i, j \in \{0, 1, 2, \ldots\})`,
      variables: [
        { symbol: "N", desc: "Cluster size (frequency reuse factor)", unit: "cells/cluster" },
        { symbol: "i, j", desc: "Non-negative integers giving step shifts along hex axes", unit: "dimensionless" }
      ],
      notes: "Common values: N = 1, 3, 4, 7, 9, 12, 13, 16, 19."
    },
    {
      name: "Reuse Distance & Co-Channel Reuse Ratio",
      latex: String.raw`D = R\sqrt{3N}, \qquad Q = \frac{D}{R} = \sqrt{3N}`,
      variables: [
        { symbol: "D", desc: "Center-to-center distance between nearest co-channel cells", unit: "km or m" },
        { symbol: "Q", desc: "Co-channel reuse ratio (interference tradeoff)", unit: "dimensionless" }
      ],
      notes: "Larger N increases D and Q, lowering co-channel interference."
    },
    {
      name: "Channels per Cell & Total System Capacity",
      latex: String.raw`k = \frac{S}{N}, \qquad M = \frac{K_{\text{cells}}}{N}, \qquad C = M \cdot S = K_{\text{cells}} \cdot k`,
      variables: [
        { symbol: "S", desc: "Total allocated duplex channels", unit: "channels" },
        { symbol: "k", desc: "Channels allocated per cell", unit: "ch/cell" },
        { symbol: "M", desc: "Number of times the cluster is replicated", unit: "clusters" },
        { symbol: "C", desc: "Maximum simultaneous (concurrent) calls", unit: "calls" }
      ],
      notes: "Works even when K_cells is not an exact multiple of N: C = K_cells × (S/N)."
    },
    {
      name: "M/M/1 Queue Utilization & Metrics",
      latex: String.raw`\rho = \frac{\lambda}{\mu}, \quad L = \frac{\rho}{1-\rho}, \quad L_q = \frac{\rho^2}{1-\rho}, \quad W = \frac{1}{\mu-\lambda}, \quad W_q = \frac{\lambda}{\mu(\mu-\lambda)}`,
      variables: [
        { symbol: String.raw`\lambda`, desc: "Average Poisson arrival rate", unit: "arrivals/s (or /min)" },
        { symbol: String.raw`\mu`, desc: "Average exponential service rate", unit: "services/s (or /min)" },
        { symbol: String.raw`\rho`, desc: "Utilization factor (must satisfy ρ < 1 for stability)", unit: "dimensionless" },
        { symbol: "L, L_q", desc: "Avg. customers in system / waiting in queue", unit: "customers" },
        { symbol: "W, W_q", desc: "Avg. time in system / waiting in queue (Little's Law: L = λW)", unit: "s (or min)" }
      ],
      notes: "M/M/1 has 1 server and an infinite waiting buffer."
    },
    {
      name: "M/M/c/c Erlang-B Blocking Probability",
      latex: String.raw`P_B(c, A) = \frac{A^c / c!}{\sum_{k=0}^{c} A^k / k!}, \qquad A = \frac{\lambda}{\mu}`,
      variables: [
        { symbol: "c", desc: "Number of servers/channels (= total system capacity K)", unit: "channels" },
        { symbol: "A", desc: "Offered traffic intensity", unit: "Erlangs" },
        { symbol: String.raw`P_B`, desc: "Probability an arriving call is blocked (lost)", unit: "dimensionless (0–1)" }
      ],
      notes: "No waiting room: blocked calls are lost (Erlang-B loss system)."
    }
  ],

  workedExamples: [
    {
      id: "we-1-1",
      title: "Cellular Coverage, Channels/Cell & Concurrent Calls (32 Cells)",
      source: "[Final 2024–2025 Q1.2 — 10 pts]",
      problem: String.raw`Assume a cellular system of <strong>32 cells</strong> with a hexagonal cell radius of \(R = 1.6\text{ km}\), total frequency bandwidth supporting <strong>336 traffic channels</strong>, and a frequency reuse factor of \(N = 7\). Find: <strong>(A)</strong> Total geographic area covered, <strong>(B)</strong> Channels per cell, and <strong>(C)</strong> Total concurrent calls supported.`,
      steps: [
        String.raw`<strong>Part A — Area of one hexagonal cell:</strong> \(A_{\text{cell}} = \frac{3\sqrt{3}}{2}R^2 = \frac{3\sqrt{3}}{2}(1.6)^2 = \frac{3\sqrt{3}}{2}(2.56) = 3.84\sqrt{3} \approx 6.651\text{ km}^2\).`,
        String.raw`<strong>Part A — Multiply by total cells (32):</strong> \(A_{\text{total}} = 32 \times 3.84\sqrt{3} = 122.88\sqrt{3} \approx \mathbf{212.83\text{ km}^2}\).`,
        String.raw`<strong>Part B — Channels per cell:</strong> \(k = \frac{S}{N} = \frac{336}{7} = \mathbf{48\text{ channels/cell}}\).`,
        String.raw`<strong>Part C — Total concurrent calls:</strong> Number of clusters \(M = \frac{32}{7} \approx 4.5714\). Total capacity \(C = M \times S = \frac{32}{7} \times 336 = 32 \times 48 = \mathbf{1{,}536\text{ concurrent calls}}\).`,
        String.raw`<em>Bonus check — Reuse distance:</em> \(D = R\sqrt{3N} = 1.6\sqrt{21} \approx 7.33\text{ km}\) (\(Q = \sqrt{21} \approx 4.58\)).`
      ],
      answer: String.raw`A: <strong>212.83 km&sup2;</strong> (\(122.88\sqrt{3}\text{ km}^2\)) &middot; B: <strong>48 channels/cell</strong> &middot; C: <strong>1,536 concurrent calls</strong>`
    },
    {
      id: "we-1-2",
      title: "Cellular Reuse & Capacity (49 Cells — Direct Repeat Template!)",
      source: "[Final 2025–2026 Q2.2 — 7 pts]",
      problem: String.raw`A cellular communication system consists of <strong>49 cells</strong>, each with radius \(R = 2\text{ km}\). It uses a reuse factor \(N = 7\) and has <strong>420 available channels</strong>. Calculate: <strong>(a)</strong> Total geographic area covered, <strong>(b)</strong> Channels per cell, and <strong>(c)</strong> Maximum simultaneous calls.`,
      steps: [
        String.raw`<strong>(a) Area of one hexagon:</strong> \(A_{\text{cell}} = \frac{3\sqrt{3}}{2}(2)^2 = \frac{3\sqrt{3}}{2}(4) = 6\sqrt{3} \approx 10.392\text{ km}^2\).`,
        String.raw`<strong>(a) Total area (49 cells):</strong> \(A_{\text{total}} = 49 \times 6\sqrt{3} = 294\sqrt{3} \approx \mathbf{509.22\text{ km}^2}\). <em>(Don't stop at \(6\sqrt{3}\)!)</em>`,
        String.raw`<strong>(b) Channels per cell:</strong> \(k = \frac{420}{7} = \mathbf{60\text{ channels/cell}}\).`,
        String.raw`<strong>(c) Maximum simultaneous calls:</strong> \(M = \frac{49}{7} = 7\) exact clusters, so \(C = 7 \times 420 = 49 \times 60 = \mathbf{2{,}940\text{ simultaneous calls}}\).`,
        String.raw`<em>Bonus check — Reuse distance:</em> \(D = 2\sqrt{21} \approx 9.17\text{ km}\).`
      ],
      answer: String.raw`(a) <strong>509.22 km&sup2;</strong> (\(294\sqrt{3}\text{ km}^2\)) &middot; (b) <strong>60 channels/cell</strong> &middot; (c) <strong>2,940 simultaneous calls</strong>`
    },
    {
      id: "we-1-3",
      title: "Channel Gain Comparison in Decibels",
      source: "[Midterm 2025–2026]",
      problem: String.raw`Link A has a channel gain of \(-60\text{ dB}\) and Link B has a channel gain of \(-80\text{ dB}\). Which link has the stronger received signal, and by how many times (linear power ratio)?`,
      steps: [
        String.raw`Compare the two dB values directly: \(-60\text{ dB} > -80\text{ dB}\), so <strong>Link A is stronger</strong> (less attenuation).`,
        String.raw`Difference in dB: \(\Delta G_{\text{dB}} = (-60) - (-80) = +20\text{ dB}\).`,
        String.raw`Convert dB difference to linear power ratio: \(10^{\Delta G_{\text{dB}}/10} = 10^{20/10} = 10^2 = \mathbf{100\times}\).`
      ],
      answer: String.raw`<strong>Link A (\(-60\text{ dB}\))</strong> has a stronger received signal by <strong>20 dB (100&times; higher power)</strong>.`
    },
    {
      id: "we-1-4",
      title: "M/M/1 Queue Performance Analysis",
      source: "[Exam-Essential Practice]",
      problem: String.raw`A base station signaling channel behaves like an <strong>M/M/1</strong> queue with Poisson arrival rate \(\lambda = 8\text{ requests/s}\) and exponential service rate \(\mu = 10\text{ requests/s}\). Find \(\rho\), \(L\), \(L_q\), \(W\), and \(W_q\).`,
      steps: [
        String.raw`<strong>Utilization:</strong> \(\rho = \frac{\lambda}{\mu} = \frac{8}{10} = \mathbf{0.8}\) (80% busy; stable since \(\rho < 1\)).`,
        String.raw`<strong>Avg. in system (\(L\)):</strong> \(L = \frac{\rho}{1-\rho} = \frac{0.8}{0.2} = \mathbf{4\text{ requests}}\).`,
        String.raw`<strong>Avg. in queue (\(L_q\)):</strong> \(L_q = \frac{\rho^2}{1-\rho} = \frac{0.64}{0.2} = \mathbf{3.2\text{ requests}}\).`,
        String.raw`<strong>Avg. time in system (\(W\)):</strong> \(W = \frac{1}{\mu - \lambda} = \frac{1}{10-8} = \mathbf{0.5\text{ s}}\) (check Little's Law: \(L/\lambda = 4/8 = 0.5\text{ s}\)).`,
        String.raw`<strong>Avg. waiting time in queue (\(W_q\)):</strong> \(W_q = \frac{L_q}{\lambda} = \frac{3.2}{8} = \mathbf{0.4\text{ s}}\) (400 ms wait + 100 ms service = 500 ms total!).`
      ],
      answer: String.raw`\(\rho = 0.8\), \(L = 4\), \(L_q = 3.2\), \(W = 0.5\text{ s}\), \(W_q = 0.4\text{ s}\)`
    },
    {
      id: "we-1-5",
      title: "M/M/c/c Erlang-B Call Blocking Probability",
      source: "[Exam-Essential Practice]",
      problem: String.raw`A tiny rural cell has \(c = 2\) voice channels and NO waiting queue (<code>M/M/2/2</code> loss system). Calls arrive at \(\lambda = 1\text{ call/min}\) with average duration \(1/\mu = 1\text{ min}\). Find the offered traffic \(A\), blocking probability \(P_B\), and carried traffic.`,
      steps: [
        String.raw`<strong>Service rate:</strong> \(\mu = 1\text{ call/min}\), so offered traffic \(A = \frac{\lambda}{\mu} = \frac{1}{1} = \mathbf{1\text{ Erlang}}\).`,
        String.raw`<strong>Erlang-B denominator (\(k = 0, 1, 2\)):</strong> \(\frac{1^0}{0!} + \frac{1^1}{1!} + \frac{1^2}{2!} = 1 + 1 + 0.5 = 2.5\).`,
        String.raw`<strong>Erlang-B numerator (\(k = c = 2\)):</strong> \(\frac{1^2}{2!} = 0.5\).`,
        String.raw`<strong>Blocking probability:</strong> \(P_B = \frac{0.5}{2.5} = \mathbf{0.20 = 20\%}\) (1 in 5 calls is dropped!).`,
        String.raw`<strong>Carried traffic:</strong> \(A_{\text{carried}} = A(1 - P_B) = 1 \times 0.8 = \mathbf{0.8\text{ Erlangs}}\).`
      ],
      answer: String.raw`\(A = 1\text{ Erlang}\), <strong>\(P_B = 20\%\)</strong>, carried traffic = <strong>0.8 Erlangs</strong>`
    }
  ],

  comparisons: [
    {
      title: "Infrastructure vs. Ad Hoc vs. Wireless Mesh Networks (Lec 1, Slide 24)",
      headers: ["Feature", "Infrastructure", "Ad Hoc", "Mesh"],
      rows: [
        ["Central controller", "Yes (AP / BS)", "No", "Partial-distributed"],
        ["Topology", "Star", "Peer-to-peer", "Multi-hop mesh"],
        ["Mobility / Handoff", "Strong", "Limited", "Moderate"],
        ["Deployment style", "Planned", "Fast temporary", "Scalable coverage (self-healing)"],
        ["Example use", "Wi-Fi AP, Cellular", "Bluetooth, emergency, MANET/VANET", "Smart city, campus"]
      ]
    },
    {
      title: "5G vs. Wi-Fi 6 (802.11ax) — Complementary Partners (Lec 1, Slide 16)",
      headers: ["Aspect", "5G", "Wi-Fi 6 (802.11ax)"],
      rows: [
        ["Spectrum", "Licensed spectrum", "Unlicensed spectrum (2.4 / 5 GHz; 6E adds 6 GHz)"],
        ["Coverage / Area", "Wide-area outdoor coverage", "High-capacity indoor wireless LAN"],
        ["Mobility / Cost", "Seamless mobility & handover", "Lower-cost local deployment"],
        ["Key Technologies", "eMBB, URLLC, mMTC, Network Slicing", "OFDMA, MU-MIMO, BSS Coloring, TWT"],
        ["Security / Density", "Carrier-grade security & QoS", "Best for dense indoor spaces"],
        ["Best For", "Transportation, public networks, massive IoT", "Homes, offices, retail, campuses, AR/VR"]
      ]
    },
    {
      title: "M/M/1 Queue vs. M/M/c/c Erlang-B Loss System (Exam Supplement)",
      headers: ["Feature", "M/M/1", "M/M/c/c (Erlang-B)"],
      rows: [
        ["Arrival / Service", "Poisson / Exponential", "Poisson / Exponential"],
        ["Number of servers", "1 server", "c parallel servers (channels)"],
        ["Waiting buffer", "Infinite (K = ∞)", "Zero waiting room (K = c)"],
        ["When system is full", "Customers wait in queue", "Arrivals are blocked / lost (Loss system)"],
        ["Key metric", "Utilization ρ = λ/μ (<1), L, W", "Blocking probability P_B, traffic A (Erlangs)"],
        ["Typical use", "Packet buffers, signaling queues", "Circuit-switched cellular voice channels"]
      ]
    }
  ],

  examTraps: [
    {
      title: "Large-Scale Gain ≠ Multipath!",
      detail: String.raw`<strong>Large-scale channel gain</strong> = <strong>Path loss + Shadowing</strong> only. Multipath fading and Doppler shift belong to <strong>small-scale fading</strong>.`
    },
    {
      title: "Forgetting to Multiply Hex Area by Total Cell Count",
      detail: String.raw`In Final 2025–2026 Q2.2, students wrote \(6\sqrt{3}\text{ km}^2\) (area of <em>one</em> cell) and forgot to multiply by 49! Always check whether the question asks for <em>one cell</em> or the <em>total geographic area</em>.`
    },
    {
      title: "Cluster vs. Co-Channel Cells",
      detail: String.raw`A <strong>cluster</strong> is a group of \(N\) adjacent cells using <strong>UNIQUE</strong> frequencies (zero reuse inside). <strong>Co-channel cells</strong> are cells in <em>different</em> clusters that use the <strong>SAME</strong> frequency.`
    },
    {
      title: "M/M/c/c Is a LOSS System (NOT Infinite Queue!)",
      detail: String.raw`In Kendall notation <code>A/B/c/K</code>, when \(K = c\) there are <strong>zero waiting spaces</strong>. Calls arriving when all \(c\) channels are busy are <strong>blocked/lost</strong> (Erlang-B). Also note on Final 2025–2026 MCQ 60, the key maps the second <code>c</code> to <em>Queue size</em> (strictly total system capacity).`
    },
    {
      title: "Negative dB Gains: Less Negative = Stronger!",
      detail: String.raw`Students sometimes confuse magnitude and value. \(-60\text{ dB}\) is <strong>20 dB (100&times;) stronger</strong> than \(-80\text{ dB}\), because \(-60 > -80\).`
    },
    {
      title: "Soft vs. Hard Handoff",
      detail: String.raw`<strong>Soft handoff</strong> = <em>make-before-break</em> (connect new BS first, then drop old). <strong>Hard handoff</strong> = <em>break-before-make</em> (drop old BS first).`
    },
    {
      title: "Queueing Theory Does NOT Analyze SNR",
      detail: String.raw`Queueing theory models traffic/capacity (arrival rate, service time, servers, queue length, blocking). Physical-layer <strong>SNR</strong> belongs to radio link/propagation analysis.`
    },
    {
      title: "6G Status & Wi-Fi 6 / 5G Relationship",
      detail: String.raw`Commercial <strong>6G is NOT deployed in 2025</strong> (still research). And Wi-Fi 6 &amp; 5G <strong>complement</strong> each other—neither replaces the other.`
    }
  ],

  keyTakeaways: [
    "Wireless networks use EM waves without cables—winning on mobility, device scale, speed, cost-effective deployment, modern apps, and enterprise adoption.",
    "1G (Analog FM voice) &rarr; 2G (Digital voice/SMS, GSM) &rarr; 3G (Mobile web, UMTS/CDMA2000) &rarr; 4G (LTE broadband) &rarr; 5G (eMBB/URLLC/mMTC, NR) &rarr; 5G-A (AI, RedCap, NTN/satellite); 6G is still research.",
    "Wi-Fi jumped from 11 Mbps (802.11b, 1999) to 46 Gbps (Wi-Fi 7 / 802.11be, 2024–2025); Wi-Fi 6 (unlicensed indoor) and 5G (licensed outdoor) complement each other.",
    "Channel gain depends on 4 factors: Path loss, Shadowing (<strong>large-scale</strong>), Multipath fading, and Doppler shift (<strong>small-scale</strong>).",
    "2&times;2 Taxonomy separates <em>Infrastructure vs. Ad Hoc</em> and <em>Single-Hop vs. Multi-Hop</em> (Wi-Fi AP = Infra single-hop; VANET/MANET = Ad Hoc multi-hop).",
    String.raw`Cellular math essentials: \(A_{\text{cell}}=\frac{3\sqrt{3}}{2}R^2\), \(N=i^2+ij+j^2\), \(D=R\sqrt{3N}\), \(k=S/N\), \(C=K_{\text{cells}}\cdot k\); hex cells tessellate perfectly.`,
    String.raw`Queueing essentials: <code>M/M/1</code> = Poisson arrivals, Exponential service, 1 server, \(\rho=\lambda/\mu<1\); <code>M/M/c/c</code> = Erlang-B <strong>loss system</strong> (no buffer, \(A=\lambda/\mu\) Erlangs).`
  ]
});
