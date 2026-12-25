/* CSD441 Mobile Communication Systems — Inline SVG Diagrams (Modules 5–8) */
/* Auto-generated: 25 light/dark compatible SVGs with exact mathematical curves. */
window.CSD441_DIAGRAMS = window.CSD441_DIAGRAMS || {};

window.CSD441_DIAGRAMS["noise-sources-taxonomy"] = {
  title: "7 Sources of Noise & AWGN Channel Model",
  caption: "Device (thermal, shot), environmental (atmospheric, man-made), system (intermodulation, crosstalk), and impulse noise, alongside the standard AWGN model r(t) = αs(t) + n(t) with n(t) ~ N(0, σ²).",
  svg: String.raw`<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Taxonomy of 7 wireless noise sources and AWGN channel block diagram" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="noise-sources-taxonomy-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-muted)"/></marker><marker id="noise-sources-taxonomy-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="noise-sources-taxonomy-arr-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-amber)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="400" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">The 7 Sources of Noise &amp; AWGN Channel Model</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Taxonomy of wireless disturbances (Lec 5, Slides 15–29)</text>
<rect x="312" y="56" width="176" height="30" rx="15" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.5"/>
<text x="400" y="75" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Noise in Wireless Links</text>
<path d="M 400 86 L 400 98 L 112.0 98 L 112.0 108" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#noise-sources-taxonomy-arr)"/>
<rect x="20" y="110" width="184" height="26" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<text x="112.0" y="127" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Internal / Device</text>
<rect x="20" y="144" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="30" y="162" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Thermal (Johnson)</text>
<text x="30" y="178" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Random e⁻ motion in R</text>
<text x="30" y="192" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="start">Gaussian · AWGN core</text>
<rect x="20" y="206" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="30" y="224" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Shot Noise</text>
<text x="30" y="240" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Charge carriers in diodes</text>
<text x="30" y="254" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="start">Poisson (~Gaussian)</text>
<path d="M 400 86 L 400 98 L 304.0 98 L 304.0 108" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#noise-sources-taxonomy-arr)"/>
<rect x="212" y="110" width="184" height="26" rx="6" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="304.0" y="127" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">External / Environmental</text>
<rect x="212" y="144" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="222" y="162" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Atmospheric</text>
<text x="222" y="178" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Lightning, storms, sun</text>
<text x="222" y="192" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="start">Affects HF / radio</text>
<rect x="212" y="206" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="222" y="224" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Man-Made</text>
<text x="222" y="240" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Motors, vehicles, lines</text>
<text x="222" y="254" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="start">Strong in urban areas</text>
<path d="M 400 86 L 400 98 L 496.0 98 L 496.0 108" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#noise-sources-taxonomy-arr)"/>
<rect x="404" y="110" width="184" height="26" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.4"/>
<text x="496.0" y="127" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">System &amp; Coupling</text>
<rect x="404" y="144" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="414" y="162" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Intermodulation</text>
<text x="414" y="178" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Nonlinear amp mixing</text>
<text x="414" y="192" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="start">2f₁−f₂, 2f₂−f₁, f₁+f₂</text>
<rect x="404" y="206" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="414" y="224" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Crosstalk</text>
<text x="414" y="240" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Channel leakage</text>
<text x="414" y="254" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="start">Poor shielding / coupling</text>
<path d="M 400 86 L 400 98 L 688.0 98 L 688.0 108" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#noise-sources-taxonomy-arr)"/>
<rect x="596" y="110" width="184" height="26" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="688.0" y="127" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Burst / Digital</text>
<rect x="596" y="144" width="184" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="606" y="162" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="start">Impulse Noise</text>
<text x="606" y="178" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">Sharp high-amp spikes</text>
<text x="606" y="192" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="start">Switching · bit errors</text>
<rect x="596" y="206" width="184" height="54" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="688" y="222" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Spike → Bit Error</text>
<polyline points="614,248 634,248 640,228 646,248 672,248 678,224 684,248 720,248 726,232 732,248 762,248" fill="none" stroke="var(--svg-red)" stroke-width="1.8"/>
<rect x="20" y="276" width="760" height="110" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="36" y="296" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="start">AWGN Channel Model  (Additive · White · Gaussian)</text>
<text x="764" y="296" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="end" font-family="var(--font-mono, ui-monospace, monospace)">r(t) = α·s(t) + n(t)</text>
<text x="56" y="344" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">s(t)</text>
<text x="56" y="360" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Tx signal</text>
<line x1="86" y1="340" x2="132" y2="340" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#noise-sources-taxonomy-arr-b)"/>
<rect x="135" y="320" width="78" height="40" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
<text x="174" y="344" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Gain α</text>
<line x1="213" y1="340" x2="262" y2="340" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#noise-sources-taxonomy-arr-b)"/>
<circle cx="282" cy="340" r="18" fill="var(--svg-surface-alt)" stroke="var(--svg-text)" stroke-width="1.8"/>
<text x="282" y="345" font-size="16" font-weight="700" fill="var(--svg-text)" text-anchor="middle">+</text>
<line x1="282" y1="302" x2="282" y2="319" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#noise-sources-taxonomy-arr-a)"/>
<text x="348" y="314" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">n(t) ~ N(0, σ²)</text>
<line x1="300" y1="340" x2="352" y2="340" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#noise-sources-taxonomy-arr-b)"/>
<text x="386" y="344" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">r(t)</text>
<text x="386" y="360" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Rx signal</text>
<rect x="436" y="308" width="152" height="68" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="512" y="323" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">White: Flat PSD</text>
<line x1="454" y1="364" x2="572" y2="364" stroke="var(--svg-muted)" stroke-width="1.2"/>
<line x1="454" y1="364" x2="454" y2="332" stroke="var(--svg-muted)" stroke-width="1.2"/>
<line x1="454" y1="342" x2="568" y2="342" stroke="var(--svg-teal)" stroke-width="2.2"/>
<text x="512" y="338" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="middle">N₀/2</text>
<text x="568" y="374" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">f</text>
<rect x="602" y="308" width="162" height="68" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="683" y="323" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Gaussian: N(0, σ²)</text>
<line x1="618" y1="364" x2="748" y2="364" stroke="var(--svg-muted)" stroke-width="1.2"/>
<path d="M 623.0 363.7 L 625.0 363.6 L 627.0 363.4 L 629.0 363.3 L 631.0 363.0 L 633.0 362.8 L 635.0 362.4 L 637.0 362.0 L 639.0 361.5 L 641.0 360.9 L 643.0 360.2 L 645.0 359.4 L 647.0 358.5 L 649.0 357.4 L 651.0 356.2 L 653.0 354.9 L 655.0 353.5 L 657.0 352.0 L 659.0 350.4 L 661.0 348.7 L 663.0 347.0 L 665.0 345.3 L 667.0 343.7 L 669.0 342.1 L 671.0 340.6 L 673.0 339.3 L 675.0 338.2 L 677.0 337.2 L 679.0 336.6 L 681.0 336.1 L 683.0 336.0 L 685.0 336.1 L 687.0 336.6 L 689.0 337.2 L 691.0 338.2 L 693.0 339.3 L 695.0 340.6 L 697.0 342.1 L 699.0 343.7 L 701.0 345.3 L 703.0 347.0 L 705.0 348.7 L 707.0 350.4 L 709.0 352.0 L 711.0 353.5 L 713.0 354.9 L 715.0 356.2 L 717.0 357.4 L 719.0 358.5 L 721.0 359.4 L 723.0 360.2 L 725.0 360.9 L 727.0 361.5 L 729.0 362.0 L 731.0 362.4 L 733.0 362.8 L 735.0 363.0 L 737.0 363.3 L 739.0 363.4 L 741.0 363.6 L 743.0 363.7 L 743.0 364.0 L 623.0 364.0 Z" fill="var(--svg-amber-soft)" stroke="none"/>
<path d="M 623.0 363.7 L 625.0 363.6 L 627.0 363.4 L 629.0 363.3 L 631.0 363.0 L 633.0 362.8 L 635.0 362.4 L 637.0 362.0 L 639.0 361.5 L 641.0 360.9 L 643.0 360.2 L 645.0 359.4 L 647.0 358.5 L 649.0 357.4 L 651.0 356.2 L 653.0 354.9 L 655.0 353.5 L 657.0 352.0 L 659.0 350.4 L 661.0 348.7 L 663.0 347.0 L 665.0 345.3 L 667.0 343.7 L 669.0 342.1 L 671.0 340.6 L 673.0 339.3 L 675.0 338.2 L 677.0 337.2 L 679.0 336.6 L 681.0 336.1 L 683.0 336.0 L 685.0 336.1 L 687.0 336.6 L 689.0 337.2 L 691.0 338.2 L 693.0 339.3 L 695.0 340.6 L 697.0 342.1 L 699.0 343.7 L 701.0 345.3 L 703.0 347.0 L 705.0 348.7 L 707.0 350.4 L 709.0 352.0 L 711.0 353.5 L 713.0 354.9 L 715.0 356.2 L 717.0 357.4 L 719.0 358.5 L 721.0 359.4 L 723.0 360.2 L 725.0 360.9 L 727.0 361.5 L 729.0 362.0 L 731.0 362.4 L 733.0 362.8 L 735.0 363.0 L 737.0 363.3 L 739.0 363.4 L 741.0 363.6 L 743.0 363.7" fill="none" stroke="var(--svg-amber)" stroke-width="2"/>
<line x1="683" y1="336" x2="683" y2="364" stroke="var(--svg-amber)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="683" y="374" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">μ=0  (Power = σ²)</text>
</svg>`
};

window.CSD441_DIAGRAMS["tapped-delay-line"] = {
  title: "Discrete-Time Multipath Tapped Delay Line (FIR)",
  caption: "Canonical cascaded tapped delay line implementing y[n] = Σ hₗ[n]x[n−l] + w[n]. Each unit delay z⁻¹ separates multipath echoes by one sample period before weighting by complex tap hₗ[n].",
  svg: String.raw`<svg viewBox="0 0 800 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Canonical cascaded discrete-time FIR tapped delay line with L taps and AWGN adder" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="tapped-delay-line-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="tapped-delay-line-arr-t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-text)"/></marker><marker id="tapped-delay-line-arr-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-amber)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="366" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="28" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Discrete-Time Multipath Model: Tapped Delay Line (FIR Filter)</text>
<text x="400" y="46" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Each tap applies a complex channel gain hₗ[n] to a delayed copy x[n−l] before summing with AWGN</text>
<text x="46" y="104" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">x[n]</text>
<line x1="68" y1="100" x2="152" y2="100" stroke="var(--svg-blue)" stroke-width="2.2" marker-end="url(#tapped-delay-line-arr)"/>
<rect x="155" y="78" width="58" height="44" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.7"/>
<text x="184.0" y="105" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">z⁻¹</text>
<rect x="297" y="78" width="58" height="44" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.7"/>
<text x="326.0" y="105" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">z⁻¹</text>
<line x1="213" y1="100" x2="294" y2="100" stroke="var(--svg-blue)" stroke-width="2.2" marker-end="url(#tapped-delay-line-arr)"/>
<line x1="355" y1="100" x2="430" y2="100" stroke="var(--svg-blue)" stroke-width="2.2"/>
<text x="458" y="105" font-size="14" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">•  •  •</text>
<line x1="485" y1="100" x2="500" y2="100" stroke="var(--svg-blue)" stroke-width="2.2" marker-end="url(#tapped-delay-line-arr)"/>
<rect x="503" y="78" width="58" height="44" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.7"/>
<text x="532" y="105" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">z⁻¹</text>
<line x1="561" y1="100" x2="586" y2="100" stroke="var(--svg-blue)" stroke-width="2.2"/>
<circle cx="108" cy="100" r="4.5" fill="var(--svg-blue)"/>
<text x="108" y="90" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">x[n]</text>
<line x1="108" y1="100" x2="108" y2="156" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<polygon points="72,158 144,158 108,212" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.7"/>
<text x="108" y="173" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">h₀[n]</text>
<line x1="108" y1="212" x2="108" y2="243" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<circle cx="250" cy="100" r="4.5" fill="var(--svg-blue)"/>
<text x="250" y="68" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">x[n−1]</text>
<line x1="250" y1="100" x2="250" y2="156" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<polygon points="214,158 286,158 250,212" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.7"/>
<text x="250" y="173" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">h₁[n]</text>
<line x1="250" y1="212" x2="250" y2="243" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<circle cx="392" cy="100" r="4.5" fill="var(--svg-blue)"/>
<text x="392" y="68" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">x[n−2]</text>
<line x1="392" y1="100" x2="392" y2="156" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<polygon points="356,158 428,158 392,212" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.7"/>
<text x="392" y="173" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">h₂[n]</text>
<line x1="392" y1="212" x2="392" y2="243" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<circle cx="578" cy="100" r="4.5" fill="var(--svg-blue)"/>
<text x="578" y="68" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">x[n−(L−1)]</text>
<line x1="578" y1="100" x2="578" y2="156" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<polygon points="542,158 614,158 578,212" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.7"/>
<text x="578" y="173" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">hₗ₋₁[n]</text>
<line x1="578" y1="212" x2="578" y2="243" stroke="var(--svg-text)" stroke-width="1.6" marker-end="url(#tapped-delay-line-arr-t)"/>
<text x="485" y="186" font-size="14" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">•  •  •</text>
<rect x="92" y="246" width="504" height="24" rx="12" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.3"/>
<circle cx="108" cy="246" r="3.8" fill="var(--svg-teal)"/>
<circle cx="250" cy="246" r="3.8" fill="var(--svg-teal)"/>
<circle cx="392" cy="246" r="3.8" fill="var(--svg-teal)"/>
<circle cx="578" cy="246" r="3.8" fill="var(--svg-teal)"/>
<text x="344" y="262" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Multipath weighted sum:  Σ hₗ[n]·x[n−l]</text>
<line x1="596" y1="258" x2="646" y2="258" stroke="var(--svg-blue)" stroke-width="2.2" marker-end="url(#tapped-delay-line-arr)"/>
<circle cx="670" cy="258" r="20" fill="var(--svg-surface-alt)" stroke="var(--svg-text)" stroke-width="1.8"/>
<text x="670" y="264" font-size="18" font-weight="700" fill="var(--svg-text)" text-anchor="middle">+</text>
<line x1="670" y1="196" x2="670" y2="236" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#tapped-delay-line-arr-a)"/>
<rect x="620" y="158" width="100" height="34" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<text x="670" y="174" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">w[n] (AWGN)</text>
<text x="670" y="187" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Thermal noise</text>
<line x1="690" y1="258" x2="732" y2="258" stroke="var(--svg-blue)" stroke-width="2.2" marker-end="url(#tapped-delay-line-arr)"/>
<text x="760" y="262" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">y[n]</text>
<rect x="44" y="302" width="712" height="46" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="400" y="323" font-size="13" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y[n]  =  Σ (l = 0 to L−1)  hₗ[n] · x[n − l]  +  w[n]</text>
<text x="400" y="340" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Note: Cascaded z⁻¹ blocks create distinct delays 0, Tₛ, 2Tₛ, …, (L−1)Tₛ  (fixes Slide 38 parallel-delay quirk)</text>
</svg>`
};

window.CSD441_DIAGRAMS["friis-fspl-curve"] = {
  title: "Friis Free-Space (d⁻²) vs. 2-Ray Ground Reflection (d⁻⁴)",
  caption: "Log-distance path loss computed at f = 1.8 GHz, hₜ = 10 m, hᵣ = 1 m. Beyond d_break = 4πhₜhᵣ/λ ≈ 754 m, ground reflection cancels the direct ray asymptotically and loss doubles to +40 dB/decade (Pᵣ ∝ d⁻⁴).",
  svg: String.raw`<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Log-distance path loss curve comparing Friis d^-2 and 2-Ray d^-4 models with isotropic sphere spreading" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="friis-fspl-curve-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-muted)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="400" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Free-Space (Friis d⁻²) vs. 2-Ray Ground Reflection (d⁻⁴) Path Loss</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">f = 1.8 GHz (λ = 0.167 m), hₜ = 10 m, hᵣ = 1 m, unit gains (Gₜ = Gᵣ = 1)</text>
<rect x="72" y="68" width="448" height="250" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<line x1="72" y1="291.7" x2="520" y2="291.7" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="295.6842105263158" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">60</text>
<line x1="72" y1="239.1" x2="520" y2="239.1" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="243.05263157894737" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">80</text>
<line x1="72" y1="186.4" x2="520" y2="186.4" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="190.42105263157896" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">100</text>
<line x1="72" y1="133.8" x2="520" y2="133.8" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="137.78947368421052" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">120</text>
<line x1="72" y1="81.2" x2="520" y2="81.2" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="85.15789473684211" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">140</text>
<line x1="72.0" y1="68" x2="72.0" y2="318" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="72.0" y="336" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">10 m</text>
<line x1="221.3" y1="68" x2="221.3" y2="318" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="221.33333333333331" y="336" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">100 m</text>
<line x1="370.7" y1="68" x2="370.7" y2="318" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="370.66666666666663" y="336" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">1 km</text>
<line x1="520.0" y1="68" x2="520.0" y2="318" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="520.0" y="336" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">10 km</text>
<text x="296.0" y="356" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Distance d (logarithmic scale)</text>
<text x="24" y="193.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 24 193.0)">Path Loss PL (dB)</text>
<line x1="352.4" y1="68" x2="352.4" y2="318" stroke="var(--svg-amber)" stroke-width="1.4" stroke-dasharray="5,4"/>
<text x="352.3525930845905" y="61" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">d_break ≈ 754 m</text>
<path d="M 72.0 306.0 L 73.7 303.5 L 75.4 297.3 L 77.2 284.3 L 78.9 241.1 L 80.6 278.8 L 82.3 294.2 L 84.1 300.9 L 85.8 303.2 L 87.5 302.2 L 89.2 297.4 L 91.0 286.9 L 92.7 259.3 L 94.4 268.1 L 96.1 288.6 L 97.8 296.7 L 99.6 299.8 L 101.3 299.3 L 103.0 295.3 L 104.7 286.3 L 106.5 265.3 L 108.2 253.2 L 109.9 281.2 L 111.6 291.1 L 113.4 295.4 L 115.1 296.1 L 116.8 293.7 L 118.5 287.9 L 120.2 276.2 L 122.0 244.7 L 123.7 259.9 L 125.4 279.0 L 127.1 287.1 L 128.9 290.8 L 130.6 291.6 L 132.3 290.0 L 134.0 285.8 L 135.8 278.2 L 137.5 263.9 L 139.2 212.5 L 140.9 257.4 L 142.6 273.0 L 144.4 280.4 L 146.1 284.3 L 147.8 285.8 L 149.5 285.6 L 151.3 283.7 L 153.0 280.1 L 154.7 274.3 L 156.4 265.2 L 158.2 248.6 L 159.9 182.7 L 161.6 249.1 L 163.3 263.0 L 165.0 270.3 L 166.8 274.6 L 168.5 277.0 L 170.2 278.1 L 171.9 278.2 L 173.7 277.4 L 175.4 275.6 L 177.1 273.0 L 178.8 269.3 L 180.6 264.3 L 182.3 257.4 L 184.0 247.5 L 185.7 229.9 L 187.4 178.1 L 189.2 232.5 L 190.9 246.1 L 192.6 253.7 L 194.3 258.6 L 196.1 261.9 L 197.8 264.2 L 199.5 265.7 L 201.2 266.5 L 203.0 266.9 L 204.7 266.9 L 206.4 266.4 L 208.1 265.7 L 209.8 264.5 L 211.6 263.1 L 213.3 261.4 L 215.0 259.3 L 216.7 256.9 L 218.5 254.1 L 220.2 250.9 L 221.9 247.2 L 223.6 242.8 L 225.4 237.5 L 227.1 230.9 L 228.8 222.2 L 230.5 209.1 L 232.2 179.5 L 234.0 188.2 L 235.7 209.5 L 237.4 219.6 L 239.1 226.0 L 240.9 230.5 L 242.6 233.9 L 244.3 236.5 L 246.0 238.6 L 247.8 240.2 L 249.5 241.4 L 251.2 242.4 L 252.9 243.2 L 254.6 243.8 L 256.4 244.2 L 258.1 244.5 L 259.8 244.7 L 261.5 244.7 L 263.3 244.6 L 265.0 244.5 L 266.7 244.3 L 268.4 244.0 L 270.2 243.6 L 271.9 243.2 L 273.6 242.8 L 275.3 242.2 L 277.0 241.7 L 278.8 241.1 L 280.5 240.4 L 282.2 239.8 L 283.9 239.1 L 285.7 238.3 L 287.4 237.5 L 289.1 236.8 L 290.8 235.9 L 292.6 235.1 L 294.3 234.2 L 296.0 233.3 L 297.7 232.4 L 299.4 231.5 L 301.2 230.6 L 302.9 229.6 L 304.6 228.7 L 306.3 227.7 L 308.1 226.7 L 309.8 225.7 L 311.5 224.6 L 313.2 223.6 L 315.0 222.6 L 316.7 221.5 L 318.4 220.5 L 320.1 219.4 L 321.8 218.3 L 323.6 217.2 L 325.3 216.2 L 327.0 215.1 L 328.7 214.0 L 330.5 212.9 L 332.2 211.7 L 333.9 210.6 L 335.6 209.5 L 337.4 208.4 L 339.1 207.2 L 340.8 206.1 L 342.5 204.9 L 344.2 203.8 L 346.0 202.7 L 347.7 201.5 L 349.4 200.3 L 351.1 199.2 L 352.9 198.0 L 354.6 196.9 L 356.3 195.7 L 358.0 194.5 L 359.8 193.3 L 361.5 192.2 L 363.2 191.0 L 364.9 189.8 L 366.6 188.6 L 368.4 187.5 L 370.1 186.3 L 371.8 185.1 L 373.5 183.9 L 375.3 182.7 L 377.0 181.5 L 378.7 180.3 L 380.4 179.1 L 382.2 177.9 L 383.9 176.7 L 385.6 175.6 L 387.3 174.4 L 389.0 173.2 L 390.8 172.0 L 392.5 170.8 L 394.2 169.6 L 395.9 168.4 L 397.7 167.2 L 399.4 166.0 L 401.1 164.8 L 402.8 163.5 L 404.6 162.3 L 406.3 161.1 L 408.0 159.9 L 409.7 158.7 L 411.4 157.5 L 413.2 156.3 L 414.9 155.1 L 416.6 153.9 L 418.3 152.7 L 420.1 151.5 L 421.8 150.3 L 423.5 149.1 L 425.2 147.9 L 427.0 146.6 L 428.7 145.4 L 430.4 144.2 L 432.1 143.0 L 433.8 141.8 L 435.6 140.6 L 437.3 139.4 L 439.0 138.2 L 440.7 137.0 L 442.5 135.8 L 444.2 134.5 L 445.9 133.3 L 447.6 132.1 L 449.4 130.9 L 451.1 129.7 L 452.8 128.5 L 454.5 127.3 L 456.2 126.1 L 458.0 124.8 L 459.7 123.6 L 461.4 122.4 L 463.1 121.2 L 464.9 120.0 L 466.6 118.8 L 468.3 117.6 L 470.0 116.4 L 471.8 115.1 L 473.5 113.9 L 475.2 112.7 L 476.9 111.5 L 478.6 110.3 L 480.4 109.1 L 482.1 107.9 L 483.8 106.6 L 485.5 105.4 L 487.3 104.2 L 489.0 103.0 L 490.7 101.8 L 492.4 100.6 L 494.2 99.4 L 495.9 98.2 L 497.6 96.9 L 499.3 95.7 L 501.0 94.5 L 502.8 93.3 L 504.5 92.1 L 506.2 90.9 L 507.9 89.7 L 509.7 88.4 L 511.4 87.2 L 513.1 86.0 L 514.8 84.8 L 516.6 83.6 L 518.3 82.4 L 520.0 81.2" fill="none" stroke="var(--svg-teal)" stroke-width="1.4" opacity="0.65"/>
<path d="M 72.0 298.1 L 73.7 297.5 L 75.4 296.9 L 77.2 296.3 L 78.9 295.7 L 80.6 295.1 L 82.3 294.5 L 84.1 293.9 L 85.8 293.3 L 87.5 292.7 L 89.2 292.1 L 91.0 291.5 L 92.7 290.9 L 94.4 290.2 L 96.1 289.6 L 97.8 289.0 L 99.6 288.4 L 101.3 287.8 L 103.0 287.2 L 104.7 286.6 L 106.5 286.0 L 108.2 285.4 L 109.9 284.8 L 111.6 284.2 L 113.4 283.6 L 115.1 283.0 L 116.8 282.3 L 118.5 281.7 L 120.2 281.1 L 122.0 280.5 L 123.7 279.9 L 125.4 279.3 L 127.1 278.7 L 128.9 278.1 L 130.6 277.5 L 132.3 276.9 L 134.0 276.3 L 135.8 275.7 L 137.5 275.1 L 139.2 274.5 L 140.9 273.8 L 142.6 273.2 L 144.4 272.6 L 146.1 272.0 L 147.8 271.4 L 149.5 270.8 L 151.3 270.2 L 153.0 269.6 L 154.7 269.0 L 156.4 268.4 L 158.2 267.8 L 159.9 267.2 L 161.6 266.6 L 163.3 266.0 L 165.0 265.3 L 166.8 264.7 L 168.5 264.1 L 170.2 263.5 L 171.9 262.9 L 173.7 262.3 L 175.4 261.7 L 177.1 261.1 L 178.8 260.5 L 180.6 259.9 L 182.3 259.3 L 184.0 258.7 L 185.7 258.1 L 187.4 257.5 L 189.2 256.8 L 190.9 256.2 L 192.6 255.6 L 194.3 255.0 L 196.1 254.4 L 197.8 253.8 L 199.5 253.2 L 201.2 252.6 L 203.0 252.0 L 204.7 251.4 L 206.4 250.8 L 208.1 250.2 L 209.8 249.6 L 211.6 248.9 L 213.3 248.3 L 215.0 247.7 L 216.7 247.1 L 218.5 246.5 L 220.2 245.9 L 221.9 245.3 L 223.6 244.7 L 225.4 244.1 L 227.1 243.5 L 228.8 242.9 L 230.5 242.3 L 232.2 241.7 L 234.0 241.1 L 235.7 240.4 L 237.4 239.8 L 239.1 239.2 L 240.9 238.6 L 242.6 238.0 L 244.3 237.4 L 246.0 236.8 L 247.8 236.2 L 249.5 235.6 L 251.2 235.0 L 252.9 234.4 L 254.6 233.8 L 256.4 233.2 L 258.1 232.6 L 259.8 231.9 L 261.5 231.3 L 263.3 230.7 L 265.0 230.1 L 266.7 229.5 L 268.4 228.9 L 270.2 228.3 L 271.9 227.7 L 273.6 227.1 L 275.3 226.5 L 277.0 225.9 L 278.8 225.3 L 280.5 224.7 L 282.2 224.0 L 283.9 223.4 L 285.7 222.8 L 287.4 222.2 L 289.1 221.6 L 290.8 221.0 L 292.6 220.4 L 294.3 219.8 L 296.0 219.2 L 297.7 218.6 L 299.4 218.0 L 301.2 217.4 L 302.9 216.8 L 304.6 216.2 L 306.3 215.5 L 308.1 214.9 L 309.8 214.3 L 311.5 213.7 L 313.2 213.1 L 315.0 212.5 L 316.7 211.9 L 318.4 211.3 L 320.1 210.7 L 321.8 210.1 L 323.6 209.5 L 325.3 208.9 L 327.0 208.3 L 328.7 207.7 L 330.5 207.0 L 332.2 206.4 L 333.9 205.8 L 335.6 205.2 L 337.4 204.6 L 339.1 204.0 L 340.8 203.4 L 342.5 202.8 L 344.2 202.2 L 346.0 201.6 L 347.7 201.0 L 349.4 200.4 L 351.1 199.8 L 352.9 199.2 L 354.6 198.5 L 356.3 197.9 L 358.0 197.3 L 359.8 196.7 L 361.5 196.1 L 363.2 195.5 L 364.9 194.9 L 366.6 194.3 L 368.4 193.7 L 370.1 193.1 L 371.8 192.5 L 373.5 191.9 L 375.3 191.3 L 377.0 190.6 L 378.7 190.0 L 380.4 189.4 L 382.2 188.8 L 383.9 188.2 L 385.6 187.6 L 387.3 187.0 L 389.0 186.4 L 390.8 185.8 L 392.5 185.2 L 394.2 184.6 L 395.9 184.0 L 397.7 183.4 L 399.4 182.8 L 401.1 182.1 L 402.8 181.5 L 404.6 180.9 L 406.3 180.3 L 408.0 179.7 L 409.7 179.1 L 411.4 178.5 L 413.2 177.9 L 414.9 177.3 L 416.6 176.7 L 418.3 176.1 L 420.1 175.5 L 421.8 174.9 L 423.5 174.3 L 425.2 173.6 L 427.0 173.0 L 428.7 172.4 L 430.4 171.8 L 432.1 171.2 L 433.8 170.6 L 435.6 170.0 L 437.3 169.4 L 439.0 168.8 L 440.7 168.2 L 442.5 167.6 L 444.2 167.0 L 445.9 166.4 L 447.6 165.8 L 449.4 165.1 L 451.1 164.5 L 452.8 163.9 L 454.5 163.3 L 456.2 162.7 L 458.0 162.1 L 459.7 161.5 L 461.4 160.9 L 463.1 160.3 L 464.9 159.7 L 466.6 159.1 L 468.3 158.5 L 470.0 157.9 L 471.8 157.2 L 473.5 156.6 L 475.2 156.0 L 476.9 155.4 L 478.6 154.8 L 480.4 154.2 L 482.1 153.6 L 483.8 153.0 L 485.5 152.4 L 487.3 151.8 L 489.0 151.2 L 490.7 150.6 L 492.4 150.0 L 494.2 149.4 L 495.9 148.7 L 497.6 148.1 L 499.3 147.5 L 501.0 146.9 L 502.8 146.3 L 504.5 145.7 L 506.2 145.1 L 507.9 144.5 L 509.7 143.9 L 511.4 143.3 L 513.1 142.7 L 514.8 142.1 L 516.6 141.5 L 518.3 140.9 L 520.0 140.2" fill="none" stroke="var(--svg-blue)" stroke-width="2.6"/>
<path d="M 184.0 318.0 L 185.7 316.8 L 187.4 315.6 L 189.2 314.4 L 190.9 313.1 L 192.6 311.9 L 194.3 310.7 L 196.1 309.5 L 197.8 308.3 L 199.5 307.1 L 201.2 305.9 L 203.0 304.6 L 204.7 303.4 L 206.4 302.2 L 208.1 301.0 L 209.8 299.8 L 211.6 298.6 L 213.3 297.4 L 215.0 296.1 L 216.7 294.9 L 218.5 293.7 L 220.2 292.5 L 221.9 291.3 L 223.6 290.1 L 225.4 288.9 L 227.1 287.6 L 228.8 286.4 L 230.5 285.2 L 232.2 284.0 L 234.0 282.8 L 235.7 281.6 L 237.4 280.3 L 239.1 279.1 L 240.9 277.9 L 242.6 276.7 L 244.3 275.5 L 246.0 274.3 L 247.8 273.1 L 249.5 271.8 L 251.2 270.6 L 252.9 269.4 L 254.6 268.2 L 256.4 267.0 L 258.1 265.8 L 259.8 264.6 L 261.5 263.3 L 263.3 262.1 L 265.0 260.9 L 266.7 259.7 L 268.4 258.5 L 270.2 257.3 L 271.9 256.1 L 273.6 254.8 L 275.3 253.6 L 277.0 252.4 L 278.8 251.2 L 280.5 250.0 L 282.2 248.8 L 283.9 247.6 L 285.7 246.3 L 287.4 245.1 L 289.1 243.9 L 290.8 242.7 L 292.6 241.5 L 294.3 240.3 L 296.0 239.1 L 297.7 237.8 L 299.4 236.6 L 301.2 235.4 L 302.9 234.2 L 304.6 233.0 L 306.3 231.8 L 308.1 230.6 L 309.8 229.3 L 311.5 228.1 L 313.2 226.9 L 315.0 225.7 L 316.7 224.5 L 318.4 223.3 L 320.1 222.0 L 321.8 220.8 L 323.6 219.6 L 325.3 218.4 L 327.0 217.2 L 328.7 216.0 L 330.5 214.8 L 332.2 213.5 L 333.9 212.3 L 335.6 211.1 L 337.4 209.9 L 339.1 208.7 L 340.8 207.5 L 342.5 206.3 L 344.2 205.0 L 346.0 203.8 L 347.7 202.6 L 349.4 201.4 L 351.1 200.2 L 352.9 199.0 L 354.6 197.8 L 356.3 196.5 L 358.0 195.3 L 359.8 194.1 L 361.5 192.9 L 363.2 191.7 L 364.9 190.5 L 366.6 189.3 L 368.4 188.0 L 370.1 186.8 L 371.8 185.6 L 373.5 184.4 L 375.3 183.2 L 377.0 182.0 L 378.7 180.8 L 380.4 179.5 L 382.2 178.3 L 383.9 177.1 L 385.6 175.9 L 387.3 174.7 L 389.0 173.5 L 390.8 172.3 L 392.5 171.0 L 394.2 169.8 L 395.9 168.6 L 397.7 167.4 L 399.4 166.2 L 401.1 165.0 L 402.8 163.7 L 404.6 162.5 L 406.3 161.3 L 408.0 160.1 L 409.7 158.9 L 411.4 157.7 L 413.2 156.5 L 414.9 155.2 L 416.6 154.0 L 418.3 152.8 L 420.1 151.6 L 421.8 150.4 L 423.5 149.2 L 425.2 148.0 L 427.0 146.7 L 428.7 145.5 L 430.4 144.3 L 432.1 143.1 L 433.8 141.9 L 435.6 140.7 L 437.3 139.5 L 439.0 138.2 L 440.7 137.0 L 442.5 135.8 L 444.2 134.6 L 445.9 133.4 L 447.6 132.2 L 449.4 131.0 L 451.1 129.7 L 452.8 128.5 L 454.5 127.3 L 456.2 126.1 L 458.0 124.9 L 459.7 123.7 L 461.4 122.5 L 463.1 121.2 L 464.9 120.0 L 466.6 118.8 L 468.3 117.6 L 470.0 116.4 L 471.8 115.2 L 473.5 114.0 L 475.2 112.7 L 476.9 111.5 L 478.6 110.3 L 480.4 109.1 L 482.1 107.9 L 483.8 106.7 L 485.5 105.4 L 487.3 104.2 L 489.0 103.0 L 490.7 101.8 L 492.4 100.6 L 494.2 99.4 L 495.9 98.2 L 497.6 96.9 L 499.3 95.7 L 501.0 94.5 L 502.8 93.3 L 504.5 92.1 L 506.2 90.9 L 507.9 89.7 L 509.7 88.4 L 511.4 87.2 L 513.1 86.0 L 514.8 84.8 L 516.6 83.6 L 518.3 82.4 L 520.0 81.2" fill="none" stroke="var(--svg-red)" stroke-width="2.4" stroke-dasharray="6,4"/>
<rect x="86" y="86" width="146" height="36" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.1"/>
<text x="159" y="102" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Friis: +20 dB / dec</text>
<text x="159" y="116" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Pᵣ ∝ d⁻²  (free space)</text>
<rect x="352" y="108" width="152" height="36" rx="5" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.1"/>
<text x="428" y="124" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">2-Ray: +40 dB / dec</text>
<text x="428" y="138" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Pᵣ ∝ d⁻⁴  (far field)</text>
<rect x="544" y="68" width="236" height="166" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="662" y="88" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Isotropic Sphere Spreading</text>
<circle cx="662" cy="150" r="54" fill="var(--svg-blue-soft)" fill-opacity="0.35" stroke="var(--svg-blue)" stroke-width="1.2" stroke-dasharray="4,3"/>
<circle cx="662" cy="150" r="36" fill="var(--svg-blue-soft)" fill-opacity="0.55" stroke="var(--svg-blue)" stroke-width="1.2" stroke-dasharray="4,3"/>
<circle cx="662" cy="150" r="18" fill="var(--svg-blue-soft)" fill-opacity="0.8" stroke="var(--svg-blue)" stroke-width="1.2" stroke-dasharray="4,3"/>
<circle cx="662" cy="150" r="5" fill="var(--svg-blue)"/>
<line x1="662" y1="150" x2="716" y2="150" stroke="var(--svg-red)" stroke-width="1.8" marker-end="url(#friis-fspl-curve-arr)"/>
<text x="690" y="144" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">d</text>
<text x="662" y="222" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Power density = Pₜ / (4πd²)</text>
<rect x="544" y="246" width="236" height="90" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<line x1="558" y1="268" x2="590" y2="268" stroke="var(--svg-blue)" stroke-width="2.6"/>
<text x="598" y="272" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="start">Friis FSPL (LOS only)</text>
<line x1="558" y1="292" x2="590" y2="292" stroke="var(--svg-teal)" stroke-width="1.8"/>
<text x="598" y="296" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="start">Exact 2-Ray interference</text>
<line x1="558" y1="316" x2="590" y2="316" stroke="var(--svg-red)" stroke-width="2.4" stroke-dasharray="6,4"/>
<text x="598" y="320" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="start">2-Ray far-field (d⁻⁴)</text>
<text x="400" y="384" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">At d = 500 m (Lec 5 Ex):  PL₂₋ᵣₐᵧ = 40·log₁₀(500) − 20·log₁₀(10·1) = 87.96 dB  ⇒  Pᵣ = 30 − 87.96 = −57.96 dBm</text>
</svg>`
};

window.CSD441_DIAGRAMS["two-ray-ground-model"] = {
  title: "2-Ray Ground Reflection Geometry",
  caption: "Direct LOS ray (d₁) interferes with the ground-reflected ray (d₂) whose phase flips by 180° at reflection. For large d, Δd ≈ 2hₜhᵣ/d produces destructive interference and Pᵣ ∝ d⁻⁴ decay.",
  svg: String.raw`<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-ray ground reflection geometry showing Tx height ht, Rx height hr, distance d, LOS ray d1, and reflected ray d2" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="two-ray-ground-model-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="two-ray-ground-model-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker><marker id="two-ray-ground-model-arr-m" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-muted)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="400" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Two-Ray Ground Reflection Propagation Geometry</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Receiver combines direct LOS ray (d₁) and ground-reflected ray (d₂) with 180° phase flip (Γ = −1)</text>
<rect x="52" y="278" width="696" height="22" fill="var(--svg-surface-alt)" stroke="none"/>
<line x1="52" y1="278" x2="748" y2="278" stroke="var(--svg-border)" stroke-width="2.5"/>
<text x="740" y="294" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">Flat Ground (Γ ≈ −1)</text>
<line x1="130" y1="108" x2="130" y2="278" stroke="var(--svg-text)" stroke-width="3.5"/>
<polygon points="116,278 144,278 130,236" fill="none" stroke="var(--svg-text)" stroke-width="1.6"/>
<circle cx="130" cy="108" r="7" fill="var(--svg-blue)"/>
<text x="130" y="94" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Tx Antenna</text>
<line x1="96" y1="108" x2="96" y2="278" stroke="var(--svg-muted)" stroke-width="1.4" marker-start="url(#two-ray-ground-model-arr-m)" marker-end="url(#two-ray-ground-model-arr-m)"/>
<text x="86" y="197.0" font-size="13" font-weight="700" fill="var(--svg-text)" text-anchor="end">hₜ</text>
<line x1="660" y1="196" x2="660" y2="278" stroke="var(--svg-text)" stroke-width="3.5"/>
<circle cx="660" cy="196" r="7" fill="var(--svg-green)"/>
<text x="660" y="182" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Rx Antenna</text>
<line x1="694" y1="196" x2="694" y2="278" stroke="var(--svg-muted)" stroke-width="1.4" marker-start="url(#two-ray-ground-model-arr-m)" marker-end="url(#two-ray-ground-model-arr-m)"/>
<text x="704" y="241.0" font-size="13" font-weight="700" fill="var(--svg-text)" text-anchor="start">hᵣ</text>
<line x1="137" y1="109" x2="653" y2="195" stroke="var(--svg-blue)" stroke-width="2.6" marker-end="url(#two-ray-ground-model-arr-b)"/>
<rect x="340" y="118" width="134" height="24" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.1"/>
<text x="407" y="134" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Direct LOS: d₁</text>
<line x1="135" y1="113" x2="487.5" y2="278" stroke="var(--svg-red)" stroke-width="2.3" stroke-dasharray="7,4" marker-end="url(#two-ray-ground-model-arr-r)"/>
<line x1="487.5" y1="278" x2="655" y2="201" stroke="var(--svg-red)" stroke-width="2.3" stroke-dasharray="7,4" marker-end="url(#two-ray-ground-model-arr-r)"/>
<circle cx="487.5" cy="278" r="5" fill="var(--svg-red)"/>
<rect x="401.53968253968253" y="224" width="172" height="34" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.1"/>
<text x="487.53968253968253" y="240" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Phase Flip: Δφ_refl = 180°</text>
<text x="487.53968253968253" y="253" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">θᵢ = θᵣ  (specular bounce)</text>
<line x1="130" y1="312" x2="660" y2="312" stroke="var(--svg-muted)" stroke-width="1.5" marker-start="url(#two-ray-ground-model-arr-m)" marker-end="url(#two-ray-ground-model-arr-m)"/>
<line x1="130" y1="300" x2="130" y2="320" stroke="var(--svg-muted)" stroke-width="1"/>
<line x1="660" y1="300" x2="660" y2="320" stroke="var(--svg-muted)" stroke-width="1"/>
<text x="395.0" y="308" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Horizontal Distance  d  (d ≫ hₜ, hᵣ)</text>
<rect x="36" y="330" width="352" height="54" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="212" y="350" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Path-Length Difference (d ≫ hₜ, hᵣ)</text>
<text x="212" y="371" font-size="12.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Δd = d₂ − d₁ ≈ 2 hₜ hᵣ / d</text>
<rect x="412" y="330" width="352" height="54" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="588" y="350" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Far-Field Received Power &amp; Path Loss</text>
<text x="588" y="371" font-size="12.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Pᵣ ≈ Pₜ Gₜ Gᵣ (hₜ² hᵣ² / d⁴)</text>
</svg>`
};

window.CSD441_DIAGRAMS["link-budget-margin"] = {
  title: "Link Budget Waterfall & Receiver Sensitivity Margin",
  caption: "Step-by-step power accounting in dBm from transmitter power to received power Pᵣ. The link remains reliable as long as Pᵣ stays above sensitivity Sₘᵢₙ; the gap is the fade margin.",
  svg: String.raw`<svg viewBox="0 0 800 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RF link budget waterfall chart in dBm showing Tx power, antenna gains, path loss, received power, fade margin, and RSSI fade dip" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="link-budget-margin-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-muted)"/></marker><marker id="link-budget-margin-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker><marker id="link-budget-margin-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="384" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">RF Link Budget Waterfall &amp; Receiver Fade Margin</text>
<text x="400" y="44" font-size="11.5" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Pᵣ(dBm) = Pₜ + Gₜ − Lₜ − PL + Gᵣ  ≥  Sₘᵢₙ  (Receiver Sensitivity)</text>
<rect x="68" y="70" width="462" height="240" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<line x1="68" y1="82.0" x2="530" y2="82.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="86.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">20</text>
<line x1="68" y1="117.6" x2="530" y2="117.6" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="121.6" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">0</text>
<line x1="68" y1="153.2" x2="530" y2="153.2" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="157.2" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">-20</text>
<line x1="68" y1="188.8" x2="530" y2="188.8" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="192.8" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">-40</text>
<line x1="68" y1="224.4" x2="530" y2="224.4" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="228.4" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">-60</text>
<line x1="68" y1="295.6" x2="530" y2="295.6" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="60" y="299.6" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">-100</text>
<text x="22" y="190.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 22 190.0)">Signal Level (dBm)</text>
<line x1="68" y1="263.6" x2="530" y2="263.6" stroke="var(--svg-red)" stroke-width="2" stroke-dasharray="6,4"/>
<text x="60" y="267.56" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="end">−82</text>
<rect x="69" y="263.6" width="460" height="46.4" fill="var(--svg-red-soft)" fill-opacity="0.45"/>
<text x="266" y="283.56" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Outage Zone (Pᵣ &lt; Sₘᵢₙ)</text>
<rect x="92" y="99.8" width="52" height="195.8" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
<text x="118.0" y="93.8" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">+10 dBm</text>
<text x="118.0" y="328" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Pₜ</text>
<rect x="166" y="90.9" width="52" height="8.9" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
<text x="192.0" y="84.9" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">+5 dBi</text>
<text x="192.0" y="328" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">+Gₜ</text>
<rect x="240" y="90.9" width="52" height="165.5" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.6"/>
<text x="266.0" y="84.9" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">−93 dB</text>
<text x="266.0" y="328" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">−PL</text>
<rect x="314" y="242.2" width="52" height="14.2" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
<text x="340.0" y="236.2" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">+8 dBi</text>
<text x="340.0" y="328" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">+Gᵣ</text>
<rect x="388" y="242.2" width="52" height="53.4" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.6"/>
<text x="414.0" y="236.2" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">−70 dBm</text>
<text x="414.0" y="328" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Pᵣ</text>
<line x1="452" y1="242.2" x2="452" y2="263.6" stroke="var(--svg-green)" stroke-width="2.2" marker-start="url(#link-budget-margin-arr-g)" marker-end="url(#link-budget-margin-arr-g)"/>
<rect x="459" y="235.88" width="66" height="34" rx="5" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.1"/>
<text x="492" y="250.88" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Margin</text>
<text x="492" y="264.88" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">+12 dB</text>
<rect x="550" y="70" width="230" height="178" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="665.0" y="88" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">RSSI vs. Time (Fade Dip)</text>
<line x1="562" y1="184" x2="768" y2="184" stroke="var(--svg-red)" stroke-width="1.6" stroke-dasharray="5,3"/>
<text x="766" y="178" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="end">Sₘᵢₙ = −82 dBm</text>
<path d="M 564.0 139.5 L 566.5 142.1 L 569.0 144.8 L 571.6 147.6 L 574.1 150.4 L 576.6 153.3 L 579.1 156.1 L 581.7 158.9 L 584.2 161.6 L 586.7 164.2 L 589.2 166.7 L 591.8 168.9 L 594.3 171.0 L 596.8 172.8 L 599.4 174.4 L 601.9 175.8 L 604.4 176.8 L 606.9 177.6 L 609.5 178.0 L 612.0 178.2 L 614.5 178.1 L 617.0 177.7 L 619.5 177.0 L 622.1 176.2 L 624.6 175.1 L 627.1 173.8 L 629.6 172.5 L 632.2 171.0 L 634.7 169.5 L 637.2 168.0 L 639.8 166.6 L 642.3 165.3 L 644.8 164.1 L 647.3 163.0 L 649.9 162.1 L 652.4 161.3 L 654.9 160.7 L 657.4 160.2 L 660.0 159.7 L 662.5 159.3 L 665.0 158.8 L 667.5 158.2 L 670.0 157.6 L 672.6 156.8 L 675.1 155.8 L 677.6 154.7 L 680.1 153.4 L 682.7 152.1 L 685.2 150.7 L 687.7 149.3 L 690.2 148.1 L 692.8 147.0 L 695.3 146.1 L 697.8 145.4 L 700.4 145.2 L 702.9 145.2 L 705.4 145.7 L 707.9 146.5 L 710.5 147.6 L 713.0 149.1 L 715.5 150.8 L 718.0 152.8 L 720.5 155.0 L 723.1 157.3 L 725.6 159.7 L 728.1 162.1 L 730.6 164.5 L 733.2 166.7 L 735.7 168.9 L 738.2 170.9 L 740.8 172.7 L 743.3 174.3 L 745.8 175.6 L 748.3 176.7 L 750.9 177.4 L 753.4 177.9 L 755.9 178.0 L 758.4 177.8 L 761.0 177.4 L 763.5 176.6 L 766.0 175.5" fill="none" stroke="var(--svg-blue)" stroke-width="2.2"/>
<rect x="550" y="258" width="230" height="84" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="665" y="278" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Link Check Rule</text>
<text x="665" y="298" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Fade Margin = Pᵣ − Sₘᵢₙ</text>
<text x="665" y="316" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">−70 − (−82) = +12 dB  ✓</text>
<text x="665" y="333" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">BT typical Sₘᵢₙ: −70 to −82 dBm</text>
<text x="400" y="366" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Example link: Pₜ = +10 dBm (10 mW), Gₜ = +5 dBi, PL = 93 dB, Gᵣ = +8 dBi  ⇒  Pᵣ = −70 dBm (12 dB above −82 dBm threshold).</text>
</svg>`
};

window.CSD441_DIAGRAMS["multipath-mitigation-stack"] = {
  title: "Layered Multipath & Fading Mitigation Stack",
  caption: "Summary of physical-layer, signal-processing, system-level, and advanced MIMO techniques used together to mitigate multipath fading and ISI (Lec 5, Slides 82–83).",
  svg: String.raw`<svg viewBox="0 0 800 418" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-layer wireless multipath mitigation stack diagram" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="418" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Multipath &amp; Fading Mitigation Stack (4 Layers)</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">How modern wireless systems (4G/5G/Wi-Fi) defeat interference, delay spread, and deep fades</text>
<rect x="24" y="60" width="752" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<rect x="24" y="60" width="168" height="72" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<text x="108" y="94" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">1 · Physical Layer</text>
<text x="108" y="111" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Combats multipath</text>
<rect x="204" y="70" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="294.0" y="88" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Diversity</text>
<text x="294.0" y="103" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">Time, Freq, Space, Pol.</text>
<text x="294.0" y="116" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Independent copies</text>
<rect x="394" y="70" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="484.0" y="88" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Beamforming</text>
<text x="484.0" y="103" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">Phased antenna arrays</text>
<text x="484.0" y="116" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Steers beam, nulls CCI</text>
<rect x="584" y="70" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="674.0" y="88" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">OFDM</text>
<text x="674.0" y="103" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">Orthogonal subcarriers</text>
<text x="674.0" y="116" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Turns selective → flat</text>
<rect x="24" y="144" width="752" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<rect x="24" y="144" width="168" height="72" rx="8" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="108" y="178" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">2 · Signal Processing</text>
<text x="108" y="195" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Combats multipath</text>
<rect x="204" y="154" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="294.0" y="172" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Equalizer / Rake</text>
<text x="294.0" y="187" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="middle">Reverses ISI &amp; sums</text>
<text x="294.0" y="200" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Coherent echo combining</text>
<rect x="394" y="154" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="484.0" y="172" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Channel Estimation</text>
<text x="484.0" y="187" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="middle">Known pilot symbols</text>
<text x="484.0" y="200" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Tracks H(f) &amp; phase</text>
<rect x="584" y="154" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="674.0" y="172" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Error Coding (ECC)</text>
<text x="674.0" y="187" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="middle">LDPC, Turbo, Polar, CC</text>
<text x="674.0" y="200" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Fixes fading bit errors</text>
<rect x="24" y="228" width="752" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-purple)" stroke-width="1.4"/>
<rect x="24" y="228" width="168" height="72" rx="8" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.4"/>
<text x="108" y="262" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">3 · System-Level</text>
<text x="108" y="279" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Combats multipath</text>
<rect x="204" y="238" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="294.0" y="256" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Spread Spectrum</text>
<text x="294.0" y="271" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="middle">FHSS &amp; DSSS chips</text>
<text x="294.0" y="284" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Frequency robustness</text>
<rect x="394" y="238" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="484.0" y="256" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">AMC</text>
<text x="484.0" y="271" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="middle">Adaptive Mod &amp; Coding</text>
<text x="484.0" y="284" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">QPSK ↔ 64-QAM by SNR</text>
<rect x="584" y="238" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="674.0" y="256" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Interleaving</text>
<text x="674.0" y="271" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="middle">Row-write / col-read</text>
<text x="674.0" y="284" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Breaks burst errors</text>
<rect x="24" y="312" width="752" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<rect x="24" y="312" width="168" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<text x="108" y="346" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">4 · Advanced Multi-Antenna</text>
<text x="108" y="363" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Combats multipath</text>
<rect x="204" y="322" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="294.0" y="340" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">MIMO / Massive MIMO</text>
<text x="294.0" y="355" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Spatial multiplexing</text>
<text x="294.0" y="368" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Rate × min(N, L)</text>
<rect x="394" y="322" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="484.0" y="340" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Space-Time Coding</text>
<text x="484.0" y="355" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Alamouti 2×1 STC</text>
<text x="484.0" y="368" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Transmit diversity</text>
<rect x="584" y="322" width="180" height="52" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="674.0" y="340" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Guard / Cyclic Prefix</text>
<text x="674.0" y="355" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Tail copied to front</text>
<text x="674.0" y="368" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Blocks ISI in OFDM</text>
<text x="400" y="404" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Exam Tip: Diversity fights deep fades · OFDM &amp; Equalizer fight ISI/frequency-selectivity · AMC matches rate to current SNR</text>
</svg>`
};

window.CSD441_DIAGRAMS["fading-classification-tree"] = {
  title: "Master Wireless Fading Classification Tree",
  caption: "Large-scale fading (path loss, shadowing) governs average power over distance, while small-scale fading splits by multipath delay spread (flat vs. frequency-selective) and Doppler spread (slow vs. fast).",
  svg: String.raw`<svg viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hierarchical classification tree of large-scale and small-scale wireless fading" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="fading-classification-tree-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-muted)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="390" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Master Wireless Fading Classification Tree</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Large-scale attenuation over distance vs. small-scale fluctuations from multipath &amp; Doppler (Lec 6, Slide 8)</text>
<rect x="306" y="58" width="188" height="36" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-text)" stroke-width="1.7"/>
<text x="400" y="81" font-size="12.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Wireless Fading Types</text>
<path d="M 360 94 L 360 110 L 146 110 L 146 126" fill="none" stroke="var(--svg-muted)" stroke-width="1.5" marker-end="url(#fading-classification-tree-arr)"/>
<path d="M 440 94 L 440 110 L 542 110 L 542 126" fill="none" stroke="var(--svg-muted)" stroke-width="1.5" marker-end="url(#fading-classification-tree-arr)"/>
<rect x="28" y="128" width="236" height="52" rx="8" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.6"/>
<text x="146" y="150" font-size="12.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Large-Scale Fading</text>
<text x="146" y="168" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Slow · over tens–hundreds of m</text>
<rect x="314" y="128" width="458" height="52" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
<text x="543" y="150" font-size="12.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Small-Scale Fading</text>
<text x="543" y="168" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Rapid · over ~λ/2 distance &amp; ms timescales</text>
<path d="M 146 180 L 146 198 L 84 198 L 84 214" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#fading-classification-tree-arr)"/>
<path d="M 146 180 L 146 198 L 208 198 L 208 214" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#fading-classification-tree-arr)"/>
<rect x="24" y="216" width="120" height="74" rx="7" fill="var(--svg-surface)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="84" y="238" font-size="12" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Path Loss</text>
<text x="84" y="256" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Distance decay</text>
<text x="84" y="273" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Pᵣ ∝ d⁻ⁿ</text>
<rect x="154" y="216" width="120" height="74" rx="7" fill="var(--svg-surface)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="214" y="238" font-size="12" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Shadowing</text>
<text x="214" y="256" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Large obstacles</text>
<text x="214" y="273" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Log-normal (dB)</text>
<path d="M 480 180 L 480 198 L 418 198 L 418 214" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#fading-classification-tree-arr)"/>
<path d="M 606 180 L 606 198 L 664 198 L 664 214" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#fading-classification-tree-arr)"/>
<rect x="310" y="216" width="216" height="46" rx="7" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="418" y="236" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Time Dispersion (Multipath)</text>
<text x="418" y="252" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Delay Spread σₜ ↔ B_c</text>
<rect x="548" y="216" width="228" height="46" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<text x="662" y="236" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Freq. Dispersion (Motion)</text>
<text x="662" y="252" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Doppler Spread B_d ↔ T_c</text>
<path d="M 380 262 L 380 278 L 358 278 L 358 292" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#fading-classification-tree-arr)"/>
<path d="M 456 262 L 456 278 L 478 278 L 478 292" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#fading-classification-tree-arr)"/>
<rect x="306" y="294" width="106" height="78" rx="7" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.3"/>
<text x="359" y="314" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Flat</text>
<text x="359" y="332" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Bₛ ≪ B_c</text>
<text x="359" y="348" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Tₛ ≫ σₜ</text>
<text x="359" y="364" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">No ISI</text>
<rect x="420" y="294" width="114" height="78" rx="7" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="477" y="314" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Freq.-Selective</text>
<text x="477" y="332" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Bₛ ≫ B_c</text>
<text x="477" y="348" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Tₛ &lt; σₜ</text>
<text x="477" y="364" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Causes ISI!</text>
<path d="M 624 262 L 624 278 L 604 278 L 604 292" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#fading-classification-tree-arr)"/>
<path d="M 700 262 L 700 278 L 722 278 L 722 292" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#fading-classification-tree-arr)"/>
<rect x="550" y="294" width="108" height="78" rx="7" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.3"/>
<text x="604" y="314" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Slow</text>
<text x="604" y="332" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Tₛ ≪ T_c</text>
<text x="604" y="348" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Bₛ ≫ B_d</text>
<text x="604" y="364" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Const. in sym</text>
<rect x="666" y="294" width="110" height="78" rx="7" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="721" y="314" font-size="12" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Fast</text>
<text x="721" y="332" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Tₛ &gt; T_c</text>
<text x="721" y="348" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Bₛ &lt; B_d</text>
<text x="721" y="364" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Changes fast</text>
<rect x="24" y="306" width="250" height="66" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="149" y="326" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Memory Shortcut</text>
<text x="149" y="344" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="middle">Delay spread → Frequency effect</text>
<text x="149" y="361" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Doppler spread → Time effect</text>
</svg>`
};

window.CSD441_DIAGRAMS["los-vs-multipath-response"] = {
  title: "Single LoS vs. Multipath Channel Response",
  caption: "A single LoS impulse yields a flat |H(f)|. Multiple delayed paths create constructive/destructive peaks and deep notches across frequency, defining coherence bandwidth B_c.",
  svg: String.raw`<svg viewBox="0 0 800 396" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of single LoS flat response and multipath frequency-selective channel response in time and frequency domains" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="los-vs-multipath-response-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="396" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Single LoS vs. Multipath: Time-Domain h(τ) &amp; Frequency-Domain |H(f)|</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Time dispersion creates frequency selectivity — the Fourier Transform links impulse response to channel spectrum</text>
<rect x="20" y="60" width="760" height="146" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.4"/>
<text x="36" y="80" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="start">A. Ideal Single LoS Path  →  Flat Frequency Response</text>
<rect x="36" y="92" width="188" height="98" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="130" y="108" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">1. Physical Channel</text>
<circle cx="62" cy="146" r="11" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="62" y="150" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Tx</text>
<circle cx="198" cy="146" r="11" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="198" y="150" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Rx</text>
<line x1="74" y1="146" x2="184" y2="146" stroke="var(--svg-green)" stroke-width="2.4" marker-end="url(#los-vs-multipath-response-arr)"/>
<text x="130" y="138" font-size="11" font-weight="600" fill="var(--svg-green)" text-anchor="middle">1 LOS ray</text>
<text x="130" y="178" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Zero delay spread</text>
<line x1="230" y1="141" x2="262" y2="141" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#los-vs-multipath-response-arr)"/>
<rect x="266" y="92" width="204" height="98" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="368" y="108" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">2. Time Domain  h(τ)</text>
<line x1="292" y1="168" x2="446" y2="168" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="292" y1="168" x2="292" y2="118" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="322" y1="168" x2="322" y2="122" stroke="var(--svg-green)" stroke-width="3"/>
<circle cx="322" cy="122" r="4" fill="var(--svg-green)"/>
<text x="322" y="182" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">τ = 0</text>
<text x="394" y="146" font-size="11" font-weight="600" fill="var(--svg-green)" text-anchor="middle">Single impulse</text>
<text x="442" y="182" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">τ</text>
<line x1="476" y1="141" x2="516" y2="141" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#los-vs-multipath-response-arr)"/>
<text x="496" y="134" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">FFT</text>
<rect x="520" y="92" width="244" height="98" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="642" y="108" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">3. Freq. Domain  |H(f)|</text>
<line x1="544" y1="168" x2="740" y2="168" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="544" y1="168" x2="544" y2="118" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="544" y1="136" x2="736" y2="136" stroke="var(--svg-green)" stroke-width="2.6"/>
<text x="640" y="128" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Flat (constant ∀ f)</text>
<text x="640" y="182" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">f  (all freqs fade identically)</text>
<rect x="20" y="222" width="760" height="158" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="36" y="242" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="start">B. Multipath Channel  →  Frequency-Selective Response</text>
<rect x="36" y="254" width="188" height="110" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="130" y="270" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">1. Physical Channel</text>
<circle cx="62" cy="316" r="11" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="62" y="320" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Tx</text>
<circle cx="198" cy="316" r="11" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="198" y="320" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Rx</text>
<line x1="74" y1="316" x2="184" y2="316" stroke="var(--svg-green)" stroke-width="2.2"/>
<polyline points="71,308 130,282 189,308" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" stroke-dasharray="4,3"/>
<polyline points="71,324 138,348 189,324" fill="none" stroke="var(--svg-red)" stroke-width="1.8" stroke-dasharray="4,3"/>
<rect x="116" y="274" width="28" height="8" rx="2" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
<rect x="124" y="348" width="28" height="8" rx="2" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
<line x1="230" y1="309" x2="262" y2="309" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#los-vs-multipath-response-arr)"/>
<rect x="266" y="254" width="204" height="110" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="368" y="270" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">2. Time Domain  h(τ)</text>
<line x1="292" y1="336" x2="446" y2="336" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="292" y1="336" x2="292" y2="282" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="312" y1="336" x2="312" y2="288" stroke="var(--svg-green)" stroke-width="3"/>
<circle cx="312" cy="288" r="4" fill="var(--svg-green)"/>
<line x1="358" y1="336" x2="358" y2="304" stroke="var(--svg-amber)" stroke-width="3"/>
<circle cx="358" cy="304" r="4" fill="var(--svg-amber)"/>
<line x1="418" y1="336" x2="418" y2="316" stroke="var(--svg-red)" stroke-width="3"/>
<circle cx="418" cy="316" r="4" fill="var(--svg-red)"/>
<path d="M 312 343 L 312 349 L 418 349 L 418 343" fill="none" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="365" y="360" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Delay Spread (σₜ)</text>
<line x1="476" y1="309" x2="516" y2="309" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#los-vs-multipath-response-arr)"/>
<text x="496" y="302" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">FFT</text>
<rect x="520" y="254" width="244" height="110" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="642" y="270" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">3. Freq. Domain  |H(f)|</text>
<rect x="598" y="282" width="44" height="54" fill="var(--svg-blue-soft)" fill-opacity="0.7"/>
<line x1="598" y1="282" x2="598" y2="336" stroke="var(--svg-blue)" stroke-width="1" stroke-dasharray="3,2"/>
<line x1="642" y1="282" x2="642" y2="336" stroke="var(--svg-blue)" stroke-width="1" stroke-dasharray="3,2"/>
<line x1="544" y1="336" x2="740" y2="336" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="544" y1="336" x2="544" y2="282" stroke="var(--svg-muted)" stroke-width="1.3"/>
<path d="M 546.0 288.0 L 547.9 288.2 L 549.8 289.0 L 551.7 290.2 L 553.6 291.8 L 555.5 293.9 L 557.4 296.3 L 559.3 299.0 L 561.2 302.0 L 563.1 305.1 L 565.0 308.2 L 566.9 311.2 L 568.8 314.0 L 570.7 316.3 L 572.6 318.1 L 574.5 319.1 L 576.4 319.3 L 578.3 318.8 L 580.2 318.0 L 582.1 317.0 L 584.0 316.2 L 585.9 315.5 L 587.8 315.1 L 589.7 315.1 L 591.6 315.6 L 593.5 316.5 L 595.4 317.8 L 597.3 319.6 L 599.2 321.7 L 601.1 324.1 L 603.0 326.6 L 604.9 328.7 L 606.8 329.0 L 608.7 327.0 L 610.6 323.8 L 612.5 320.1 L 614.4 316.3 L 616.3 312.6 L 618.2 308.9 L 620.1 305.4 L 622.0 302.2 L 623.9 299.2 L 625.8 296.7 L 627.7 294.5 L 629.6 292.8 L 631.5 291.6 L 633.4 290.8 L 635.3 290.5 L 637.2 290.7 L 639.1 291.4 L 641.0 292.4 L 642.9 293.9 L 644.8 295.7 L 646.7 297.7 L 648.6 299.9 L 650.5 302.1 L 652.4 304.3 L 654.3 306.3 L 656.2 307.9 L 658.1 309.1 L 660.0 309.8 L 661.9 310.0 L 663.8 309.7 L 665.7 309.0 L 667.6 308.2 L 669.5 307.3 L 671.4 306.5 L 673.3 305.9 L 675.2 305.6 L 677.1 305.6 L 679.0 306.1 L 680.9 307.0 L 682.8 308.3 L 684.7 310.1 L 686.6 312.3 L 688.5 314.9 L 690.4 317.8 L 692.3 321.1 L 694.2 324.7 L 696.1 328.5 L 698.0 332.2 L 699.9 331.3 L 701.8 327.3 L 703.7 323.3 L 705.6 319.4 L 707.5 315.7 L 709.4 312.2 L 711.3 308.9 L 713.2 306.1 L 715.1 303.6 L 717.0 301.5 L 718.9 299.8 L 720.8 298.6 L 722.7 297.9 L 724.6 297.6 L 726.5 297.8 L 728.4 298.3 L 730.3 299.2 L 732.2 300.3 L 734.1 301.6 L 736.0 303.0" fill="none" stroke="var(--svg-red)" stroke-width="2.2"/>
<text x="620" y="351" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">B_c</text>
<text x="702" y="351" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Frequency f</text>
</svg>`
};

window.CSD441_DIAGRAMS["pdp-delay-spread"] = {
  title: "Power Delay Profile (PDP) & RMS Delay Spread",
  caption: "Exact 5G dense-urban PDP from Lec 6 Slide 16. Mean excess delay τ̄ = 1.29 μs is the center of mass; RMS delay spread σₜ = 1.07 μs sets coherence bandwidth B_c.",
  svg: String.raw`<svg viewBox="0 0 800 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Power delay profile bar plot showing 3 multipath paths, mean excess delay 1.29 us, and RMS delay spread 1.07 us" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="pdp-delay-spread-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-purple)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="366" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Power Delay Profile (PDP), Mean Excess Delay &amp; RMS Delay Spread</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Exact 5G Dense-Urban example (Lec 6, Slide 16): τ̄ = 1.29 μs, σₜ = 1.07 μs</text>
<rect x="74" y="70" width="444" height="240" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<line x1="74" y1="270.0" x2="518" y2="270.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="274.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">1</text>
<line x1="74" y1="230.0" x2="518" y2="230.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="234.00000000000003" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">2</text>
<line x1="74" y1="190.0" x2="518" y2="190.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="194.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">3</text>
<line x1="74" y1="150.0" x2="518" y2="150.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="154.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">4</text>
<line x1="74" y1="110.0" x2="518" y2="110.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="114.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">5</text>
<line x1="74" y1="70.0" x2="518" y2="70.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="66" y="74.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">6</text>
<line x1="74.0" y1="70" x2="74.0" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<text x="74.0" y="328" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">0.0</text>
<line x1="129.5" y1="70" x2="129.5" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<line x1="185.0" y1="70" x2="185.0" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<text x="185.0" y="328" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">1.0</text>
<line x1="240.5" y1="70" x2="240.5" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<line x1="296.0" y1="70" x2="296.0" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<text x="296.0" y="328" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">2.0</text>
<line x1="351.5" y1="70" x2="351.5" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<line x1="407.0" y1="70" x2="407.0" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<text x="407.0" y="328" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">3.0</text>
<line x1="462.5" y1="70" x2="462.5" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<line x1="518.0" y1="70" x2="518.0" y2="310" stroke="var(--svg-border)" stroke-width="0.6" stroke-dasharray="2,3"/>
<text x="518.0" y="328" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">4.0</text>
<text x="296.0" y="348" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Excess Delay  τ (μs)</text>
<text x="24" y="190.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 24 190.0)">Received Power P(τᵢ) (mW)</text>
<rect x="98.7" y="71" width="236.9" height="238" fill="var(--svg-purple-soft)" fill-opacity="0.55"/>
<line x1="217.2" y1="70" x2="217.2" y2="310" stroke="var(--svg-purple)" stroke-width="2" stroke-dasharray="5,3"/>
<text x="217.19" y="63" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">τ̄ = 1.29 μs</text>
<line x1="98.7" y1="98" x2="335.6" y2="98" stroke="var(--svg-purple)" stroke-width="1.6" marker-start="url(#pdp-delay-spread-arr)" marker-end="url(#pdp-delay-spread-arr)"/>
<text x="217.19" y="92" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">±σₜ (±1.07 μs)</text>
<rect x="108.4" y="110.0" width="20" height="200.0" rx="3" fill="var(--svg-blue)" opacity="0.88"/>
<text x="118.4" y="90.0" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">0.4 μs</text>
<text x="118.4" y="104.0" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">5 mW</text>
<rect x="230.5" y="190.0" width="20" height="120.0" rx="3" fill="var(--svg-teal)" opacity="0.88"/>
<text x="240.5" y="170.0" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">1.5 μs</text>
<text x="240.5" y="184.0" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">3 mW</text>
<rect x="419.2" y="230.0" width="20" height="80.0" rx="3" fill="var(--svg-amber)" opacity="0.88"/>
<text x="429.20000000000005" y="210.00000000000003" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">3.2 μs</text>
<text x="429.20000000000005" y="224.00000000000003" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">2 mW</text>
<rect x="538" y="70" width="240" height="260" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="658" y="92" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">PDP Calculation Summary</text>
<line x1="552" y1="102" x2="764" y2="102" stroke="var(--svg-border)" stroke-width="1"/>
<text x="562" y="120" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">Path</text>
<text x="626" y="120" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">τᵢ (μs)</text>
<text x="676" y="120" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Pᵢ</text>
<text x="734" y="120" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Pᵢ(τᵢ−τ̄)²</text>
<text x="562" y="140" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="start">#1</text>
<text x="626" y="140" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">0.4</text>
<text x="676" y="140" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">5</text>
<text x="734" y="140" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">3.9605</text>
<text x="562" y="160" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="start">#2</text>
<text x="626" y="160" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">1.5</text>
<text x="676" y="160" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">3</text>
<text x="734" y="160" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">0.1323</text>
<text x="562" y="180" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="start">#3</text>
<text x="626" y="180" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">3.2</text>
<text x="676" y="180" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">2</text>
<text x="734" y="180" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">7.2962</text>
<line x1="552" y1="190" x2="764" y2="190" stroke="var(--svg-border)" stroke-width="1"/>
<text x="562" y="208" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="start">Sum</text>
<text x="676" y="208" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">10</text>
<text x="734" y="208" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">11.389</text>
<rect x="550" y="222" width="216" height="46" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.1"/>
<text x="658" y="240" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">τ̄ = ΣPᵢτᵢ / ΣPᵢ = 12.9/10 = 1.29 μs</text>
<text x="658" y="258" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">σₜ = √(11.389/10) ≈ 1.07 μs</text>
<rect x="550" y="276" width="216" height="44" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.1"/>
<text x="658" y="294" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">B_c ≈ 1/(5σₜ) ≈ 187 kHz</text>
<text x="658" y="311" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Conserv.: 1/(50σₜ) ≈ 18.7 kHz</text>
</svg>`
};

window.CSD441_DIAGRAMS["isi-cyclic-prefix"] = {
  title: "ISI Overlap vs. Cyclic Prefix (Corrected)",
  caption: "Without a guard interval, delayed echoes of Symbol 1 corrupt Symbol 2. With a cyclic prefix, each symbol's own tail is prepended to its front (fixing the Slide 28 arrow error) so echoes are absorbed inside CP and discarded before FFT.",
  svg: String.raw`<svg viewBox="0 0 800 404" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of ISI symbol overlap and corrected cyclic prefix copying each symbol tail to its own front" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="isi-cyclic-prefix-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker><marker id="isi-cyclic-prefix-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="404" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">ISI Overlap vs. Cyclic Prefix (CP) — Corrected Copy Mechanism</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">The tail of each symbol is copied to the front of THAT SAME symbol (fixes Slide 28 arrow erratum)</text>
<rect x="20" y="58" width="760" height="128" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="36" y="78" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="start">A. Without Guard / CP  →  Delayed Echo of Symbol 1 Corrupts Symbol 2 (ISI)</text>
<rect x="58" y="96" width="260" height="54" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.2"/>
<text x="188" y="120" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Symbol 1  (S₁)</text>
<text x="188" y="138" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Direct path</text>
<rect x="320" y="96" width="260" height="54" rx="5" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.2"/>
<text x="450" y="120" font-size="12" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Symbol 2  (S₂)</text>
<text x="450" y="138" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Direct path</text>
<rect x="320" y="96" width="84" height="54" fill="var(--svg-red-soft)" fill-opacity="0.72" stroke="var(--svg-red)" stroke-width="1.6" stroke-dasharray="4,3"/>
<rect x="142" y="156" width="262" height="18" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.1"/>
<text x="273" y="169" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Delayed echo of S₁ spills into S₂ window!</text>
<rect x="596" y="102" width="166" height="46" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.2"/>
<text x="679" y="122" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">ISI Overlap Zone</text>
<text x="679" y="138" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Higher BER at Rx</text>
<rect x="20" y="200" width="760" height="188" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.4"/>
<text x="36" y="220" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="start">B. With Cyclic Prefix (CP)  →  Copy Tail of Symbol k to Front of Symbol k</text>
<rect x="588" y="206" width="178" height="24" rx="12" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.2"/>
<text x="677" y="222" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">✓ Corrected Slide 28</text>
<rect x="44" y="274" width="72" height="54" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
<text x="80" y="298" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">CP₁</text>
<text x="80" y="314" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Tail copy</text>
<rect x="116" y="274" width="244" height="54" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<text x="206" y="298" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Symbol 1  (S₁)</text>
<rect x="288" y="274" width="72" height="54" rx="4" fill="var(--svg-amber-soft)" fill-opacity="0.7" stroke="var(--svg-amber)" stroke-width="1.6" stroke-dasharray="4,2"/>
<text x="324" y="298" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Tail₁</text>
<text x="324" y="314" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">T_cp</text>
<path d="M 324 272 C 324 234, 80 234, 80 270" fill="none" stroke="var(--svg-green)" stroke-width="2.2" marker-end="url(#isi-cyclic-prefix-arr-g)"/>
<rect x="144" y="234" width="118" height="20" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="1.1"/>
<text x="203" y="248" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Copy tail → front</text>
<rect x="386" y="274" width="72" height="54" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.6"/>
<text x="422" y="298" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">CP₂</text>
<text x="422" y="314" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Tail copy</text>
<rect x="458" y="274" width="244" height="54" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="548" y="298" font-size="12" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Symbol 2  (S₂)</text>
<rect x="630" y="274" width="72" height="54" rx="4" fill="var(--svg-purple-soft)" fill-opacity="0.7" stroke="var(--svg-purple)" stroke-width="1.6" stroke-dasharray="4,2"/>
<text x="666" y="298" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Tail₂</text>
<text x="666" y="314" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">T_cp</text>
<path d="M 666 272 C 666 234, 422 234, 422 270" fill="none" stroke="var(--svg-green)" stroke-width="2.2" marker-end="url(#isi-cyclic-prefix-arr-g)"/>
<rect x="486" y="234" width="118" height="20" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="1.1"/>
<text x="545" y="248" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Copy tail → front</text>
<rect x="386" y="336" width="66" height="22" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.2"/>
<text x="419" y="351" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Echo S₁</text>
<line x1="386" y1="364" x2="458" y2="364" stroke="var(--svg-green)" stroke-width="1.8" stroke-dasharray="4,3"/>
<line x1="458" y1="330" x2="458" y2="366" stroke="var(--svg-green)" stroke-width="1.4" stroke-dasharray="3,2"/>
<text x="468" y="351" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="start">Dies in CP₂ (discarded) → S₂ is 100% ISI-free!</text>
<text x="80" y="351" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Discard</text>
<text x="203" y="366" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Require T_cp ≥ τ_max</text>
</svg>`
};

window.CSD441_DIAGRAMS["flat-vs-selective-fading"] = {
  title: "Flat vs. Frequency-Selective Fading",
  caption: "When signal bandwidth Bₛ < B_c (flat fading), the whole spectrum scales uniformly. When Bₛ > B_c (frequency-selective), spectral notches distort Y(f) and time-domain echoes cause ISI.",
  svg: String.raw`<svg viewBox="0 0 800 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side spectrum comparison of flat fading and frequency-selective fading showing X(f), H(f), and Y(f)" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="392" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Flat vs. Frequency-Selective Fading (Spectrum View)</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Compare signal bandwidth Bₛ against coherence bandwidth B_c  (Lec 6, Slides 30–31)</text>
<rect x="22" y="60" width="366" height="316" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="205" y="84" font-size="13" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Flat Fading  (No Distortion)</text>
<text x="205" y="102" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Bₛ ≪ B_c     and     Tₛ ≫ 10σₜ</text>
<text x="52" y="146" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="start">X(f)</text>
<line x1="94" y1="164" x2="354" y2="164" stroke="var(--svg-muted)" stroke-width="1.2"/>
<path d="M 188.0 162.3 L 189.4 161.8 L 190.9 161.2 L 192.3 160.5 L 193.8 159.6 L 195.2 158.6 L 196.6 157.4 L 198.1 156.0 L 199.5 154.4 L 201.0 152.7 L 202.4 150.7 L 203.8 148.6 L 205.3 146.3 L 206.7 143.9 L 208.2 141.4 L 209.6 138.8 L 211.0 136.3 L 212.5 133.7 L 213.9 131.3 L 215.4 129.1 L 216.8 127.0 L 218.2 125.3 L 219.7 123.9 L 221.1 122.9 L 222.6 122.2 L 224.0 122.0 L 225.4 122.2 L 226.9 122.9 L 228.3 123.9 L 229.8 125.3 L 231.2 127.0 L 232.6 129.1 L 234.1 131.3 L 235.5 133.7 L 237.0 136.3 L 238.4 138.8 L 239.8 141.4 L 241.3 143.9 L 242.7 146.3 L 244.2 148.6 L 245.6 150.7 L 247.0 152.7 L 248.5 154.4 L 249.9 156.0 L 251.4 157.4 L 252.8 158.6 L 254.2 159.6 L 255.7 160.5 L 257.1 161.2 L 258.6 161.8 L 260.0 162.3 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
<text x="224" y="178" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">Bₛ (narrow)</text>
<text x="52" y="224" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="start">|H(f)|</text>
<line x1="94" y1="242" x2="354" y2="242" stroke="var(--svg-muted)" stroke-width="1.2"/>
<rect x="134" y="206" width="180" height="36" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="2"/>
<text x="224" y="229" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B_c (wide &amp; flat)</text>
<text x="52" y="302" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="start">Y(f)</text>
<line x1="94" y1="320" x2="354" y2="320" stroke="var(--svg-muted)" stroke-width="1.2"/>
<path d="M 188.0 318.8 L 189.4 318.4 L 190.9 318.0 L 192.3 317.5 L 193.8 316.9 L 195.2 316.1 L 196.6 315.3 L 198.1 314.3 L 199.5 313.2 L 201.0 311.9 L 202.4 310.5 L 203.8 309.0 L 205.3 307.4 L 206.7 305.6 L 208.2 303.9 L 209.6 302.0 L 211.0 300.2 L 212.5 298.4 L 213.9 296.7 L 215.4 295.0 L 216.8 293.6 L 218.2 292.4 L 219.7 291.4 L 221.1 290.6 L 222.6 290.2 L 224.0 290.0 L 225.4 290.2 L 226.9 290.6 L 228.3 291.4 L 229.8 292.4 L 231.2 293.6 L 232.6 295.0 L 234.1 296.7 L 235.5 298.4 L 237.0 300.2 L 238.4 302.0 L 239.8 303.9 L 241.3 305.6 L 242.7 307.4 L 244.2 309.0 L 245.6 310.5 L 247.0 311.9 L 248.5 313.2 L 249.9 314.3 L 251.4 315.3 L 252.8 316.1 L 254.2 316.9 L 255.7 317.5 L 257.1 318.0 L 258.6 318.4 L 260.0 318.8 Z" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
<text x="224" y="336" font-size="11" font-weight="600" fill="var(--svg-green)" text-anchor="middle">Same shape, scaled amplitude</text>
<text x="205" y="362" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">All frequencies fade equally → No ISI</text>
<rect x="412" y="60" width="366" height="316" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.5"/>
<text x="595" y="84" font-size="13" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Frequency-Selective  (Distortion + ISI)</text>
<text x="595" y="102" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Bₛ ≫ B_c     and     Tₛ &lt; 10σₜ</text>
<text x="442" y="146" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="start">X(f)</text>
<line x1="484" y1="164" x2="744" y2="164" stroke="var(--svg-muted)" stroke-width="1.2"/>
<path d="M 509.0 162.3 L 513.2 161.8 L 517.4 161.2 L 521.6 160.5 L 525.8 159.6 L 530.0 158.6 L 534.2 157.4 L 538.4 156.0 L 542.6 154.4 L 546.8 152.7 L 551.0 150.7 L 555.2 148.6 L 559.4 146.3 L 563.6 143.9 L 567.8 141.4 L 572.0 138.8 L 576.2 136.3 L 580.4 133.7 L 584.6 131.3 L 588.8 129.1 L 593.0 127.0 L 597.2 125.3 L 601.4 123.9 L 605.6 122.9 L 609.8 122.2 L 614.0 122.0 L 618.2 122.2 L 622.4 122.9 L 626.6 123.9 L 630.8 125.3 L 635.0 127.0 L 639.2 129.1 L 643.4 131.3 L 647.6 133.7 L 651.8 136.3 L 656.0 138.8 L 660.2 141.4 L 664.4 143.9 L 668.6 146.3 L 672.8 148.6 L 677.0 150.7 L 681.2 152.7 L 685.4 154.4 L 689.6 156.0 L 693.8 157.4 L 698.0 158.6 L 702.2 159.6 L 706.4 160.5 L 710.6 161.2 L 714.8 161.8 L 719.0 162.3 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
<text x="614" y="178" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">Bₛ (wide signal)</text>
<text x="442" y="224" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="start">|H(f)|</text>
<line x1="484" y1="242" x2="744" y2="242" stroke="var(--svg-muted)" stroke-width="1.2"/>
<rect x="592" y="198" width="44" height="44" fill="var(--svg-amber-soft)" fill-opacity="0.5"/>
<path d="M 509.0 232.3 L 511.1 234.8 L 513.2 236.3 L 515.3 236.6 L 517.4 235.8 L 519.5 234.2 L 521.6 231.8 L 523.7 229.0 L 525.8 225.9 L 527.9 222.9 L 530.0 220.1 L 532.1 217.7 L 534.2 215.6 L 536.3 214.0 L 538.4 212.8 L 540.5 211.9 L 542.6 211.2 L 544.7 210.6 L 546.8 210.0 L 548.9 209.4 L 551.0 208.8 L 553.1 208.3 L 555.2 207.9 L 557.3 207.9 L 559.4 208.3 L 561.5 209.3 L 563.6 210.9 L 565.7 213.2 L 567.8 216.1 L 569.9 219.5 L 572.0 223.3 L 574.1 227.2 L 576.2 230.9 L 578.3 234.0 L 580.4 236.4 L 582.5 237.8 L 584.6 238.1 L 586.7 237.2 L 588.8 235.0 L 590.9 231.8 L 593.0 227.8 L 595.1 223.3 L 597.2 218.6 L 599.3 214.0 L 601.4 209.9 L 603.5 206.5 L 605.6 204.0 L 607.7 202.6 L 609.8 202.2 L 611.9 202.8 L 614.0 204.2 L 616.1 206.3 L 618.2 208.7 L 620.3 211.3 L 622.4 213.9 L 624.5 216.4 L 626.6 218.5 L 628.7 220.3 L 630.8 221.8 L 632.9 223.1 L 635.0 224.1 L 637.1 225.1 L 639.2 226.1 L 641.3 227.2 L 643.4 228.3 L 645.5 229.3 L 647.6 230.3 L 649.7 231.0 L 651.8 231.4 L 653.9 231.1 L 656.0 230.2 L 658.1 228.6 L 660.2 226.1 L 662.3 223.0 L 664.4 219.3 L 666.5 215.2 L 668.6 211.0 L 670.7 207.1 L 672.8 203.8 L 674.9 201.2 L 677.0 200.0 L 679.1 200.0 L 681.2 200.2 L 683.3 202.3 L 685.4 205.5 L 687.5 209.4 L 689.6 213.8 L 691.7 218.4 L 693.8 222.9 L 695.9 226.9 L 698.0 230.2 L 700.1 232.6 L 702.2 234.0 L 704.3 234.5 L 706.4 234.1 L 708.5 232.9 L 710.6 231.2 L 712.7 229.1 L 714.8 226.9 L 716.9 224.8 L 719.0 222.7" fill="none" stroke="var(--svg-red)" stroke-width="2.2"/>
<text x="614" y="254" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Narrow B_c</text>
<text x="442" y="302" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="start">Y(f)</text>
<line x1="484" y1="320" x2="744" y2="320" stroke="var(--svg-muted)" stroke-width="1.2"/>
<path d="M 509.0 319.6 L 511.1 319.7 L 513.2 319.7 L 515.3 319.7 L 517.4 319.6 L 519.5 319.4 L 521.6 319.1 L 523.7 318.7 L 525.8 318.2 L 527.9 317.7 L 530.0 317.0 L 532.1 316.4 L 534.2 315.7 L 536.3 314.9 L 538.4 314.2 L 540.5 313.4 L 542.6 312.6 L 544.7 311.8 L 546.8 311.0 L 548.9 310.0 L 551.0 309.0 L 553.1 308.0 L 555.2 306.9 L 557.3 305.9 L 559.4 305.1 L 561.5 304.6 L 563.6 304.4 L 565.7 304.7 L 567.8 305.4 L 569.9 306.6 L 572.0 308.3 L 574.1 310.2 L 576.2 312.3 L 578.3 314.2 L 580.4 315.8 L 582.5 316.7 L 584.6 316.8 L 586.7 315.9 L 588.8 313.9 L 590.9 310.9 L 593.0 306.9 L 595.1 302.3 L 597.2 297.4 L 599.3 292.4 L 601.4 287.8 L 603.5 283.9 L 605.6 281.0 L 607.7 279.2 L 609.8 278.5 L 611.9 279.0 L 614.0 280.4 L 616.1 282.6 L 618.2 285.3 L 620.3 288.2 L 622.4 291.2 L 624.5 294.0 L 626.6 296.5 L 628.7 298.7 L 630.8 300.5 L 632.9 302.1 L 635.0 303.5 L 637.1 304.9 L 639.2 306.2 L 641.3 307.5 L 643.4 308.8 L 645.5 310.1 L 647.6 311.2 L 649.7 312.1 L 651.8 312.6 L 653.9 312.8 L 656.0 312.6 L 658.1 312.0 L 660.2 311.0 L 662.3 309.9 L 664.4 308.6 L 666.5 307.4 L 668.6 306.4 L 670.7 305.6 L 672.8 305.3 L 674.9 305.4 L 677.0 306.1 L 679.1 307.1 L 681.2 308.2 L 683.3 309.7 L 685.4 311.3 L 687.5 312.9 L 689.6 314.4 L 691.7 315.7 L 693.8 316.8 L 695.9 317.7 L 698.0 318.4 L 700.1 318.9 L 702.2 319.1 L 704.3 319.3 L 706.4 319.3 L 708.5 319.3 L 710.6 319.2 L 712.7 319.2 L 714.8 319.2 L 716.9 319.2 L 719.0 319.2 L 719.0 320.0 L 509.0 320.0 Z" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
<text x="614" y="336" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Notched / distorted shape!</text>
<text x="595" y="362" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">Different freqs fade differently → Equalize / OFDM</text>
</svg>`
};

window.CSD441_DIAGRAMS["doppler-geometry-proof"] = {
  title: "Doppler Shift Geometry Proof (Corrected)",
  caption: "Corrected right triangle from Lec 6 Slide 38: the receiver travels hypotenuse vΔt at angle θᵢ to the incoming wavefront, so the path-length change ΔL = vΔt·cos(θᵢ) is the ADJACENT leg (not opposite).",
  svg: String.raw`<svg viewBox="0 0 800 396" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corrected Doppler shift right triangle showing hypotenuse v delta t, angle theta i, and adjacent leg delta L equals v delta t cos theta i" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="doppler-geometry-proof-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="doppler-geometry-proof-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker><marker id="doppler-geometry-proof-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="396" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Doppler Shift Geometry Proof — Corrected Right Triangle</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Mobile moves distance vΔt along horizontal; path shortens by adjacent leg ΔL = vΔt·cos(θᵢ)</text>
<rect x="24" y="58" width="502" height="238" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<rect x="34" y="68" width="224" height="24" rx="12" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.2"/>
<text x="146" y="84" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">✓ Corrected Slide 38: ΔL adj. to θᵢ</text>
<line x1="157.7" y1="187.5" x2="245.8" y2="308.9" stroke="var(--svg-muted)" stroke-width="1.2" stroke-dasharray="4,4"/>
<line x1="340.9" y1="54.4" x2="484.7" y2="252.2" stroke="var(--svg-blue)" stroke-width="1.5" stroke-dasharray="5,3"/>
<text x="332.93419033640663" y="58.35615302805638" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="end">Wavefront</text>
<line x1="405.2" y1="75.6" x2="373.3" y2="98.9" stroke="var(--svg-muted)" stroke-width="1.8" stroke-dasharray="6,4"/>
<text x="413.19852050373606" y="79.64912289020214" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="start">From distant Tx</text>
<line x1="190.0" y1="232.0" x2="373.3" y2="98.9" stroke="var(--svg-green)" stroke-width="4.2"/>
<text x="263.6311896062463" y="149.42604385933925" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="end">ΔL = vΔt·cos(θᵢ)</text>
<text x="263.6311896062463" y="164.42604385933925" font-size="11" font-weight="400" fill="var(--svg-green)" text-anchor="end">(adjacent leg)</text>
<line x1="373.3" y1="98.9" x2="470.0" y2="232.0" stroke="var(--svg-border)" stroke-width="2" stroke-dasharray="4,3"/>
<text x="433.6311896062463" y="161.42604385933925" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="start">vΔt·sin(θᵢ)</text>
<polyline points="361.9,107.1 370.2,118.4 381.5,110.2" fill="none" stroke="var(--svg-text)" stroke-width="1.6"/>
<line x1="190.0" y1="232.0" x2="464.0" y2="232.0" stroke="var(--svg-blue)" stroke-width="3" marker-end="url(#doppler-geometry-proof-arr-b)"/>
<text x="330.0" y="256.0" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Hypotenuse = v · Δt   (motion at speed v)</text>
<path d="M 242.0 232.0 A 52.0 52.0 0 0 0 232.1 201.4" fill="var(--svg-amber-soft)" fill-opacity="0.65" stroke="var(--svg-amber)" stroke-width="1.8"/>
<text x="254.0" y="217.0" font-size="13" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">θᵢ</text>
<circle cx="190.0" cy="232.0" r="6" fill="var(--svg-blue)"/>
<text x="190.0" y="252.0" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">A (t)</text>
<circle cx="470.0" cy="232.0" r="6" fill="var(--svg-blue)"/>
<text x="470.0" y="252.0" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">B (t+Δt)</text>
<circle cx="373.3" cy="98.9" r="5" fill="var(--svg-green)"/>
<text x="371.26237921249265" y="86.85208771867849" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">C</text>
<rect x="542" y="58" width="234" height="238" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="659" y="82" font-size="12.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Derivation (3 Steps)</text>
<line x1="556" y1="92" x2="762" y2="92" stroke="var(--svg-border)"/>
<text x="556" y="114" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">1. Path-length change:</text>
<text x="659" y="134" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">ΔL = v·Δt·cos(θᵢ)</text>
<text x="556" y="162" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">2. Phase change:</text>
<text x="659" y="182" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Δφ = 2π·ΔL / λ</text>
<text x="556" y="210" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">3. Doppler frequency shift:</text>
<rect x="554" y="220" width="210" height="42" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.2"/>
<text x="659" y="240" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">f_D = (1/2π)·dφ/dt</text>
<text x="659" y="256" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">f_D = (v/c)·f_c·cos(θᵢ)</text>
<text x="659" y="282" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">f_max = v / λ = (v/c)·f_c</text>
<rect x="24" y="310" width="238" height="68" rx="7" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.3"/>
<text x="143" y="330" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">θᵢ = 0°  (Toward Tx)</text>
<text x="143" y="349" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">f_D = +(v/c)·f_c</text>
<text x="143" y="366" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Maximum positive shift</text>
<rect x="281" y="310" width="238" height="68" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="400" y="330" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">θᵢ = 90°  (Perpendicular)</text>
<text x="400" y="349" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">f_D = 0 Hz</text>
<text x="400" y="366" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Zero Doppler shift</text>
<rect x="538" y="310" width="238" height="68" rx="7" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="657" y="330" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">θᵢ = 180°  (Away from Tx)</text>
<text x="657" y="349" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">f_D = −(v/c)·f_c</text>
<text x="657" y="366" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Maximum negative shift</text>
</svg>`
};

window.CSD441_DIAGRAMS["shadowing-pathloss-curve"] = {
  title: "Path Loss, Shadowing & Fast Multipath Fading",
  caption: "Three scales of received power variation: deterministic average path loss (dashed blue), slow log-normal shadowing from large obstructions (purple), and rapid multipath ripples (red).",
  svg: String.raw`<svg viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot of received signal power versus log distance showing path loss slope, slow shadowing, and fast multipath ripples" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="390" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Combined Channel Behavior: Path Loss + Shadowing + Multipath Fading</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Three superimposed scales of received power variation vs. log distance (Lec 6, Slide 44 &amp; Lec 1, Slide 20)</text>
<rect x="72" y="66" width="688" height="260" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<line x1="72" y1="105.0" x2="760" y2="105.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="109.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">Strong</text>
<line x1="72" y1="196.0" x2="760" y2="196.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="200.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">Medium</text>
<line x1="72" y1="287.0" x2="760" y2="287.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="64" y="291.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">Weak</text>
<text x="416.0" y="350" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Distance d (logarithmic scale →)</text>
<text x="22" y="196.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 22 196.0)">Received Power Pᵣ (dBm)</text>
<path d="M 86.0 137.6 L 88.4 142.9 L 90.7 135.7 L 93.1 131.5 L 95.4 134.0 L 97.8 134.0 L 100.1 127.7 L 102.5 122.0 L 104.9 121.9 L 107.2 125.1 L 109.6 130.7 L 111.9 142.1 L 114.3 156.1 L 116.6 158.5 L 119.0 141.4 L 121.4 119.0 L 123.7 112.9 L 126.1 125.3 L 128.4 137.8 L 130.8 138.1 L 133.1 133.9 L 135.5 137.4 L 137.9 145.8 L 140.2 147.3 L 142.6 139.0 L 144.9 128.4 L 147.3 120.1 L 149.6 114.5 L 152.0 115.7 L 154.4 129.3 L 156.7 148.8 L 159.1 155.8 L 161.4 142.8 L 163.8 124.5 L 166.1 119.9 L 168.5 127.2 L 170.9 129.8 L 173.2 122.3 L 175.6 117.8 L 177.9 126.6 L 180.3 141.7 L 182.6 149.7 L 185.0 147.6 L 187.4 139.9 L 189.7 128.8 L 192.1 116.2 L 194.4 111.6 L 196.8 123.2 L 199.1 143.0 L 201.5 152.2 L 203.9 145.1 L 206.2 136.6 L 208.6 139.9 L 210.9 147.2 L 213.3 142.6 L 215.6 127.2 L 218.0 118.0 L 220.4 125.2 L 222.7 140.9 L 225.1 153.2 L 227.4 158.7 L 229.8 157.9 L 232.1 148.5 L 234.5 132.7 L 236.9 123.2 L 239.2 129.0 L 241.6 141.7 L 243.9 145.2 L 246.3 138.9 L 248.6 138.5 L 251.0 150.9 L 253.4 161.7 L 255.7 154.6 L 258.1 134.1 L 260.4 119.3 L 262.8 119.6 L 265.1 128.6 L 267.5 138.6 L 269.9 148.0 L 272.2 153.7 L 274.6 149.2 L 276.9 136.3 L 279.3 127.5 L 281.6 129.8 L 284.0 133.5 L 286.4 126.9 L 288.7 116.7 L 291.1 120.4 L 293.4 140.3 L 295.8 156.9 L 298.1 153.7 L 300.5 136.5 L 302.9 122.3 L 305.2 118.0 L 307.6 119.4 L 309.9 124.3 L 312.3 133.8 L 314.6 143.4 L 317.0 145.3 L 319.4 141.2 L 321.7 141.5 L 324.1 148.2 L 326.4 148.3 L 328.8 134.1 L 331.1 119.1 L 333.5 123.5 L 335.9 146.7 L 338.2 167.6 L 340.6 171.5 L 342.9 164.2 L 345.3 158.1 L 347.6 155.6 L 350.0 153.2 L 352.4 153.1 L 354.7 158.9 L 357.1 166.6 L 359.4 170.2 L 361.8 173.8 L 364.1 185.7 L 366.5 201.0 L 368.9 202.5 L 371.2 184.8 L 373.6 166.1 L 375.9 167.1 L 378.3 185.8 L 380.6 203.1 L 383.0 208.5 L 385.4 209.0 L 387.7 211.7 L 390.1 213.7 L 392.4 211.0 L 394.8 207.0 L 397.1 205.7 L 399.5 204.1 L 401.9 200.4 L 404.2 203.5 L 406.6 220.9 L 408.9 241.8 L 411.3 245.4 L 413.6 227.5 L 416.0 207.8 L 418.4 204.5 L 420.7 213.4 L 423.1 219.1 L 425.4 217.9 L 427.8 218.8 L 430.1 225.7 L 432.5 231.9 L 434.9 232.2 L 437.2 228.9 L 439.6 223.1 L 441.9 211.2 L 444.3 196.6 L 446.6 193.4 L 449.0 209.5 L 451.4 230.9 L 453.7 235.9 L 456.1 222.2 L 458.4 208.2 L 460.8 206.6 L 463.1 209.4 L 465.5 204.4 L 467.9 194.5 L 470.2 191.6 L 472.6 198.5 L 474.9 207.8 L 477.3 214.8 L 479.6 219.2 L 482.0 216.9 L 484.4 202.3 L 486.7 182.0 L 489.1 174.2 L 491.4 186.7 L 493.8 204.5 L 496.1 208.8 L 498.5 201.3 L 500.9 198.7 L 503.2 206.2 L 505.6 211.1 L 507.9 202.7 L 510.3 188.2 L 512.6 180.8 L 515.0 183.7 L 517.4 192.3 L 519.7 204.5 L 522.1 218.2 L 524.4 224.0 L 526.8 213.7 L 529.1 195.2 L 531.5 187.5 L 533.9 196.0 L 536.2 206.0 L 538.6 204.2 L 540.9 198.3 L 543.3 204.3 L 545.6 221.2 L 548.0 231.7 L 550.4 225.9 L 552.7 211.4 L 555.1 200.4 L 557.4 196.0 L 559.8 197.8 L 562.1 208.2 L 564.5 224.7 L 566.9 235.0 L 569.2 229.8 L 571.6 217.6 L 573.9 214.6 L 576.3 221.1 L 578.6 221.7 L 581.0 209.4 L 583.4 198.7 L 585.7 205.8 L 588.1 226.1 L 590.4 240.7 L 592.8 240.2 L 595.1 230.9 L 597.5 220.5 L 599.9 210.8 L 602.2 204.8 L 604.6 209.0 L 606.9 221.7 L 609.3 230.3 L 611.6 227.8 L 614.0 224.0 L 616.4 230.6 L 618.7 241.1 L 621.1 237.6 L 623.4 218.1 L 625.8 202.1 L 628.1 206.1 L 630.5 224.2 L 632.9 239.5 L 635.2 245.2 L 637.6 245.3 L 639.9 242.2 L 642.3 234.6 L 644.6 227.2 L 647.0 227.7 L 649.4 234.6 L 651.7 237.1 L 654.1 233.6 L 656.4 236.8 L 658.8 254.6 L 661.1 273.3 L 663.5 272.9 L 665.9 253.9 L 668.2 237.2 L 670.6 237.9 L 672.9 249.8 L 675.3 260.6 L 677.6 267.9 L 680.0 275.2 L 682.4 280.4 L 684.7 279.6 L 687.1 276.9 L 689.4 278.4 L 691.8 279.9 L 694.1 272.9 L 696.5 262.5 L 698.9 265.8 L 701.2 288.3 L 703.6 311.6 L 705.9 315.0 L 708.3 300.5 L 710.6 287.3 L 713.0 285.7 L 715.4 288.8 L 717.7 289.5 L 720.1 290.5 L 722.4 296.1 L 724.8 302.7 L 727.1 306.2 L 729.5 309.8 L 731.9 315.2 L 734.2 313.4 L 736.6 297.1 L 738.9 276.9 L 741.3 273.8 L 743.6 291.8 L 746.0 311.4" fill="none" stroke="var(--svg-red)" stroke-width="1.3" opacity="0.72"/>
<path d="M 86.0 124.6 L 88.4 126.2 L 90.7 127.6 L 93.1 128.9 L 95.4 130.1 L 97.8 131.2 L 100.1 132.2 L 102.5 133.0 L 104.9 133.7 L 107.2 134.3 L 109.6 134.7 L 111.9 135.1 L 114.3 135.3 L 116.6 135.5 L 119.0 135.6 L 121.4 135.6 L 123.7 135.5 L 126.1 135.3 L 128.4 135.1 L 130.8 134.9 L 133.1 134.6 L 135.5 134.3 L 137.9 133.9 L 140.2 133.6 L 142.6 133.2 L 144.9 132.8 L 147.3 132.5 L 149.6 132.2 L 152.0 131.8 L 154.4 131.6 L 156.7 131.3 L 159.1 131.1 L 161.4 130.9 L 163.8 130.8 L 166.1 130.8 L 168.5 130.7 L 170.9 130.8 L 173.2 130.9 L 175.6 131.0 L 177.9 131.2 L 180.3 131.5 L 182.6 131.8 L 185.0 132.1 L 187.4 132.5 L 189.7 133.0 L 192.1 133.5 L 194.4 134.0 L 196.8 134.5 L 199.1 135.0 L 201.5 135.6 L 203.9 136.2 L 206.2 136.8 L 208.6 137.3 L 210.9 137.9 L 213.3 138.4 L 215.6 139.0 L 218.0 139.5 L 220.4 139.9 L 222.7 140.3 L 225.1 140.7 L 227.4 141.0 L 229.8 141.3 L 232.1 141.5 L 234.5 141.7 L 236.9 141.8 L 239.2 141.8 L 241.6 141.8 L 243.9 141.7 L 246.3 141.5 L 248.6 141.3 L 251.0 141.0 L 253.4 140.7 L 255.7 140.3 L 258.1 139.9 L 260.4 139.4 L 262.8 138.9 L 265.1 138.4 L 267.5 137.8 L 269.9 137.2 L 272.2 136.6 L 274.6 136.1 L 276.9 135.5 L 279.3 134.9 L 281.6 134.4 L 284.0 133.9 L 286.4 133.5 L 288.7 133.1 L 291.1 132.7 L 293.4 132.5 L 295.8 132.3 L 298.1 132.2 L 300.5 132.3 L 302.9 132.4 L 305.2 132.6 L 307.6 133.0 L 309.9 133.4 L 312.3 134.0 L 314.6 134.8 L 317.0 135.6 L 319.4 136.6 L 321.7 137.8 L 324.1 139.0 L 326.4 140.4 L 328.8 142.0 L 331.1 143.7 L 333.5 145.5 L 335.9 147.4 L 338.2 149.5 L 340.6 151.6 L 342.9 153.9 L 345.3 156.3 L 347.6 158.8 L 350.0 161.3 L 352.4 163.9 L 354.7 166.6 L 357.1 169.3 L 359.4 172.1 L 361.8 174.9 L 364.1 177.7 L 366.5 180.5 L 368.9 183.3 L 371.2 186.0 L 373.6 188.8 L 375.9 191.5 L 378.3 194.1 L 380.6 196.6 L 383.0 199.1 L 385.4 201.5 L 387.7 203.8 L 390.1 206.0 L 392.4 208.0 L 394.8 210.0 L 397.1 211.8 L 399.5 213.4 L 401.9 215.0 L 404.2 216.3 L 406.6 217.5 L 408.9 218.6 L 411.3 219.5 L 413.6 220.2 L 416.0 220.8 L 418.4 221.3 L 420.7 221.6 L 423.1 221.7 L 425.4 221.7 L 427.8 221.6 L 430.1 221.3 L 432.5 220.9 L 434.9 220.4 L 437.2 219.8 L 439.6 219.1 L 441.9 218.3 L 444.3 217.4 L 446.6 216.4 L 449.0 215.4 L 451.4 214.3 L 453.7 213.2 L 456.1 212.1 L 458.4 210.9 L 460.8 209.8 L 463.1 208.7 L 465.5 207.5 L 467.9 206.4 L 470.2 205.4 L 472.6 204.3 L 474.9 203.3 L 477.3 202.4 L 479.6 201.6 L 482.0 200.8 L 484.4 200.1 L 486.7 199.5 L 489.1 199.0 L 491.4 198.5 L 493.8 198.2 L 496.1 197.9 L 498.5 197.8 L 500.9 197.7 L 503.2 197.7 L 505.6 197.8 L 507.9 198.0 L 510.3 198.3 L 512.6 198.7 L 515.0 199.2 L 517.4 199.7 L 519.7 200.3 L 522.1 200.9 L 524.4 201.7 L 526.8 202.4 L 529.1 203.2 L 531.5 204.0 L 533.9 204.9 L 536.2 205.8 L 538.6 206.7 L 540.9 207.6 L 543.3 208.5 L 545.6 209.4 L 548.0 210.3 L 550.4 211.2 L 552.7 212.0 L 555.1 212.8 L 557.4 213.6 L 559.8 214.4 L 562.1 215.1 L 564.5 215.8 L 566.9 216.4 L 569.2 217.0 L 571.6 217.6 L 573.9 218.1 L 576.3 218.5 L 578.6 218.9 L 581.0 219.3 L 583.4 219.7 L 585.7 220.0 L 588.1 220.3 L 590.4 220.6 L 592.8 220.9 L 595.1 221.1 L 597.5 221.4 L 599.9 221.6 L 602.2 221.9 L 604.6 222.2 L 606.9 222.5 L 609.3 222.8 L 611.6 223.2 L 614.0 223.6 L 616.4 224.1 L 618.7 224.6 L 621.1 225.2 L 623.4 225.9 L 625.8 226.7 L 628.1 227.5 L 630.5 228.4 L 632.9 229.4 L 635.2 230.5 L 637.6 231.7 L 639.9 233.0 L 642.3 234.4 L 644.6 235.9 L 647.0 237.4 L 649.4 239.1 L 651.7 240.9 L 654.1 242.7 L 656.4 244.6 L 658.8 246.7 L 661.1 248.7 L 663.5 250.9 L 665.9 253.1 L 668.2 255.4 L 670.6 257.7 L 672.9 260.0 L 675.3 262.4 L 677.6 264.8 L 680.0 267.2 L 682.4 269.5 L 684.7 271.9 L 687.1 274.2 L 689.4 276.5 L 691.8 278.8 L 694.1 281.0 L 696.5 283.1 L 698.9 285.1 L 701.2 287.1 L 703.6 288.9 L 705.9 290.6 L 708.3 292.2 L 710.6 293.7 L 713.0 295.1 L 715.4 296.3 L 717.7 297.4 L 720.1 298.3 L 722.4 299.1 L 724.8 299.7 L 727.1 300.1 L 729.5 300.4 L 731.9 300.6 L 734.2 300.6 L 736.6 300.4 L 738.9 300.1 L 741.3 299.7 L 743.6 299.1 L 746.0 298.3" fill="none" stroke="var(--svg-purple)" stroke-width="2.6"/>
<path d="M 86.0 104.0 L 88.4 104.6 L 90.7 105.2 L 93.1 105.8 L 95.4 106.4 L 97.8 107.0 L 100.1 107.6 L 102.5 108.2 L 104.9 108.8 L 107.2 109.4 L 109.6 110.0 L 111.9 110.6 L 114.3 111.2 L 116.6 111.8 L 119.0 112.4 L 121.4 113.0 L 123.7 113.6 L 126.1 114.2 L 128.4 114.8 L 130.8 115.4 L 133.1 116.0 L 135.5 116.6 L 137.9 117.2 L 140.2 117.8 L 142.6 118.4 L 144.9 119.0 L 147.3 119.6 L 149.6 120.2 L 152.0 120.8 L 154.4 121.4 L 156.7 122.0 L 159.1 122.6 L 161.4 123.2 L 163.8 123.8 L 166.1 124.4 L 168.5 125.0 L 170.9 125.6 L 173.2 126.2 L 175.6 126.8 L 177.9 127.4 L 180.3 128.0 L 182.6 128.6 L 185.0 129.2 L 187.4 129.8 L 189.7 130.4 L 192.1 131.0 L 194.4 131.6 L 196.8 132.2 L 199.1 132.8 L 201.5 133.4 L 203.9 134.0 L 206.2 134.6 L 208.6 135.2 L 210.9 135.8 L 213.3 136.4 L 215.6 137.0 L 218.0 137.6 L 220.4 138.2 L 222.7 138.8 L 225.1 139.4 L 227.4 140.0 L 229.8 140.6 L 232.1 141.2 L 234.5 141.8 L 236.9 142.4 L 239.2 143.0 L 241.6 143.6 L 243.9 144.2 L 246.3 144.8 L 248.6 145.4 L 251.0 146.0 L 253.4 146.6 L 255.7 147.2 L 258.1 147.8 L 260.4 148.4 L 262.8 149.0 L 265.1 149.6 L 267.5 150.2 L 269.9 150.8 L 272.2 151.4 L 274.6 152.0 L 276.9 152.6 L 279.3 153.2 L 281.6 153.8 L 284.0 154.4 L 286.4 155.0 L 288.7 155.6 L 291.1 156.2 L 293.4 156.8 L 295.8 157.4 L 298.1 158.0 L 300.5 158.6 L 302.9 159.2 L 305.2 159.8 L 307.6 160.4 L 309.9 161.0 L 312.3 161.6 L 314.6 162.2 L 317.0 162.8 L 319.4 163.4 L 321.7 164.0 L 324.1 164.6 L 326.4 165.2 L 328.8 165.8 L 331.1 166.4 L 333.5 167.0 L 335.9 167.6 L 338.2 168.2 L 340.6 168.8 L 342.9 169.4 L 345.3 170.0 L 347.6 170.6 L 350.0 171.2 L 352.4 171.8 L 354.7 172.4 L 357.1 173.0 L 359.4 173.6 L 361.8 174.2 L 364.1 174.8 L 366.5 175.4 L 368.9 176.0 L 371.2 176.6 L 373.6 177.2 L 375.9 177.8 L 378.3 178.4 L 380.6 179.0 L 383.0 179.6 L 385.4 180.2 L 387.7 180.8 L 390.1 181.4 L 392.4 182.0 L 394.8 182.6 L 397.1 183.2 L 399.5 183.8 L 401.9 184.4 L 404.2 185.0 L 406.6 185.6 L 408.9 186.2 L 411.3 186.8 L 413.6 187.4 L 416.0 188.0 L 418.4 188.6 L 420.7 189.2 L 423.1 189.8 L 425.4 190.4 L 427.8 191.0 L 430.1 191.6 L 432.5 192.2 L 434.9 192.8 L 437.2 193.4 L 439.6 194.0 L 441.9 194.6 L 444.3 195.2 L 446.6 195.8 L 449.0 196.4 L 451.4 197.0 L 453.7 197.6 L 456.1 198.2 L 458.4 198.8 L 460.8 199.4 L 463.1 200.0 L 465.5 200.6 L 467.9 201.2 L 470.2 201.8 L 472.6 202.4 L 474.9 203.0 L 477.3 203.6 L 479.6 204.2 L 482.0 204.8 L 484.4 205.4 L 486.7 206.0 L 489.1 206.6 L 491.4 207.2 L 493.8 207.8 L 496.1 208.4 L 498.5 209.0 L 500.9 209.6 L 503.2 210.2 L 505.6 210.8 L 507.9 211.4 L 510.3 212.0 L 512.6 212.6 L 515.0 213.2 L 517.4 213.8 L 519.7 214.4 L 522.1 215.0 L 524.4 215.6 L 526.8 216.2 L 529.1 216.8 L 531.5 217.4 L 533.9 218.0 L 536.2 218.6 L 538.6 219.2 L 540.9 219.8 L 543.3 220.4 L 545.6 221.0 L 548.0 221.6 L 550.4 222.2 L 552.7 222.8 L 555.1 223.4 L 557.4 224.0 L 559.8 224.6 L 562.1 225.2 L 564.5 225.8 L 566.9 226.4 L 569.2 227.0 L 571.6 227.6 L 573.9 228.2 L 576.3 228.8 L 578.6 229.4 L 581.0 230.0 L 583.4 230.6 L 585.7 231.2 L 588.1 231.8 L 590.4 232.4 L 592.8 233.0 L 595.1 233.6 L 597.5 234.2 L 599.9 234.8 L 602.2 235.4 L 604.6 236.0 L 606.9 236.6 L 609.3 237.2 L 611.6 237.8 L 614.0 238.4 L 616.4 239.0 L 618.7 239.6 L 621.1 240.2 L 623.4 240.8 L 625.8 241.4 L 628.1 242.0 L 630.5 242.6 L 632.9 243.2 L 635.2 243.8 L 637.6 244.4 L 639.9 245.0 L 642.3 245.6 L 644.6 246.2 L 647.0 246.8 L 649.4 247.4 L 651.7 248.0 L 654.1 248.6 L 656.4 249.2 L 658.8 249.8 L 661.1 250.4 L 663.5 251.0 L 665.9 251.6 L 668.2 252.2 L 670.6 252.8 L 672.9 253.4 L 675.3 254.0 L 677.6 254.6 L 680.0 255.2 L 682.4 255.8 L 684.7 256.4 L 687.1 257.0 L 689.4 257.6 L 691.8 258.2 L 694.1 258.8 L 696.5 259.4 L 698.9 260.0 L 701.2 260.6 L 703.6 261.2 L 705.9 261.8 L 708.3 262.4 L 710.6 263.0 L 713.0 263.6 L 715.4 264.2 L 717.7 264.8 L 720.1 265.4 L 722.4 266.0 L 724.8 266.6 L 727.1 267.2 L 729.5 267.8 L 731.9 268.4 L 734.2 269.0 L 736.6 269.6 L 738.9 270.2 L 741.3 270.8 L 743.6 271.4 L 746.0 272.0" fill="none" stroke="var(--svg-blue)" stroke-width="2.4" stroke-dasharray="7,5"/>
<rect x="494" y="80" width="250" height="74" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="508" y1="98" x2="538" y2="98" stroke="var(--svg-blue)" stroke-width="2.4" stroke-dasharray="7,5"/>
<text x="546" y="102" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="start">Avg. Path Loss (slope −10n)</text>
<line x1="508" y1="120" x2="538" y2="120" stroke="var(--svg-purple)" stroke-width="2.6"/>
<text x="546" y="124" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="start">Shadowing (slow, log-normal)</text>
<line x1="508" y1="142" x2="538" y2="142" stroke="var(--svg-red)" stroke-width="1.6"/>
<text x="546" y="146" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="start">Multipath (fast, ~λ/2 dips)</text>
<rect x="96" y="260" width="210" height="50" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.1"/>
<text x="201" y="280" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Buildings / hills / trees</text>
<text x="201" y="297" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">X_σ ~ N(0, σ_dB²) around mean</text>
<text x="400" y="372" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Pᵣ(d) [dBm]  =  Pₜ − PL(d₀) − 10n·log₁₀(d/d₀)  +  X_σ (shadowing)  +  fast fading</text>
</svg>`
};

window.CSD441_DIAGRAMS["phase-interference-waves"] = {
  title: "Constructive, Intermediate & Destructive Interference",
  caption: "Point-by-point addition of two equal-amplitude sinusoids at phase shifts Δφ = 0° (2A boost), 90° (√2 A), and 180° (complete cancellation to 0).",
  svg: String.raw`<svg viewBox="0 0 800 396" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-panel sinusoidal wave addition showing constructive, intermediate, and destructive interference" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="396" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Two-Path Phase Interference: Δφ = 2π·ΔL / λ</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Adding two equal-amplitude sine waves A·sin(ωt) + A·sin(ωt + Δφ) across two cycles (Lec 7, Slides 5–11)</text>
<rect x="24" y="62" width="238" height="290" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.4"/>
<rect x="24" y="62" width="238" height="48" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.2"/>
<text x="143.0" y="82" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Constructive  (Δφ = 0° / 360°)</text>
<text x="143.0" y="100" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">ΔL = 0, λ, 2λ, …  →  Amp = 2A</text>
<text x="36" y="126" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="start">Wave 1 &amp; Wave 2</text>
<line x1="38" y1="166" x2="248" y2="166" stroke="var(--svg-border)" stroke-width="1"/>
<path d="M 38.0 166.0 L 40.6 161.6 L 43.2 157.3 L 45.9 153.3 L 48.5 149.5 L 51.1 146.2 L 53.8 143.3 L 56.4 141.1 L 59.0 139.4 L 61.6 138.3 L 64.2 138.0 L 66.9 138.3 L 69.5 139.4 L 72.1 141.1 L 74.8 143.3 L 77.4 146.2 L 80.0 149.5 L 82.6 153.3 L 85.2 157.3 L 87.9 161.6 L 90.5 166.0 L 93.1 170.4 L 95.8 174.7 L 98.4 178.7 L 101.0 182.5 L 103.6 185.8 L 106.2 188.7 L 108.9 190.9 L 111.5 192.6 L 114.1 193.7 L 116.8 194.0 L 119.4 193.7 L 122.0 192.6 L 124.6 190.9 L 127.2 188.7 L 129.9 185.8 L 132.5 182.5 L 135.1 178.7 L 137.8 174.7 L 140.4 170.4 L 143.0 166.0 L 145.6 161.6 L 148.2 157.3 L 150.9 153.3 L 153.5 149.5 L 156.1 146.2 L 158.8 143.3 L 161.4 141.1 L 164.0 139.4 L 166.6 138.3 L 169.2 138.0 L 171.9 138.3 L 174.5 139.4 L 177.1 141.1 L 179.8 143.3 L 182.4 146.2 L 185.0 149.5 L 187.6 153.3 L 190.2 157.3 L 192.9 161.6 L 195.5 166.0 L 198.1 170.4 L 200.8 174.7 L 203.4 178.7 L 206.0 182.5 L 208.6 185.8 L 211.2 188.7 L 213.9 190.9 L 216.5 192.6 L 219.1 193.7 L 221.8 194.0 L 224.4 193.7 L 227.0 192.6 L 229.6 190.9 L 232.2 188.7 L 234.9 185.8 L 237.5 182.5 L 240.1 178.7 L 242.8 174.7 L 245.4 170.4 L 248.0 166.0" fill="none" stroke="var(--svg-blue)" stroke-width="1.8"/>
<path d="M 38.0 166.0 L 40.6 161.6 L 43.2 157.3 L 45.9 153.3 L 48.5 149.5 L 51.1 146.2 L 53.8 143.3 L 56.4 141.1 L 59.0 139.4 L 61.6 138.3 L 64.2 138.0 L 66.9 138.3 L 69.5 139.4 L 72.1 141.1 L 74.8 143.3 L 77.4 146.2 L 80.0 149.5 L 82.6 153.3 L 85.2 157.3 L 87.9 161.6 L 90.5 166.0 L 93.1 170.4 L 95.8 174.7 L 98.4 178.7 L 101.0 182.5 L 103.6 185.8 L 106.2 188.7 L 108.9 190.9 L 111.5 192.6 L 114.1 193.7 L 116.8 194.0 L 119.4 193.7 L 122.0 192.6 L 124.6 190.9 L 127.2 188.7 L 129.9 185.8 L 132.5 182.5 L 135.1 178.7 L 137.8 174.7 L 140.4 170.4 L 143.0 166.0 L 145.6 161.6 L 148.2 157.3 L 150.9 153.3 L 153.5 149.5 L 156.1 146.2 L 158.8 143.3 L 161.4 141.1 L 164.0 139.4 L 166.6 138.3 L 169.2 138.0 L 171.9 138.3 L 174.5 139.4 L 177.1 141.1 L 179.8 143.3 L 182.4 146.2 L 185.0 149.5 L 187.6 153.3 L 190.2 157.3 L 192.9 161.6 L 195.5 166.0 L 198.1 170.4 L 200.8 174.7 L 203.4 178.7 L 206.0 182.5 L 208.6 185.8 L 211.2 188.7 L 213.9 190.9 L 216.5 192.6 L 219.1 193.7 L 221.8 194.0 L 224.4 193.7 L 227.0 192.6 L 229.6 190.9 L 232.2 188.7 L 234.9 185.8 L 237.5 182.5 L 240.1 178.7 L 242.8 174.7 L 245.4 170.4 L 248.0 166.0" fill="none" stroke="var(--svg-purple)" stroke-width="1.8" stroke-dasharray="5,3"/>
<text x="143.0" y="214" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Sum  =  Wave 1 + Wave 2</text>
<line x1="38" y1="280" x2="248" y2="280" stroke="var(--svg-border)" stroke-width="1"/>
<line x1="38" y1="224.0" x2="248" y2="224.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<line x1="38" y1="336.0" x2="248" y2="336.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<path d="M 38.0 280.0 L 40.6 271.2 L 43.2 262.7 L 45.9 254.6 L 48.5 247.1 L 51.1 240.4 L 53.8 234.7 L 56.4 230.1 L 59.0 226.7 L 61.6 224.7 L 64.2 224.0 L 66.9 224.7 L 69.5 226.7 L 72.1 230.1 L 74.8 234.7 L 77.4 240.4 L 80.0 247.1 L 82.6 254.6 L 85.2 262.7 L 87.9 271.2 L 90.5 280.0 L 93.1 288.8 L 95.8 297.3 L 98.4 305.4 L 101.0 312.9 L 103.6 319.6 L 106.2 325.3 L 108.9 329.9 L 111.5 333.3 L 114.1 335.3 L 116.8 336.0 L 119.4 335.3 L 122.0 333.3 L 124.6 329.9 L 127.2 325.3 L 129.9 319.6 L 132.5 312.9 L 135.1 305.4 L 137.8 297.3 L 140.4 288.8 L 143.0 280.0 L 145.6 271.2 L 148.2 262.7 L 150.9 254.6 L 153.5 247.1 L 156.1 240.4 L 158.8 234.7 L 161.4 230.1 L 164.0 226.7 L 166.6 224.7 L 169.2 224.0 L 171.9 224.7 L 174.5 226.7 L 177.1 230.1 L 179.8 234.7 L 182.4 240.4 L 185.0 247.1 L 187.6 254.6 L 190.2 262.7 L 192.9 271.2 L 195.5 280.0 L 198.1 288.8 L 200.8 297.3 L 203.4 305.4 L 206.0 312.9 L 208.6 319.6 L 211.2 325.3 L 213.9 329.9 L 216.5 333.3 L 219.1 335.3 L 221.8 336.0 L 224.4 335.3 L 227.0 333.3 L 229.6 329.9 L 232.2 325.3 L 234.9 319.6 L 237.5 312.9 L 240.1 305.4 L 242.8 297.3 L 245.4 288.8 L 248.0 280.0" fill="none" stroke="var(--svg-green)" stroke-width="2.6"/>
<rect x="281" y="62" width="238" height="290" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<rect x="281" y="62" width="238" height="48" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.2"/>
<text x="400.0" y="82" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Intermediate  (Δφ = 90°)</text>
<text x="400.0" y="100" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">ΔL = λ/4  →  Amp = √2·A ≈ 1.41A</text>
<text x="293" y="126" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="start">Wave 1 &amp; Wave 2</text>
<line x1="295" y1="166" x2="505" y2="166" stroke="var(--svg-border)" stroke-width="1"/>
<path d="M 295.0 166.0 L 297.6 161.6 L 300.2 157.3 L 302.9 153.3 L 305.5 149.5 L 308.1 146.2 L 310.8 143.3 L 313.4 141.1 L 316.0 139.4 L 318.6 138.3 L 321.2 138.0 L 323.9 138.3 L 326.5 139.4 L 329.1 141.1 L 331.8 143.3 L 334.4 146.2 L 337.0 149.5 L 339.6 153.3 L 342.2 157.3 L 344.9 161.6 L 347.5 166.0 L 350.1 170.4 L 352.8 174.7 L 355.4 178.7 L 358.0 182.5 L 360.6 185.8 L 363.2 188.7 L 365.9 190.9 L 368.5 192.6 L 371.1 193.7 L 373.8 194.0 L 376.4 193.7 L 379.0 192.6 L 381.6 190.9 L 384.2 188.7 L 386.9 185.8 L 389.5 182.5 L 392.1 178.7 L 394.8 174.7 L 397.4 170.4 L 400.0 166.0 L 402.6 161.6 L 405.2 157.3 L 407.9 153.3 L 410.5 149.5 L 413.1 146.2 L 415.8 143.3 L 418.4 141.1 L 421.0 139.4 L 423.6 138.3 L 426.2 138.0 L 428.9 138.3 L 431.5 139.4 L 434.1 141.1 L 436.8 143.3 L 439.4 146.2 L 442.0 149.5 L 444.6 153.3 L 447.2 157.3 L 449.9 161.6 L 452.5 166.0 L 455.1 170.4 L 457.8 174.7 L 460.4 178.7 L 463.0 182.5 L 465.6 185.8 L 468.2 188.7 L 470.9 190.9 L 473.5 192.6 L 476.1 193.7 L 478.8 194.0 L 481.4 193.7 L 484.0 192.6 L 486.6 190.9 L 489.2 188.7 L 491.9 185.8 L 494.5 182.5 L 497.1 178.7 L 499.8 174.7 L 502.4 170.4 L 505.0 166.0" fill="none" stroke="var(--svg-blue)" stroke-width="1.8"/>
<path d="M 295.0 138.0 L 297.6 138.3 L 300.2 139.4 L 302.9 141.1 L 305.5 143.3 L 308.1 146.2 L 310.8 149.5 L 313.4 153.3 L 316.0 157.3 L 318.6 161.6 L 321.2 166.0 L 323.9 170.4 L 326.5 174.7 L 329.1 178.7 L 331.8 182.5 L 334.4 185.8 L 337.0 188.7 L 339.6 190.9 L 342.2 192.6 L 344.9 193.7 L 347.5 194.0 L 350.1 193.7 L 352.8 192.6 L 355.4 190.9 L 358.0 188.7 L 360.6 185.8 L 363.2 182.5 L 365.9 178.7 L 368.5 174.7 L 371.1 170.4 L 373.8 166.0 L 376.4 161.6 L 379.0 157.3 L 381.6 153.3 L 384.2 149.5 L 386.9 146.2 L 389.5 143.3 L 392.1 141.1 L 394.8 139.4 L 397.4 138.3 L 400.0 138.0 L 402.6 138.3 L 405.2 139.4 L 407.9 141.1 L 410.5 143.3 L 413.1 146.2 L 415.8 149.5 L 418.4 153.3 L 421.0 157.3 L 423.6 161.6 L 426.2 166.0 L 428.9 170.4 L 431.5 174.7 L 434.1 178.7 L 436.8 182.5 L 439.4 185.8 L 442.0 188.7 L 444.6 190.9 L 447.2 192.6 L 449.9 193.7 L 452.5 194.0 L 455.1 193.7 L 457.8 192.6 L 460.4 190.9 L 463.0 188.7 L 465.6 185.8 L 468.2 182.5 L 470.9 178.7 L 473.5 174.7 L 476.1 170.4 L 478.8 166.0 L 481.4 161.6 L 484.0 157.3 L 486.6 153.3 L 489.2 149.5 L 491.9 146.2 L 494.5 143.3 L 497.1 141.1 L 499.8 139.4 L 502.4 138.3 L 505.0 138.0" fill="none" stroke="var(--svg-purple)" stroke-width="1.8" stroke-dasharray="5,3"/>
<text x="400.0" y="214" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Sum  =  Wave 1 + Wave 2</text>
<line x1="295" y1="280" x2="505" y2="280" stroke="var(--svg-border)" stroke-width="1"/>
<line x1="295" y1="224.0" x2="505" y2="224.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<line x1="295" y1="336.0" x2="505" y2="336.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<path d="M 295.0 252.0 L 297.6 248.0 L 300.2 244.7 L 302.9 242.3 L 305.5 240.9 L 308.1 240.4 L 310.8 240.9 L 313.4 242.3 L 316.0 244.7 L 318.6 248.0 L 321.2 252.0 L 323.9 256.7 L 326.5 262.0 L 329.1 267.8 L 331.8 273.8 L 334.4 280.0 L 337.0 286.2 L 339.6 292.2 L 342.2 298.0 L 344.9 303.3 L 347.5 308.0 L 350.1 312.0 L 352.8 315.3 L 355.4 317.7 L 358.0 319.1 L 360.6 319.6 L 363.2 319.1 L 365.9 317.7 L 368.5 315.3 L 371.1 312.0 L 373.8 308.0 L 376.4 303.3 L 379.0 298.0 L 381.6 292.2 L 384.2 286.2 L 386.9 280.0 L 389.5 273.8 L 392.1 267.8 L 394.8 262.0 L 397.4 256.7 L 400.0 252.0 L 402.6 248.0 L 405.2 244.7 L 407.9 242.3 L 410.5 240.9 L 413.1 240.4 L 415.8 240.9 L 418.4 242.3 L 421.0 244.7 L 423.6 248.0 L 426.2 252.0 L 428.9 256.7 L 431.5 262.0 L 434.1 267.8 L 436.8 273.8 L 439.4 280.0 L 442.0 286.2 L 444.6 292.2 L 447.2 298.0 L 449.9 303.3 L 452.5 308.0 L 455.1 312.0 L 457.8 315.3 L 460.4 317.7 L 463.0 319.1 L 465.6 319.6 L 468.2 319.1 L 470.9 317.7 L 473.5 315.3 L 476.1 312.0 L 478.8 308.0 L 481.4 303.3 L 484.0 298.0 L 486.6 292.2 L 489.2 286.2 L 491.9 280.0 L 494.5 273.8 L 497.1 267.8 L 499.8 262.0 L 502.4 256.7 L 505.0 252.0" fill="none" stroke="var(--svg-amber)" stroke-width="2.6"/>
<rect x="538" y="62" width="238" height="290" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.4"/>
<rect x="538" y="62" width="238" height="48" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.2"/>
<text x="657.0" y="82" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Destructive  (Δφ = 180°)</text>
<text x="657.0" y="100" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">ΔL = λ/2, 3λ/2, …  →  Amp = 0</text>
<text x="550" y="126" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="start">Wave 1 &amp; Wave 2</text>
<line x1="552" y1="166" x2="762" y2="166" stroke="var(--svg-border)" stroke-width="1"/>
<path d="M 552.0 166.0 L 554.6 161.6 L 557.2 157.3 L 559.9 153.3 L 562.5 149.5 L 565.1 146.2 L 567.8 143.3 L 570.4 141.1 L 573.0 139.4 L 575.6 138.3 L 578.2 138.0 L 580.9 138.3 L 583.5 139.4 L 586.1 141.1 L 588.8 143.3 L 591.4 146.2 L 594.0 149.5 L 596.6 153.3 L 599.2 157.3 L 601.9 161.6 L 604.5 166.0 L 607.1 170.4 L 609.8 174.7 L 612.4 178.7 L 615.0 182.5 L 617.6 185.8 L 620.2 188.7 L 622.9 190.9 L 625.5 192.6 L 628.1 193.7 L 630.8 194.0 L 633.4 193.7 L 636.0 192.6 L 638.6 190.9 L 641.2 188.7 L 643.9 185.8 L 646.5 182.5 L 649.1 178.7 L 651.8 174.7 L 654.4 170.4 L 657.0 166.0 L 659.6 161.6 L 662.2 157.3 L 664.9 153.3 L 667.5 149.5 L 670.1 146.2 L 672.8 143.3 L 675.4 141.1 L 678.0 139.4 L 680.6 138.3 L 683.2 138.0 L 685.9 138.3 L 688.5 139.4 L 691.1 141.1 L 693.8 143.3 L 696.4 146.2 L 699.0 149.5 L 701.6 153.3 L 704.2 157.3 L 706.9 161.6 L 709.5 166.0 L 712.1 170.4 L 714.8 174.7 L 717.4 178.7 L 720.0 182.5 L 722.6 185.8 L 725.2 188.7 L 727.9 190.9 L 730.5 192.6 L 733.1 193.7 L 735.8 194.0 L 738.4 193.7 L 741.0 192.6 L 743.6 190.9 L 746.2 188.7 L 748.9 185.8 L 751.5 182.5 L 754.1 178.7 L 756.8 174.7 L 759.4 170.4 L 762.0 166.0" fill="none" stroke="var(--svg-blue)" stroke-width="1.8"/>
<path d="M 552.0 166.0 L 554.6 170.4 L 557.2 174.7 L 559.9 178.7 L 562.5 182.5 L 565.1 185.8 L 567.8 188.7 L 570.4 190.9 L 573.0 192.6 L 575.6 193.7 L 578.2 194.0 L 580.9 193.7 L 583.5 192.6 L 586.1 190.9 L 588.8 188.7 L 591.4 185.8 L 594.0 182.5 L 596.6 178.7 L 599.2 174.7 L 601.9 170.4 L 604.5 166.0 L 607.1 161.6 L 609.8 157.3 L 612.4 153.3 L 615.0 149.5 L 617.6 146.2 L 620.2 143.3 L 622.9 141.1 L 625.5 139.4 L 628.1 138.3 L 630.8 138.0 L 633.4 138.3 L 636.0 139.4 L 638.6 141.1 L 641.2 143.3 L 643.9 146.2 L 646.5 149.5 L 649.1 153.3 L 651.8 157.3 L 654.4 161.6 L 657.0 166.0 L 659.6 170.4 L 662.2 174.7 L 664.9 178.7 L 667.5 182.5 L 670.1 185.8 L 672.8 188.7 L 675.4 190.9 L 678.0 192.6 L 680.6 193.7 L 683.2 194.0 L 685.9 193.7 L 688.5 192.6 L 691.1 190.9 L 693.8 188.7 L 696.4 185.8 L 699.0 182.5 L 701.6 178.7 L 704.2 174.7 L 706.9 170.4 L 709.5 166.0 L 712.1 161.6 L 714.8 157.3 L 717.4 153.3 L 720.0 149.5 L 722.6 146.2 L 725.2 143.3 L 727.9 141.1 L 730.5 139.4 L 733.1 138.3 L 735.8 138.0 L 738.4 138.3 L 741.0 139.4 L 743.6 141.1 L 746.2 143.3 L 748.9 146.2 L 751.5 149.5 L 754.1 153.3 L 756.8 157.3 L 759.4 161.6 L 762.0 166.0" fill="none" stroke="var(--svg-purple)" stroke-width="1.8" stroke-dasharray="5,3"/>
<text x="657.0" y="214" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Sum  =  Wave 1 + Wave 2</text>
<line x1="552" y1="280" x2="762" y2="280" stroke="var(--svg-border)" stroke-width="1"/>
<line x1="552" y1="224.0" x2="762" y2="224.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<line x1="552" y1="336.0" x2="762" y2="336.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="2,3"/>
<path d="M 552.0 280.0 L 554.6 280.0 L 557.2 280.0 L 559.9 280.0 L 562.5 280.0 L 565.1 280.0 L 567.8 280.0 L 570.4 280.0 L 573.0 280.0 L 575.6 280.0 L 578.2 280.0 L 580.9 280.0 L 583.5 280.0 L 586.1 280.0 L 588.8 280.0 L 591.4 280.0 L 594.0 280.0 L 596.6 280.0 L 599.2 280.0 L 601.9 280.0 L 604.5 280.0 L 607.1 280.0 L 609.8 280.0 L 612.4 280.0 L 615.0 280.0 L 617.6 280.0 L 620.2 280.0 L 622.9 280.0 L 625.5 280.0 L 628.1 280.0 L 630.8 280.0 L 633.4 280.0 L 636.0 280.0 L 638.6 280.0 L 641.2 280.0 L 643.9 280.0 L 646.5 280.0 L 649.1 280.0 L 651.8 280.0 L 654.4 280.0 L 657.0 280.0 L 659.6 280.0 L 662.2 280.0 L 664.9 280.0 L 667.5 280.0 L 670.1 280.0 L 672.8 280.0 L 675.4 280.0 L 678.0 280.0 L 680.6 280.0 L 683.2 280.0 L 685.9 280.0 L 688.5 280.0 L 691.1 280.0 L 693.8 280.0 L 696.4 280.0 L 699.0 280.0 L 701.6 280.0 L 704.2 280.0 L 706.9 280.0 L 709.5 280.0 L 712.1 280.0 L 714.8 280.0 L 717.4 280.0 L 720.0 280.0 L 722.6 280.0 L 725.2 280.0 L 727.9 280.0 L 730.5 280.0 L 733.1 280.0 L 735.8 280.0 L 738.4 280.0 L 741.0 280.0 L 743.6 280.0 L 746.2 280.0 L 748.9 280.0 L 751.5 280.0 L 754.1 280.0 L 756.8 280.0 L 759.4 280.0 L 762.0 280.0" fill="none" stroke="var(--svg-red)" stroke-width="2.6"/>
<line x1="200" y1="376" x2="232" y2="376" stroke="var(--svg-blue)" stroke-width="2"/>
<text x="240" y="380" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="start">Wave 1: A·sin(ωt)</text>
<line x1="400" y1="376" x2="432" y2="376" stroke="var(--svg-purple)" stroke-width="2" stroke-dasharray="5,3"/>
<text x="440" y="380" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="start">Wave 2: A·sin(ωt + Δφ)</text>
<text x="640" y="380" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Result = colored bold curve</text>
</svg>`
};

window.CSD441_DIAGRAMS["diversity-gain-curves"] = {
  title: "Diversity Gain Curves: Outage & BER vs. SNR",
  caption: "Exact i.i.d. Rayleigh fading outage (left, P_fail = (1 − e^(−γ_th/γ̄))ᴸ) and Proakis BPSK-MRC BER (right) for diversity orders L = 1 to 4. Increasing L steepens the error-rate slope and saves >15 dB at BER = 10⁻⁵.",
  svg: String.raw`<svg viewBox="0 0 800 408" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dual semi-log plots of Rayleigh outage probability and BPSK MRC BER versus SNR for diversity orders L=1 to L=4" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="408" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Diversity Order (L) Impact: Outage Probability &amp; BER vs. SNR</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Exact Rayleigh fading curves — higher L creates dramatically steeper slopes (slope ∝ SNR⁻ᴸ)</text>
<rect x="76" y="82" width="294" height="240" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="223.0" y="74" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Outage Probability  P_fail = pᴸ</text>
<line x1="76" y1="322.0" x2="370" y2="322.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="326.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻⁵</text>
<line x1="76" y1="274.0" x2="370" y2="274.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="278.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻⁴</text>
<line x1="76" y1="226.0" x2="370" y2="226.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="230.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻³</text>
<line x1="76" y1="178.0" x2="370" y2="178.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="182.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻²</text>
<line x1="76" y1="130.0" x2="370" y2="130.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="134.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻¹</text>
<line x1="76" y1="82.0" x2="370" y2="82.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="69" y="86.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">1</text>
<line x1="76.0" y1="82" x2="76.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="76.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">0</text>
<line x1="149.5" y1="82" x2="149.5" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="149.5" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">10</text>
<line x1="223.0" y1="82" x2="223.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="223.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">20</text>
<line x1="296.5" y1="82" x2="296.5" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="296.5" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">30</text>
<line x1="370.0" y1="82" x2="370.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="370.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">40</text>
<text x="223.0" y="357" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Average SNR (dB)</text>
<text x="28" y="202.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 28 202.0)">P_fail (log scale)</text>
<path d="M 76.0 82.0 L 79.7 82.0 L 83.3 82.0 L 87.0 82.0 L 90.7 82.0 L 94.4 82.0 L 98.0 82.0 L 101.7 82.0 L 105.4 82.0 L 109.1 82.0 L 112.8 82.0 L 116.4 82.0 L 120.1 82.0 L 123.8 82.0 L 127.4 82.0 L 131.1 82.0 L 134.8 82.0 L 138.5 82.0 L 142.2 82.0 L 145.8 82.0 L 149.5 82.0 L 153.2 82.0 L 156.9 82.0 L 160.5 82.0 L 164.2 82.0 L 167.9 82.0 L 171.6 82.0 L 175.2 82.0 L 178.9 82.0 L 182.6 82.0 L 186.2 82.0 L 189.9 82.1 L 193.6 82.1 L 197.3 82.2 L 200.9 82.4 L 204.6 82.6 L 208.3 82.9 L 212.0 83.3 L 215.7 83.8 L 219.3 84.3 L 223.0 85.0 L 226.7 85.9 L 230.3 86.8 L 234.0 87.8 L 237.7 89.0 L 241.4 90.2 L 245.0 91.6 L 248.7 93.0 L 252.4 94.5 L 256.1 96.1 L 259.8 97.8 L 263.4 99.6 L 267.1 101.4 L 270.8 103.3 L 274.5 105.2 L 278.1 107.2 L 281.8 109.2 L 285.5 111.3 L 289.1 113.4 L 292.8 115.5 L 296.5 117.6 L 300.2 119.8 L 303.9 122.0 L 307.5 124.3 L 311.2 126.5 L 314.9 128.8 L 318.5 131.0 L 322.2 133.3 L 325.9 135.6 L 329.6 137.9 L 333.2 140.3 L 336.9 142.6 L 340.6 144.9 L 344.3 147.3 L 347.9 149.6 L 351.6 152.0 L 355.3 154.3 L 359.0 156.7 L 362.6 159.1 L 366.3 161.4 L 370.0 163.8" fill="none" stroke="var(--svg-red)" stroke-width="2.4"/>
<text x="348" y="167.8076217488542" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="start">L=1</text>
<path d="M 76.0 82.0 L 79.7 82.0 L 83.3 82.0 L 87.0 82.0 L 90.7 82.0 L 94.4 82.0 L 98.0 82.0 L 101.7 82.0 L 105.4 82.0 L 109.1 82.0 L 112.8 82.0 L 116.4 82.0 L 120.1 82.0 L 123.8 82.0 L 127.4 82.0 L 131.1 82.0 L 134.8 82.0 L 138.5 82.0 L 142.2 82.0 L 145.8 82.0 L 149.5 82.0 L 153.2 82.0 L 156.9 82.0 L 160.5 82.0 L 164.2 82.0 L 167.9 82.0 L 171.6 82.0 L 175.2 82.0 L 178.9 82.0 L 182.6 82.0 L 186.2 82.1 L 189.9 82.2 L 193.6 82.3 L 197.3 82.5 L 200.9 82.8 L 204.6 83.2 L 208.3 83.8 L 212.0 84.6 L 215.7 85.5 L 219.3 86.7 L 223.0 88.1 L 226.7 89.7 L 230.3 91.6 L 234.0 93.6 L 237.7 95.9 L 241.4 98.4 L 245.0 101.1 L 248.7 104.0 L 252.4 107.1 L 256.1 110.3 L 259.8 113.7 L 263.4 117.2 L 267.1 120.8 L 270.8 124.6 L 274.5 128.4 L 278.1 132.4 L 281.8 136.4 L 285.5 140.5 L 289.1 144.7 L 292.8 149.0 L 296.5 153.3 L 300.2 157.7 L 303.9 162.1 L 307.5 166.5 L 311.2 171.0 L 314.9 175.5 L 318.5 180.1 L 322.2 184.6 L 325.9 189.2 L 329.6 193.9 L 333.2 198.5 L 336.9 203.2 L 340.6 207.8 L 344.3 212.5 L 347.9 217.2 L 351.6 221.9 L 355.3 226.7 L 359.0 231.4 L 362.6 236.1 L 366.3 240.9 L 370.0 245.6" fill="none" stroke="var(--svg-amber)" stroke-width="2.4"/>
<text x="348" y="241.61524349770838" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="start">L=2</text>
<path d="M 76.0 82.0 L 79.7 82.0 L 83.3 82.0 L 87.0 82.0 L 90.7 82.0 L 94.4 82.0 L 98.0 82.0 L 101.7 82.0 L 105.4 82.0 L 109.1 82.0 L 112.8 82.0 L 116.4 82.0 L 120.1 82.0 L 123.8 82.0 L 127.4 82.0 L 131.1 82.0 L 134.8 82.0 L 138.5 82.0 L 142.2 82.0 L 145.8 82.0 L 149.5 82.0 L 153.2 82.0 L 156.9 82.0 L 160.5 82.0 L 164.2 82.0 L 167.9 82.0 L 171.6 82.0 L 175.2 82.0 L 178.9 82.0 L 182.6 82.1 L 186.2 82.1 L 189.9 82.2 L 193.6 82.4 L 197.3 82.7 L 200.9 83.2 L 204.6 83.8 L 208.3 84.7 L 212.0 85.8 L 215.7 87.3 L 219.3 89.0 L 223.0 91.1 L 226.7 93.6 L 230.3 96.3 L 234.0 99.5 L 237.7 102.9 L 241.4 106.6 L 245.0 110.7 L 248.7 115.0 L 252.4 119.6 L 256.1 124.4 L 259.8 129.5 L 263.4 134.8 L 267.1 140.2 L 270.8 145.8 L 274.5 151.6 L 278.1 157.6 L 281.8 163.6 L 285.5 169.8 L 289.1 176.1 L 292.8 182.5 L 296.5 188.9 L 300.2 195.5 L 303.9 202.1 L 307.5 208.8 L 311.2 215.5 L 314.9 222.3 L 318.5 229.1 L 322.2 236.0 L 325.9 242.9 L 329.6 249.8 L 333.2 256.8 L 336.9 263.8 L 340.6 270.8 L 344.3 277.8 L 347.9 284.8 L 351.6 291.9 L 355.3 299.0 L 359.0 306.1 L 362.6 313.2 L 366.3 320.3 L 370.0 322.0" fill="none" stroke="var(--svg-teal)" stroke-width="2.4"/>
<text x="348" y="314" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="start">L=3</text>
<path d="M 76.0 82.0 L 79.7 82.0 L 83.3 82.0 L 87.0 82.0 L 90.7 82.0 L 94.4 82.0 L 98.0 82.0 L 101.7 82.0 L 105.4 82.0 L 109.1 82.0 L 112.8 82.0 L 116.4 82.0 L 120.1 82.0 L 123.8 82.0 L 127.4 82.0 L 131.1 82.0 L 134.8 82.0 L 138.5 82.0 L 142.2 82.0 L 145.8 82.0 L 149.5 82.0 L 153.2 82.0 L 156.9 82.0 L 160.5 82.0 L 164.2 82.0 L 167.9 82.0 L 171.6 82.0 L 175.2 82.0 L 178.9 82.0 L 182.6 82.1 L 186.2 82.2 L 189.9 82.3 L 193.6 82.6 L 197.3 83.0 L 200.9 83.6 L 204.6 84.4 L 208.3 85.6 L 212.0 87.1 L 215.7 89.1 L 219.3 91.4 L 223.0 94.2 L 226.7 97.4 L 230.3 101.1 L 234.0 105.3 L 237.7 109.9 L 241.4 114.9 L 245.0 120.2 L 248.7 126.0 L 252.4 132.1 L 256.1 138.6 L 259.8 145.3 L 263.4 152.3 L 267.1 159.6 L 270.8 167.1 L 274.5 174.8 L 278.1 182.8 L 281.8 190.8 L 285.5 199.1 L 289.1 207.5 L 292.8 216.0 L 296.5 224.6 L 300.2 233.3 L 303.9 242.1 L 307.5 251.0 L 311.2 260.0 L 314.9 269.0 L 318.5 278.1 L 322.2 287.3 L 325.9 296.5 L 329.6 305.7 L 333.2 315.0 L 336.9 322.0" fill="none" stroke="var(--svg-blue)" stroke-width="2.4"/>
<text x="340.925" y="314" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="start">L=4</text>
<rect x="462" y="82" width="294" height="240" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="609.0" y="74" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">BPSK MRC BER  (Rayleigh)</text>
<line x1="462" y1="322.0" x2="756" y2="322.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="326.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻⁶</text>
<line x1="462" y1="282.0" x2="756" y2="282.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="286.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻⁵</text>
<line x1="462" y1="242.0" x2="756" y2="242.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="246.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻⁴</text>
<line x1="462" y1="202.0" x2="756" y2="202.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="206.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻³</text>
<line x1="462" y1="162.0" x2="756" y2="162.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="166.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻²</text>
<line x1="462" y1="122.0" x2="756" y2="122.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="126.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10⁻¹</text>
<line x1="462" y1="82.0" x2="756" y2="82.0" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="455" y="86.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">1</text>
<line x1="462.0" y1="82" x2="462.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="462.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">0</text>
<line x1="535.5" y1="82" x2="535.5" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="535.5" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">10</text>
<line x1="609.0" y1="82" x2="609.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="609.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">20</text>
<line x1="682.5" y1="82" x2="682.5" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="682.5" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">30</text>
<line x1="756.0" y1="82" x2="756.0" y2="322" stroke="var(--svg-border)" stroke-width="0.8" stroke-dasharray="3,3"/>
<text x="756.0" y="339" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">40</text>
<text x="609.0" y="357" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Average SNR (dB)</text>
<text x="414" y="202.0" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle" transform="rotate(-90 414 202.0)">BER (log scale)</text>
<path d="M 462.0 115.4 L 465.7 116.6 L 469.4 117.9 L 473.0 119.2 L 476.7 120.6 L 480.4 122.0 L 484.1 123.5 L 487.7 125.0 L 491.4 126.5 L 495.1 128.1 L 498.8 129.7 L 502.4 131.4 L 506.1 133.0 L 509.8 134.7 L 513.5 136.5 L 517.1 138.2 L 520.8 140.0 L 524.5 141.8 L 528.1 143.6 L 531.8 145.5 L 535.5 147.3 L 539.2 149.2 L 542.9 151.1 L 546.5 153.0 L 550.2 154.9 L 553.9 156.8 L 557.5 158.7 L 561.2 160.7 L 564.9 162.6 L 568.6 164.5 L 572.2 166.5 L 575.9 168.4 L 579.6 170.4 L 583.3 172.4 L 587.0 174.3 L 590.6 176.3 L 594.3 178.3 L 598.0 180.3 L 601.6 182.2 L 605.3 184.2 L 609.0 186.2 L 612.7 188.2 L 616.4 190.2 L 620.0 192.2 L 623.7 194.2 L 627.4 196.2 L 631.0 198.1 L 634.7 200.1 L 638.4 202.1 L 642.1 204.1 L 645.8 206.1 L 649.4 208.1 L 653.1 210.1 L 656.8 212.1 L 660.5 214.1 L 664.1 216.1 L 667.8 218.1 L 671.5 220.1 L 675.1 222.1 L 678.8 224.1 L 682.5 226.1 L 686.2 228.1 L 689.9 230.1 L 693.5 232.1 L 697.2 234.1 L 700.9 236.1 L 704.5 238.1 L 708.2 240.1 L 711.9 242.1 L 715.6 244.1 L 719.2 246.1 L 722.9 248.1 L 726.6 250.1 L 730.3 252.1 L 734.0 254.1 L 737.6 256.1 L 741.3 258.1 L 745.0 260.1 L 748.6 262.1 L 752.3 264.1 L 756.0 266.1" fill="none" stroke="var(--svg-red)" stroke-width="2.4"/>
<text x="734" y="270.08370247686594" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="start">L=1</text>
<path d="M 462.0 131.4 L 465.7 133.8 L 469.4 136.2 L 473.0 138.8 L 476.7 141.4 L 480.4 144.1 L 484.1 146.9 L 487.7 149.9 L 491.4 152.9 L 495.1 155.9 L 498.8 159.1 L 502.4 162.3 L 506.1 165.6 L 509.8 169.0 L 513.5 172.4 L 517.1 175.8 L 520.8 179.4 L 524.5 182.9 L 528.1 186.5 L 531.8 190.2 L 535.5 193.8 L 539.2 197.6 L 542.9 201.3 L 546.5 205.1 L 550.2 208.9 L 553.9 212.7 L 557.5 216.5 L 561.2 220.3 L 564.9 224.2 L 568.6 228.1 L 572.2 232.0 L 575.9 235.9 L 579.6 239.8 L 583.3 243.7 L 587.0 247.7 L 590.6 251.6 L 594.3 255.5 L 598.0 259.5 L 601.6 263.4 L 605.3 267.4 L 609.0 271.4 L 612.7 275.3 L 616.4 279.3 L 620.0 283.3 L 623.7 287.3 L 627.4 291.2 L 631.0 295.2 L 634.7 299.2 L 638.4 303.2 L 642.1 307.2 L 645.8 311.2 L 649.4 315.2 L 653.1 319.2 L 656.8 322.0" fill="none" stroke="var(--svg-amber)" stroke-width="2.4"/>
<text x="660.775" y="314" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="start">L=2</text>
<path d="M 462.0 146.1 L 465.7 149.5 L 469.4 153.1 L 473.0 156.8 L 476.7 160.7 L 480.4 164.7 L 484.1 168.9 L 487.7 173.2 L 491.4 177.6 L 495.1 182.1 L 498.8 186.8 L 502.4 191.6 L 506.1 196.5 L 509.8 201.5 L 513.5 206.6 L 517.1 211.7 L 520.8 217.0 L 524.5 222.3 L 528.1 227.7 L 531.8 233.1 L 535.5 238.6 L 539.2 244.1 L 542.9 249.7 L 546.5 255.4 L 550.2 261.0 L 553.9 266.7 L 557.5 272.5 L 561.2 278.2 L 564.9 284.0 L 568.6 289.8 L 572.2 295.7 L 575.9 301.5 L 579.6 307.4 L 583.3 313.3 L 587.0 319.1 L 590.6 322.0" fill="none" stroke="var(--svg-teal)" stroke-width="2.4"/>
<text x="594.625" y="314" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="start">L=3</text>
<path d="M 462.0 160.2 L 465.7 164.6 L 469.4 169.3 L 473.0 174.2 L 476.7 179.3 L 480.4 184.6 L 484.1 190.1 L 487.7 195.7 L 491.4 201.6 L 495.1 207.6 L 498.8 213.8 L 502.4 220.1 L 506.1 226.6 L 509.8 233.2 L 513.5 240.0 L 517.1 246.8 L 520.8 253.8 L 524.5 260.8 L 528.1 268.0 L 531.8 275.2 L 535.5 282.5 L 539.2 289.9 L 542.9 297.4 L 546.5 304.8 L 550.2 312.4 L 553.9 320.0 L 557.5 322.0" fill="none" stroke="var(--svg-blue)" stroke-width="2.4"/>
<text x="561.55" y="314" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="start">L=4</text>
<rect x="188" y="366" width="424" height="28" rx="14" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="208" y1="380" x2="228" y2="380" stroke="var(--svg-red)" stroke-width="2.6"/>
<text x="234" y="384" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="start">L=1 (No div.)</text>
<line x1="308" y1="380" x2="328" y2="380" stroke="var(--svg-amber)" stroke-width="2.6"/>
<text x="334" y="384" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="start">L=2</text>
<line x1="408" y1="380" x2="428" y2="380" stroke="var(--svg-teal)" stroke-width="2.6"/>
<text x="434" y="384" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="start">L=3</text>
<line x1="508" y1="380" x2="528" y2="380" stroke="var(--svg-blue)" stroke-width="2.6"/>
<text x="534" y="384" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="start">L=4</text>
</svg>`
};

window.CSD441_DIAGRAMS["combining-sc-egc-mrc"] = {
  title: "Diversity Combining: SC vs. EGC vs. MRC",
  caption: "Selection Combining (SC) picks only the best branch; Equal Gain Combining (EGC) co-phases and sums equally; Maximal Ratio Combining (MRC) weights by hᵢ* to achieve the optimal sum of branch SNRs.",
  svg: String.raw`<svg viewBox="0 0 800 394" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side block diagrams comparing Selection Combining, Equal Gain Combining, and Maximal Ratio Combining" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="combining-sc-egc-mrc-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-text)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="394" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Diversity Combining Techniques: SC vs. EGC vs. MRC</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Comparing hardware complexity, weighting rule, and output SNR performance (Lec 7, Slides 22–26, 39–40)</text>
<rect x="20" y="60" width="240" height="256" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
<rect x="20" y="60" width="240" height="44" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.2"/>
<text x="140.0" y="79" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">1. Selection Combining (SC)</text>
<text x="140.0" y="96" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Pick strongest SNR branch</text>
<text x="42" y="142" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y1</text>
<line x1="56" y1="138" x2="102" y2="138" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="42" y="182" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y2</text>
<line x1="56" y1="178" x2="102" y2="178" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="42" y="222" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y3</text>
<line x1="56" y1="218" x2="102" y2="218" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="146" y="118" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">Switch</text>
<rect x="105" y="124" width="82" height="112" rx="6" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="1.5"/>
<line x1="116" y1="138" x2="176" y2="178" stroke="var(--svg-amber)" stroke-width="2.5"/>
<circle cx="116" cy="138" r="3.5" fill="var(--svg-amber)"/>
<circle cx="116" cy="178" r="3" fill="var(--svg-border)"/>
<circle cx="116" cy="218" r="3" fill="var(--svg-border)"/>
<circle cx="176" cy="178" r="3.5" fill="var(--svg-amber)"/>
<text x="146" y="200" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">max SNRᵢ</text>
<text x="146" y="217" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Discard rest</text>
<line x1="187" y1="178" x2="222" y2="178" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="239" y="182" font-size="12" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">y*</text>
<rect x="34" y="248" width="212" height="56" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="140.0" y="268" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">SNR = maxᵢ SNRᵢ</text>
<text x="140.0" y="286" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">1 RF chain · Cheap  ·  Gain: Lowest</text>
<rect x="280" y="60" width="240" height="256" rx="8" fill="var(--svg-surface)" stroke="var(--svg-teal)" stroke-width="1.5"/>
<rect x="280" y="60" width="240" height="44" rx="8" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.2"/>
<text x="400.0" y="79" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">2. Equal Gain Combining (EGC)</text>
<text x="400.0" y="96" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Co-phase &amp; add (|wᵢ| = 1)</text>
<text x="302" y="142" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y1</text>
<line x1="316" y1="138" x2="362" y2="138" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="302" y="182" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y2</text>
<line x1="316" y1="178" x2="362" y2="178" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="302" y="222" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y3</text>
<line x1="316" y1="218" x2="362" y2="218" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="365" y="125" width="52" height="26" rx="5" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="391" y="142" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">e⁻ʲᵠ1</text>
<line x1="417" y1="138" x2="442" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="365" y="165" width="52" height="26" rx="5" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="391" y="182" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">e⁻ʲᵠ2</text>
<line x1="417" y1="178" x2="442" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="365" y="205" width="52" height="26" rx="5" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="391" y="222" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">e⁻ʲᵠ3</text>
<line x1="417" y1="218" x2="442" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<circle cx="458" cy="178" r="16" fill="var(--svg-bg)" stroke="var(--svg-teal)" stroke-width="1.8"/>
<text x="458" y="183" font-size="14" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Σ</text>
<line x1="474" y1="178" x2="490" y2="178" stroke="var(--svg-teal)" stroke-width="2" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="504" y="182" font-size="12" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">y</text>
<rect x="294" y="248" width="212" height="56" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="400.0" y="268" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Equal weight, co-phased</text>
<text x="400.0" y="286" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Needs phase only  ·  Gain: Medium</text>
<rect x="540" y="60" width="240" height="256" rx="8" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<rect x="540" y="60" width="240" height="44" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.2"/>
<text x="660.0" y="79" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">3. Maximal Ratio Combining (MRC)</text>
<text x="660.0" y="96" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Weight by wᵢ = hᵢ* &amp; add</text>
<text x="562" y="142" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y1</text>
<line x1="576" y1="138" x2="622" y2="138" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="562" y="182" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y2</text>
<line x1="576" y1="178" x2="622" y2="178" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="562" y="222" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">y3</text>
<line x1="576" y1="218" x2="622" y2="218" stroke="var(--svg-text)" stroke-width="1.5" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="625" y="125" width="52" height="26" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="651" y="142" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">h1*</text>
<line x1="677" y1="138" x2="702" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="625" y="165" width="52" height="26" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="651" y="182" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">h2*</text>
<line x1="677" y1="178" x2="702" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<rect x="625" y="205" width="52" height="26" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="651" y="222" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">h3*</text>
<line x1="677" y1="218" x2="702" y2="178" stroke="var(--svg-text)" stroke-width="1.4" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<circle cx="718" cy="178" r="16" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.8"/>
<text x="718" y="183" font-size="14" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Σ</text>
<line x1="734" y1="178" x2="750" y2="178" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#combining-sc-egc-mrc-arr)"/>
<text x="764" y="182" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">y</text>
<rect x="554" y="248" width="212" height="56" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="660.0" y="268" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">SNR_MRC = Σ SNRᵢ</text>
<text x="660.0" y="286" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Needs full CSI (hᵢ)  ·  Gain: Optimal ★</text>
<rect x="20" y="330" width="760" height="48" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="400" y="351" font-size="12.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Output SNR Ranking:      SNR_SC   &lt;   SNR_EGC   ≤   SNR_MRC   =   Σᵢ₌₁ᴺ SNRᵢ</text>
<text x="400" y="369" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Example (Branch 1 = 4 dB, Branch 2 = 11 dB):  SC outputs 11 dB (discards 4 dB),  MRC combines both → 11.8 dB!</text>
</svg>`
};

window.CSD441_DIAGRAMS["four-quadrant-diversity"] = {
  title: "4-Quadrant Diversity Model",
  caption: "Independent fading copies achieved across Time (Δt > T_c), Frequency (Δf > B_c), Space (d ≥ λ/2), and Polarization (orthogonal V/H or ±45° antennas).",
  svg: String.raw`<svg viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-quadrant diagram of time, frequency, spatial, and polarization diversity" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="390" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">The 4-Quadrant Diversity Model</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Send independent copies of the same signal across orthogonal domains so all copies don't fade together (Lec 7, Slide 27)</text>
<rect x="24" y="62" width="366" height="148" rx="8" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<rect x="24" y="62" width="366" height="34" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.2"/>
<text x="40" y="84" font-size="12.5" font-weight="700" fill="var(--svg-blue)" text-anchor="start">1. Time Diversity</text>
<text x="376" y="84" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="end">Δt  >  T_c  (coherence time)</text>
<rect x="42" y="110" width="132" height="82" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="54" y1="172" x2="162" y2="172" stroke="var(--svg-muted)" stroke-width="1.3"/>
<rect x="58" y="134" width="24" height="32" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="70" y="154" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">S</text>
<text x="70" y="185" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">t₁</text>
<rect x="96" y="134" width="24" height="32" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="108" y="154" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">S</text>
<text x="108" y="185" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">t₂</text>
<rect x="134" y="134" width="24" height="32" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="146" y="154" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">S</text>
<text x="146" y="185" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">t₃</text>
<line x1="82" y1="126" x2="96" y2="126" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="108" y="128" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Δt &gt; T_c</text>
<text x="190" y="134" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="start">Repeat / interleave over time</text>
<text x="190" y="160" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">Examples:</text>
<text x="190" y="178" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="start">Interleaving · ARQ · Coding</text>
<rect x="410" y="62" width="366" height="148" rx="8" fill="var(--svg-surface)" stroke="var(--svg-teal)" stroke-width="1.5"/>
<rect x="410" y="62" width="366" height="34" rx="8" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.2"/>
<text x="426" y="84" font-size="12.5" font-weight="700" fill="var(--svg-teal)" text-anchor="start">2. Frequency Diversity</text>
<text x="762" y="84" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="end">Δf  >  B_c  (coherence BW)</text>
<rect x="428" y="110" width="132" height="82" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="440" y1="172" x2="548" y2="172" stroke="var(--svg-muted)" stroke-width="1.3"/>
<rect x="446" y="134" width="24" height="38" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.4" stroke-dasharray="3,2"/>
<text x="458" y="156" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">f₁</text>
<rect x="516" y="130" width="24" height="42" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
<text x="528" y="154" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">f₂</text>
<line x1="472" y1="148" x2="514" y2="148" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="493" y="142" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Δf &gt; B_c</text>
<text x="494" y="186" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Deep fade on f₁ only</text>
<text x="576" y="134" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="start">Repeat on far-apart freqs</text>
<text x="576" y="160" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">Examples:</text>
<text x="576" y="178" font-size="11" font-weight="600" fill="var(--svg-teal)" text-anchor="start">FHSS · DSSS · OFDM</text>
<rect x="24" y="224" width="366" height="148" rx="8" fill="var(--svg-surface)" stroke="var(--svg-purple)" stroke-width="1.5"/>
<rect x="24" y="224" width="366" height="34" rx="8" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.2"/>
<text x="40" y="246" font-size="12.5" font-weight="700" fill="var(--svg-purple)" text-anchor="start">3. Spatial (Antenna) Diversity</text>
<text x="376" y="246" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="end">d  ≥  λ/2  (≈7.5 cm @ 2 GHz)</text>
<rect x="42" y="272" width="132" height="82" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="78" y1="290" x2="78" y2="330" stroke="var(--svg-purple)" stroke-width="3"/>
<circle cx="78" cy="290" r="4.5" fill="var(--svg-purple)"/>
<line x1="138" y1="290" x2="138" y2="330" stroke="var(--svg-purple)" stroke-width="3"/>
<circle cx="138" cy="290" r="4.5" fill="var(--svg-purple)"/>
<line x1="78" y1="310" x2="138" y2="310" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
<text x="108" y="304" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">d ≥ λ/2</text>
<text x="108" y="346" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ant 1      Ant 2</text>
<text x="190" y="296" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="start">Spaced Tx / Rx antennas</text>
<text x="190" y="322" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">Examples:</text>
<text x="190" y="340" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="start">SIMO · MIMO · Alamouti</text>
<rect x="410" y="224" width="366" height="148" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
<rect x="410" y="224" width="366" height="34" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.2"/>
<text x="426" y="246" font-size="12.5" font-weight="700" fill="var(--svg-amber)" text-anchor="start">4. Polarization Diversity</text>
<text x="762" y="246" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="end">Orthogonal E-fields (0° / 90°)</text>
<rect x="428" y="272" width="132" height="82" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<line x1="494" y1="288" x2="494" y2="340" stroke="var(--svg-amber)" stroke-width="3"/>
<line x1="468" y1="314" x2="520" y2="314" stroke="var(--svg-teal)" stroke-width="3"/>
<text x="494" y="284" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">V</text>
<text x="528" y="318" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">H</text>
<text x="494" y="348" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">90° orthogonal</text>
<text x="576" y="296" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="start">Cross-polarized ±45° / V-H</text>
<text x="576" y="322" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="start">Examples:</text>
<text x="576" y="340" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="start">Dual-pol BS panels</text>
</svg>`
};

window.CSD441_DIAGRAMS["block-interleaving-4x4"] = {
  title: "4×4 Block Interleaver & Burst-Error Dispersion",
  caption: "Writing 4 coded blocks by rows and transmitting by columns turns a 4-symbol burst error on the air ([A3, B3, C3, D3]) into just 1 error per block upon de-interleaving — completely recoverable by a 1-error-correcting code.",
  svg: String.raw`<svg viewBox="0 0 800 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4x4 block interleaving diagram showing row write, column read, burst error dispersion, and recovery at receiver" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="block-interleaving-4x4-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="block-interleaving-4x4-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="384" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">4×4 Block Interleaver: Write by Rows, Transmit by Columns</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Converts a 4-symbol burst fade into 1 isolated error per block — inside a 1-error-correcting code's limit (Lec 7, Slides 32–34)</text>
<text x="122" y="76" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">1. Buffer (Write Rows →)</text>
<text x="122" y="92" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Code fixes 1 error / block</text>
<rect x="34" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="55.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A1</text>
<rect x="78" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="99.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A2</text>
<rect x="122" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="143.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A3</text>
<rect x="166" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="187.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A4</text>
<rect x="34" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="55.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B1</text>
<rect x="78" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="99.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B2</text>
<rect x="122" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="143.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B3</text>
<rect x="166" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="187.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B4</text>
<rect x="34" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="55.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C1</text>
<rect x="78" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="99.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C2</text>
<rect x="122" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="143.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C3</text>
<rect x="166" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="187.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C4</text>
<rect x="34" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="55.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D1</text>
<rect x="78" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="99.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D2</text>
<rect x="122" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="143.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D3</text>
<rect x="166" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="187.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D4</text>
<line x1="216" y1="168" x2="256" y2="168" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#block-interleaving-4x4-arr)"/>
<text x="236" y="158" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Read</text>
<text x="236" y="184" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Cols ↓</text>
<rect x="262" y="72" width="276" height="192" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.3"/>
<text x="400" y="94" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">2. On-the-Air Transmission (Columns)</text>
<text x="400" y="112" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">4-symbol fade burst wipes out [A3 B3 C3 D3]</text>
<rect x="278" y="128" width="56" height="23" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="306" y="143" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A1</text>
<rect x="278" y="156" width="56" height="23" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="306" y="171" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B1</text>
<rect x="278" y="184" width="56" height="23" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="306" y="199" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C1</text>
<rect x="278" y="212" width="56" height="23" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="306" y="227" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D1</text>
<rect x="340" y="128" width="56" height="23" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="368" y="143" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A2</text>
<rect x="340" y="156" width="56" height="23" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="368" y="171" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B2</text>
<rect x="340" y="184" width="56" height="23" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="368" y="199" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C2</text>
<rect x="340" y="212" width="56" height="23" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="368" y="227" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D2</text>
<rect x="399" y="122" width="62" height="122" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2" stroke-dasharray="4,3"/>
<text x="430" y="258" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">BURST!</text>
<rect x="402" y="128" width="56" height="23" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="430" y="143" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">A3</text>
<rect x="402" y="156" width="56" height="23" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="430" y="171" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">B3</text>
<rect x="402" y="184" width="56" height="23" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="430" y="199" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">C3</text>
<rect x="402" y="212" width="56" height="23" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.3"/>
<text x="430" y="227" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">D3</text>
<rect x="464" y="128" width="56" height="23" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="492" y="143" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A4</text>
<rect x="464" y="156" width="56" height="23" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="492" y="171" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B4</text>
<rect x="464" y="184" width="56" height="23" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="492" y="199" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C4</text>
<rect x="464" y="212" width="56" height="23" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="492" y="227" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D4</text>
<line x1="542" y1="168" x2="582" y2="168" stroke="var(--svg-green)" stroke-width="2" marker-end="url(#block-interleaving-4x4-arr-g)"/>
<text x="562" y="158" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Fill</text>
<text x="562" y="184" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Cols ↓</text>
<text x="676" y="76" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">3. De-interleave (Read Rows)</text>
<text x="676" y="92" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">1 error per block ✓</text>
<rect x="588" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="609.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A1</text>
<rect x="632" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="653.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A2</text>
<rect x="676" y="96" width="42" height="34" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
<text x="697.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">A3✗</text>
<rect x="720" y="96" width="42" height="34" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="741.0" y="118" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A4</text>
<rect x="588" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="609.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B1</text>
<rect x="632" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="653.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B2</text>
<rect x="676" y="132" width="42" height="34" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
<text x="697.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">B3✗</text>
<rect x="720" y="132" width="42" height="34" rx="4" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.3"/>
<text x="741.0" y="154" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">B4</text>
<rect x="588" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="609.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C1</text>
<rect x="632" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="653.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C2</text>
<rect x="676" y="168" width="42" height="34" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
<text x="697.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">C3✗</text>
<rect x="720" y="168" width="42" height="34" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.3"/>
<text x="741.0" y="190" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C4</text>
<rect x="588" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="609.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D1</text>
<rect x="632" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="653.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D2</text>
<rect x="676" y="204" width="42" height="34" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
<text x="697.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-red)" text-anchor="middle">D3✗</text>
<rect x="720" y="204" width="42" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
<text x="741.0" y="226" font-size="11.5" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">D4</text>
<rect x="34" y="286" width="356" height="78" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.4"/>
<text x="212" y="308" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">✓ WITH 4×4 Interleaving</text>
<text x="212" y="329" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">A: 1 err ✓  |  B: 1 err ✓  |  C: 1 err ✓  |  D: 1 err ✓</text>
<text x="212" y="349" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">All 4 blocks recovered perfectly!</text>
<rect x="410" y="286" width="356" height="78" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="588" y="308" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="middle">✗ WITHOUT Interleaving</text>
<text x="588" y="329" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">[A1 A2 A3 A4] hit together → 4 errors in Block A!</text>
<text x="588" y="349" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">Exceeds 1-error limit → Block A completely lost!</text>
</svg>`
};

window.CSD441_DIAGRAMS["simo-mrc-architecture"] = {
  title: "SIMO 1×2 MRC Receiver (Worked Numerical Example)",
  caption: "Exact MRC walkthrough from Lec 7 Slides 46–49 with h₁ = 0.8 + 0.6j and h₂ = 0.3 − 0.4j. Conjugating removes channel phases and aligns both signals coherently so branch SNRs add: 10 + 2.5 = 12.5 (10.97 dB).",
  svg: String.raw`<svg viewBox="0 0 800 398" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SIMO 1x2 MRC receiver block diagram with h1=0.8+0.6j, h2=0.3-0.4j, conjugate weights, and linear SNR bar chart showing 12.5 or 10.97 dB" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="simo-mrc-architecture-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="simo-mrc-architecture-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="398" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">SIMO 1×2 Maximal Ratio Combining (MRC) — Worked Example</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Exact values from Lec 7, Slides 46–49: x = 1, P = 1, N₀ = 0.1  ⇒  SNR_MRC = 12.5 (10.97 dB)</text>
<rect x="22" y="134" width="72" height="92" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
<text x="58" y="168" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Tx</text>
<text x="58" y="188" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">x = 1</text>
<text x="58" y="208" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">P = 1</text>
<path d="M 94 162 L 154 114" fill="none" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<path d="M 94 198 L 154 246" fill="none" stroke="var(--svg-teal)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<rect x="150" y="68" width="198" height="92" rx="7" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="249" y="86" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Rx Antenna 1  (Stronger)</text>
<text x="249" y="105" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">h₁ = 0.8 + 0.6j  (|h₁|²=1.00)</text>
<text x="249" y="123" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">n₁ = 0.1 + 0.05j</text>
<text x="249" y="143" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y₁ = 0.9 + 0.65j</text>
<rect x="150" y="200" width="198" height="92" rx="7" fill="var(--svg-surface)" stroke="var(--svg-teal)" stroke-width="1.5"/>
<text x="249" y="218" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Rx Antenna 2  (Weaker)</text>
<text x="249" y="237" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">h₂ = 0.3 − 0.4j  (|h₂|²=0.25)</text>
<text x="249" y="255" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">n₂ = −0.02 + 0.03j</text>
<text x="249" y="275" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y₂ = 0.28 − 0.37j</text>
<line x1="348" y1="114" x2="370" y2="114" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<line x1="348" y1="246" x2="370" y2="246" stroke="var(--svg-teal)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<rect x="372" y="78" width="138" height="72" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<text x="441" y="98" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">w₁ = h₁*</text>
<text x="441" y="116" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">0.8 − 0.6j</text>
<text x="441" y="136" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">w₁y₁=1.11−0.02j</text>
<rect x="372" y="210" width="138" height="72" rx="7" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="441" y="230" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">w₂ = h₂*</text>
<text x="441" y="248" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">0.3 + 0.4j</text>
<text x="441" y="268" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">w₂y₂=0.232+0.001j</text>
<path d="M 510 114 L 548 164" fill="none" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<path d="M 510 246 L 548 196" fill="none" stroke="var(--svg-teal)" stroke-width="2" marker-end="url(#simo-mrc-architecture-arr)"/>
<circle cx="562" cy="180" r="20" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
<text x="562" y="186" font-size="16" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Σ</text>
<line x1="562" y1="200" x2="562" y2="306" stroke="var(--svg-green)" stroke-width="1.8" stroke-dasharray="4,3"/>
<rect x="22" y="306" width="560" height="74" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-green)" stroke-width="1.4"/>
<text x="302" y="326" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Combined Sum:  z = w₁y₁ + w₂y₂ = 1.342 − 0.019j   (Signal = 1.25x, Noise = 0.092−0.019j)</text>
<text x="302" y="347" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Normalize by G = |h₁|² + |h₂|² = 1 + 0.25 = 1.25  ⇒  x̂ = z/G = 1.074 − 0.015j ≈ 1</text>
<text x="302" y="367" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">SNR_MRC = 10 + 2.5 = 12.5 = 10.97 dB  (+0.97 dB / +25% vs. Br. 1)</text>
<rect x="600" y="68" width="178" height="312" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="689" y="92" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Linear SNR Chart</text>
<text x="689" y="108" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">(N₀ = 0.1, P = 1)</text>
<line x1="628" y1="316" x2="762" y2="316" stroke="var(--svg-muted)" stroke-width="1.3"/>
<line x1="628" y1="316" x2="628" y2="132" stroke="var(--svg-muted)" stroke-width="1.3"/>
<text x="622" y="320.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">0</text>
<line x1="628" y1="257.3" x2="762" y2="257.3" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="3,3"/>
<text x="622" y="261.3333333333333" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">5</text>
<line x1="628" y1="198.7" x2="762" y2="198.7" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="3,3"/>
<text x="622" y="202.66666666666669" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">10</text>
<line x1="628" y1="140.0" x2="762" y2="140.0" stroke="var(--svg-border)" stroke-width="0.7" stroke-dasharray="3,3"/>
<text x="622" y="144.0" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">15</text>
<rect x="638" y="198.7" width="34" height="117.3" rx="4" fill="var(--svg-blue)" opacity="0.88"/>
<text x="655.0" y="192.66666666666669" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">10</text>
<text x="655.0" y="336" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Br. 1</text>
<rect x="680" y="286.7" width="34" height="29.3" rx="4" fill="var(--svg-teal)" opacity="0.88"/>
<text x="697.0" y="280.6666666666667" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">2.5</text>
<text x="697.0" y="336" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Br. 2</text>
<rect x="722" y="169.3" width="34" height="146.7" rx="4" fill="var(--svg-green)" opacity="0.88"/>
<text x="739.0" y="163.33333333333331" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">12.5</text>
<text x="739.0" y="336" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">MRC</text>
<text x="689" y="362" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">10.97 dB total!</text>
</svg>`
};

window.CSD441_DIAGRAMS["mimo-spatial-multiplexing"] = {
  title: "N×L MIMO Channel Model & Spatial Multiplexing",
  caption: "Matrix channel y = Hx + n connecting N transmit antennas to L receive antennas. With low spatial correlation (d ≥ λ/2) and rich scattering, Spatial Multiplexing multiplies data rate up to min(N, L)·R.",
  svg: String.raw`<svg viewBox="0 0 800 386" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NxL MIMO fully connected channel model showing y = Hx + n and spatial multiplexing rate scaling" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="mimo-spatial-multiplexing-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="mimo-spatial-multiplexing-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker><marker id="mimo-spatial-multiplexing-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="386" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">N×L MIMO Channel Model &amp; Spatial Multiplexing (SM)</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Independent data streams share the same time &amp; frequency — rate scales up to min(N, L)·R (Lec 8, Slides 9–14)</text>
<rect x="24" y="78" width="126" height="224" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="87" y="98" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">TX (N Ant.)</text>
<text x="87" y="224" font-size="18" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">⋮</text>
<rect x="454" y="78" width="126" height="224" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="517" y="98" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">RX (L Ant.)</text>
<text x="517" y="224" font-size="18" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">⋮</text>
<rect x="44" y="97" width="46" height="26" rx="5" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="67" y="114" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">x₁</text>
<line x1="90" y1="110" x2="156" y2="110" stroke="var(--svg-blue)" stroke-width="2"/>
<circle cx="156" cy="110" r="5.5" fill="var(--svg-blue)"/>
<rect x="44" y="165" width="46" height="26" rx="5" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="67" y="182" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">x₂</text>
<line x1="90" y1="178" x2="156" y2="178" stroke="var(--svg-blue)" stroke-width="2"/>
<circle cx="156" cy="178" r="5.5" fill="var(--svg-blue)"/>
<rect x="44" y="253" width="46" height="26" rx="5" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="67" y="270" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">xₙ</text>
<line x1="90" y1="266" x2="156" y2="266" stroke="var(--svg-blue)" stroke-width="2"/>
<circle cx="156" cy="266" r="5.5" fill="var(--svg-blue)"/>
<circle cx="448" cy="110" r="5.5" fill="var(--svg-blue)"/>
<line x1="448" y1="110" x2="492" y2="110" stroke="var(--svg-blue)" stroke-width="2"/>
<circle cx="508" cy="110" r="14" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.6"/>
<text x="508" y="115" font-size="14" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">+</text>
<text x="550" y="114" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">y₁</text>
<text x="508" y="90" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">+n₁</text>
<circle cx="448" cy="178" r="5.5" fill="var(--svg-red)"/>
<line x1="448" y1="178" x2="492" y2="178" stroke="var(--svg-red)" stroke-width="2"/>
<circle cx="508" cy="178" r="14" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="1.6"/>
<text x="508" y="183" font-size="14" font-weight="700" fill="var(--svg-red)" text-anchor="middle">+</text>
<text x="550" y="182" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="middle">y₂</text>
<text x="508" y="158" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">+n₂</text>
<circle cx="448" cy="266" r="5.5" fill="var(--svg-green)"/>
<line x1="448" y1="266" x2="492" y2="266" stroke="var(--svg-green)" stroke-width="2"/>
<circle cx="508" cy="266" r="14" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="1.6"/>
<text x="508" y="271" font-size="14" font-weight="700" fill="var(--svg-green)" text-anchor="middle">+</text>
<text x="550" y="270" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">yₗ</text>
<text x="508" y="246" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">+nₗ</text>
<line x1="162" y1="110" x2="440" y2="110" stroke="var(--svg-blue)" stroke-width="2.0" opacity="0.95" marker-end="url(#mimo-spatial-multiplexing-arr-b)"/>
<line x1="162" y1="178" x2="440" y2="110" stroke="var(--svg-blue)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-b)"/>
<line x1="162" y1="266" x2="440" y2="110" stroke="var(--svg-blue)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-b)"/>
<line x1="162" y1="110" x2="440" y2="178" stroke="var(--svg-red)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-r)"/>
<line x1="162" y1="178" x2="440" y2="178" stroke="var(--svg-red)" stroke-width="2.0" opacity="0.95" marker-end="url(#mimo-spatial-multiplexing-arr-r)"/>
<line x1="162" y1="266" x2="440" y2="178" stroke="var(--svg-red)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-r)"/>
<line x1="162" y1="110" x2="440" y2="266" stroke="var(--svg-green)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-g)"/>
<line x1="162" y1="178" x2="440" y2="266" stroke="var(--svg-green)" stroke-width="1.2" opacity="0.55" stroke-dasharray="4,3" marker-end="url(#mimo-spatial-multiplexing-arr-g)"/>
<line x1="162" y1="266" x2="440" y2="266" stroke="var(--svg-green)" stroke-width="2.0" opacity="0.95" marker-end="url(#mimo-spatial-multiplexing-arr-g)"/>
<text x="302" y="102" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">h₁,₁</text>
<text x="302" y="170" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">h₂,₂</text>
<text x="302" y="282" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">hₗ,ₙ</text>
<text x="244" y="152" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">h₂,₁</text>
<text x="362" y="152" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">h₁,₂</text>
<rect x="600" y="78" width="178" height="224" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="689" y="100" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Matrix Form</text>
<rect x="614" y="110" width="150" height="38" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.2"/>
<text x="689" y="134" font-size="14" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y = H·x + n</text>
<text x="689" y="166" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y ∈ ℂᴸ×¹,  x ∈ ℂᴺ×¹</text>
<text x="689" y="184" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">H ∈ ℂᴸ×ᴺ  (RX-first)</text>
<line x1="614" y1="198" x2="764" y2="198" stroke="var(--svg-border)"/>
<text x="689" y="218" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Spatial Multiplexing</text>
<text x="689" y="238" font-size="11.5" font-weight="400" fill="var(--svg-text)" text-anchor="middle">1×1 → R</text>
<text x="689" y="256" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">2×2 → 2R</text>
<text x="689" y="274" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">N×L → min(N,L)·R</text>
<text x="689" y="292" font-size="11" font-weight="600" fill="var(--svg-amber)" text-anchor="middle">Spacing d ≥ λ/2</text>
<rect x="24" y="318" width="754" height="48" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="400" y="339" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">yₖ = Σ (m = 1 to N) hₖ,ₘ · xₘ + nₖ    |    Requires rich multipath + low antenna correlation (d ≥ λ/2)</text>
<text x="400" y="356" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Rank limit: max streams = rank(H) ≤ min(N, L). Closely spaced antennas correlate H and cut gain.</text>
</svg>`
};

window.CSD441_DIAGRAMS["alamouti-2x1-stc"] = {
  title: "Alamouti 2×1 Space-Time Block Code (STBC)",
  caption: "Alamouti sends [x₁, x₂] in slot t₁ and [−x₂*, x₁*] in slot t₂. Linear conjugate combining cancels all cross-symbol interference and delivers full 2-branch transmit diversity with zero Tx CSI.",
  svg: String.raw`<svg viewBox="0 0 800 388" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alamouti 2x1 space-time block coding diagram with encoding matrix, 2x1 channel, and conjugate combiner" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="alamouti-2x1-stc-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="alamouti-2x1-stc-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="388" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Alamouti 2×1 Space-Time Block Coding (STBC)</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Full rate (2 symbols in 2 slots) + full 2-branch transmit diversity without Tx CSI! (Lec 8, Slides 19–28)</text>
<rect x="22" y="62" width="224" height="152" rx="8" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="134" y="84" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">1. Space-Time Tx Matrix</text>
<text x="126" y="110" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Tx Ant 1</text>
<text x="196" y="110" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">Tx Ant 2</text>
<text x="56" y="140" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Slot t₁</text>
<text x="56" y="180" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Slot t₂</text>
<rect x="94" y="120" width="64" height="34" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
<text x="126" y="141" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">x₁</text>
<rect x="164" y="120" width="64" height="34" rx="5" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.4"/>
<text x="196" y="141" font-size="13" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">x₂</text>
<rect x="94" y="160" width="64" height="34" rx="5" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.4"/>
<text x="126" y="181" font-size="13" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">−x₂*</text>
<rect x="164" y="160" width="64" height="34" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
<text x="196" y="181" font-size="13" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">x₁*</text>
<line x1="246" y1="138" x2="274" y2="138" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#alamouti-2x1-stc-arr)"/>
<rect x="278" y="62" width="240" height="152" rx="8" fill="var(--svg-surface)" stroke="var(--svg-teal)" stroke-width="1.5"/>
<text x="398" y="84" font-size="12" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">2. Constant Channel (t₁, t₂)</text>
<circle cx="316" cy="116" r="10" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="316" y="120" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">T1</text>
<circle cx="316" cy="156" r="10" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="1.5"/>
<text x="316" y="160" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">T2</text>
<circle cx="468" cy="136" r="13" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
<text x="468" y="140" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Rx</text>
<line x1="327" y1="117" x2="453" y2="133" stroke="var(--svg-blue)" stroke-width="1.8" marker-end="url(#alamouti-2x1-stc-arr)"/>
<line x1="327" y1="155" x2="453" y2="139" stroke="var(--svg-teal)" stroke-width="1.8" marker-end="url(#alamouti-2x1-stc-arr)"/>
<text x="390" y="114" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">h₁</text>
<text x="390" y="162" font-size="11.5" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">h₂</text>
<text x="398" y="184" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y₁ = h₁x₁ + h₂x₂ + n₁</text>
<text x="398" y="202" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">y₂ = −h₁x₂* + h₂x₁* + n₂</text>
<line x1="518" y1="138" x2="546" y2="138" stroke="var(--svg-green)" stroke-width="2" marker-end="url(#alamouti-2x1-stc-arr-g)"/>
<rect x="550" y="62" width="228" height="152" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="664" y="84" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">3. Conjugate Combiner</text>
<rect x="562" y="98" width="204" height="46" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.1"/>
<text x="664" y="116" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">x̃₁ = h₁*y₁ + h₂y₂*</text>
<text x="664" y="134" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">= (|h₁|² + |h₂|²)·x₁ + ñ₁</text>
<rect x="562" y="154" width="204" height="46" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.1"/>
<text x="664" y="172" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">x̃₂ = h₂*y₁ − h₁y₂*</text>
<text x="664" y="190" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle">= (|h₁|² + |h₂|²)·x₂ + ñ₂</text>
<rect x="22" y="234" width="756" height="138" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="400" y="256" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Why Cross-Terms Cancel Perfectly (Orthogonality Proof)</text>
<text x="400" y="280" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">h₁*y₁ + h₂y₂*  =  |h₁|²x₁  +  h₁*h₂x₂  −  h₁*h₂x₂  +  |h₂|²x₁  =  (|h₁|² + |h₂|²)·x₁</text>
<text x="400" y="300" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">↑ cross-terms CANCEL identically to 0! ↑</text>
<rect x="122" y="314" width="556" height="44" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
<text x="400" y="333" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Normalize:  x̂ = x̃ / G   where   G = |h₁|² + |h₂|²</text>
<text x="400" y="350" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ex (Lec 8 #1): x₁=+1, x₂=−1, h₁=1, h₂=0.5, no noise → G = 1.25 → x̂₁=+1, x̂₂=−1 exact!</text>
</svg>`
};

window.CSD441_DIAGRAMS["beamforming-array"] = {
  title: "Phased-Array Beamforming & Spatial Nulling",
  caption: "Complex weights wᵢ align wavefronts in phase toward the target user (array gain = N, +3 dB per doubling) while creating destructive nulls (Δd = λ/2) in unwanted directions. Accurate CSI is mandatory.",
  svg: String.raw`<svg viewBox="0 0 800 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beamforming phased antenna array steering a main lobe toward a user with constructive and destructive interference panels" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="beamforming-array-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker><marker id="beamforming-array-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="384" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Antenna Array Beamforming: Constructive Steering vs. Nulling</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Adjusting complex weights wᵢ = |wᵢ|eʲᵠᵢ aligns waves in phase toward the user and cancels other directions (Lec 8, Slides 32–37)</text>
<rect x="22" y="60" width="412" height="308" rx="8" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="228" y="82" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">4-Element Phased Array  (Steering Angle θ)</text>
<g transform="translate(132 214) rotate(-22)"><ellipse cx="122" cy="0" rx="122" ry="38" fill="var(--svg-blue-soft)" fill-opacity="0.72" stroke="var(--svg-blue)" stroke-width="2.2"/><ellipse cx="64" cy="-56" rx="44" ry="13" fill="var(--svg-red-soft)" fill-opacity="0.45" stroke="var(--svg-red)" stroke-width="1.3" stroke-dasharray="4,3"/><ellipse cx="64" cy="56" rx="44" ry="13" fill="var(--svg-red-soft)" fill-opacity="0.45" stroke="var(--svg-red)" stroke-width="1.3" stroke-dasharray="4,3"/></g>
<line x1="132" y1="214" x2="366" y2="120" stroke="var(--svg-blue)" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#beamforming-array-arr-b)"/>
<line x1="132" y1="214" x2="300" y2="214" stroke="var(--svg-muted)" stroke-width="1.2" stroke-dasharray="3,3"/>
<path d="M 192 214 A 60 60 0 0 0 187.6 191.5" fill="none" stroke="var(--svg-amber)" stroke-width="1.8"/>
<text x="206" y="206" font-size="13" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">θ</text>
<circle cx="378" cy="115" r="10" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
<text x="378" y="100" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Target User</text>
<text x="274" y="186" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Main Beam</text>
<text x="280" y="201" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">(waves in phase)</text>
<text x="256" y="276" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Null / Side Lobe</text>
<text x="256" y="291" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">(Δd = λ/2 → cancel)</text>
<line x1="114" y1="136" x2="114" y2="292" stroke="var(--svg-text)" stroke-width="1.4" stroke-dasharray="3,2"/>
<rect x="44" y="142" width="48" height="24" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="68" y="158" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">w1</text>
<line x1="92" y1="154" x2="128" y2="154" stroke="var(--svg-text)" stroke-width="1.6"/>
<circle cx="130" cy="154" r="5.5" fill="var(--svg-blue)"/>
<rect x="44" y="182" width="48" height="24" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="68" y="198" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">w2</text>
<line x1="92" y1="194" x2="128" y2="194" stroke="var(--svg-text)" stroke-width="1.6"/>
<circle cx="130" cy="194" r="5.5" fill="var(--svg-blue)"/>
<rect x="44" y="222" width="48" height="24" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="68" y="238" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">w3</text>
<line x1="92" y1="234" x2="128" y2="234" stroke="var(--svg-text)" stroke-width="1.6"/>
<circle cx="130" cy="234" r="5.5" fill="var(--svg-blue)"/>
<rect x="44" y="262" width="48" height="24" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.3"/>
<text x="68" y="278" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">w4</text>
<line x1="92" y1="274" x2="128" y2="274" stroke="var(--svg-text)" stroke-width="1.6"/>
<circle cx="130" cy="274" r="5.5" fill="var(--svg-blue)"/>
<text x="228" y="344" font-size="11.5" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Array Gain = N  (+3 dB per doubling of antennas)</text>
<rect x="452" y="60" width="326" height="174" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="615" y="82" font-size="12" font-weight="700" fill="var(--svg-text)" text-anchor="middle">2-Element Interference Check</text>
<line x1="468" y1="134" x2="758" y2="134" stroke="var(--svg-border)" stroke-width="1"/>
<path d="M 468.0 134.0 L 473.8 130.0 L 479.6 126.3 L 485.4 123.0 L 491.2 120.5 L 497.0 118.8 L 502.8 118.0 L 508.6 118.3 L 514.4 119.5 L 520.2 121.7 L 526.0 124.6 L 531.8 128.1 L 537.6 132.0 L 543.4 136.0 L 549.2 139.9 L 555.0 143.4 L 560.8 146.3 L 566.6 148.5 L 572.4 149.7 L 578.2 150.0 L 584.0 149.2 L 589.8 147.5 L 595.6 145.0 L 601.4 141.7 L 607.2 138.0 L 613.0 134.0 L 618.8 130.0 L 624.6 126.3 L 630.4 123.0 L 636.2 120.5 L 642.0 118.8 L 647.8 118.0 L 653.6 118.3 L 659.4 119.5 L 665.2 121.7 L 671.0 124.6 L 676.8 128.1 L 682.6 132.0 L 688.4 136.0 L 694.2 139.9 L 700.0 143.4 L 705.8 146.3 L 711.6 148.5 L 717.4 149.7 L 723.2 150.0 L 729.0 149.2 L 734.8 147.5 L 740.6 145.0 L 746.4 141.7 L 752.2 138.0 L 758.0 134.0" fill="none" stroke="var(--svg-green)" stroke-width="2.4"/>
<path d="M 468.0 198.0 L 473.8 195.5 L 479.6 193.2 L 485.4 191.2 L 491.2 189.6 L 497.0 188.5 L 502.8 188.0 L 508.6 188.2 L 514.4 189.0 L 520.2 190.3 L 526.0 192.1 L 531.8 194.3 L 537.6 196.7 L 543.4 199.3 L 549.2 201.7 L 555.0 203.9 L 560.8 205.7 L 566.6 207.0 L 572.4 207.8 L 578.2 208.0 L 584.0 207.5 L 589.8 206.4 L 595.6 204.8 L 601.4 202.8 L 607.2 200.5 L 613.0 198.0 L 618.8 195.5 L 624.6 193.2 L 630.4 191.2 L 636.2 189.6 L 642.0 188.5 L 647.8 188.0 L 653.6 188.2 L 659.4 189.0 L 665.2 190.3 L 671.0 192.1 L 676.8 194.3 L 682.6 196.7 L 688.4 199.3 L 694.2 201.7 L 700.0 203.9 L 705.8 205.7 L 711.6 207.0 L 717.4 207.8 L 723.2 208.0 L 729.0 207.5 L 734.8 206.4 L 740.6 204.8 L 746.4 202.8 L 752.2 200.5 L 758.0 198.0" fill="none" stroke="var(--svg-blue)" stroke-width="1.2" opacity="0.6"/>
<path d="M 468.0 198.0 L 473.8 200.5 L 479.6 202.8 L 485.4 204.8 L 491.2 206.4 L 497.0 207.5 L 502.8 208.0 L 508.6 207.8 L 514.4 207.0 L 520.2 205.7 L 526.0 203.9 L 531.8 201.7 L 537.6 199.3 L 543.4 196.7 L 549.2 194.3 L 555.0 192.1 L 560.8 190.3 L 566.6 189.0 L 572.4 188.2 L 578.2 188.0 L 584.0 188.5 L 589.8 189.6 L 595.6 191.2 L 601.4 193.2 L 607.2 195.5 L 613.0 198.0 L 618.8 200.5 L 624.6 202.8 L 630.4 204.8 L 636.2 206.4 L 642.0 207.5 L 647.8 208.0 L 653.6 207.8 L 659.4 207.0 L 665.2 205.7 L 671.0 203.9 L 676.8 201.7 L 682.6 199.3 L 688.4 196.7 L 694.2 194.3 L 700.0 192.1 L 705.8 190.3 L 711.6 189.0 L 717.4 188.2 L 723.2 188.0 L 729.0 188.5 L 734.8 189.6 L 740.6 191.2 L 746.4 193.2 L 752.2 195.5 L 758.0 198.0" fill="none" stroke="var(--svg-purple)" stroke-width="1.2" stroke-dasharray="3,2" opacity="0.6"/>
<line x1="468" y1="198" x2="758" y2="198" stroke="var(--svg-red)" stroke-width="2.8"/>
<text x="615" y="222" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Complete cancellation creates a spatial null</text>
<rect x="452" y="248" width="326" height="120" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="615" y="269" font-size="11.5" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Array Gain Example (N = 2, Total P = 1)</text>
<text x="615" y="290" font-size="11" font-weight="400" fill="var(--svg-text)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Each ant: P = 1/2  →  amp = 1/√2</text>
<text x="615" y="309" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle" font-family="var(--font-mono, ui-monospace, monospace)">Sum = 1/√2 + 1/√2 = √2  →  Pᵣ = (√2)² = 2</text>
<text x="615" y="332" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Gain = 2× = +3 dB  (Requires CSI at Tx!)</text>
<text x="615" y="353" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Without CSI, beam points the wrong way!</text>
</svg>`
};

window.CSD441_DIAGRAMS["ofdm-vs-fdm-spectra"] = {
  title: "Conventional FDM vs. OFDM Orthogonal sinc Spectra",
  caption: "FDM wastes bandwidth on guard bands between subcarriers. OFDM packs sinc(f−kΔf) subcarriers at Δf = 1/T so every other subcarrier is identically zero at each peak — zero ICI with ~50% bandwidth savings.",
  svg: String.raw`<svg viewBox="0 0 800 408" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacked spectrum comparison of FDM with guard bands versus OFDM with overlapping orthogonal sinc subcarriers" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="408" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Conventional FDM vs. Orthogonal FDM (OFDM) Spectra</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Exact sinc subcarriers spaced by Δf = 1/T overlap tightly with ZERO ICI at every sampling peak (Lec 8, Slides 46–52)</text>
<rect x="24" y="60" width="752" height="134" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="42" y="80" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="start">A. Conventional FDM  (Wide Guard Bands → Wasted Spectrum)</text>
<line x1="60" y1="162" x2="740" y2="162" stroke="var(--svg-muted)" stroke-width="1.4"/>
<text x="744" y="166" font-size="12" font-weight="400" fill="var(--svg-muted)" text-anchor="start">f</text>
<path d="M 92.0 162.0 L 94.0 161.6 L 96.0 160.6 L 98.0 158.8 L 100.0 156.5 L 102.0 153.5 L 104.0 150.0 L 106.0 146.2 L 108.0 142.0 L 110.0 137.5 L 112.0 133.0 L 114.0 128.5 L 116.0 124.0 L 118.0 119.8 L 120.0 116.0 L 122.0 112.5 L 124.0 109.5 L 126.0 107.2 L 128.0 105.4 L 130.0 104.4 L 132.0 104.0 L 134.0 104.4 L 136.0 105.4 L 138.0 107.2 L 140.0 109.5 L 142.0 112.5 L 144.0 116.0 L 146.0 119.8 L 148.0 124.0 L 150.0 128.5 L 152.0 133.0 L 154.0 137.5 L 156.0 142.0 L 158.0 146.2 L 160.0 150.0 L 162.0 153.5 L 164.0 156.5 L 166.0 158.8 L 168.0 160.6 L 170.0 161.6 L 172.0 162.0 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
<text x="132" y="178" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">f1</text>
<rect x="172" y="114" width="54" height="48" fill="var(--svg-red-soft)" fill-opacity="0.5" stroke="var(--svg-red)" stroke-width="0.9" stroke-dasharray="3,2"/>
<text x="199" y="142" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Guard</text>
<path d="M 226.0 162.0 L 228.0 161.6 L 230.0 160.6 L 232.0 158.8 L 234.0 156.5 L 236.0 153.5 L 238.0 150.0 L 240.0 146.2 L 242.0 142.0 L 244.0 137.5 L 246.0 133.0 L 248.0 128.5 L 250.0 124.0 L 252.0 119.8 L 254.0 116.0 L 256.0 112.5 L 258.0 109.5 L 260.0 107.2 L 262.0 105.4 L 264.0 104.4 L 266.0 104.0 L 268.0 104.4 L 270.0 105.4 L 272.0 107.2 L 274.0 109.5 L 276.0 112.5 L 278.0 116.0 L 280.0 119.8 L 282.0 124.0 L 284.0 128.5 L 286.0 133.0 L 288.0 137.5 L 290.0 142.0 L 292.0 146.2 L 294.0 150.0 L 296.0 153.5 L 298.0 156.5 L 300.0 158.8 L 302.0 160.6 L 304.0 161.6 L 306.0 162.0 Z" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
<text x="266" y="178" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">f2</text>
<rect x="306" y="114" width="54" height="48" fill="var(--svg-red-soft)" fill-opacity="0.5" stroke="var(--svg-red)" stroke-width="0.9" stroke-dasharray="3,2"/>
<text x="333" y="142" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Guard</text>
<path d="M 360.0 162.0 L 362.0 161.6 L 364.0 160.6 L 366.0 158.8 L 368.0 156.5 L 370.0 153.5 L 372.0 150.0 L 374.0 146.2 L 376.0 142.0 L 378.0 137.5 L 380.0 133.0 L 382.0 128.5 L 384.0 124.0 L 386.0 119.8 L 388.0 116.0 L 390.0 112.5 L 392.0 109.5 L 394.0 107.2 L 396.0 105.4 L 398.0 104.4 L 400.0 104.0 L 402.0 104.4 L 404.0 105.4 L 406.0 107.2 L 408.0 109.5 L 410.0 112.5 L 412.0 116.0 L 414.0 119.8 L 416.0 124.0 L 418.0 128.5 L 420.0 133.0 L 422.0 137.5 L 424.0 142.0 L 426.0 146.2 L 428.0 150.0 L 430.0 153.5 L 432.0 156.5 L 434.0 158.8 L 436.0 160.6 L 438.0 161.6 L 440.0 162.0 Z" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="2"/>
<text x="400" y="178" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">f3</text>
<rect x="440" y="114" width="54" height="48" fill="var(--svg-red-soft)" fill-opacity="0.5" stroke="var(--svg-red)" stroke-width="0.9" stroke-dasharray="3,2"/>
<text x="467" y="142" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Guard</text>
<path d="M 494.0 162.0 L 496.0 161.6 L 498.0 160.6 L 500.0 158.8 L 502.0 156.5 L 504.0 153.5 L 506.0 150.0 L 508.0 146.2 L 510.0 142.0 L 512.0 137.5 L 514.0 133.0 L 516.0 128.5 L 518.0 124.0 L 520.0 119.8 L 522.0 116.0 L 524.0 112.5 L 526.0 109.5 L 528.0 107.2 L 530.0 105.4 L 532.0 104.4 L 534.0 104.0 L 536.0 104.4 L 538.0 105.4 L 540.0 107.2 L 542.0 109.5 L 544.0 112.5 L 546.0 116.0 L 548.0 119.8 L 550.0 124.0 L 552.0 128.5 L 554.0 133.0 L 556.0 137.5 L 558.0 142.0 L 560.0 146.2 L 562.0 150.0 L 564.0 153.5 L 566.0 156.5 L 568.0 158.8 L 570.0 160.6 L 572.0 161.6 L 574.0 162.0 Z" fill="var(--svg-teal-soft)" stroke="var(--svg-teal)" stroke-width="2"/>
<text x="534" y="178" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">f4</text>
<rect x="574" y="114" width="54" height="48" fill="var(--svg-red-soft)" fill-opacity="0.5" stroke="var(--svg-red)" stroke-width="0.9" stroke-dasharray="3,2"/>
<text x="601" y="142" font-size="11" font-weight="600" fill="var(--svg-red)" text-anchor="middle">Guard</text>
<path d="M 628.0 162.0 L 630.0 161.6 L 632.0 160.6 L 634.0 158.8 L 636.0 156.5 L 638.0 153.5 L 640.0 150.0 L 642.0 146.2 L 644.0 142.0 L 646.0 137.5 L 648.0 133.0 L 650.0 128.5 L 652.0 124.0 L 654.0 119.8 L 656.0 116.0 L 658.0 112.5 L 660.0 109.5 L 662.0 107.2 L 664.0 105.4 L 666.0 104.4 L 668.0 104.0 L 670.0 104.4 L 672.0 105.4 L 674.0 107.2 L 676.0 109.5 L 678.0 112.5 L 680.0 116.0 L 682.0 119.8 L 684.0 124.0 L 686.0 128.5 L 688.0 133.0 L 690.0 137.5 L 692.0 142.0 L 694.0 146.2 L 696.0 150.0 L 698.0 153.5 L 700.0 156.5 L 702.0 158.8 L 704.0 160.6 L 706.0 161.6 L 708.0 162.0 Z" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2"/>
<text x="668" y="178" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">f5</text>
<rect x="24" y="210" width="752" height="186" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="42" y="230" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="start">B. OFDM  (Orthogonal sinc · ~50% BW Saved!)</text>
<line x1="60" y1="338" x2="740" y2="338" stroke="var(--svg-muted)" stroke-width="1.4"/>
<text x="744" y="342" font-size="12" font-weight="400" fill="var(--svg-muted)" text-anchor="start">f</text>
<path d="M 87.2 353.1 L 89.8 352.9 L 92.4 352.6 L 95.0 352.2 L 97.6 351.6 L 100.2 350.8 L 102.8 350.0 L 105.4 349.0 L 108.1 347.8 L 110.7 346.6 L 113.3 345.2 L 115.9 343.6 L 118.5 341.9 L 121.1 340.1 L 123.7 338.2 L 126.3 336.2 L 128.9 334.1 L 131.5 331.8 L 134.1 329.5 L 136.7 327.1 L 139.3 324.6 L 141.9 322.1 L 144.5 319.5 L 147.2 316.8 L 149.8 314.2 L 152.4 311.5 L 155.0 308.7 L 157.6 306.0 L 160.2 303.3 L 162.8 300.6 L 165.4 298.0 L 168.0 295.4 L 170.6 292.8 L 173.2 290.4 L 175.8 288.0 L 178.4 285.7 L 181.0 283.5 L 183.6 281.4 L 186.3 279.4 L 188.9 277.6 L 191.5 275.9 L 194.1 274.4 L 196.7 273.0 L 199.3 271.7 L 201.9 270.7 L 204.5 269.8 L 207.1 269.1 L 209.7 268.5 L 212.3 268.2 L 214.9 268.0 L 217.5 268.0 L 220.1 268.2 L 222.7 268.6 L 225.4 269.2 L 228.0 269.9 L 230.6 270.9 L 233.2 271.9 L 235.8 273.2 L 238.4 274.6 L 241.0 276.2 L 243.6 277.9 L 246.2 279.8 L 248.8 281.8 L 251.4 283.9 L 254.0 286.1 L 256.6 288.4 L 259.2 290.8 L 261.8 293.3 L 264.5 295.8 L 267.1 298.5 L 269.7 301.1 L 272.3 303.8 L 274.9 306.5 L 277.5 309.2 L 280.1 311.9 L 282.7 314.6 L 285.3 317.3 L 287.9 319.9 L 290.5 322.5 L 293.1 325.1 L 295.7 327.5 L 298.3 329.9 L 300.9 332.2 L 303.6 334.5 L 306.2 336.6 L 308.8 338.6 L 311.4 340.5 L 314.0 342.2 L 316.6 343.9 L 319.2 345.4 L 321.8 346.8 L 324.4 348.0 L 327.0 349.2 L 329.6 350.1 L 332.2 351.0 L 334.8 351.7 L 337.4 352.3 L 340.0 352.7 L 342.7 353.0 L 345.3 353.2 L 347.9 353.2 L 350.5 353.1 L 353.1 352.9 L 355.7 352.7 L 358.3 352.3 L 360.9 351.8 L 363.5 351.2 L 366.1 350.5 L 368.7 349.8 L 371.3 349.0 L 373.9 348.1 L 376.5 347.2 L 379.1 346.2 L 381.8 345.2 L 384.4 344.2 L 387.0 343.2 L 389.6 342.1 L 392.2 341.1 L 394.8 340.0 L 397.4 339.0 L 400.0 338.0 L 402.6 337.0 L 405.2 336.1 L 407.8 335.2 L 410.4 334.3 L 413.0 333.5 L 415.6 332.8 L 418.2 332.1 L 420.9 331.5 L 423.5 330.9 L 426.1 330.4 L 428.7 330.0 L 431.3 329.7 L 433.9 329.4 L 436.5 329.2 L 439.1 329.1 L 441.7 329.0 L 444.3 329.0 L 446.9 329.1 L 449.5 329.3 L 452.1 329.5 L 454.7 329.8 L 457.3 330.1 L 460.0 330.5 L 462.6 331.0 L 465.2 331.5 L 467.8 332.0 L 470.4 332.6 L 473.0 333.2 L 475.6 333.8 L 478.2 334.5 L 480.8 335.1 L 483.4 335.8 L 486.0 336.5 L 488.6 337.1 L 491.2 337.8 L 493.8 338.5 L 496.4 339.1 L 499.1 339.7 L 501.7 340.3 L 504.3 340.9 L 506.9 341.4 L 509.5 341.9 L 512.1 342.4 L 514.7 342.8 L 517.3 343.2 L 519.9 343.5 L 522.5 343.8 L 525.1 344.0 L 527.7 344.2 L 530.3 344.3 L 532.9 344.4 L 535.5 344.4 L 538.2 344.4 L 540.8 344.3 L 543.4 344.2 L 546.0 344.0 L 548.6 343.8 L 551.2 343.5 L 553.8 343.2 L 556.4 342.9 L 559.0 342.5 L 561.6 342.1 L 564.2 341.7 L 566.8 341.2 L 569.4 340.8 L 572.0 340.3 L 574.6 339.8 L 577.3 339.3 L 579.9 338.8 L 582.5 338.3 L 585.1 337.8 L 587.7 337.3 L 590.3 336.8 L 592.9 336.4 L 595.5 335.9 L 598.1 335.5 L 600.7 335.1 L 603.3 334.8 L 605.9 334.4 L 608.5 334.1 L 611.1 333.9 L 613.7 333.6 L 616.4 333.4 L 619.0 333.3 L 621.6 333.2 L 624.2 333.1 L 626.8 333.0 L 629.4 333.0 L 632.0 333.1 L 634.6 333.2 L 637.2 333.3 L 639.8 333.4 L 642.4 333.6 L 645.0 333.8 L 647.6 334.1 L 650.2 334.4 L 652.8 334.7 L 655.5 335.0 L 658.1 335.3 L 660.7 335.7 L 663.3 336.1 L 665.9 336.5 L 668.5 336.9 L 671.1 337.2 L 673.7 337.6 L 676.3 338.0 L 678.9 338.4 L 681.5 338.8 L 684.1 339.2 L 686.7 339.6 L 689.3 339.9 L 691.9 340.2 L 694.6 340.5 L 697.2 340.8 L 699.8 341.1 L 702.4 341.3 L 705.0 341.5 L 707.6 341.7 L 710.2 341.8 L 712.8 341.9" fill="none" stroke="var(--svg-blue)" stroke-width="2.1"/>
<line x1="216.0" y1="268.0" x2="216.0" y2="338.0" stroke="var(--svg-blue)" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="216.0" cy="268.0" r="4.5" fill="var(--svg-blue)"/>
<circle cx="216.0" cy="338" r="3.5" fill="var(--svg-bg)" stroke="var(--svg-text)" stroke-width="1.5"/>
<text x="216.0" y="368" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">f₀-2Δf</text>
<path d="M 87.2 329.2 L 89.8 329.4 L 92.4 329.6 L 95.0 330.0 L 97.6 330.4 L 100.2 330.8 L 102.8 331.4 L 105.4 332.0 L 108.1 332.7 L 110.7 333.4 L 113.3 334.2 L 115.9 335.1 L 118.5 336.0 L 121.1 336.9 L 123.7 337.9 L 126.3 338.9 L 128.9 339.9 L 131.5 340.9 L 134.1 342.0 L 136.7 343.0 L 139.3 344.1 L 141.9 345.1 L 144.5 346.1 L 147.2 347.1 L 149.8 348.0 L 152.4 348.9 L 155.0 349.7 L 157.6 350.4 L 160.2 351.1 L 162.8 351.7 L 165.4 352.2 L 168.0 352.6 L 170.6 352.9 L 173.2 353.1 L 175.8 353.2 L 178.4 353.2 L 181.0 353.0 L 183.6 352.7 L 186.3 352.3 L 188.9 351.8 L 191.5 351.1 L 194.1 350.2 L 196.7 349.3 L 199.3 348.2 L 201.9 347.0 L 204.5 345.6 L 207.1 344.1 L 209.7 342.4 L 212.3 340.7 L 214.9 338.8 L 217.5 336.8 L 220.1 334.7 L 222.7 332.5 L 225.4 330.2 L 228.0 327.8 L 230.6 325.4 L 233.2 322.8 L 235.8 320.3 L 238.4 317.6 L 241.0 314.9 L 243.6 312.2 L 246.2 309.5 L 248.8 306.8 L 251.4 304.1 L 254.0 301.4 L 256.6 298.8 L 259.2 296.1 L 261.8 293.6 L 264.5 291.1 L 267.1 288.7 L 269.7 286.3 L 272.3 284.1 L 274.9 282.0 L 277.5 280.0 L 280.1 278.1 L 282.7 276.4 L 285.3 274.8 L 287.9 273.4 L 290.5 272.1 L 293.1 271.0 L 295.7 270.0 L 298.3 269.3 L 300.9 268.7 L 303.6 268.3 L 306.2 268.0 L 308.8 268.0 L 311.4 268.2 L 314.0 268.5 L 316.6 269.0 L 319.2 269.7 L 321.8 270.6 L 324.4 271.6 L 327.0 272.8 L 329.6 274.2 L 332.2 275.7 L 334.8 277.4 L 337.4 279.2 L 340.0 281.2 L 342.7 283.2 L 345.3 285.4 L 347.9 287.7 L 350.5 290.1 L 353.1 292.5 L 355.7 295.1 L 358.3 297.7 L 360.9 300.3 L 363.5 303.0 L 366.1 305.7 L 368.7 308.4 L 371.3 311.1 L 373.9 313.8 L 376.5 316.5 L 379.1 319.2 L 381.8 321.8 L 384.4 324.3 L 387.0 326.8 L 389.6 329.2 L 392.2 331.6 L 394.8 333.8 L 397.4 336.0 L 400.0 338.0 L 402.6 339.9 L 405.2 341.7 L 407.8 343.4 L 410.4 345.0 L 413.0 346.4 L 415.6 347.7 L 418.2 348.9 L 420.9 349.9 L 423.5 350.7 L 426.1 351.5 L 428.7 352.1 L 431.3 352.6 L 433.9 352.9 L 436.5 353.1 L 439.1 353.2 L 441.7 353.2 L 444.3 353.0 L 446.9 352.7 L 449.5 352.4 L 452.1 351.9 L 454.7 351.4 L 457.3 350.7 L 460.0 350.0 L 462.6 349.2 L 465.2 348.3 L 467.8 347.4 L 470.4 346.5 L 473.0 345.5 L 475.6 344.5 L 478.2 343.5 L 480.8 342.4 L 483.4 341.4 L 486.0 340.3 L 488.6 339.3 L 491.2 338.3 L 493.8 337.3 L 496.4 336.4 L 499.1 335.4 L 501.7 334.6 L 504.3 333.8 L 506.9 333.0 L 509.5 332.3 L 512.1 331.6 L 514.7 331.1 L 517.3 330.6 L 519.9 330.1 L 522.5 329.7 L 525.1 329.5 L 527.7 329.2 L 530.3 329.1 L 532.9 329.0 L 535.5 329.0 L 538.2 329.1 L 540.8 329.2 L 543.4 329.4 L 546.0 329.7 L 548.6 330.0 L 551.2 330.4 L 553.8 330.8 L 556.4 331.3 L 559.0 331.8 L 561.6 332.4 L 564.2 333.0 L 566.8 333.6 L 569.4 334.3 L 572.0 334.9 L 574.6 335.6 L 577.3 336.3 L 579.9 336.9 L 582.5 337.6 L 585.1 338.3 L 587.7 338.9 L 590.3 339.5 L 592.9 340.2 L 595.5 340.7 L 598.1 341.3 L 600.7 341.8 L 603.3 342.3 L 605.9 342.7 L 608.5 343.1 L 611.1 343.4 L 613.7 343.7 L 616.4 343.9 L 619.0 344.1 L 621.6 344.3 L 624.2 344.4 L 626.8 344.4 L 629.4 344.4 L 632.0 344.3 L 634.6 344.2 L 637.2 344.0 L 639.8 343.8 L 642.4 343.6 L 645.0 343.3 L 647.6 343.0 L 650.2 342.6 L 652.8 342.2 L 655.5 341.8 L 658.1 341.4 L 660.7 340.9 L 663.3 340.4 L 665.9 339.9 L 668.5 339.4 L 671.1 338.9 L 673.7 338.4 L 676.3 337.9 L 678.9 337.5 L 681.5 337.0 L 684.1 336.5 L 686.7 336.1 L 689.3 335.6 L 691.9 335.2 L 694.6 334.9 L 697.2 334.5 L 699.8 334.2 L 702.4 333.9 L 705.0 333.7 L 707.6 333.5 L 710.2 333.3 L 712.8 333.2" fill="none" stroke="var(--svg-green)" stroke-width="2.1"/>
<line x1="308.0" y1="268.0" x2="308.0" y2="338.0" stroke="var(--svg-green)" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="308.0" cy="268.0" r="4.5" fill="var(--svg-green)"/>
<circle cx="308.0" cy="338" r="3.5" fill="var(--svg-bg)" stroke="var(--svg-text)" stroke-width="1.5"/>
<text x="308.0" y="368" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">f₀-1Δf</text>
<path d="M 87.2 344.2 L 89.8 344.1 L 92.4 343.9 L 95.0 343.6 L 97.6 343.3 L 100.2 343.0 L 102.8 342.6 L 105.4 342.1 L 108.1 341.6 L 110.7 341.1 L 113.3 340.6 L 115.9 340.0 L 118.5 339.4 L 121.1 338.7 L 123.7 338.1 L 126.3 337.4 L 128.9 336.7 L 131.5 336.1 L 134.1 335.4 L 136.7 334.7 L 139.3 334.1 L 141.9 333.4 L 144.5 332.8 L 147.2 332.2 L 149.8 331.7 L 152.4 331.2 L 155.0 330.7 L 157.6 330.3 L 160.2 329.9 L 162.8 329.6 L 165.4 329.4 L 168.0 329.2 L 170.6 329.1 L 173.2 329.0 L 175.8 329.0 L 178.4 329.1 L 181.0 329.3 L 183.6 329.5 L 186.3 329.8 L 188.9 330.2 L 191.5 330.7 L 194.1 331.2 L 196.7 331.8 L 199.3 332.5 L 201.9 333.2 L 204.5 334.0 L 207.1 334.8 L 209.7 335.7 L 212.3 336.6 L 214.9 337.6 L 217.5 338.6 L 220.1 339.6 L 222.7 340.6 L 225.4 341.7 L 228.0 342.7 L 230.6 343.8 L 233.2 344.8 L 235.8 345.8 L 238.4 346.8 L 241.0 347.7 L 243.6 348.6 L 246.2 349.4 L 248.8 350.2 L 251.4 350.9 L 254.0 351.5 L 256.6 352.1 L 259.2 352.5 L 261.8 352.8 L 264.5 353.1 L 267.1 353.2 L 269.7 353.2 L 272.3 353.1 L 274.9 352.8 L 277.5 352.4 L 280.1 351.9 L 282.7 351.3 L 285.3 350.5 L 287.9 349.6 L 290.5 348.5 L 293.1 347.3 L 295.7 346.0 L 298.3 344.5 L 300.9 342.9 L 303.6 341.2 L 306.2 339.4 L 308.8 337.4 L 311.4 335.3 L 314.0 333.2 L 316.6 330.9 L 319.2 328.5 L 321.8 326.1 L 324.4 323.6 L 327.0 321.0 L 329.6 318.4 L 332.2 315.7 L 334.8 313.0 L 337.4 310.3 L 340.0 307.6 L 342.7 304.9 L 345.3 302.2 L 347.9 299.5 L 350.5 296.9 L 353.1 294.3 L 355.7 291.8 L 358.3 289.4 L 360.9 287.0 L 363.5 284.8 L 366.1 282.6 L 368.7 280.6 L 371.3 278.7 L 373.9 276.9 L 376.5 275.3 L 379.1 273.8 L 381.8 272.4 L 384.4 271.3 L 387.0 270.3 L 389.6 269.5 L 392.2 268.8 L 394.8 268.4 L 397.4 268.1 L 400.0 268.0 L 402.6 268.1 L 405.2 268.4 L 407.8 268.8 L 410.4 269.5 L 413.0 270.3 L 415.6 271.3 L 418.2 272.4 L 420.9 273.8 L 423.5 275.3 L 426.1 276.9 L 428.7 278.7 L 431.3 280.6 L 433.9 282.6 L 436.5 284.8 L 439.1 287.0 L 441.7 289.4 L 444.3 291.8 L 446.9 294.3 L 449.5 296.9 L 452.1 299.5 L 454.7 302.2 L 457.3 304.9 L 460.0 307.6 L 462.6 310.3 L 465.2 313.0 L 467.8 315.7 L 470.4 318.4 L 473.0 321.0 L 475.6 323.6 L 478.2 326.1 L 480.8 328.5 L 483.4 330.9 L 486.0 333.2 L 488.6 335.3 L 491.2 337.4 L 493.8 339.4 L 496.4 341.2 L 499.1 342.9 L 501.7 344.5 L 504.3 346.0 L 506.9 347.3 L 509.5 348.5 L 512.1 349.6 L 514.7 350.5 L 517.3 351.3 L 519.9 351.9 L 522.5 352.4 L 525.1 352.8 L 527.7 353.1 L 530.3 353.2 L 532.9 353.2 L 535.5 353.1 L 538.2 352.8 L 540.8 352.5 L 543.4 352.1 L 546.0 351.5 L 548.6 350.9 L 551.2 350.2 L 553.8 349.4 L 556.4 348.6 L 559.0 347.7 L 561.6 346.8 L 564.2 345.8 L 566.8 344.8 L 569.4 343.8 L 572.0 342.7 L 574.6 341.7 L 577.3 340.6 L 579.9 339.6 L 582.5 338.6 L 585.1 337.6 L 587.7 336.6 L 590.3 335.7 L 592.9 334.8 L 595.5 334.0 L 598.1 333.2 L 600.7 332.5 L 603.3 331.8 L 605.9 331.2 L 608.5 330.7 L 611.1 330.2 L 613.7 329.8 L 616.4 329.5 L 619.0 329.3 L 621.6 329.1 L 624.2 329.0 L 626.8 329.0 L 629.4 329.1 L 632.0 329.2 L 634.6 329.4 L 637.2 329.6 L 639.8 329.9 L 642.4 330.3 L 645.0 330.7 L 647.6 331.2 L 650.2 331.7 L 652.8 332.2 L 655.5 332.8 L 658.1 333.4 L 660.7 334.1 L 663.3 334.7 L 665.9 335.4 L 668.5 336.1 L 671.1 336.7 L 673.7 337.4 L 676.3 338.1 L 678.9 338.7 L 681.5 339.4 L 684.1 340.0 L 686.7 340.6 L 689.3 341.1 L 691.9 341.6 L 694.6 342.1 L 697.2 342.6 L 699.8 343.0 L 702.4 343.3 L 705.0 343.6 L 707.6 343.9 L 710.2 344.1 L 712.8 344.2" fill="none" stroke="var(--svg-purple)" stroke-width="2.1"/>
<line x1="400.0" y1="268.0" x2="400.0" y2="338.0" stroke="var(--svg-purple)" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="400.0" cy="268.0" r="4.5" fill="var(--svg-purple)"/>
<circle cx="400.0" cy="338" r="3.5" fill="var(--svg-bg)" stroke="var(--svg-text)" stroke-width="1.5"/>
<text x="400.0" y="368" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">f₀</text>
<path d="M 87.2 333.2 L 89.8 333.3 L 92.4 333.5 L 95.0 333.7 L 97.6 333.9 L 100.2 334.2 L 102.8 334.5 L 105.4 334.9 L 108.1 335.2 L 110.7 335.6 L 113.3 336.1 L 115.9 336.5 L 118.5 337.0 L 121.1 337.5 L 123.7 337.9 L 126.3 338.4 L 128.9 338.9 L 131.5 339.4 L 134.1 339.9 L 136.7 340.4 L 139.3 340.9 L 141.9 341.4 L 144.5 341.8 L 147.2 342.2 L 149.8 342.6 L 152.4 343.0 L 155.0 343.3 L 157.6 343.6 L 160.2 343.8 L 162.8 344.0 L 165.4 344.2 L 168.0 344.3 L 170.6 344.4 L 173.2 344.4 L 175.8 344.4 L 178.4 344.3 L 181.0 344.1 L 183.6 343.9 L 186.3 343.7 L 188.9 343.4 L 191.5 343.1 L 194.1 342.7 L 196.7 342.3 L 199.3 341.8 L 201.9 341.3 L 204.5 340.7 L 207.1 340.2 L 209.7 339.5 L 212.3 338.9 L 214.9 338.3 L 217.5 337.6 L 220.1 336.9 L 222.7 336.3 L 225.4 335.6 L 228.0 334.9 L 230.6 334.3 L 233.2 333.6 L 235.8 333.0 L 238.4 332.4 L 241.0 331.8 L 243.6 331.3 L 246.2 330.8 L 248.8 330.4 L 251.4 330.0 L 254.0 329.7 L 256.6 329.4 L 259.2 329.2 L 261.8 329.1 L 264.5 329.0 L 267.1 329.0 L 269.7 329.1 L 272.3 329.2 L 274.9 329.5 L 277.5 329.7 L 280.1 330.1 L 282.7 330.6 L 285.3 331.1 L 287.9 331.6 L 290.5 332.3 L 293.1 333.0 L 295.7 333.8 L 298.3 334.6 L 300.9 335.4 L 303.6 336.4 L 306.2 337.3 L 308.8 338.3 L 311.4 339.3 L 314.0 340.3 L 316.6 341.4 L 319.2 342.4 L 321.8 343.5 L 324.4 344.5 L 327.0 345.5 L 329.6 346.5 L 332.2 347.4 L 334.8 348.3 L 337.4 349.2 L 340.0 350.0 L 342.7 350.7 L 345.3 351.4 L 347.9 351.9 L 350.5 352.4 L 353.1 352.7 L 355.7 353.0 L 358.3 353.2 L 360.9 353.2 L 363.5 353.1 L 366.1 352.9 L 368.7 352.6 L 371.3 352.1 L 373.9 351.5 L 376.5 350.7 L 379.1 349.9 L 381.8 348.9 L 384.4 347.7 L 387.0 346.4 L 389.6 345.0 L 392.2 343.4 L 394.8 341.7 L 397.4 339.9 L 400.0 338.0 L 402.6 336.0 L 405.2 333.8 L 407.8 331.6 L 410.4 329.2 L 413.0 326.8 L 415.6 324.3 L 418.2 321.8 L 420.9 319.2 L 423.5 316.5 L 426.1 313.8 L 428.7 311.1 L 431.3 308.4 L 433.9 305.7 L 436.5 303.0 L 439.1 300.3 L 441.7 297.7 L 444.3 295.1 L 446.9 292.5 L 449.5 290.1 L 452.1 287.7 L 454.7 285.4 L 457.3 283.2 L 460.0 281.2 L 462.6 279.2 L 465.2 277.4 L 467.8 275.7 L 470.4 274.2 L 473.0 272.8 L 475.6 271.6 L 478.2 270.6 L 480.8 269.7 L 483.4 269.0 L 486.0 268.5 L 488.6 268.2 L 491.2 268.0 L 493.8 268.0 L 496.4 268.3 L 499.1 268.7 L 501.7 269.3 L 504.3 270.0 L 506.9 271.0 L 509.5 272.1 L 512.1 273.4 L 514.7 274.8 L 517.3 276.4 L 519.9 278.1 L 522.5 280.0 L 525.1 282.0 L 527.7 284.1 L 530.3 286.3 L 532.9 288.7 L 535.5 291.1 L 538.2 293.6 L 540.8 296.1 L 543.4 298.8 L 546.0 301.4 L 548.6 304.1 L 551.2 306.8 L 553.8 309.5 L 556.4 312.2 L 559.0 314.9 L 561.6 317.6 L 564.2 320.3 L 566.8 322.8 L 569.4 325.4 L 572.0 327.8 L 574.6 330.2 L 577.3 332.5 L 579.9 334.7 L 582.5 336.8 L 585.1 338.8 L 587.7 340.7 L 590.3 342.4 L 592.9 344.1 L 595.5 345.6 L 598.1 347.0 L 600.7 348.2 L 603.3 349.3 L 605.9 350.2 L 608.5 351.1 L 611.1 351.8 L 613.7 352.3 L 616.4 352.7 L 619.0 353.0 L 621.6 353.2 L 624.2 353.2 L 626.8 353.1 L 629.4 352.9 L 632.0 352.6 L 634.6 352.2 L 637.2 351.7 L 639.8 351.1 L 642.4 350.4 L 645.0 349.7 L 647.6 348.9 L 650.2 348.0 L 652.8 347.1 L 655.5 346.1 L 658.1 345.1 L 660.7 344.1 L 663.3 343.0 L 665.9 342.0 L 668.5 340.9 L 671.1 339.9 L 673.7 338.9 L 676.3 337.9 L 678.9 336.9 L 681.5 336.0 L 684.1 335.1 L 686.7 334.2 L 689.3 333.4 L 691.9 332.7 L 694.6 332.0 L 697.2 331.4 L 699.8 330.8 L 702.4 330.4 L 705.0 330.0 L 707.6 329.6 L 710.2 329.4 L 712.8 329.2" fill="none" stroke="var(--svg-teal)" stroke-width="2.1"/>
<line x1="492.0" y1="268.0" x2="492.0" y2="338.0" stroke="var(--svg-teal)" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="492.0" cy="268.0" r="4.5" fill="var(--svg-teal)"/>
<circle cx="492.0" cy="338" r="3.5" fill="var(--svg-bg)" stroke="var(--svg-text)" stroke-width="1.5"/>
<text x="492.0" y="368" font-size="11" font-weight="700" fill="var(--svg-teal)" text-anchor="middle">f₀+1Δf</text>
<path d="M 87.2 341.9 L 89.8 341.8 L 92.4 341.7 L 95.0 341.5 L 97.6 341.3 L 100.2 341.1 L 102.8 340.8 L 105.4 340.5 L 108.1 340.2 L 110.7 339.9 L 113.3 339.6 L 115.9 339.2 L 118.5 338.8 L 121.1 338.4 L 123.7 338.0 L 126.3 337.6 L 128.9 337.2 L 131.5 336.9 L 134.1 336.5 L 136.7 336.1 L 139.3 335.7 L 141.9 335.3 L 144.5 335.0 L 147.2 334.7 L 149.8 334.4 L 152.4 334.1 L 155.0 333.8 L 157.6 333.6 L 160.2 333.4 L 162.8 333.3 L 165.4 333.2 L 168.0 333.1 L 170.6 333.0 L 173.2 333.0 L 175.8 333.1 L 178.4 333.2 L 181.0 333.3 L 183.6 333.4 L 186.3 333.6 L 188.9 333.9 L 191.5 334.1 L 194.1 334.4 L 196.7 334.8 L 199.3 335.1 L 201.9 335.5 L 204.5 335.9 L 207.1 336.4 L 209.7 336.8 L 212.3 337.3 L 214.9 337.8 L 217.5 338.3 L 220.1 338.8 L 222.7 339.3 L 225.4 339.8 L 228.0 340.3 L 230.6 340.8 L 233.2 341.2 L 235.8 341.7 L 238.4 342.1 L 241.0 342.5 L 243.6 342.9 L 246.2 343.2 L 248.8 343.5 L 251.4 343.8 L 254.0 344.0 L 256.6 344.2 L 259.2 344.3 L 261.8 344.4 L 264.5 344.4 L 267.1 344.4 L 269.7 344.3 L 272.3 344.2 L 274.9 344.0 L 277.5 343.8 L 280.1 343.5 L 282.7 343.2 L 285.3 342.8 L 287.9 342.4 L 290.5 341.9 L 293.1 341.4 L 295.7 340.9 L 298.3 340.3 L 300.9 339.7 L 303.6 339.1 L 306.2 338.5 L 308.8 337.8 L 311.4 337.1 L 314.0 336.5 L 316.6 335.8 L 319.2 335.1 L 321.8 334.5 L 324.4 333.8 L 327.0 333.2 L 329.6 332.6 L 332.2 332.0 L 334.8 331.5 L 337.4 331.0 L 340.0 330.5 L 342.7 330.1 L 345.3 329.8 L 347.9 329.5 L 350.5 329.3 L 353.1 329.1 L 355.7 329.0 L 358.3 329.0 L 360.9 329.1 L 363.5 329.2 L 366.1 329.4 L 368.7 329.7 L 371.3 330.0 L 373.9 330.4 L 376.5 330.9 L 379.1 331.5 L 381.8 332.1 L 384.4 332.8 L 387.0 333.5 L 389.6 334.3 L 392.2 335.2 L 394.8 336.1 L 397.4 337.0 L 400.0 338.0 L 402.6 339.0 L 405.2 340.0 L 407.8 341.1 L 410.4 342.1 L 413.0 343.2 L 415.6 344.2 L 418.2 345.2 L 420.9 346.2 L 423.5 347.2 L 426.1 348.1 L 428.7 349.0 L 431.3 349.8 L 433.9 350.5 L 436.5 351.2 L 439.1 351.8 L 441.7 352.3 L 444.3 352.7 L 446.9 352.9 L 449.5 353.1 L 452.1 353.2 L 454.7 353.2 L 457.3 353.0 L 460.0 352.7 L 462.6 352.3 L 465.2 351.7 L 467.8 351.0 L 470.4 350.1 L 473.0 349.2 L 475.6 348.0 L 478.2 346.8 L 480.8 345.4 L 483.4 343.9 L 486.0 342.2 L 488.6 340.5 L 491.2 338.6 L 493.8 336.6 L 496.4 334.5 L 499.1 332.2 L 501.7 329.9 L 504.3 327.5 L 506.9 325.1 L 509.5 322.5 L 512.1 319.9 L 514.7 317.3 L 517.3 314.6 L 519.9 311.9 L 522.5 309.2 L 525.1 306.5 L 527.7 303.8 L 530.3 301.1 L 532.9 298.5 L 535.5 295.8 L 538.2 293.3 L 540.8 290.8 L 543.4 288.4 L 546.0 286.1 L 548.6 283.9 L 551.2 281.8 L 553.8 279.8 L 556.4 277.9 L 559.0 276.2 L 561.6 274.6 L 564.2 273.2 L 566.8 271.9 L 569.4 270.9 L 572.0 269.9 L 574.6 269.2 L 577.3 268.6 L 579.9 268.2 L 582.5 268.0 L 585.1 268.0 L 587.7 268.2 L 590.3 268.5 L 592.9 269.1 L 595.5 269.8 L 598.1 270.7 L 600.7 271.7 L 603.3 273.0 L 605.9 274.4 L 608.5 275.9 L 611.1 277.6 L 613.7 279.4 L 616.4 281.4 L 619.0 283.5 L 621.6 285.7 L 624.2 288.0 L 626.8 290.4 L 629.4 292.8 L 632.0 295.4 L 634.6 298.0 L 637.2 300.6 L 639.8 303.3 L 642.4 306.0 L 645.0 308.7 L 647.6 311.5 L 650.2 314.2 L 652.8 316.8 L 655.5 319.5 L 658.1 322.1 L 660.7 324.6 L 663.3 327.1 L 665.9 329.5 L 668.5 331.8 L 671.1 334.1 L 673.7 336.2 L 676.3 338.2 L 678.9 340.1 L 681.5 341.9 L 684.1 343.6 L 686.7 345.2 L 689.3 346.6 L 691.9 347.8 L 694.6 349.0 L 697.2 350.0 L 699.8 350.8 L 702.4 351.6 L 705.0 352.2 L 707.6 352.6 L 710.2 352.9 L 712.8 353.1" fill="none" stroke="var(--svg-amber)" stroke-width="2.1"/>
<line x1="584.0" y1="268.0" x2="584.0" y2="338.0" stroke="var(--svg-amber)" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="584.0" cy="268.0" r="4.5" fill="var(--svg-amber)"/>
<circle cx="584.0" cy="338" r="3.5" fill="var(--svg-bg)" stroke="var(--svg-text)" stroke-width="1.5"/>
<text x="584.0" y="368" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">f₀+2Δf</text>
<line x1="400.0" y1="252.0" x2="492.0" y2="252.0" stroke="var(--svg-text)" stroke-width="1.5"/>
<line x1="400.0" y1="247.0" x2="400.0" y2="257.0" stroke="var(--svg-text)" stroke-width="1.5"/>
<line x1="492.0" y1="247.0" x2="492.0" y2="257.0" stroke="var(--svg-text)" stroke-width="1.5"/>
<rect x="410.0" y="242.0" width="72" height="20" rx="10" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="446.0" y="256.0" font-size="11" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Δf = 1/T</text>
<text x="400" y="386" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">At each subcarrier's peak (●), ALL other subcarriers cross EXACTLY ZERO (○)  ⇒  Zero ICI!</text>
</svg>`
};

window.CSD441_DIAGRAMS["wifi-24ghz-5ghz-channels"] = {
  title: "Wi-Fi Channels: 2.4 GHz (1, 6, 11) & 5 GHz U-NII Bands",
  caption: "In 2.4 GHz, each channel is 22 MHz wide on a 5 MHz grid, leaving only channels 1, 6, and 11 non-overlapping. The 5 GHz band offers 20 MHz non-overlapping channels across U-NII-1/2/2-Ext/3, using DFS to avoid radar.",
  svg: String.raw`<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2.4 GHz Wi-Fi channel chart highlighting non-overlapping channels 1, 6, 11 and 5 GHz U-NII-1 to U-NII-3 allocation with DFS" style="font-family: var(--font-sans, system-ui, sans-serif);">
<rect x="0" y="0" width="800" height="400" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Wi-Fi Unlicensed Channels: 2.4 GHz (Ch 1, 6, 11) &amp; 5 GHz U-NII Bands</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">2.4 GHz: 3 non-overlapping 22 MHz channels  |  5 GHz: 20 MHz channels + DFS radar sharing (Lec 8, Slides 62–64)</text>
<rect x="22" y="60" width="756" height="168" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="40" y="82" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="start">2.4 GHz Band (802.11b/g/n) — 14 Channels, 22 MHz wide, 5 MHz spacing</text>
<line x1="56" y1="192" x2="744" y2="192" stroke="var(--svg-muted)" stroke-width="1.4"/>
<path d="M 102.5 192 Q 112.5 118 180.4 118 Q 248.3 118 258.3 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="180.41666666666669" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">2</text>
<path d="M 137.9 192 Q 147.9 118 215.8 118 Q 283.8 118 293.8 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="215.83333333333331" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">3</text>
<path d="M 173.3 192 Q 183.3 118 251.2 118 Q 319.2 118 329.2 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="251.25" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">4</text>
<path d="M 208.8 192 Q 218.8 118 286.7 118 Q 354.6 118 364.6 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="286.66666666666663" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">5</text>
<path d="M 279.6 192 Q 289.6 118 357.5 118 Q 425.4 118 435.4 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="357.5" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">7</text>
<path d="M 315.0 192 Q 325.0 118 392.9 118 Q 460.8 118 470.8 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="392.91666666666663" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">8</text>
<path d="M 350.4 192 Q 360.4 118 428.3 118 Q 496.2 118 506.2 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="428.3333333333333" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">9</text>
<path d="M 385.8 192 Q 395.8 118 463.8 118 Q 531.7 118 541.7 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="463.75" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">10</text>
<path d="M 456.7 192 Q 466.7 118 534.6 118 Q 602.5 118 612.5 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="534.5833333333333" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">12</text>
<path d="M 492.1 192 Q 502.1 118 570.0 118 Q 637.9 118 647.9 192" fill="none" stroke="var(--svg-border)" stroke-width="1.2" stroke-dasharray="3,2"/>
<text x="570.0" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">13</text>
<path d="M 67.1 192 Q 79.1 102 145.0 102 Q 210.9 102 222.9 192 Z" fill="var(--svg-blue-soft)" fill-opacity="0.72" stroke="var(--svg-blue)" stroke-width="2.5"/>
<text x="145.0" y="140" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Ch 1</text>
<text x="145.0" y="158" font-size="11" font-weight="600" fill="var(--svg-blue)" text-anchor="middle">2.412 GHz</text>
<text x="145.0" y="174" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">22 MHz</text>
<text x="145.0" y="206" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">1</text>
<path d="M 244.2 192 Q 256.2 102 322.1 102 Q 388.0 102 400.0 192 Z" fill="var(--svg-green-soft)" fill-opacity="0.72" stroke="var(--svg-green)" stroke-width="2.5"/>
<text x="322.08333333333337" y="140" font-size="13" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Ch 6</text>
<text x="322.08333333333337" y="158" font-size="11" font-weight="600" fill="var(--svg-green)" text-anchor="middle">2.437 GHz</text>
<text x="322.08333333333337" y="174" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">22 MHz</text>
<text x="322.08333333333337" y="206" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">6</text>
<path d="M 421.2 192 Q 433.2 102 499.2 102 Q 565.1 102 577.1 192 Z" fill="var(--svg-purple-soft)" fill-opacity="0.72" stroke="var(--svg-purple)" stroke-width="2.5"/>
<text x="499.1666666666667" y="140" font-size="13" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Ch 11</text>
<text x="499.1666666666667" y="158" font-size="11" font-weight="600" fill="var(--svg-purple)" text-anchor="middle">2.462 GHz</text>
<text x="499.1666666666667" y="174" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">22 MHz</text>
<text x="499.1666666666667" y="206" font-size="11" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">11</text>
<text x="655.0" y="206" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">14*</text>
<text x="736" y="82" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="end">(*Ch 14: Japan only)</text>
<rect x="22" y="242" width="756" height="142" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
<text x="40" y="264" font-size="12" font-weight="700" fill="var(--svg-teal)" text-anchor="start">5 GHz Band (802.11a/n/ac/ax) — 20 MHz Non-Overlapping Channels &amp; DFS Radar Sharing</text>
<rect x="40" y="280" width="136" height="88" rx="7" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="108.0" y="300" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">U-NII-1</text>
<text x="108.0" y="319" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">5.180–5.240 GHz</text>
<text x="108.0" y="338" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ch 36, 40, 44, 48</text>
<text x="108.0" y="357" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">Indoor (No DFS)</text>
<rect x="188" y="280" width="136" height="88" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
<text x="256.0" y="300" font-size="12" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">U-NII-2</text>
<text x="256.0" y="319" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">5.260–5.320 GHz</text>
<text x="256.0" y="338" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ch 52, 56, 60, 64</text>
<text x="256.0" y="357" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle">DFS Radar Req.</text>
<rect x="336" y="280" width="286" height="88" rx="7" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.5"/>
<text x="479.0" y="300" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="middle">U-NII-2 Extended</text>
<text x="479.0" y="319" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">5.500–5.700 GHz</text>
<text x="479.0" y="338" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ch 100, 104, 108, 112, …, 140 (11 ch)</text>
<text x="479.0" y="357" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">DFS Radar Req. (AP switches if radar!)</text>
<rect x="634" y="280" width="126" height="88" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.5"/>
<text x="697.0" y="300" font-size="12" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">U-NII-3</text>
<text x="697.0" y="319" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">5.745–5.825 GHz</text>
<text x="697.0" y="338" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Ch 149, 153, 157, 161</text>
<text x="697.0" y="357" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Outdoor (No DFS)</text>
</svg>`
};

window.CSD441_DIAGRAMS["wifi-hidden-node"] = {
  title: "Wi-Fi Hidden Node Problem & RTS/CTS Solution",
  caption: "When stations A and C are outside each other's range, both can collide at AP B. IEEE 802.11 RTS/CTS solves this with virtual carrier sensing: C hears B's CTS and sets its NAV timer to remain silent until the DATA/ACK completes.",
  svg: String.raw`<svg viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hidden node collision diagram between nodes A and C at AP B alongside RTS/CTS/NAV sequence chart" style="font-family: var(--font-sans, system-ui, sans-serif);">
<defs>
<marker id="wifi-hidden-node-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-red)"/></marker><marker id="wifi-hidden-node-arr-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-green)"/></marker><marker id="wifi-hidden-node-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="var(--svg-blue)"/></marker>
</defs>
<rect x="0" y="0" width="800" height="390" rx="10" fill="var(--svg-bg)"/>
<text x="400" y="26" font-size="14" font-weight="700" fill="var(--svg-text)" text-anchor="middle">Wi-Fi Hidden Node Problem &amp; RTS/CTS Virtual Carrier Sensing</text>
<text x="400" y="44" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Nodes A and C both hear AP B, but NOT each other — causing collisions that CSMA/CA alone misses (Exam Supplement)</text>
<rect x="22" y="60" width="366" height="314" rx="8" fill="var(--svg-surface)" stroke="var(--svg-red)" stroke-width="1.5"/>
<text x="205" y="82" font-size="12" font-weight="700" fill="var(--svg-red)" text-anchor="middle">A. Hidden Node Collision (Without RTS/CTS)</text>
<circle cx="116" cy="182" r="96" fill="var(--svg-blue-soft)" fill-opacity="0.35" stroke="var(--svg-blue)" stroke-width="1.4" stroke-dasharray="5,3"/>
<circle cx="294" cy="182" r="96" fill="var(--svg-purple-soft)" fill-opacity="0.35" stroke="var(--svg-purple)" stroke-width="1.4" stroke-dasharray="5,3"/>
<circle cx="116" cy="182" r="20" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
<text x="116" y="186" font-size="13" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">A</text>
<circle cx="205" cy="182" r="24" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2.2"/>
<text x="205" y="180" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">AP</text>
<text x="205" y="194" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">B</text>
<circle cx="294" cy="182" r="20" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="2"/>
<text x="294" y="186" font-size="13" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">C</text>
<line x1="138" y1="182" x2="177" y2="182" stroke="var(--svg-red)" stroke-width="2.4" marker-end="url(#wifi-hidden-node-arr-r)"/>
<line x1="272" y1="182" x2="233" y2="182" stroke="var(--svg-red)" stroke-width="2.4" marker-end="url(#wifi-hidden-node-arr-r)"/>
<rect x="160" y="118" width="90" height="26" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.4"/>
<text x="205" y="135" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">COLLISION!</text>
<line x1="205" y1="144" x2="205" y2="156" stroke="var(--svg-red)" stroke-width="1.6"/>
<path d="M 116 206 C 116 244, 294 244, 294 206" fill="none" stroke="var(--svg-red)" stroke-width="1.4" stroke-dasharray="4,3"/>
<rect x="122" y="244" width="166" height="24" rx="12" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.1"/>
<text x="205" y="260" font-size="11" font-weight="700" fill="var(--svg-red)" text-anchor="middle">✗ A and C out of range</text>
<rect x="42" y="294" width="326" height="62" rx="6" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.1"/>
<text x="205" y="315" font-size="11" font-weight="600" fill="var(--svg-text)" text-anchor="middle">Both sense channel idle → transmit together</text>
<text x="205" y="333" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">Frames collide at AP B → wasted airtime &amp;</text>
<text x="205" y="349" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">exponential backoff retries</text>
<rect x="412" y="60" width="366" height="314" rx="8" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.5"/>
<text x="595" y="82" font-size="12" font-weight="700" fill="var(--svg-green)" text-anchor="middle">B. Solution: RTS / CTS + NAV Timer</text>
<text x="476" y="110" font-size="11.5" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">Node A</text>
<text x="595" y="110" font-size="11.5" font-weight="700" fill="var(--svg-green)" text-anchor="middle">AP (B)</text>
<text x="714" y="110" font-size="11.5" font-weight="700" fill="var(--svg-purple)" text-anchor="middle">Node C</text>
<line x1="476" y1="118" x2="476" y2="334" stroke="var(--svg-border)" stroke-width="1.8"/>
<line x1="595" y1="118" x2="595" y2="334" stroke="var(--svg-border)" stroke-width="1.8"/>
<line x1="714" y1="118" x2="714" y2="334" stroke="var(--svg-border)" stroke-width="1.8"/>
<line x1="478" y1="142" x2="590" y2="150" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#wifi-hidden-node-arr-b)"/>
<text x="534" y="138" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">1. RTS</text>
<text x="654" y="152" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">(C misses RTS)</text>
<line x1="593" y1="184" x2="481" y2="192" stroke="var(--svg-green)" stroke-width="2" marker-end="url(#wifi-hidden-node-arr-g)"/>
<line x1="597" y1="184" x2="709" y2="192" stroke="var(--svg-green)" stroke-width="2" marker-end="url(#wifi-hidden-node-arr-g)"/>
<text x="536" y="180" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">2. CTS</text>
<text x="654" y="180" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">2. CTS</text>
<rect x="700" y="198" width="28" height="122" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
<text x="714" y="259" font-size="11" font-weight="700" fill="var(--svg-amber)" text-anchor="middle" transform="rotate(-90 714 259)">NAV (Silent)</text>
<rect x="480" y="216" width="112" height="36" rx="5" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.8"/>
<text x="536" y="238" font-size="11" font-weight="700" fill="var(--svg-blue)" text-anchor="middle">3. DATA Frame</text>
<line x1="593" y1="286" x2="481" y2="294" stroke="var(--svg-green)" stroke-width="2" marker-end="url(#wifi-hidden-node-arr-g)"/>
<text x="536" y="281" font-size="11" font-weight="700" fill="var(--svg-green)" text-anchor="middle">4. ACK ✓</text>
<text x="536" y="168" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">SIFS</text>
<text x="536" y="269" font-size="11" font-weight="400" fill="var(--svg-muted)" text-anchor="middle">SIFS</text>
<text x="595" y="355" font-size="11" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">NAV (Network Allocation Vector) defers C until ACK ends</text>
</svg>`
};
