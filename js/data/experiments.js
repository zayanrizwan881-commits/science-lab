/* VIRTUAL SCIENCE LAB 3D - Complete Experiments Catalog */
(function (VSL) {
  'use strict';

  VSL.EXPERIMENTS = [
    // CHEMISTRY EXPERIMENTS
    {
      id: 'chem-acid-base-indicator',
      title: 'Acid-Base Indicator (Baking Soda + Vinegar, Red Cabbage)',
      category: 'Chemistry',
      difficulty: 'Easy',
      featured: true,
      lab: 'chemistry',
      mode: 'mixing',
      preset: 'red_cabbage',
      objective: 'Observe how red cabbage indicator changes color when an acidic solution (vinegar) meets a mild alkaline solution (baking soda solution).',
      materials: ['250 mL Virtual Beaker', 'Dilute Sodium Bicarbonate / Baking Soda Solution (pH ~8.5)', 'Dilute Acetic Acid / Vinegar (pH ~3.0)', 'Red Cabbage Anthocyanin Indicator'],
      steps: [
        'Select "Acid-Base Indicator (Baking Soda + Vinegar, Red Cabbage)" in the Chemical Mixing panel.',
        'Click "Pour A: Baking Soda + Indicator" — the purple indicator turns blue-teal (pH ~8.5).',
        'Click "Pour B: Vinegar (Acid)" — neutralization releases CO₂ bubbles and shifts the mixture back toward purple (pH ~7.0).',
        'Try resetting and pouring B first to see vinegar turn the indicator pinkish-red (pH ~3.0).'
      ],
      explanation: 'Red cabbage contains anthocyanin pigments that act as natural pH indicators: pinkish-red in acid (vinegar, pH ~3), purple in neutral water (pH 7), and blue-teal in weak base (baking soda, pH ~8.5). Neutralizing sodium bicarbonate with acetic acid (NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑) is slightly endothermic and releases CO₂ bubbles.',
      observations: 'Adding baking soda turns neutral purple indicator blue-teal (pH ~8.5). Adding vinegar produces rising CO₂ bubbles, a slight temperature drop, and shifts the color back toward neutral purple (pH ~7.0). Vinegar alone turns the indicator pinkish-red (pH ~3.0).',
      results: 'Neutralization shifts pH toward 7.0 and produces sodium acetate, water, and carbon dioxide gas.',
      safetyNote: 'Virtual simulation of household chemistry reagents.'
    },
    {
      id: 'chem-salt-dissolution',
      title: 'Water & Salt (NaCl) Crystal Dissolution',
      category: 'Chemistry',
      difficulty: 'Easy',
      featured: true,
      lab: 'chemistry',
      mode: 'dissolution',
      objective: 'Visualize how polar water molecules surround and separate sodium (Na⁺) and chloride (Cl⁻) ions from a solid salt crystal.',
      materials: ['Virtual Beaker with Pure Water (H₂O)', 'Table Salt Crystal (NaCl)', 'Virtual Stirring Rod', 'Conductivity Probe'],
      steps: [
        'Open the "Salt Dissolution" tab in Chemistry Lab.',
        'Add NaCl salt crystals using the Salt Amount slider or "Add Salt" button.',
        'Increase stirring speed or temperature to watch crystal lattice ions disperse into solution.',
        'Observe electrical conductivity rising as free mobile ions form.'
      ],
      explanation: 'Water is a polar molecule with partial positive charges on hydrogen and partial negative charge on oxygen. Water molecules pull Na⁺ and Cl⁻ ions away from the ionic crystal lattice (hydration), enabling the solution to conduct electricity.',
      observations: 'Solid cubic salt crystals shrink at the bottom while purple Na⁺ and green Cl⁻ ions spread evenly through the liquid.',
      results: 'Dissolved salt forms a homogeneous electrolyte solution whose conductivity increases with ion concentration.',
      safetyNote: 'Safe aqueous physical-chemical dissolution demonstration.'
    },
    {
      id: 'chem-copper-carbonate',
      title: 'Precipitation Reaction (Copper Sulfate + Baking Soda)',
      category: 'Chemistry',
      difficulty: 'Medium',
      featured: false,
      lab: 'chemistry',
      mode: 'mixing',
      preset: 'precipitate',
      objective: 'Demonstrate a double-displacement reaction forming a visible sky-blue solid precipitate in aqueous solution.',
      materials: ['3D Test Tubes & Beaker', 'Simulated Copper(II) Sulfate Solution', 'Simulated Sodium Bicarbonate Solution', 'Glass Stirrer'],
      steps: [
        'Select "Precipitation (Copper Sulfate + Baking Soda — Simulation Only)" in the Chemical Mixing simulator.',
        'Click "Pour A: Copper(II) Sulfate" and "Pour B: Baking Soda Solution".',
        'Observe the suspended turquoise-blue solid particles settling at the bottom.'
      ],
      explanation: 'When two soluble ionic compounds exchange ions in water, an insoluble product (basic copper carbonate) forms as tiny solid crystals called a precipitate.',
      observations: 'Clear sky-blue liquid turns cloudy turquoise with fine settling particles.',
      results: 'Double displacement produces an insoluble carbonate precipitate and gentle fizzing.',
      safetyNote: 'Simulation only. Real copper(II) sulfate (CuSO₄) is harmful if swallowed, causes serious eye/skin irritation, and is toxic to aquatic life — handle only under teacher supervision with gloves and goggles.'
    },
    {
      id: 'chem-ph-rainbow',
      title: 'Interactive pH Scale & Universal Indicator Spectrum',
      category: 'Chemistry',
      difficulty: 'Easy',
      featured: false,
      lab: 'chemistry',
      mode: 'ph',
      objective: 'Explore the 0–14 pH scale using everyday safe liquids and observe universal indicator color transitions.',
      materials: ['Universal Indicator Beaker', 'Digital pH Meter', 'Safe Household Samples (Lemon Juice, Milk, Water, Soap)'],
      steps: [
        'Switch to the "pH Scale" tab in Chemistry Lab.',
        'Drag the pH slider from 1 to 14 or click preset everyday liquids.',
        'Compare H⁺ vs OH⁻ relative ion balance and beaker indicator color.'
      ],
      explanation: 'The pH scale measures acidity or alkalinity logarithmically: pH < 7 is acidic (excess H⁺), pH = 7 is neutral (pure water), and pH > 7 is basic/alkaline (excess OH⁻).',
      observations: 'Beaker liquid shifts from bright red (pH 1) through yellow-green (pH 7) to deep violet (pH 14).',
      results: 'Each 1-unit change in pH represents a tenfold change in hydrogen ion concentration.'
    },
    {
      id: 'chem-molecule-geometry',
      title: '3D Molecular Geometry & Periodic Trends',
      category: 'Chemistry',
      difficulty: 'Medium',
      featured: false,
      lab: 'chemistry',
      mode: 'molecules',
      objective: 'Inspect 3D covalent and ionic molecule shapes (H₂O, CO₂, CH₄, NH₃, NaCl) and explore all 118 elements.',
      materials: ['3D Ball-and-Stick Molecule Viewer', 'Interactive 118-Element Periodic Table'],
      steps: [
        'Open the "3D Molecules" tab in Chemistry Lab.',
        'Switch between Water, Carbon Dioxide, Methane, Ammonia, and NaCl lattice.',
        'Click elements in the 118-Element Periodic Table below to examine atomic shells.'
      ],
      explanation: 'Valence Shell Electron Pair Repulsion (VSEPR) determines 3D molecular bond angles, such as 104.5° bent water vs 180° linear CO₂.',
      observations: 'Electron pair repulsion creates distinct symmetrical and polar 3D shapes.',
      results: 'Molecular shape directly governs polarity, boiling point, and solubility.'
    },

    // PHYSICS EXPERIMENTS
    {
      id: 'phys-electric-circuit',
      title: 'DC Electric Circuit, Switch & Ohm’s Law',
      category: 'Physics',
      difficulty: 'Easy',
      featured: true,
      lab: 'physics',
      mode: 'circuit',
      objective: 'Build and test a closed DC electric circuit with a battery, switch, copper wires, and filament bulb.',
      materials: ['3D DC Battery Pack (1.5V–12V)', 'Copper Conducting Wires', 'Toggle ON/OFF Switch', 'Incandescent Filament Bulb'],
      steps: [
        'Select "Electric Circuit" in Physics Lab.',
        'Flip the ON/OFF switch to close the circuit.',
        'Adjust Battery Voltage (V) and Bulb Resistance (Ω) to watch current (I = V/R), electron flow, and bulb glow.'
      ],
      explanation: 'Electric current flows only in a closed conducting loop. By Ohm’s Law (I = V / R), higher voltage or lower resistance increases current and thermal power (P = V × I) illuminating the bulb.',
      observations: 'Opening the switch stops electron spheres immediately and dims the filament; increasing voltage brightens the bulb.',
      results: 'Verified closed-loop conduction and linear proportionality between voltage and current.'
    },
    {
      id: 'phys-gravity-drop',
      title: 'Planetary Gravity & Free-Fall Acceleration',
      category: 'Physics',
      difficulty: 'Easy',
      featured: true,
      lab: 'physics',
      mode: 'gravity',
      objective: 'Compare free-fall acceleration of two different masses across Earth, Moon, Mars, and Jupiter, with and without air resistance.',
      materials: ['3D Vacuum/Air Drop Tower', 'Heavy Iron Sphere & Light Feather/Cork Sphere', 'Gravity Selector', 'Digital Timer'],
      steps: [
        'Open the "Gravity Simulator" tab in Physics Lab.',
        'Choose a planetary body (Earth, Moon, Mars, or Jupiter) and drop height.',
        'Toggle Air Resistance OFF (vacuum) vs ON, then click "Drop Spheres".'
      ],
      explanation: 'In a vacuum, all objects fall at the same acceleration regardless of mass because gravitational force scales with mass (a = F/m = g). Air drag slows low-density objects more strongly.',
      observations: 'Without air resistance, both spheres hit the platform simultaneously; with air drag, the light sphere lags behind.',
      results: 'Confirmed Galileo’s principle of equivalence and planetary g differences.'
    },
    {
      id: 'phys-newtons-laws',
      title: 'Newton’s Three Laws of Motion',
      category: 'Physics',
      difficulty: 'Medium',
      featured: false,
      lab: 'physics',
      mode: 'newton',
      objective: 'Test inertia (1st Law), F = m × a acceleration (2nd Law), and equal-and-opposite reaction forces (3rd Law).',
      materials: ['Low-Friction Dynamics Track', '3D Mass Carts', 'Applied Force Thruster', 'Velocity & Acceleration Readout'],
      steps: [
        'Open the "Newton’s Laws" tab in Physics Lab.',
        'Choose Law 1 (Inertia), Law 2 (F = ma), or Law 3 (Action–Reaction).',
        'Adjust Force and Mass sliders and press "Launch Simulation".'
      ],
      explanation: '1st Law: Objects maintain constant velocity unless acted on by a net force. 2nd Law: Acceleration equals net force divided by mass (a = F/m). 3rd Law: Every force has an equal and opposite reaction force.',
      observations: 'Doubling mass halves acceleration for the same force; twin carts recoil in opposite directions with momentum conservation.',
      results: 'Verified F = ma quantitatively and observed action–reaction symmetry.'
    },
    {
      id: 'phys-optics-refraction',
      title: 'Optics: Laser Reflection & Snell’s Law Refraction',
      category: 'Physics',
      difficulty: 'Medium',
      featured: false,
      lab: 'physics',
      mode: 'optics',
      objective: 'Measure angles of reflection and refraction as a laser beam hits a mirror or passes into water, glass, or diamond.',
      materials: ['3D Laser Emitter', 'Optical Glass/Water Block & Mirror', 'Angle of Incidence Dial', 'Medium Selector'],
      steps: [
        'Select "Reflection & Refraction" in Physics Lab.',
        'Adjust the Angle of Incidence slider (5° to 80°).',
        'Switch optical medium (Air, Water n=1.33, Glass n=1.52, Diamond n=2.42) and compare reflected vs refracted rays.'
      ],
      explanation: 'Reflection obeys θᵢ = θᵣ. Refraction bends light toward the normal when entering a denser optical medium according to Snell’s Law: n₁ sin(θ₁) = n₂ sin(θ₂).',
      observations: 'Higher refractive index bends the transmitted laser closer to the normal line.',
      results: 'Confirmed law of reflection and Snell’s refraction relationship.'
    },
    {
      id: 'phys-magnetic-field',
      title: '3D Magnetic Field Lines & Compass Probe',
      category: 'Physics',
      difficulty: 'Easy',
      featured: false,
      lab: 'physics',
      mode: 'magnet',
      objective: 'Visualize 3D dipole magnetic field loops around a bar magnet and test how a compass aligns with field lines.',
      materials: ['3D Alnico Bar Magnet (N/S)', 'Animated 3D Flux Loops', 'Movable Compass Needle', 'Polarity Flip Control'],
      steps: [
        'Open "Magnetic Field" in Physics Lab.',
        'Move the compass position slider around the bar magnet.',
        'Click "Flip Polarity" or toggle 3D Field Lines to observe field direction from North to South.'
      ],
      explanation: 'Magnetic field lines emerge from the North pole and curve back into the South pole, forming continuous closed loops. A compass needle aligns tangentially to the local field vector.',
      observations: 'Compass needle smoothly rotates 180° when magnet polarity is reversed.',
      results: 'Demonstrated magnetic dipole geometry and field directionality.'
    },
    {
      id: 'phys-simple-machines',
      title: 'Simple Machines: Lever & Mechanical Advantage',
      category: 'Physics',
      difficulty: 'Easy',
      featured: false,
      lab: 'physics',
      mode: 'machines',
      objective: 'Explore how moving a lever fulcrum or pulley/ramp reduces the effort force needed to lift a heavy load.',
      materials: ['3D Balanced Lever Beam', 'Adjustable Fulcrum', 'Load Mass & Effort Force Controls'],
      steps: [
        'Open "Simple Machines" in Physics Lab.',
        'Switch between Class-1 Lever, Pulley System, and Inclined Plane.',
        'Adjust fulcrum position or ramp angle and observe Mechanical Advantage (MA).'
      ],
      explanation: 'Simple machines multiply applied force by trading larger effort distance for smaller load displacement, conserving energy (Work = Force × Distance).',
      observations: 'Placing the fulcrum closer to the load dramatically reduces the effort required to balance or lift it.',
      results: 'Calculated Ideal Mechanical Advantage (IMA) in real time.'
    },

    // BIOLOGY EXPERIMENTS
    {
      id: 'bio-human-anatomy',
      title: '3D Human Anatomy & Vital Organ Systems',
      category: 'Biology',
      difficulty: 'Easy',
      featured: true,
      lab: 'biology',
      mode: 'human_body',
      objective: 'Explore the 3D human body and inspect the heart, brain, lungs, and skeletal framework.',
      materials: ['Interactive 3D Human Body Model', 'Organ Inspector Panel', 'Rotation & Zoom Controls'],
      steps: [
        'Open Biology Lab and ensure "Human Body" is selected.',
        'Click directly on the Heart, Brain, Lungs, or Skeleton in 3D (or use the quick-select buttons).',
        'Inspect each organ’s function, description, and biological facts.'
      ],
      explanation: 'Human organ systems collaborate continuously: the brain coordinates neural signals, lungs exchange O₂/CO₂, the heart pumps blood, and the skeleton supports and protects internal organs.',
      observations: 'Heart exhibits rhythmic systolic contraction while lungs expand during simulated respiration.',
      results: 'Identified structure-function relationships of four major human organ systems.'
    },
    {
      id: 'bio-dna-helix',
      title: 'DNA Double Helix & Complementary Base Pairing',
      category: 'Biology',
      difficulty: 'Medium',
      featured: true,
      lab: 'biology',
      mode: 'dna',
      objective: 'Examine the 3D twisted-ladder architecture of DNA and identify Adenine-Thymine and Cytosine-Guanine base pairs.',
      materials: ['3D DNA Double Helix Model', 'Color-Coded Base Pair Rungs', 'Zoom & Rotation Controls'],
      steps: [
        'Select "DNA Double Helix" in Biology Lab.',
        'Rotate and zoom along the sugar-phosphate backbone.',
        'Click the backbone or base-pair rungs to read genetic coding details.'
      ],
      explanation: 'DNA stores hereditary instructions using two antiparallel sugar-phosphate strands joined by hydrogen-bonded nitrogenous bases: A pairs with T, and C pairs with G.',
      observations: 'A complete helical turn spans roughly 10 base pairs with uniform rungs between twisted backbones.',
      results: 'Observed complementary base-pairing rules fundamental to DNA replication.'
    },
    {
      id: 'bio-cell-microscope',
      title: 'Plant vs Animal Cell Structure Under Virtual Microscope',
      category: 'Biology',
      difficulty: 'Easy',
      featured: true,
      lab: 'microscope',
      mode: 'plant_cell',
      objective: 'Compare eukaryotic plant and animal cells at 40x to 1000x magnification and identify key organelles.',
      materials: ['Virtual Compound Microscope', 'Prepared Plant Cell Slide', 'Prepared Animal Cell Slide', 'Focus & Illumination Controls'],
      steps: [
        'Navigate to Virtual Microscope.',
        'Switch between Plant Cell and Animal Cell samples.',
        'Adjust magnification (40x, 100x, 400x, 1000x), fine focus, and click organelles to read their roles.'
      ],
      explanation: 'Both plant and animal cells have a nucleus, mitochondria, and cell membrane, whereas plant cells uniquely possess a rigid cellulose cell wall, chloroplasts for photosynthesis, and a large central vacuole.',
      observations: 'Rectangular green plant cells display chloroplasts and thick walls; rounded animal cells lack cell walls and chloroplasts.',
      results: 'Distinguished shared eukaryotic organelles from plant-specific structures.'
    },

    // SPACE / ASTRONOMY EXPERIMENTS
    {
      id: 'space-solar-system',
      title: '3D Solar System Orbits & Planetary Comparison',
      category: 'Space',
      difficulty: 'Easy',
      featured: true,
      lab: 'space',
      mode: 'solar_system',
      objective: 'Explore all 8 planets, the Sun, Earth’s Moon, and starfields in 3D, comparing orbital periods and planetary scale.',
      materials: ['Interactive 3D Solar System', 'Orbital Speed Slider', 'Pause/Resume & Camera Reset Controls'],
      steps: [
        'Open Space Lab.',
        'Click any celestial body (Sun through Neptune, or the Moon) in 3D or via the quick planet bar.',
        'Adjust orbital speed and compare inner rocky planets with outer gas/ice giants.'
      ],
      explanation: 'Planets orbit the Sun along elliptical paths governed by gravity (Kepler’s Laws). Inner planets complete orbits much faster than distant outer giants.',
      observations: 'Mercury races around the Sun rapidly while Saturn displays its iconic ring system and Earth carries its orbiting Moon.',
      results: 'Verified orbital period increases sharply with heliocentric distance.'
    },
    {
      id: 'space-earth-moon',
      title: 'Earth–Moon Orbital System & Lunar Illumination',
      category: 'Space',
      difficulty: 'Medium',
      featured: false,
      lab: 'space',
      mode: 'moon_focus',
      objective: 'Focus on the Earth–Moon pair in Space Lab to understand lunar orbital motion and why Moon phases occur.',
      materials: ['3D Earth & Moon Model', 'Solar Light Source', 'Zoom & Speed Controls'],
      steps: [
        'In Space Lab, select Earth or Moon from the quick-focus bar.',
        'Zoom in to watch the Moon revolve around Earth.',
        'Observe how sunlight always illuminates half of the Moon as its angle relative to Earth changes.'
      ],
      explanation: 'The Moon does not emit its own visible light; it reflects sunlight. As it orbits Earth roughly every 27.3 days (sidereal) / 29.5 days (synodic), we view different fractions of its lit hemisphere.',
      observations: 'One side of the Moon faces the Sun while Earth rotates on its axis inside the same orbital plane.',
      results: 'Connected orbital geometry to the cyclic lunar phase pattern.'
    }
  ];
})(window.VSL = window.VSL || {});
