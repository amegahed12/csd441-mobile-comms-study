/* ==========================================================================
   CSD441 Mobile Communication Systems — Master Glossary (Acronyms & Symbols)
   and Categorized Master Formula Sheet (KaTeX)
   ========================================================================== */

window.CSD441_DATA.glossary = {
  acronyms: [
    // Generations, Standards & IoT (Mod 1)
    { abbr: "1G", full: "First-Generation Cellular", moduleId: "mod-1", desc: "1980s analog FM voice cellular systems (e.g., AMPS) using FDMA; no native digital data or encryption." },
    { abbr: "2G", full: "Second-Generation Cellular", moduleId: "mod-1", desc: "1990s digital cellular (GSM, IS-95) introducing SMS, digital voice, and TDMA/CDMA access." },
    { abbr: "2.5G", full: "2.5-Generation Cellular (GPRS/EDGE)", moduleId: "mod-1", desc: "Packet-switched data upgrade over 2G GSM networks prior to full 3G deployment." },
    { abbr: "3G", full: "Third-Generation Cellular", moduleId: "mod-1", desc: "2000s wideband mobile broadband (UMTS/WCDMA, CDMA2000) supporting video calls and mobile internet." },
    { abbr: "4G", full: "Fourth-Generation Cellular (LTE / LTE-A)", moduleId: "mod-1", desc: "2010s all-IP broadband using OFDMA/SC-FDMA, MIMO, low latency, and high spectral efficiency." },
    { abbr: "5G", full: "Fifth-Generation Cellular (NR)", moduleId: "mod-1", desc: "2020s multi-gigabit network targeting eMBB, URLLC, and mMTC using sub-6 GHz and mmWave spectrum." },
    { abbr: "5G-A", full: "5G-Advanced (3GPP Rel-18+)", moduleId: "mod-1", desc: "Evolution of 5G adding AI/ML radio optimization, RedCap IoT, improved uplink, and positioning." },
    { abbr: "3GPP", full: "3rd Generation Partnership Project", moduleId: "mod-1", desc: "Global standards consortium specifying GSM, UMTS, LTE, 5G NR, and 5G-Advanced." },
    { abbr: "AMPS", full: "Advanced Mobile Phone System", moduleId: "mod-1", desc: "North American 1G analog FM cellular standard operating around 800 MHz." },
    { abbr: "GSM", full: "Global System for Mobile Communications", moduleId: "mod-1", desc: "Dominant 2G digital cellular standard using TDMA/FDMA, SIM cards, and structured NSS/BSS architecture." },
    { abbr: "GPRS", full: "General Packet Radio Service", moduleId: "mod-1", desc: "2.5G packet-switched data service layered onto GSM networks." },
    { abbr: "EDGE", full: "Enhanced Data Rates for GSM Evolution", moduleId: "mod-1", desc: "2.75G upgrade to GPRS using 8-PSK modulation to triple data rates within GSM channels." },
    { abbr: "UMTS", full: "Universal Mobile Telecommunications System", moduleId: "mod-1", desc: "3G cellular standard developed by 3GPP using WCDMA over 5 MHz carriers." },
    { abbr: "LTE", full: "Long-Term Evolution", moduleId: "mod-1", desc: "4G all-IP wireless standard using OFDMA (downlink), SC-FDMA (uplink), and MIMO." },
    { abbr: "NR", full: "New Radio", moduleId: "mod-1", desc: "3GPP's 5G radio access technology supporting flexible numerology, massive MIMO, and mmWave." },
    { abbr: "eMBB", full: "Enhanced Mobile Broadband", moduleId: "mod-1", desc: "5G usage scenario focused on multi-Gbps peak rates, HD streaming, and high-capacity hotspots." },
    { abbr: "URLLC", full: "Ultra-Reliable Low-Latency Communications", moduleId: "mod-1", desc: "5G usage scenario targeting sub-millisecond latency and 99.999% reliability (e.g., autonomous driving, telesurgery)." },
    { abbr: "mMTC", full: "Massive Machine-Type Communications", moduleId: "mod-1", desc: "5G usage scenario connecting millions of low-power IoT sensors per square kilometer." },
    { abbr: "IoT", full: "Internet of Things", moduleId: "mod-1", desc: "Ecosystem of interconnected physical sensors, actuators, and embedded devices exchanging data wirelessly." },
    { abbr: "LPWAN", full: "Low-Power Wide-Area Network", moduleId: "mod-1", desc: "Long-range, battery-efficient wireless class designed for low-bitrate IoT (e.g., LoRaWAN, NB-IoT, Sigfox)." },
    { abbr: "NB-IoT", full: "Narrowband Internet of Things", moduleId: "mod-1", desc: "3GPP licensed-spectrum cellular LPWAN technology optimized for deep indoor coverage and 10-year battery life." },
    { abbr: "LTE-M", full: "LTE for Machines (eMTC)", moduleId: "mod-1", desc: "3GPP cellular IoT technology supporting mobility, voice (VoLTE), and higher data rates than NB-IoT." },
    { abbr: "LoRaWAN", full: "Long Range Wide Area Network", moduleId: "mod-1", desc: "Unlicensed sub-GHz LPWAN protocol built on chirp spread spectrum for ultra-long-range IoT." },
    { abbr: "BLE", full: "Bluetooth Low Energy", moduleId: "mod-1", desc: "Short-range 2.4 GHz PAN standard optimized for ultra-low power consumption in wearables and beacons." },
    { abbr: "WPAN", full: "Wireless Personal Area Network", moduleId: "mod-1", desc: "Short-range network (~1–10 m) interconnecting personal devices (Bluetooth, Zigbee, NFC)." },
    { abbr: "WLAN", full: "Wireless Local Area Network", moduleId: "mod-1", desc: "Building/campus-scale wireless network (~30–100 m), predominantly IEEE 802.11 Wi-Fi." },
    { abbr: "WMAN", full: "Wireless Metropolitan Area Network", moduleId: "mod-1", desc: "City-scale wireless network (e.g., WiMAX / IEEE 802.16)." },
    { abbr: "WWAN", full: "Wireless Wide Area Network", moduleId: "mod-1", desc: "Regional/national coverage wireless network provided by cellular operators (2G–5G)." },
    { abbr: "VANET", full: "Vehicular Ad Hoc Network", moduleId: "mod-1", desc: "Self-organizing network of moving vehicles communicating via V2V and V2I links." },
    { abbr: "MANET", full: "Mobile Ad Hoc Network", moduleId: "mod-1", desc: "Infrastructure-less, self-configuring multi-hop wireless network of mobile nodes." },
    { abbr: "WSN", full: "Wireless Sensor Network", moduleId: "mod-1", desc: "Spatially distributed autonomous sensors monitoring physical/environmental conditions." },
    { abbr: "LAN", full: "Local Area Network", moduleId: "mod-1", desc: "High-speed network spanning a room, building, or campus (e.g., Ethernet IEEE 802.3 or Wi-Fi IEEE 802.11 WLAN)." },
    { abbr: "MAN", full: "Metropolitan Area Network", moduleId: "mod-1", desc: "City-scale network interconnecting LANs across a metropolitan region." },
    { abbr: "WAN", full: "Wide Area Network", moduleId: "mod-1", desc: "Large geographic network linking cities or countries (e.g., cellular WWAN or the Internet)." },
    { abbr: "IEEE", full: "Institute of Electrical and Electronics Engineers", moduleId: "mod-8", desc: "Professional body publishing wireless/networking standards including IEEE 802.11 (Wi-Fi) and IEEE 802.3 (Ethernet)." },
    { abbr: "IP", full: "Internet Protocol", moduleId: "mod-1", desc: "Network-layer addressing and packet routing protocol underlying all-IP 4G/5G and Wi-Fi networks." },
    { abbr: "TCP", full: "Transmission Control Protocol", moduleId: "mod-1", desc: "Reliable, ordered, connection-oriented transport protocol using ACKs and retransmissions." },
    { abbr: "UDP", full: "User Datagram Protocol", moduleId: "mod-1", desc: "Lightweight, connectionless, low-latency transport protocol without guaranteed delivery." },

    // Out-of-Deck Cellular Architecture & Queueing (Mod 1 Supplement)
    { abbr: "BS", full: "Base Station", moduleId: "mod-1", desc: "Fixed cell transceiver and antenna site serving mobile stations within a cell." },
    { abbr: "MS", full: "Mobile Station", moduleId: "mod-1", desc: "Subscriber's wireless terminal (phone/UE) containing radio transceiver and SIM identity." },
    { abbr: "BTS", full: "Base Transceiver Station", moduleId: "mod-1", desc: "GSM radio tower equipment housing transceivers, amplifiers, and antennas for a cell." },
    { abbr: "BSC", full: "Base Station Controller", moduleId: "mod-1", desc: "Controls multiple BTS sites in GSM, managing radio channels, power control, and intra-BSC handoffs." },
    { abbr: "MSC", full: "Mobile Switching Center", moduleId: "mod-1", desc: "Central cellular core switch connecting BSCs to PSTN/other MSCs; coordinates call routing and inter-BSC handoffs." },
    { abbr: "MTSO", full: "Mobile Telephone Switching Office", moduleId: "mod-1", desc: "Classic term (equivalent to MSC) for the central office linking cellular base stations to the wired telephone network." },
    { abbr: "HLR", full: "Home Location Register", moduleId: "mod-1", desc: "Permanent central database storing subscriber profile, IMSI, subscribed services, and current VLR location." },
    { abbr: "VLR", full: "Visitor Location Register", moduleId: "mod-1", desc: "Temporary database paired with an MSC holding active roaming subscribers currently inside its service area." },
    { abbr: "AuC", full: "Authentication Center", moduleId: "mod-1", desc: "Security database holding secret authentication keys (Ki) to verify subscriber identity and encrypt calls." },
    { abbr: "EIR", full: "Equipment Identity Register", moduleId: "mod-1", desc: "Database tracking device IMEI numbers (white/gray/black lists) to block stolen or unauthorized handsets." },
    { abbr: "IMSI", full: "International Mobile Subscriber Identity", moduleId: "mod-1", desc: "Unique 15-digit number stored on the SIM identifying a subscriber globally across cellular networks." },
    { abbr: "IMEI", full: "International Mobile Equipment Identity", moduleId: "mod-1", desc: "Unique hardware serial identifier assigned to every cellular mobile handset." },
    { abbr: "SIM", full: "Subscriber Identity Module", moduleId: "mod-1", desc: "Smart card storing subscriber IMSI and authentication credentials." },
    { abbr: "PSTN", full: "Public Switched Telephone Network", moduleId: "mod-1", desc: "Traditional wired circuit-switched telephone network interconnected via the MSC/MTSO." },
    { abbr: "CCI", full: "Co-Channel Interference", moduleId: "mod-1", desc: "Interference caused by neighboring clusters reusing the exact same carrier frequency; reduced by larger cluster size N." },
    { abbr: "ACI", full: "Adjacent-Channel Interference", moduleId: "mod-1", desc: "Interference leaking from immediately neighboring frequency bands due to imperfect receiver filters." },
    { abbr: "GoS", full: "Grade of Service", moduleId: "mod-1", desc: "Probability that a call attempt is blocked (Erlang-B) or delayed (Erlang-C) during the busy hour." },
    { abbr: "FCFS", full: "First-Come, First-Served (FIFO)", moduleId: "mod-1", desc: "Standard queueing service discipline serving arrivals strictly in order of arrival." },
    { abbr: "M/M/1", full: "Markovian / Markovian / 1-Server Queue", moduleId: "mod-1", desc: "Single-server queue with Poisson arrivals (λ), exponential service times (μ), infinite buffer; stable iff ρ = λ/μ < 1." },
    { abbr: "M/M/c/c", full: "Erlang-B Pure Loss System", moduleId: "mod-1", desc: "Multi-server queue with c servers and system capacity K = c (zero waiting room); arriving calls are blocked when all c channels are busy." },

    // Signals, Spectrum, Modulation & Coding (Mod 2)
    { abbr: "RF", full: "Radio Frequency", moduleId: "mod-2", desc: "Electromagnetic oscillation rates (~3 kHz to 300 GHz) suitable for wireless radiation and propagation." },
    { abbr: "BW", full: "Bandwidth", moduleId: "mod-2", desc: "Width of frequency spectrum occupied by a signal or passed by a channel/antenna (F_H − F_L)." },
    { abbr: "AM", full: "Amplitude Modulation", moduleId: "mod-2", desc: "Analog modulation encoding message amplitude into variations of the carrier's envelope." },
    { abbr: "FM", full: "Frequency Modulation", moduleId: "mod-2", desc: "Analog modulation encoding message amplitude into instantaneous shifts of carrier frequency (used in 1G voice)." },
    { abbr: "PM", full: "Phase Modulation", moduleId: "mod-2", desc: "Analog modulation varying carrier phase in proportion to the baseband message signal." },
    { abbr: "ASK", full: "Amplitude Shift Keying", moduleId: "mod-2", desc: "Digital modulation switching carrier amplitude between discrete levels (e.g., OOK)." },
    { abbr: "FSK", full: "Frequency Shift Keying", moduleId: "mod-2", desc: "Digital modulation representing bits by switching among discrete carrier frequencies." },
    { abbr: "PSK", full: "Phase Shift Keying", moduleId: "mod-2", desc: "Digital modulation encoding data into discrete carrier phase states (constant envelope)." },
    { abbr: "BPSK", full: "Binary Phase Shift Keying", moduleId: "mod-2", desc: "M = 2 PSK carrying 1 bit/symbol (0° and 180°); maximum noise robustness." },
    { abbr: "QPSK", full: "Quadrature Phase Shift Keying", moduleId: "mod-2", desc: "M = 4 PSK carrying 2 bits/symbol using orthogonal I (cos) and Q (sin) carriers (±45°, ±135°)." },
    { abbr: "QAM", full: "Quadrature Amplitude Modulation", moduleId: "mod-2", desc: "High-efficiency modulation combining amplitude and phase variations (e.g., 16-QAM = 4 bits/sym, 64-QAM = 6 bits/sym)." },
    { abbr: "I/Q", full: "In-Phase and Quadrature Components", moduleId: "mod-2", desc: "Orthogonal cosine (I) and sine (Q) signal branches enabling two independent data streams at the same carrier frequency." },
    { abbr: "FFT", full: "Fast Fourier Transform", moduleId: "mod-2", desc: "Efficient O(N log N) algorithm computing the Discrete Fourier Transform between time and frequency domains." },
    { abbr: "IFFT", full: "Inverse Fast Fourier Transform", moduleId: "mod-2", desc: "Converts frequency-domain subcarriers into a time-domain signal; core transmitter block of OFDM." },
    { abbr: "DFT", full: "Discrete Fourier Transform", moduleId: "mod-2", desc: "Transforms a finite sequence of time-domain samples into discrete frequency bins." },
    { abbr: "ADC", full: "Analog-to-Digital Converter", moduleId: "mod-2", desc: "Samples and quantizes continuous analog waveforms into discrete binary values for DSP." },
    { abbr: "DAC", full: "Digital-to-Analog Converter", moduleId: "mod-2", desc: "Reconstructs a continuous analog waveform from discrete digital samples prior to RF up-conversion." },
    { abbr: "DSP", full: "Digital Signal Processing", moduleId: "mod-2", desc: "Digital computation of modulation, filtering, equalization, FFT, and channel coding." },
    { abbr: "PSD", full: "Power Spectral Density", moduleId: "mod-2", desc: "Distribution of signal power per unit frequency (W/Hz or dBm/Hz) across the spectrum." },

    // Decibels, Access, Duplexing & Capacity (Mod 3)
    { abbr: "dB", full: "Decibel", moduleId: "mod-3", desc: "Dimensionless logarithmic ratio: 10 log₁₀(P₂/P₁) for power; +3 dB ≈ 2× power, −3 dB ≈ 0.5× power, +10 dB = 10×." },
    { abbr: "dBm", full: "Decibels Relative to 1 Milliwatt", moduleId: "mod-3", desc: "Absolute power unit: 10 log₁₀(P / 1 mW). 0 dBm = 1 mW, 20 dBm = 100 mW, 30 dBm = 1 W." },
    { abbr: "dBW", full: "Decibels Relative to 1 Watt", moduleId: "mod-3", desc: "Absolute power unit: 10 log₁₀(P / 1 W). Conversion: dBm = dBW + 30." },
    { abbr: "dBi", full: "Decibels Relative to Isotropic Radiator", moduleId: "mod-4", desc: "Antenna gain expressed relative to an ideal lossless isotropic radiator (0 dBi = gain of 1)." },
    { abbr: "dBd", full: "Decibels Relative to Half-Wave Dipole", moduleId: "mod-4", desc: "Antenna gain relative to a reference half-wave dipole; dBi ≈ dBd + 2.15 dB." },
    { abbr: "SNR", full: "Signal-to-Noise Ratio", moduleId: "mod-3", desc: "Ratio of desired signal power to noise power (S/N); governs Shannon capacity and BER." },
    { abbr: "SINR", full: "Signal-to-Interference-plus-Noise Ratio", moduleId: "mod-3", desc: "Signal power divided by combined interference plus noise power; key metric in cellular networks." },
    { abbr: "BER", full: "Bit Error Rate", moduleId: "mod-3", desc: "Fraction of transmitted bits received erroneously; falls exponentially with SNR in AWGN and as SNR⁻ᴸ with diversity order L." },
    { abbr: "FDMA", full: "Frequency Division Multiple Access", moduleId: "mod-3", desc: "Separates users into non-overlapping frequency channels separated by guard bands (used in 1G)." },
    { abbr: "FDM", full: "Frequency Division Multiplexing", moduleId: "mod-3", desc: "Combines multiple independent signals onto distinct non-overlapping frequency bands over one shared medium." },
    { abbr: "TDM", full: "Time Division Multiplexing", moduleId: "mod-3", desc: "Shares a single channel by assigning fixed recurring time slots to multiple streams." },
    { abbr: "CDM", full: "Code Division Multiplexing", moduleId: "mod-3", desc: "Overlays multiple signals simultaneously in time and frequency separated by orthogonal spreading codes." },
    { abbr: "TDMA", full: "Time Division Multiple Access", moduleId: "mod-3", desc: "Users share the same carrier frequency in cyclically allocated time slots with guard times (used in 2G GSM)." },
    { abbr: "CDMA", full: "Code Division Multiple Access", moduleId: "mod-3", desc: "All users transmit simultaneously over the same wideband spectrum separated by orthogonal/PN spreading codes (3G)." },
    { abbr: "DSSS", full: "Direct-Sequence Spread Spectrum", moduleId: "mod-3", desc: "Spreads narrowband data across wide bandwidth by multiplying with a high-rate chipping code (course mini-project)." },
    { abbr: "FHSS", full: "Frequency-Hopping Spread Spectrum", moduleId: "mod-3", desc: "Carrier rapidly hops across pseudorandom channels to resist narrowband interference and eavesdropping (Bluetooth)." },
    { abbr: "SDMA", full: "Space Division Multiple Access", moduleId: "mod-3", desc: "Separates co-channel users spatially using directional antennas, sectoring, or beamforming." },
    { abbr: "FDD", full: "Frequency Division Duplexing", moduleId: "mod-3", desc: "Simultaneous uplink and downlink on two paired frequency bands separated by a duplex spacing." },
    { abbr: "TDD", full: "Time Division Duplexing", moduleId: "mod-3", desc: "Uplink and downlink share one frequency channel by alternating in time slots (enables channel reciprocity)." },
    { abbr: "PN", full: "Pseudorandom Noise (Code)", moduleId: "mod-3", desc: "Deterministic binary spreading sequence with noise-like autocorrelation used in CDMA/DSSS." },
    { abbr: "LO", full: "Local Oscillator", moduleId: "mod-3", desc: "Internal RF sine generator mixed with baseband/RF signals for up-conversion and down-conversion." },
    { abbr: "IF", full: "Intermediate Frequency", moduleId: "mod-3", desc: "Fixed lower frequency inside superheterodyne transceivers used for simpler filtering and amplification." },

    // EM Waves, Propagation & Antennas (Mod 4)
    { abbr: "EM", full: "Electromagnetic (Wave)", moduleId: "mod-4", desc: "Transverse coupled E-field and H-field wave propagating at c = 3 × 10⁸ m/s in free space." },
    { abbr: "HF", full: "High Frequency (3–30 MHz)", moduleId: "mod-4", desc: "Shortwave band capable of long-distance sky-wave ionospheric reflection." },
    { abbr: "VHF", full: "Very High Frequency (30–300 MHz)", moduleId: "mod-4", desc: "Used for FM radio, TV broadcast, and aviation LOS communications." },
    { abbr: "UHF", full: "Ultra High Frequency (300 MHz–3 GHz)", moduleId: "mod-4", desc: "Primary band for cellular (700 MHz–2.6 GHz), Wi-Fi (2.4 GHz), Bluetooth, and GPS." },
    { abbr: "SHF", full: "Super High Frequency (3–30 GHz)", moduleId: "mod-4", desc: "Microwave band used for 5 GHz Wi-Fi, satellite links, radar, and 5G mid-band/mmWave." },
    { abbr: "mmWave", full: "Millimeter Wave (30–300 GHz)", moduleId: "mod-4", desc: "Very high-frequency 5G spectrum (e.g., 28 GHz) offering massive bandwidth but short range and severe blockage." },
    { abbr: "ISM", full: "Industrial, Scientific, and Medical Band", moduleId: "mod-4", desc: "License-exempt radio spectrum (e.g., 2.4 GHz, 5 GHz) shared by Wi-Fi, Bluetooth, and microwave ovens." },
    { abbr: "LOS", full: "Line of Sight", moduleId: "mod-4", desc: "Unobstructed direct geometric path between transmitting and receiving antennas." },
    { abbr: "NLOS", full: "Non-Line of Sight", moduleId: "mod-4", desc: "Link with no direct path; signal arrives solely via reflections, diffraction, and scattering (typically Rayleigh fading)." },
    { abbr: "HPBW", full: "Half-Power Beamwidth", moduleId: "mod-4", desc: "Angular width of an antenna's main lobe between its −3 dB power points." },
    { abbr: "VSWR", full: "Voltage Standing Wave Ratio", moduleId: "mod-4", desc: "Measure of impedance matching between transmission line and antenna (ideal VSWR = 1:1)." },
    { abbr: "EIRP", full: "Effective Isotropic Radiated Power", moduleId: "mod-4", desc: "Product of transmit power and transmit antenna gain (P_T + G_T in dB); maximum regulatory emission metric." },

    // Channel Models, Noise & Path Loss (Mod 5)
    { abbr: "AWGN", full: "Additive White Gaussian Noise", moduleId: "mod-5", desc: "Baseline noise model: added linearly, flat PSD (white), zero-mean Gaussian distribution n(t) ~ N(0, σ²)." },
    { abbr: "LTV", full: "Linear Time-Varying (System)", moduleId: "mod-5", desc: "Realistic mobile wireless channel model h(t, τ) whose impulse response changes over time due to motion." },
    { abbr: "LTI", full: "Linear Time-Invariant (System)", moduleId: "mod-5", desc: "Simplified static channel model with constant impulse response h(τ); output is convolution (h * x)(t) + n(t)." },
    { abbr: "FIR", full: "Finite Impulse Response", moduleId: "mod-5", desc: "Discrete-time filter/tapped-delay-line structure representing a multipath channel with finite L taps." },
    { abbr: "TDL", full: "Tapped Delay Line", moduleId: "mod-5", desc: "Canonical FIR channel representation summing delayed, complex-weighted replicas of the transmitted signal." },
    { abbr: "FSPL", full: "Free-Space Path Loss", moduleId: "mod-5", desc: "Ideal LOS attenuation from spherical wave spreading: L_FS = (4πd/λ)² (proportional to d² and f²)." },
    { abbr: "PL", full: "Path Loss", moduleId: "mod-5", desc: "Large-scale reduction in power density between Tx and Rx (in dB, PL = P_T − P_R for unit gains)." },
    { abbr: "NF", full: "Noise Figure", moduleId: "mod-5", desc: "Receiver SNR degradation caused by internal thermal/electronic noise (in dB)." },
    { abbr: "FEC", full: "Forward Error Correction", moduleId: "mod-5", desc: "Adds structured redundant parity bits at the transmitter so the receiver corrects bit errors without retransmission." },
    { abbr: "ARQ", full: "Automatic Repeat Request", moduleId: "mod-5", desc: "Error-control protocol requesting retransmission of corrupted packets detected via checksums/CRC and ACKs/NACKs." },

    // Small-Scale Fading, Delay Spread & Doppler (Mod 6)
    { abbr: "PDP", full: "Power Delay Profile", moduleId: "mod-6", desc: "Plot or table of received multipath tap powers P_i versus excess delays τ_i; yields τ̄ and σ_τ." },
    { abbr: "RMS", full: "Root Mean Square (Delay Spread)", moduleId: "mod-6", desc: "Power-weighted standard deviation of multipath excess delays (σ_τ or τ_rms); determines B_c and ISI." },
    { abbr: "ISI", full: "Inter-Symbol Interference", moduleId: "mod-6", desc: "Distortion in single-carrier/time-domain links where delayed multipath copies spill into subsequent symbol periods (τ_rms ≥ T_s)." },
    { abbr: "ICI", full: "Inter-Carrier Interference", moduleId: "mod-6", desc: "Loss of orthogonality among OFDM subcarriers caused by Doppler spread or insufficient cyclic prefix." },
    { abbr: "CP", full: "Cyclic Prefix", moduleId: "mod-6", desc: "Copy of the end (tail) of an OFDM symbol prepended to its start; eliminates ISI and turns linear into circular convolution." },
    { abbr: "GI", full: "Guard Interval", moduleId: "mod-6", desc: "Silent or CP buffer duration inserted between consecutive symbols exceeding maximum excess delay to prevent ISI." },
    { abbr: "CFO", full: "Carrier Frequency Offset", moduleId: "mod-6", desc: "Mismatch between transmitter/receiver LO frequencies or residual Doppler shift f_d causing phase rotation and ICI." },

    // Diversity & SIMO (Mod 7)
    { abbr: "SISO", full: "Single-Input Single-Output", moduleId: "mod-7", desc: "Baseline system with 1 Tx and 1 Rx antenna (diversity order L = 1)." },
    { abbr: "SIMO", full: "Single-Input Multiple-Output", moduleId: "mod-7", desc: "1 Tx antenna and multiple Rx antennas providing receive diversity and array gain." },
    { abbr: "MISO", full: "Multiple-Input Single-Output", moduleId: "mod-7", desc: "Multiple Tx antennas and 1 Rx antenna providing transmit diversity (e.g., 2×1 Alamouti STC)." },
    { abbr: "SC", full: "Selection Combining", moduleId: "mod-7", desc: "Low-complexity receiver diversity picking only the single antenna branch with the highest instantaneous SNR." },
    { abbr: "MRC", full: "Maximal Ratio Combining", moduleId: "mod-7", desc: "Optimal coherent diversity combiner weighting each branch by h_i* (phase-aligning and maximizing total SNR = Σ γ_i)." },
    { abbr: "EGC", full: "Equal Gain Combining", moduleId: "mod-7", desc: "Co-phases all diversity branches and sums them with equal unit weights (simpler than MRC, near-optimal)." },
    { abbr: "CSI", full: "Channel State Information", moduleId: "mod-7", desc: "Known complex channel gains h_i estimated via pilot symbols, required for coherent MRC/MIMO decoding." },

    // MIMO, Alamouti, Beamforming, OFDM & Wi-Fi (Mod 8)
    { abbr: "MIMO", full: "Multiple-Input Multiple-Output", moduleId: "mod-8", desc: "Multiple antennas at both Tx and Rx modeled by y = Hx + n; delivers multiplexing gain, diversity gain, or array gain." },
    { abbr: "SM", full: "Spatial Multiplexing", moduleId: "mod-8", desc: "MIMO mode sending independent data streams simultaneously from different antennas to multiply DATA RATE (capacity)." },
    { abbr: "STC", full: "Space-Time Coding", moduleId: "mod-8", desc: "MIMO/MISO transmit diversity coding symbols across antennas and time slots to boost RELIABILITY (lower BER)." },
    { abbr: "STBC", full: "Space-Time Block Code", moduleId: "mod-8", desc: "Orthogonal block coding across Tx antennas and symbol periods; Alamouti (2×1/2×2) is the classic full-rate example." },
    { abbr: "OFDM", full: "Orthogonal Frequency Division Multiplexing", moduleId: "mod-8", desc: "Multi-carrier scheme splitting wideband data into many overlapping yet orthogonal narrowband sinc subcarriers (flat fading per subcarrier)." },
    { abbr: "OFDMA", full: "Orthogonal Frequency Division Multiple Access", moduleId: "mod-8", desc: "Multi-user version of OFDM assigning subsets of orthogonal subcarriers (resource blocks) to different users (4G DL, 5G, Wi-Fi 6)." },
    { abbr: "SC-FDMA", full: "Single-Carrier FDMA", moduleId: "mod-8", desc: "Low-PAPR variant of OFDMA used in LTE uplinks to save mobile terminal battery power." },
    { abbr: "PAPR", full: "Peak-to-Average Power Ratio", moduleId: "mod-8", desc: "Ratio of peak to average transmit power; notoriously high in OFDM, reducing power-amplifier efficiency." },
    { abbr: "DFS", full: "Dynamic Frequency Selection", moduleId: "mod-8", desc: "5 GHz Wi-Fi regulatory mechanism detecting radar signals and vacating shared U-NII-2/2-Ext channels (may cause brief drops)." },
    { abbr: "U-NII", full: "Unlicensed National Information Infrastructure", moduleId: "mod-8", desc: "5 GHz unlicensed spectrum blocks (U-NII-1, 2, 2-Ext, 3) providing 20 MHz non-overlapping Wi-Fi channels." },
    { abbr: "CSMA/CA", full: "Carrier Sense Multiple Access with Collision Avoidance", moduleId: "mod-8", desc: "Wi-Fi IEEE 802.11 MAC protocol using listen-before-talk, backoff timers, and ACKs since wireless radios cannot detect collisions while transmitting." },
    { abbr: "RTS/CTS", full: "Request to Send / Clear to Send", moduleId: "mod-8", desc: "Optional IEEE 802.11 virtual carrier-sensing handshake solving the Hidden Node Problem." },
    { abbr: "AP", full: "Access Point", moduleId: "mod-8", desc: "Infrastructure WLAN hub bridging wireless stations onto the wired Ethernet/LAN backbone." },
    { abbr: "MAC", full: "Medium Access Control", moduleId: "mod-8", desc: "Data-link sublayer coordinating shared wireless channel access (e.g., CSMA/CA in Wi-Fi)." },
    { abbr: "UE", full: "User Equipment", moduleId: "mod-8", desc: "3GPP standard term (4G/5G) for the subscriber's mobile device." }
  ],

  symbols: [
    // Waves & Signals
    { sym: String.raw`\lambda`, name: "Wavelength", unit: "m", desc: "Physical distance per complete wave cycle: λ = c / f." },
    { sym: String.raw`f`, name: "Frequency", unit: "Hz", desc: "Number of wave oscillations per second: f = 1 / T." },
    { sym: String.raw`f_c`, name: "Carrier Frequency", unit: "Hz", desc: "Center frequency of the high-frequency RF carrier wave." },
    { sym: String.raw`c`, name: "Speed of Light", unit: "m/s", desc: "Propagation speed of EM waves in vacuum/air (≈ 3 × 10⁸ m/s)." },
    { sym: String.raw`T`, name: "Wave Period", unit: "s", desc: "Time duration of one complete sinusoidal cycle (T = 1/f)." },
    { sym: String.raw`\omega`, name: "Angular Frequency", unit: "rad/s", desc: "Rate of phase rotation: ω = 2πf." },
    { sym: String.raw`\phi`, name: "Phase Offset", unit: "rad or °", desc: "Initial phase angle or phase shift of a sinusoidal wave." },
    { sym: String.raw`\Delta\phi`, name: "Phase Difference", unit: "rad", desc: "Relative phase difference between multipath rays: Δφ = 2πΔL / λ." },
    { sym: String.raw`A`, name: "Signal Amplitude / Traffic Intensity", unit: "V or Erlangs", desc: "Peak voltage amplitude of a waveform (Mod 2); or offered traffic intensity A = λ / μ in Erlangs (Queueing)." },
    { sym: String.raw`I, Q`, name: "In-Phase & Quadrature", unit: "V", desc: "Orthogonal cos(2πf_ct) and sin(2πf_ct) components of QPSK/QAM signals." },

    // Bit Rate, Bandwidth, Modulation & Capacity
    { sym: String.raw`T_s`, name: "Symbol Duration", unit: "s", desc: "Time interval occupied by one modulated symbol (T_s = 1 / R_s)." },
    { sym: String.raw`T_b`, name: "Bit Duration", unit: "s", desc: "Time interval occupied by one binary bit (T_b = 1 / R_b)." },
    { sym: String.raw`R_b`, name: "Bit Rate", unit: "bps", desc: "Number of information bits transmitted per second: R_b = R_s log₂M." },
    { sym: String.raw`R_s`, name: "Symbol (Baud) Rate", unit: "baud (sym/s)", desc: "Number of signal symbol changes per second (R_s = 1 / T_s)." },
    { sym: String.raw`M`, name: "Modulation Order", unit: "levels/states", desc: "Number of distinct constellation symbols (M = 2ⁿ for n bits/symbol)." },
    { sym: String.raw`n`, name: "Bits per Symbol (or Path-Loss Exponent)", unit: "bits or unitless", desc: "log₂M bits carried per symbol (Mod 2/3); or path-loss decay exponent (n = 2 free space, n = 4 two-ray)." },
    { sym: String.raw`B`, name: "Channel Bandwidth", unit: "Hz", desc: "Usable spectral width available for transmission (F_H − F_L)." },
    { sym: String.raw`B_s`, name: "Signal Bandwidth", unit: "Hz", desc: "Bandwidth occupied by the transmitted signal (≈ 1 / T_s)." },
    { sym: String.raw`B_c`, name: "Coherence Bandwidth", unit: "Hz", desc: "Frequency span over which the channel response is nearly flat: B_c ≈ 1/(5σ_τ) (0.5) or 1/(50σ_τ) (0.9)." },
    { sym: String.raw`\text{SNR}`, name: "Signal-to-Noise Ratio", unit: "unitless or dB", desc: "Ratio S/N = P/(N₀B). Always convert dB → linear 10^(dB/10) before Shannon's formula!" },
    { sym: String.raw`N_0`, name: "Noise Power Spectral Density", unit: "W/Hz", desc: "One-sided AWGN power per hertz of bandwidth (total noise power = N₀B)." },
    { sym: String.raw`\sigma^2`, name: "Noise Variance (Power)", unit: "W or V²", desc: "Variance of zero-mean Gaussian noise n(t) ~ N(0, σ²), equal to noise power." },
    { sym: String.raw`C`, name: "Channel Capacity", unit: "bps", desc: "Maximum error-free (Shannon) or noiseless (Nyquist) achievable bit rate." },

    // Cellular Reuse & Queueing Theory
    { sym: String.raw`N`, name: "Cluster Size (Reuse Factor)", unit: "cells", desc: "Number of unique-frequency cells per cluster: N = i² + ij + j² (e.g., 1, 3, 4, 7, 12)." },
    { sym: String.raw`i, j`, name: "Hexagonal Shift Integers", unit: "cells", desc: "Non-negative integers stepping to the nearest co-channel cell in hexagonal tessellation." },
    { sym: String.raw`R`, name: "Cell Radius", unit: "m or km", desc: "Center-to-vertex radius of a regular hexagonal cell; area = (3√3 / 2) R²." },
    { sym: String.raw`D`, name: "Co-Channel Reuse Distance", unit: "m or km", desc: "Center-to-center distance between nearest co-channel cells: D = R√(3N)." },
    { sym: String.raw`Q`, name: "Co-Channel Reuse Ratio", unit: "unitless", desc: "Dimensionless ratio Q = D / R = √(3N); higher Q lowers co-channel interference." },
    { sym: String.raw`S`, name: "Total System Channels", unit: "channels", desc: "Total duplex RF channels allocated to the entire cellular system (S = kN)." },
    { sym: String.raw`k`, name: "Channels per Cell", unit: "channels/cell", desc: "Number of channels assigned to each cell in a cluster: k = S / N." },
    { sym: String.raw`\rho`, name: "Traffic Utilization", unit: "unitless (0–1)", desc: "Fraction of server capacity busy: ρ = λ/μ (M/M/1 requires ρ < 1) or ρ = λ/(cμ) (M/M/c)." },
    { sym: String.raw`\mu`, name: "Service Rate", unit: "jobs/s or calls/s", desc: "Average departures per second per server (mean service time = 1/μ)." },
    { sym: String.raw`\lambda_a`, name: "Arrival Rate", unit: "jobs/s or calls/s", desc: "Mean Poisson arrival rate (written λ in queueing theory; distinct from wavelength λ = c/f)." },
    { sym: String.raw`c\;(\text{M/M/}c\text{/}c)`, name: "Number of Servers (Channels)", unit: "servers", desc: "Parallel servers or trunked channels in M/M/c or M/M/c/c systems." },
    { sym: String.raw`K`, name: "Total System Capacity", unit: "customers", desc: "4th Kendall parameter: max customers in system (servers + queue). K = c in Erlang-B loss systems." },

    // Power, Antennas & Propagation
    { sym: String.raw`P_T`, name: "Transmit Power", unit: "W, dBm, or dBW", desc: "RF power fed into the transmitting antenna (also written P_t)." },
    { sym: String.raw`P_R`, name: "Received Power", unit: "W, dBm, or dBW", desc: "RF power captured at the receiving antenna output (also written P_r)." },
    { sym: String.raw`G_T`, name: "Transmit Antenna Gain", unit: "linear or dBi", desc: "Directional power concentration factor of Tx antenna (0 dBi = 1 linear)." },
    { sym: String.raw`G_R`, name: "Receive Antenna Gain", unit: "linear or dBi", desc: "Directional power concentration factor of Rx antenna (0 dBi = 1 linear)." },
    { sym: String.raw`d`, name: "Tx–Rx Separation Distance", unit: "m or km", desc: "Straight-line distance between transmitter and receiver." },
    { sym: String.raw`L_{\text{FS}}`, name: "Free-Space Path Loss", unit: "linear or dB", desc: "Ratio P_T/P_R in ideal free space with unit gains: (4πd/λ)²." },
    { sym: String.raw`h_t, h_r`, name: "Antenna Heights", unit: "m", desc: "Heights of transmitting and receiving antennas above ground in the 2-Ray model." },
    { sym: String.raw`S_{\min}`, name: "Receiver Sensitivity", unit: "dBm or W", desc: "Minimum received power required to maintain target BER / link quality." },
    { sym: String.raw`\eta`, name: "Antenna Radiation Efficiency", unit: "unitless or %", desc: "Fraction of input power radiated as EM waves: η = P_r / (P_r + P_l) = R_r / (R_r + R_L)." },
    { sym: String.raw`R_r`, name: "Radiation Resistance", unit: "Ω", desc: "Equivalent resistance modeling power actually radiated into free space (P_rad = I² R_r)." },
    { sym: String.raw`R_L`, name: "Loss (Ohmic) Resistance", unit: "Ω", desc: "Conductive/dielectric resistance dissipating power as heat (P_loss = I² R_L)." },
    { sym: String.raw`L_{\text{ant}}`, name: "Antenna Length", unit: "m", desc: "Physical size proportional to wavelength (half-wave dipole = λ/2; quarter-wave monopole = λ/4)." },

    // Fading, Delay Spread & Doppler
    { sym: String.raw`\tau`, name: "Excess Delay", unit: "s (μs/ns)", desc: "Extra propagation time of a multipath tap relative to the direct path." },
    { sym: String.raw`\bar{\tau}`, name: "Mean Excess Delay", unit: "s (μs/ns)", desc: "First moment (power-weighted average) of the Power Delay Profile." },
    { sym: String.raw`\sigma_\tau`, name: "RMS Delay Spread", unit: "s (μs/ns)", desc: "Second central moment (power-weighted std dev) of the PDP (also written τ_rms)." },
    { sym: String.raw`T_c`, name: "Coherence Time", unit: "s (ms)", desc: "Time span over which channel gain stays roughly constant: T_c ≈ 1/f_d (or 0.423/f_d)." },
    { sym: String.raw`f_d`, name: "Doppler Shift", unit: "Hz", desc: "Carrier frequency shift from relative motion: f_d = (v/c) f_c cos(θ_i) (max = vf_c/c)." },
    { sym: String.raw`B_d`, name: "Doppler Spread", unit: "Hz", desc: "Spectral broadening of a pure tone caused by multipath rays arriving from varied angles (≈ 2 f_{d,max} or f_{d,max})." },
    { sym: String.raw`\theta_i`, name: "Angle of Arrival", unit: "rad or °", desc: "Angle between mobile velocity vector and incoming multipath wave ray." },
    { sym: String.raw`v`, name: "Mobile Velocity", unit: "m/s", desc: "Speed of moving terminal (divide km/h by 3.6 to get m/s)." },

    // Diversity, MIMO & OFDM
    { sym: String.raw`L`, name: "Diversity Order", unit: "branches", desc: "Number of independent fading paths (outage probability falls as p^L ≈ 1/SNR^L)." },
    { sym: String.raw`p`, name: "Single-Branch Outage Prob.", unit: "probability", desc: "Failure probability of one Rayleigh fading branch; at high SNR, p ≈ 1/SNR." },
    { sym: String.raw`h_i`, name: "Complex Channel Gain", unit: "unitless", desc: "Amplitude attenuation and phase shift of path/branch i (h_i* is its complex conjugate)." },
    { sym: String.raw`\mathbf{H}`, name: "MIMO Channel Matrix", unit: "L × N matrix", desc: "Matrix of complex gains h_{k,m} mapping N Tx antennas to L Rx antennas: y = Hx + n." },
    { sym: String.raw`\Delta f`, name: "Frequency Separation / Subcarrier Spacing", unit: "Hz", desc: "Spacing between frequency diversity carriers (need Δf > B_c) or orthogonal OFDM subcarriers (Δf = 1/T_sym)." },
    { sym: String.raw`T_{\text{CP}}`, name: "Cyclic Prefix Duration", unit: "s (μs/ns)", desc: "Guard interval copied from tail of OFDM symbol; must satisfy T_CP ≥ τ_max to eliminate ISI." }
  ]
};

window.CSD441_DATA.formulas = [
  /* ========================================================================
     1. Cellular & Traffic Engineering (Out-of-Deck High-Yield!)
     ======================================================================== */
  {
    id: "f-01",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Valid Cluster Size (Hexagonal Reuse Factor)",
    latex: String.raw`N = i^2 + ij + j^2`,
    vars: String.raw`\(i, j \in \{0, 1, 2, \dots\}\): integer steps along hexagonal grid axes (not both zero). Valid values: \(N \in \{1, 3, 4, 7, 9, 12, 13, 16, 19, \dots\}\).`,
    when: "Checking valid cluster sizes or finding co-channel cell coordinates in hexagonal cellular planning."
  },
  {
    id: "f-02",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Co-Channel Reuse Distance & Ratio",
    latex: String.raw`D = R\sqrt{3N}, \qquad Q = \frac{D}{R} = \sqrt{3N}`,
    vars: String.raw`\(R\): cell radius; \(N\): cluster size; \(D\): distance between centers of nearest co-channel cells; \(Q\): reuse ratio.`,
    when: "Determining spacing between cells reusing the same frequency band (higher Q lowers CCI)."
  },
  {
    id: "f-03",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Hexagonal Cell Area & Total Coverage Area",
    latex: String.raw`A_{\text{cell}} = \frac{3\sqrt{3}}{2} R^2 \approx 2.598\,R^2, \qquad A_{\text{total}} = M_{\text{cells}} \times A_{\text{cell}}`,
    vars: String.raw`\(R\): cell radius (km); \(M_{\text{cells}}\): total number of cells in the service area.`,
    when: "MANDATORY Final exam template (24–25 Q1.2 & 25–26 Q2.2)! Never forget to multiply single-cell area by total cell count."
  },
  {
    id: "f-04",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Channels per Cell & System Call Capacity",
    latex: String.raw`k = \frac{S}{N}, \qquad C_{\text{calls}} = M_{\text{cells}} \times k = \frac{M_{\text{cells}}}{N}\,S`,
    vars: String.raw`\(S\): total system duplex channels; \(N\): cluster size; \(k\): channels/cell; \(M_{\text{cells}}/N\): number of clusters.`,
    when: "Finding max simultaneous calls (capacity) in a cellular network with frequency reuse factor N."
  },
  {
    id: "f-05",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "M/M/1 Queue Utilization & Stability",
    latex: String.raw`\rho = \frac{\lambda}{\mu} < 1, \qquad L_q = \frac{\rho^2}{1 - \rho}, \qquad L = \frac{\rho}{1 - \rho}`,
    vars: String.raw`\(\lambda\): Poisson arrival rate; \(\mu\): exponential service rate; \(\rho\): server utilization; \(L\): mean users in system; \(L_q\): mean in queue.`,
    when: "Single-server infinite-buffer queue problems (M/M/1); system is stable only when ρ < 1."
  },
  {
    id: "f-06",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Little's Law & M/M/1 Waiting Time",
    latex: String.raw`L = \lambda W, \qquad W = \frac{1}{\mu - \lambda}, \qquad W_q = \frac{\rho}{\mu - \lambda}`,
    vars: String.raw`\(W\): total time in system (queue + service); \(W_q\): waiting time in queue before service starts.`,
    when: "Converting between average number of users (L) and average delay (W) in steady-state queues."
  },
  {
    id: "f-07",
    moduleId: "mod-1",
    category: "Cellular & Traffic Engineering",
    name: "Offered Traffic Intensity & M/M/c/c (Erlang-B Blocking)",
    latex: String.raw`A = \frac{\lambda}{\mu}\;\text{(Erlangs)}, \qquad P_B = \frac{A^c / c!}{\sum_{k=0}^{c} A^k / k!}`,
    vars: String.raw`\(A\): offered traffic (Erlangs); \(c\): number of parallel trunked channels (system capacity \(K = c\), zero queue); \(P_B\): blocking probability.`,
    when: "Trunked cellular systems with NO waiting room (M/M/c/c loss system, Grade of Service)."
  },

  /* ========================================================================
     2. Signals, Modulation & Coding
     ======================================================================== */
  {
    id: "f-08",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "General Sinusoidal Carrier Wave",
    latex: String.raw`x(t) = A \sin(2\pi f t + \phi), \qquad f = \frac{1}{T}, \qquad \omega = 2\pi f`,
    vars: String.raw`\(A\): peak amplitude; \(f\): frequency (Hz); \(T\): period (s); \(\phi\): phase shift (rad).`,
    when: "Reading amplitude, frequency, period, or phase directly from a time-domain wave equation."
  },
  {
    id: "f-09",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "Phase Shift to Time Shift Conversion",
    latex: String.raw`\Delta t = \left(\frac{\theta^\circ}{360^\circ}\right) T = \frac{\phi_{\text{rad}}}{2\pi} T`,
    vars: String.raw`\(\theta^\circ\): phase angle in degrees; \(\phi_{\text{rad}}\): phase in radians; \(T = 1/f\): period.`,
    when: "Finding time delay equivalent to a phase offset (e.g., 90° = T/4, 180° = T/2)."
  },
  {
    id: "f-10",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "Wavelength–Frequency Relation",
    latex: String.raw`\lambda = \frac{c}{f}, \qquad c \approx 3 \times 10^8\text{ m/s}`,
    vars: String.raw`\(\lambda\): wavelength (m); \(f\): frequency (Hz); \(c\): speed of light.`,
    when: "Guaranteed repeat! E.g., 2.4 GHz → 0.125 m (12.5 cm), 100 MHz → 3 m, 2.5 GHz → 0.12 m."
  },
  {
    id: "f-11",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "QPSK Passband (I/Q) Representation",
    latex: String.raw`s(t) = I(t)\cos(2\pi f_c t) + Q(t)\sin(2\pi f_c t), \qquad I, Q \in \left\{\pm\frac{A}{\sqrt{2}}\right\}`,
    vars: String.raw`\(I(t)\): in-phase bit stream; \(Q(t)\): quadrature bit stream; phase states \(\pm 45^\circ, \pm 135^\circ\).`,
    when: "Decomposing QPSK into orthogonal cosine/sine branches (2 bits per symbol)."
  },
  {
    id: "f-12",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "Square-Wave Fourier Series Harmonics",
    latex: String.raw`A_{2k-1} = \frac{4A}{(2k - 1)\pi}, \qquad k = 1, 2, 3, \ldots`,
    vars: String.raw`\(A\): square-wave peak amplitude; only odd harmonics (\(f, 3f, 5f, \dots\)) appear with decaying \(1/(2k-1)\) amplitude.`,
    when: "Explaining why digital pulses require wide bandwidth (harmonics extend theoretically to ∞)."
  },
  {
    id: "f-13",
    moduleId: "mod-2",
    category: "Signals, Modulation & Coding",
    name: "Continuous & Inverse Fourier Transform",
    latex: String.raw`S(f) = \int_{-\infty}^{\infty} s(t)\,e^{-j2\pi f t}\,dt, \qquad s(t) = \int_{-\infty}^{\infty} S(f)\,e^{j2\pi f t}\,df`,
    vars: String.raw`\(s(t)\): time-domain signal; \(S(f)\): complex frequency spectrum.`,
    when: "Mapping between time domain and frequency spectrum (duality: narrow pulse ↔ wide spectrum)."
  },
  {
    id: "f-14",
    moduleId: "mod-3",
    category: "Signals, Modulation & Coding",
    name: "M-ary Bits per Symbol & Bit/Baud Rate",
    latex: String.raw`M = 2^n \iff n = \log_2(M), \qquad R_s = \frac{1}{T_s}, \qquad R_b = R_s \log_2(M)`,
    vars: String.raw`\(M\): constellation size (QPSK=4, 8-PSK=8, 16-QAM=16, 64-QAM=64); \(n\): bits/symbol; \(R_s\): baud rate; \(R_b\): bit rate (bps).`,
    when: "High-yield repeat! Converting between baud rate, symbol duration, modulation order, and bit rate."
  },
  {
    id: "f-15",
    moduleId: "mod-3",
    category: "Signals, Modulation & Coding",
    name: "Frequency Up-Conversion (Modulation Shift)",
    latex: String.raw`s(t) = x(t)\,e^{j2\pi f_c t} \;\xleftrightarrow{\;\mathcal{F}\;}\; X(f - f_c)`,
    vars: String.raw`\(x(t)\): baseband signal; \(f_c\): carrier frequency; multiplying by complex exponential shifts spectrum to \(f_c\).`,
    when: "Explaining why RF modulation shifts baseband signals upward to enable practical small antennas (L ∝ 1/f_c)."
  },

  /* ========================================================================
     3. Decibels & Link Budget
     ======================================================================== */
  {
    id: "f-16",
    moduleId: "mod-3",
    category: "Decibels & Link Budget",
    name: "Power Ratio in Decibels (dB)",
    latex: String.raw`G_{\text{dB}} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right), \qquad \frac{P_2}{P_1} = 10^{G_{\text{dB}}/10}`,
    vars: String.raw`\(P_1, P_2\): input/output powers in same linear units. Law of 3s/10s: \(+3\text{ dB} \approx 2\times\), \(-3\text{ dB} \approx 0.5\times\), \(+10\text{ dB} = 10\times\), \(-20\text{ dB} = 0.01\times\).`,
    when: "Guaranteed repeat! Course convention for loss prints 10 log₁₀(P_r/P_t) (e.g., −20 dB for 1 mW / 100 mW)."
  },
  {
    id: "f-17",
    moduleId: "mod-3",
    category: "Decibels & Link Budget",
    name: "Field Amplitude / Voltage Ratio in dB",
    latex: String.raw`G_{\text{dB}} = 20\log_{10}\!\left(\frac{E_2}{E_1}\right) = 20\log_{10}\!\left(\frac{V_2}{V_1}\right)`,
    vars: String.raw`\(E, V\): electric field or voltage amplitude (factor 20 because power \(P \propto V^2\)).`,
    when: "Normalized E-field radiation patterns (Lec 4) or voltage ratios (note: Lec 3 slide typo uses 10 for V — always use 20 for field/voltage across equal impedance!)."
  },
  {
    id: "f-18",
    moduleId: "mod-3",
    category: "Decibels & Link Budget",
    name: "Absolute Power: dBm, dBW & Conversion",
    latex: String.raw`P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P}{1\text{ mW}}\right), \qquad P_{\text{dBW}} = 10\log_{10}\!\left(\frac{P}{1\text{ W}}\right), \qquad P_{\text{dBm}} = P_{\text{dBW}} + 30`,
    vars: String.raw`Anchors: \(0\text{ dBm} = 1\text{ mW}\); \(10\text{ dBm} = 10\text{ mW}\); \(20\text{ dBm} = 100\text{ mW}\); \(30\text{ dBm} = 1\text{ W} = 0\text{ dBW}\).`,
    when: "Converting transmitter/receiver powers between W, mW, dBm, and dBW."
  },
  {
    id: "f-19",
    moduleId: "mod-3",
    category: "Decibels & Link Budget",
    name: "Signal-to-Noise Ratio (dB & Linear)",
    latex: String.raw`\text{SNR}_{\text{dB}} = 10\log_{10}\!\left(\frac{P_{\text{signal}}}{P_{\text{noise}}}\right), \qquad \text{SNR}_{\text{lin}} = 10^{\text{SNR}_{\text{dB}}/10}`,
    vars: String.raw`\(P_{\text{noise}} = N_0 B = \sigma^2\). Example: \(30\text{ dB} \implies \text{SNR} = 10^3 = 1000\).`,
    when: "Required first step before plugging SNR into Shannon's capacity equation."
  },
  {
    id: "f-20",
    moduleId: "mod-5",
    category: "Decibels & Link Budget",
    name: "Full dB Link Budget & Sensitivity Criterion",
    latex: String.raw`P_R^{\text{dBm}} = P_T^{\text{dBm}} + G_T^{\text{dBi}} + G_R^{\text{dBi}} - PL^{\text{dB}} - L_{\text{misc}}^{\text{dB}} \ge S_{\min}^{\text{dBm}}`,
    vars: String.raw`\(P_T, P_R\): Tx/Rx power (dBm); \(G_T, G_R\): antenna gains (dBi); \(PL\): path loss (dB); \(S_{\min}\): receiver sensitivity (dBm).`,
    when: "Checking if a wireless link closes (link margin = P_R − S_min ≥ 0 dB)."
  },
  {
    id: "f-21",
    moduleId: "mod-5",
    category: "Decibels & Link Budget",
    name: "Effective Isotropic Radiated Power (EIRP)",
    latex: String.raw`\text{EIRP}_{\text{dBm}} = P_T^{\text{dBm}} + G_T^{\text{dBi}} - L_{\text{cable}}^{\text{dB}}`,
    vars: String.raw`\(L_{\text{cable}}\): feedline/connector loss between transmitter and antenna.`,
    when: "Computing total radiated power equivalent to an isotropic radiator for range or regulatory limits."
  },

  /* ========================================================================
     4. Capacity & Multiple Access
     ======================================================================== */
  {
    id: "f-22",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "Nyquist Bit Rate (Noiseless Channel)",
    latex: String.raw`R_{\max} = 2 B \log_2(M)\;\text{bps}`,
    vars: String.raw`\(B\): bandwidth (Hz); \(M\): number of discrete signal levels (states per symbol).`,
    when: "Maximum bit rate of an ideal NOISELESS band-limited channel (TB L3 Q30–31)."
  },
  {
    id: "f-23",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "Shannon–Hartley Channel Capacity (Noisy AWGN)",
    latex: String.raw`C = B \log_2\!\left(1 + \text{SNR}\right) = B \log_2\!\left(1 + \frac{P}{N_0 B}\right)\;\text{bps}`,
    vars: String.raw`\(B\): bandwidth (Hz); \(\text{SNR}\): LINEAR ratio \(S/N = P/(N_0 B)\). (Fixes Lec 5 Slide 28 erratum that added an extra SNR in denominator!)`,
    when: "Upper bound on error-free bit rate over a noisy AWGN channel (convert SNR from dB first!)."
  },
  {
    id: "f-24",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "Spectral Efficiency",
    latex: String.raw`\eta_s = \frac{C}{B} = \log_2(1 + \text{SNR})\;\text{bps/Hz}`,
    vars: String.raw`\(\eta_s\): bits per second carried per 1 Hz of occupied radio spectrum.`,
    when: "Comparing efficiency of modulation formats (QPSK ≈ 2, 16-QAM ≈ 4, 64-QAM ≈ 6 bps/Hz raw)."
  },
  {
    id: "f-25",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "AWGN Noise Model (Gaussian Distribution)",
    latex: String.raw`r(t) = s(t) + n(t), \qquad n(t) \sim \mathcal{N}(0, \sigma^2), \qquad P_n = \sigma^2 = N_0 B`,
    vars: String.raw`Mean = 0 (unbiased); variance \(\sigma^2\) equals total thermal noise power across bandwidth \(B\).`,
    when: "Baseline additive noise model in wireless receiver analysis."
  },
  {
    id: "f-26",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "CDMA / DSSS Spreading & Despreading",
    latex: String.raw`\mathbf{z}_i = b_i \mathbf{c}, \qquad d_i = \frac{1}{L_c}\sum_{m=1}^{L_c} r_{i,m}\,c_m`,
    vars: String.raw`\(b_i \in \{\pm 1\}\): data bit; \(\mathbf{c} \in \{\pm 1\}^{L_c}\): chipping code of length \(L_c\) (processing gain \(G_p = L_c\)).`,
    when: "Recovering a desired user's bit (+1 or −1) via correlation in CDMA/DSSS (orthogonal codes cancel to 0)."
  },
  {
    id: "f-27",
    moduleId: "mod-3",
    category: "Capacity & Multiple Access",
    name: "Channel Bandwidth & Guard Bands",
    latex: String.raw`B_{\text{total}} = N_u \cdot B_{\text{ch}} + (N_u - 1)\cdot B_{\text{guard}}`,
    vars: String.raw`\(N_u\): number of FDMA user channels; \(B_{\text{ch}}\): channel width; \(B_{\text{guard}}\): guard band between adjacent channels.`,
    when: "Calculating total required spectrum or maximum FDMA users inside a given frequency allocation."
  },

  /* ========================================================================
     5. EM Waves & Antennas
     ======================================================================== */
  {
    id: "f-28",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Practical Antenna Lengths (Dipole & Monopole)",
    latex: String.raw`L_{\text{dipole}} = \frac{\lambda}{2} = \frac{c}{2f}, \qquad L_{\text{monopole}} = \frac{\lambda}{4} = \frac{c}{4f}`,
    vars: String.raw`For 2.4 GHz: \(\lambda = 0.125\text{ m}\), \(\lambda/2 = 0.0625\text{ m}\) (6.25 cm), \(\lambda/4 = 0.03125\text{ m}\) (3.125 cm). (Fixes Lec 4 Slide 27 doubled table!)`,
    when: "Guaranteed exam favorite! Explaining why baseband (kHz → km antennas) requires high-frequency carriers."
  },
  {
    id: "f-29",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Antenna Gain (Linear & dB vs Isotropic)",
    latex: String.raw`G = \frac{P_{\text{antenna}}}{P_{\text{isotropic}}}, \qquad G_{\text{dBi}} = 10\log_{10}(G)`,
    vars: String.raw`Isotropic radiator: \(G = 1 \iff 0\text{ dBi}\). Practical half-wave dipole: \(G \approx 1.64 \iff 2.15\text{ dBi}\).`,
    when: "Comparing directional power focus of an antenna relative to an ideal sphere (isotropic)."
  },
  {
    id: "f-30",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Radiated & Loss Power (Antenna Equivalent Circuit)",
    latex: String.raw`P_{\text{rad}} = I_{\text{rms}}^2 R_r, \qquad P_{\text{loss}} = I_{\text{rms}}^2 R_L, \qquad P_{\text{in}} = P_{\text{rad}} + P_{\text{loss}}`,
    vars: String.raw`\(I_{\text{rms}}\): antenna RMS current (A); \(R_r\): radiation resistance (Ω); \(R_L\): ohmic loss resistance (Ω).`,
    when: "Computing radiated and heat-dissipated powers from antenna current and resistances (Mid 25–26 W1)."
  },
  {
    id: "f-31",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Antenna Radiation Efficiency",
    latex: String.raw`\eta = \frac{P_{\text{rad}}}{P_{\text{rad}} + P_{\text{loss}}} = \frac{R_r}{R_r + R_L} \quad (\times 100\%)`,
    vars: String.raw`Exact repeat: \(R_r = 50\,\Omega, R_L = 10\,\Omega \implies 50/60 = 200/240 = 83.3\%\).`,
    when: "Finding fraction of input electrical power successfully converted into radiated EM waves."
  },
  {
    id: "f-32",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Normalized Radiation Pattern (Power & Field)",
    latex: String.raw`P_{\text{norm}}(\text{dB}) = 10\log_{10}\!\left(\frac{P}{P_{\max}}\right), \qquad E_{\text{norm}}(\text{dB}) = 20\log_{10}\!\left(\frac{E}{E_{\max}}\right)`,
    vars: String.raw`Peak (main lobe) is normalized to 0 dB; Half-Power Beamwidth (HPBW) is measured at the −3 dB points.`,
    when: "Interpreting polar antenna patterns (larger radius = stronger power density, NOT greater physical distance!)."
  },
  {
    id: "f-33",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Antenna Operating Bandwidth",
    latex: String.raw`BW = F_H - F_L`,
    vars: String.raw`\(F_H\): upper usable cutoff frequency; \(F_L\): lower usable cutoff frequency.`,
    when: "Finding usable spectrum width of an antenna (e.g., 2.5 GHz − 700 MHz = 1.8 GHz)."
  },
  {
    id: "f-34",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "EM Photon Energy (Beam Power)",
    latex: String.raw`E_{\text{photon}} = h f, \qquad P = N_{\text{ph}} h f`,
    vars: String.raw`\(h \approx 6.626 \times 10^{-34}\text{ J}\cdot\text{s}\): Planck's constant; \(N_{\text{ph}}\): photon flux per second.`,
    when: "Concept link in Lec 4 connecting higher EM frequency to higher photon energy."
  },
  {
    id: "f-35",
    moduleId: "mod-4",
    category: "EM Waves & Antennas",
    name: "Link Gain / Directivity Relation",
    latex: String.raw`G = \eta \cdot D_{\text{ant}}`,
    vars: String.raw`\(\eta \in [0, 1]\): radiation efficiency; \(D_{\text{ant}}\): directivity (always \(D_{\text{ant}} \ge G\), equal for lossless antenna).`,
    when: "Distinguishing directivity (shape only) from gain (shape × efficiency)."
  },

  /* ========================================================================
     6. Propagation & Path Loss
     ======================================================================== */
  {
    id: "f-36",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Inverse-Square Law (Spherical Spreading)",
    latex: String.raw`S(d) = \frac{P_T}{4\pi d^2} \implies P_R \propto \frac{1}{d^2}`,
    vars: String.raw`\(S(d)\): power density (W/m²) at distance \(d\) from an isotropic point source.`,
    when: "Quick mental scaling: doubling distance in free space divides received power by 4 (−6 dB)."
  },
  {
    id: "f-37",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Friis' Free-Space Transmission Equation",
    latex: String.raw`P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = P_T G_T G_R \left(\frac{c}{4\pi f d}\right)^2`,
    vars: String.raw`\(P_T, P_R\): linear power (W); \(G_T, G_R\): LINEAR gains; \(\lambda = c/f\) (m); \(d\) (m). TRAP: denominator is \(4\pi d\), NOT \(2\pi d\)!`,
    when: "MANDATORY Final 25–26 Q2.1 (6 pts)! Always use linear gains (not dB) inside this multiplicative formula."
  },
  {
    id: "f-38",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Free-Space Path Loss (FSPL — Exact SI Form)",
    latex: String.raw`L_{\text{FS}} = \left(\frac{4\pi d}{\lambda}\right)^2, \qquad L_{\text{FS}}(\text{dB}) = 20\log_{10}(d_{\text{m}}) + 20\log_{10}(f_{\text{Hz}}) - 147.55`,
    vars: String.raw`\(d_{\text{m}}\): distance in METERS; \(f_{\text{Hz}}\): carrier frequency in HERTZ. (Exact constant in Lec 5b!)`,
    when: "Computing FSPL in dB when d is in meters and f is in Hz."
  },
  {
    id: "f-39",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Free-Space Path Loss (FSPL — km & MHz Form)",
    latex: String.raw`L_{\text{FS}}(\text{dB}) = 32.44 + 20\log_{10}(d_{\text{km}}) + 20\log_{10}(f_{\text{MHz}})`,
    vars: String.raw`\(d_{\text{km}}\): distance in km; \(f_{\text{MHz}}\): frequency in MHz. (Add +60 dB if using GHz: 92.44 + 20 log₁₀(d_km) + 20 log₁₀(f_GHz).)`,
    when: "Fast RF planning formula using km and MHz directly."
  },
  {
    id: "f-40",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Maximum Coverage Range (Solving Friis for d)",
    latex: String.raw`d_{\max} = \frac{c}{4\pi f}\sqrt{\frac{P_T G_T G_R}{S_{\min}}} = \frac{\lambda}{4\pi}\sqrt{\frac{P_T G_T G_R}{S_{\min}}}`,
    vars: String.raw`\(S_{\min}\): receiver sensitivity in WATTS (linear); \(G_T, G_R\): linear gains.`,
    when: "Finding max cell/link distance before received power drops below receiver sensitivity."
  },
  {
    id: "f-41",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Two-Ray Ground Reflection Model (Linear & dB)",
    latex: String.raw`P_R \approx P_T G_T G_R \frac{h_t^2 h_r^2}{d^4}, \qquad PL(\text{dB}) = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t) - 20\log_{10}(h_r)`,
    vars: String.raw`\(h_t, h_r\): Tx and Rx antenna heights (m); \(d\): distance (m). Frequency cancels out! Falls off as \(d^{-4}\) (40 dB/decade).`,
    when: "Outdoor long-distance ground-reflection links (doubling distance loses 12 dB, twice as fast as free space)."
  },
  {
    id: "f-42",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "Log-Distance Path Loss & Shadowing",
    latex: String.raw`PL(d)\text{ [dB]} = PL(d_0) + 10 n \log_{10}\!\left(\frac{d}{d_0}\right) + X_\sigma, \qquad X_\sigma \sim \mathcal{N}(0, \sigma^2_{\text{dB}})`,
    vars: String.raw`\(n\): path-loss exponent (2 free space, 2.7–3.5 urban, 4 two-ray); \(X_\sigma\): Gaussian in dB → Log-Normal shadowing in linear!`,
    when: "Modeling large-scale channel gain = Path Loss + Shadowing (remember: Shadowing is Log-Normal, NOT Poisson!)."
  },
  {
    id: "f-43",
    moduleId: "mod-5",
    category: "Propagation & Path Loss",
    name: "LTI vs LTV Multipath Channel Impulse Response",
    latex: String.raw`r_{\text{LTI}}(t) = \sum_{n=0}^{N} h_n\,p(t - \tau_n), \qquad r_{\text{LTV}}(t) = \sum_{l=0}^{L} h_l(t)\,p\!\left(t - \tau_l(t)\right)`,
    vars: String.raw`\(h_l(t)\): time-varying complex gain of tap \(l\); \(\tau_l(t)\): delay of tap \(l\). Single-path: \(r(t) = h_0 p(t - \tau_0)\).`,
    when: "Distinguishing static multipath (fixed h, τ) from mobile wireless channels (time-varying h(t), τ(t))."
  },

  /* ========================================================================
     7. Fading, Delay Spread & Doppler (Mod 6 — #1 Highest Final Weight!)
     ======================================================================== */
  {
    id: "f-44",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Multipath Excess Delay & Path Phase Shift",
    latex: String.raw`\tau_i = t_i - t_0 = \frac{d_i - d_0}{c}, \qquad \Delta\phi = \frac{2\pi\,\Delta L}{\lambda}`,
    vars: String.raw`\(t_0, d_0\): earliest (direct) arrival time and path length; \(\Delta L = d_i - d_0\): path-length difference.`,
    when: "Determining constructive (Δφ = 2πk) vs destructive (Δφ = (2k+1)π, i.e., ΔL = λ/2) interference."
  },
  {
    id: "f-45",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Mean Excess Delay (First Moment of PDP)",
    latex: String.raw`\bar{\tau} = \frac{\sum_i P_i \tau_i}{\sum_i P_i}`,
    vars: String.raw`\(P_i\): linear power of tap \(i\) (convert dB → linear \(10^{\text{dB}/10}\) first!); \(\tau_i\): excess delay of tap \(i\).`,
    when: "Step 1 of every Power Delay Profile (PDP) problem (note: check whether τ_i is absolute or relative to τ₀)."
  },
  {
    id: "f-46",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "RMS Delay Spread (Second Central Moment of PDP)",
    latex: String.raw`\sigma_\tau = \tau_{\text{rms}} = \sqrt{\frac{\sum_i P_i (\tau_i - \bar{\tau})^2}{\sum_i P_i}} = \sqrt{\overline{\tau^2} - (\bar{\tau})^2}`,
    vars: String.raw`\(\overline{\tau^2} = \frac{\sum_i P_i \tau_i^2}{\sum_i P_i}\). Always in seconds/μs/ns.`,
    when: "Step 2 of PDP problems — feeds directly into Coherence Bandwidth B_c and ISI checks!"
  },
  {
    id: "f-47",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Coherence Bandwidth (0.5 and 0.9 Correlation)",
    latex: String.raw`B_c \approx \frac{1}{5\,\sigma_\tau} \;\;(0.5\text{ corr.}), \qquad B_c \approx \frac{1}{50\,\sigma_\tau} \;\;(0.9\text{ corr.})`,
    vars: String.raw`\(\sigma_\tau = \tau_{\text{rms}}\) in seconds! TRAP: Final 25–26 Q2.3 used \(1/(5\tau_{\text{rms}})\) — forgetting the 5 flips Flat vs Selective!`,
    when: "HIGHEST-YIELD Final formula! Default to 1/(5σ_τ) unless 0.9 correlation is explicitly asked."
  },
  {
    id: "f-48",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Flat vs Frequency-Selective Fading Criteria",
    latex: String.raw`\text{Flat: } B_s < B_c \;(\text{or } T_s \gg 10\sigma_\tau) \qquad \text{Selective: } B_s \ge B_c \;(\text{or } \sigma_\tau \ge T_s)`,
    vars: String.raw`\(B_s\): signal bandwidth; \(B_c\): coherence bandwidth; \(T_s\): symbol duration.`,
    when: "Asked 7+ times across both Finals! Flat = no ISI (all frequencies fade together); Selective = causes ISI."
  },
  {
    id: "f-49",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Doppler Shift (Motion-Induced Frequency Shift)",
    latex: String.raw`f_d = \frac{v}{\lambda}\cos(\theta_i) = \frac{v}{c}\,f_c \cos(\theta_i), \qquad f_{d,\max} = \frac{v\,f_c}{c}`,
    vars: String.raw`\(v\): mobile speed (m/s = km/h ÷ 3.6); \(\theta_i\): angle to incoming ray (\(0^\circ \Rightarrow +f_{d,\max}\), \(90^\circ \Rightarrow 0\), \(180^\circ \Rightarrow -f_{d,\max}\)).`,
    when: "Guaranteed repeat! Also memorize full geometric derivation: ΔL = vΔt cos θᵢ → Δφ = 2πΔL/λ → f_d = (1/2π) dφ/dt."
  },
  {
    id: "f-50",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Coherence Time (Inverse Doppler Spread)",
    latex: String.raw`T_c \approx \frac{1}{f_{d,\max}} \;\;(\text{Lec 6 rule}), \qquad T_c \approx \frac{0.423}{f_{d,\max}} \;\;(\text{Clarke's 50\% rule})`,
    vars: String.raw`\(f_{d,\max}\) or \(B_d\): maximum Doppler shift / Doppler spread (Hz). Faster movement → larger \(f_d\) → shorter \(T_c\).`,
    when: "MANDATORY Final 25–26 Q2.3(c)! Show T_c ≈ 1/B_d (lecture rule) and optionally note 0.423/f_d."
  },
  {
    id: "f-51",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Fast vs Slow Fading Criteria",
    latex: String.raw`\text{Slow: } T_s < T_c \;(\text{or } B_s > B_d) \qquad \text{Fast: } T_s \ge T_c \;(\text{or } B_s < B_d)`,
    vars: String.raw`\(T_s\): symbol duration; \(T_c\): coherence time. Compare TIME against TIME (never confuse T_c with B_c!).`,
    when: "Asked 6+ times across both Finals! Fast fading means the channel changes within a single symbol."
  },
  {
    id: "f-52",
    moduleId: "mod-6",
    category: "Fading, Delay Spread & Doppler",
    name: "Doppler Residual Error After Down-Conversion",
    latex: String.raw`a(t)e^{j2\pi(f_c + f_d)t} \times e^{-j2\pi f_c t} = a(t)\,e^{j2\pi f_d t}`,
    vars: String.raw`When \(f_d \neq 0\), mixing with \(e^{-j2\pi f_c t}\) leaves a spinning residual frequency term \(f_d\) causing sync errors.`,
    when: "Explaining why Doppler shift degrades coherent demodulation and creates ICI in OFDM."
  },

  /* ========================================================================
     8. Diversity & SIMO (Mod 7)
     ======================================================================== */
  {
    id: "f-53",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "Independent-Path Outage & Success Probability",
    latex: String.raw`P_{\text{failure}} = \prod_{i=1}^{L} p_i = p^L, \qquad P_{\text{success}} = 1 - p^L`,
    vars: String.raw`\(L\): diversity order (independent branches); \(p\): single-branch fade/failure probability (identical branches).`,
    when: "Core Mod 7 formula! Adding more independent paths (higher L) EXPONENTIALLY reduces failure probability."
  },
  {
    id: "f-54",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "High-SNR Rayleigh Outage & Diversity Slope",
    latex: String.raw`p \approx \frac{1}{\text{SNR}} \implies \text{BER} \propto P_{\text{failure}} = p^L \approx \frac{1}{\text{SNR}^L}`,
    vars: String.raw`In Rayleigh fading, SISO (\(L=1\)) falls only as \(1/\text{SNR}\), while \(L\)-branch diversity drops steeply as \(1/\text{SNR}^L\).`,
    when: "Quantifying reliability gain when increasing diversity order L (comparing BER vs SNR slopes)."
  },
  {
    id: "f-55",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "Frequency & Time Diversity Spacing Conditions",
    latex: String.raw`\text{Freq. Diversity: } \Delta f > B_c, \qquad \text{Time Diversity: } \Delta t > T_c, \qquad \text{Space: } \Delta d \ge \frac{\lambda}{2}`,
    vars: String.raw`\(\Delta f\): carrier spacing; \(\Delta t\): interleaver/retransmission delay; \(\Delta d\): antenna separation.`,
    when: "TOP EXAM TRAP (Final 25–26 MCQ 30)! Paths fade independently ONLY when spacing EXCEEDS coherence limit (>, NOT <)."
  },
  {
    id: "f-56",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "SIMO Vector Channel Model",
    latex: String.raw`y_i(t) = h_i(t)\,x(t) + n_i(t) \iff \mathbf{y}(t) = x(t)\mathbf{H}(t) + \mathbf{n}(t)`,
    vars: String.raw`\(\mathbf{y}, \mathbf{H}, \mathbf{n}\): \(N \times 1\) column vectors for \(N\) receive antennas driven by 1 transmit symbol \(x(t)\).`,
    when: "Setting up branch signals in Single-Input Multiple-Output (1×N) receivers."
  },
  {
    id: "f-57",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "Selection Combining (SC) Output SNR",
    latex: String.raw`\text{SNR}_{\text{SC}} = \max_{i \in \{1,\dots,N\}} \frac{|h_i|^2 P}{N_0} = \max_i \gamma_i`,
    vars: String.raw`Simple combiner that switches to the single strongest antenna branch — ignores energy in all other branches.`,
    when: "Low-cost receive diversity where only 1 RF receiver chain is active."
  },
  {
    id: "f-58",
    moduleId: "mod-7",
    category: "Diversity & SIMO",
    name: "Maximal Ratio Combining (MRC) Weights & SNR",
    latex: String.raw`y = \sum_{i=1}^{N} w_i y_i, \quad w_i = h_i^*, \qquad \text{SNR}_{\text{MRC}} = \sum_{i=1}^{N} \frac{|h_i|^2 P}{N_0} = \sum_{i=1}^{N} \gamma_i`,
    vars: String.raw`Conjugate weight \(h_i^*\) cancels phase (\(h_i^* h_i = |h_i|^2\)) and weights strong branches higher (unequal noise: \(w_i \propto h_i^*/\sigma_{ni}^2\)).`,
    when: "Optimal SIMO coherent combining — achieves FULL sum of all branch SNRs!"
  },

  /* ========================================================================
     9. MIMO, Alamouti & OFDM (Mod 8)
     ======================================================================== */
  {
    id: "f-59",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "General MIMO Matrix System Model",
    latex: String.raw`\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}, \qquad y_k = \sum_{m=1}^{N} h_{k,m} x_m + n_k`,
    vars: String.raw`\(\mathbf{x} \in \mathbb{C}^N\): Tx vector; \(\mathbf{y}, \mathbf{n} \in \mathbb{C}^L\): Rx & noise vectors; \(\mathbf{H} \in \mathbb{C}^{L \times N}\): channel matrix (RX-first: TX \(m \to\) RX \(k\)).`,
    when: "Standard MIMO equation asked directly in Final exams (remember dimensions: L×N times N×1 = L×1)."
  },
  {
    id: "f-60",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "MIMO Spatial Multiplexing Capacity Gain",
    latex: String.raw`C_{\text{MIMO}} \approx \min(N_T, N_R) \cdot B \log_2(1 + \text{SNR})`,
    vars: String.raw`\(\min(N_T, N_R)\): max independent spatial data streams (multiplexing gain) in rich multipath scattering.`,
    when: "High-level rule: Spatial Multiplexing multiplies DATA RATE (by min(N_T, N_R)), NOT reliability/range."
  },
  {
    id: "f-61",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "2×1 Alamouti Space-Time Block Code (Tx Matrix)",
    latex: String.raw`y_1 = h_1 x_1 + h_2 x_2 + n_1, \qquad y_2 = -h_1 x_2^* + h_2 x_1^* + n_2`,
    vars: String.raw`Slot 1 sends \([x_1, x_2]\); Slot 2 sends \([-x_2^*, x_1^*]\) from Tx1, Tx2. Full rate (1 sym/slot) & diversity order 2!`,
    when: "2-antenna transmit diversity (STC) boosting signal QUALITY/RELIABILITY without requiring CSI at Tx."
  },
  {
    id: "f-62",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "Alamouti Linear Combiner & Equalization",
    latex: String.raw`\hat{x}_1 = h_1^* y_1 + h_2 y_2^* = G x_1 + \tilde{n}_1, \quad \hat{x}_2 = h_2^* y_1 - h_1 y_2^* = G x_2 + \tilde{n}_2, \quad G = |h_1|^2 + |h_2|^2`,
    vars: String.raw`Cross-terms cancel identically! Estimate original symbol by dividing by total channel power \(G = |h_1|^2 + |h_2|^2\).`,
    when: "Solving Alamouti numerical decoding examples (exact pattern from Lec 8 Slides 27–30)."
  },
  {
    id: "f-63",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "OFDM Subcarrier Orthogonality Condition",
    latex: String.raw`\int_0^{T_u} e^{j2\pi k \Delta f t}\,e^{-j2\pi m \Delta f t}\,dt = 0 \;(k \neq m), \qquad \Delta f = \frac{1}{T_u}`,
    vars: String.raw`\(T_u\): useful OFDM symbol duration (excluding CP); \(\Delta f\): subcarrier spacing so peak of one sinc aligns with zeros of all others.`,
    when: "Explaining how OFDM overlaps subcarriers with 50% bandwidth savings and zero ICI."
  },
  {
    id: "f-64",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "OFDM Total Symbol Duration & Cyclic Prefix Rule",
    latex: String.raw`T_{\text{total}} = T_u + T_{\text{CP}}, \qquad T_{\text{CP}} \ge \tau_{\max}`,
    vars: String.raw`\(T_{\text{CP}}\): cyclic prefix (copied tail prepended to start); \(\tau_{\max}\): maximum channel excess delay.`,
    when: "Ensuring OFDM eliminates ISI (CP question appeared in BOTH Final 24–25 and Final 25–26!)."
  },
  {
    id: "f-65",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "OFDM Data Rate & Subcarrier Efficiency",
    latex: String.raw`R_{b,\text{OFDM}} = \frac{N_{\text{data}} \cdot \log_2(M)}{T_u + T_{\text{CP}}}, \qquad \eta_{\text{CP}} = \frac{T_u}{T_u + T_{\text{CP}}}`,
    vars: String.raw`\(N_{\text{data}}\): number of data subcarriers (excluding pilots/nulls); \(\eta_{\text{CP}}\): efficiency remaining after CP overhead.`,
    when: "Computing OFDM throughput or CP overhead tradeoff (longer CP protects more multipath but lowers net rate)."
  },
  {
    id: "f-66",
    moduleId: "mod-8",
    category: "MIMO, Alamouti & OFDM",
    name: "Wi-Fi 2.4 GHz Channel Center Frequency Rule",
    latex: String.raw`f_c(k) = 2407 + 5k\;\text{MHz} \;\;(k = 1, \dots, 13), \qquad f_c(14) = 2484\;\text{MHz}`,
    vars: String.raw`Each 802.11b/g/n channel is 22 MHz wide (5 MHz spacing except ch. 14). Only channels 1, 6, and 11 are non-overlapping!`,
    when: "Quick recall from Lec 8 Slides 63–65 (default Wi-Fi channel is 6; 5 GHz uses 20 MHz non-overlapping channels + DFS)."
  }
];
