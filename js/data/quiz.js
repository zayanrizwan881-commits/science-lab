/* VIRTUAL SCIENCE LAB 3D - Complete Science Quiz Bank (4 Subjects x 3 Difficulties x 10 Questions = 120 Questions) */
(function (VSL) {
  'use strict';

  // Format: [question, [opt0, opt1, opt2, opt3], correctIndex, explanation]
  function mapQ(arr) {
    return arr.map((item) => ({ q: item[0], options: item[1], answer: item[2], explanation: item[3] }));
  }

  VSL.QUIZ_BANK = {
    Physics: {
      Easy: mapQ([
        ['What is the SI unit of electric current?', ['Volt', 'Ampere', 'Ohm', 'Watt'], 1, 'Electric current is measured in Amperes (A), named after André-Marie Ampère.'],
        ['Which force pulls objects toward the center of the Earth?', ['Magnetism', 'Friction', 'Gravity', 'Tension'], 2, 'Gravity is the attractive force between masses that pulls objects toward Earth’s center.'],
        ['What happens to a simple bulb circuit when the switch is OPEN?', ['Current increases', 'Bulb glows brighter', 'Current stops and bulb turns off', 'Battery reverses polarity'], 2, 'An open switch breaks the conducting loop, so electric current cannot flow.'],
        ['Which simple machine uses a rigid bar pivoting on a fulcrum?', ['Pulley', 'Lever', 'Wedge', 'Screw'], 1, 'A lever consists of a rigid beam rotating around a fixed pivot point called a fulcrum.'],
        ['According to Newton’s First Law, an object at rest stays at rest unless acted on by a:', ['Magnetic pole', 'Net external force', 'Constant temperature', 'Light ray'], 1, 'Newton’s First Law (Inertia) states velocity only changes when a net external force acts.'],
        ['If the angle of incidence on a flat mirror is 35°, what is the angle of reflection?', ['17.5°', '35°', '55°', '70°'], 1, 'The Law of Reflection states that the angle of reflection equals the angle of incidence.'],
        ['Which two magnetic poles attract each other?', ['North and North', 'South and South', 'North and South', 'None of them'], 2, 'Opposite magnetic poles (North and South) attract, while like poles repel.'],
        ['What is the approximate acceleration due to gravity on Earth’s surface?', ['1.62 m/s²', '3.72 m/s²', '9.81 m/s²', '24.8 m/s²'], 2, 'Earth’s standard surface gravitational acceleration is approximately 9.81 m/s².'],
        ['Which form of energy does a moving car possess because of its motion?', ['Kinetic energy', 'Nuclear energy', 'Chemical energy', 'Elastic potential energy'], 0, 'Kinetic energy is the energy an object possesses due to its motion (KE = ½mv²).'],
        ['In a vacuum with zero air resistance, which falls faster: a 10 kg iron ball or a 0.1 kg wooden ball?', ['10 kg iron ball', '0.1 kg wooden ball', 'Both fall at the same rate', 'Neither falls'], 2, 'Without air resistance, all objects accelerate equally under gravity regardless of mass.']
      ]),
      Medium: mapQ([
        ['According to Ohm’s Law, if a 12 V battery drives a 4 Ω resistor, what is the current?', ['0.33 A', '3 A', '8 A', '48 A'], 1, 'By Ohm’s Law, I = V / R = 12 V / 4 Ω = 3 A.'],
        ['When light travels from air (n = 1.00) into glass (n = 1.52), which way does it bend?', ['Away from the normal', 'Toward the normal', 'It does not bend', 'Back into air at 180°'], 1, 'Entering an optically denser medium slows light down and bends the ray toward the normal.'],
        ['A net force of 20 N pushes a 5 kg cart on a frictionless track. What is its acceleration?', ['0.25 m/s²', '4 m/s²', '15 m/s²', '100 m/s²'], 1, 'Newton’s Second Law gives a = F / m = 20 N / 5 kg = 4 m/s².'],
        ['Which law explains why a rocket moves upward as hot exhaust gases push downward?', ['Newton’s First Law', 'Newton’s Second Law', 'Newton’s Third Law', 'Snell’s Law'], 2, 'Newton’s Third Law: every action force has an equal and opposite reaction force.'],
        ['On which body does a 60 kg astronaut weigh the LEAST?', ['Earth', 'Jupiter', 'Mars', 'The Moon'], 3, 'The Moon has the weakest surface gravity (~1.62 m/s²) among the choices, so weight (m·g) is smallest there.'],
        ['Magnetic field lines outside a bar magnet point from:', ['South pole to North pole', 'North pole to South pole', 'Center to both ends', 'East to West only'], 1, 'Outside a magnet, magnetic field lines emerge from the North pole and enter the South pole.'],
        ['What is the Ideal Mechanical Advantage of a lever with effort arm 3.0 m and load arm 0.5 m?', ['1.5', '3.5', '6.0', '0.16'], 2, 'Ideal Mechanical Advantage of a lever equals Effort Arm / Load Arm = 3.0 / 0.5 = 6.0.'],
        ['What happens to electrical power (P = V²/R) if voltage across a fixed resistor is doubled?', ['Halves', 'Doubles', 'Quadruples (4×)', 'Stays unchanged'], 2, 'Because P = V² / R, doubling V increases power by 2² = 4 times.'],
        ['Which phenomenon causes a straw in a glass of water to appear bent at the surface?', ['Diffraction', 'Refraction', 'Polarization', 'Conduction'], 1, 'Refraction bends light rays exiting water into air, shifting the apparent position.'],
        ['What quantity stays constant when an object moves in a straight line with zero net force?', ['Momentum and velocity', 'Potential energy only', 'Acceleration only', 'Temperature'], 0, 'With zero net force, acceleration is zero, so velocity and momentum remain constant.']
      ]),
      Hard: mapQ([
        ['If n₁ = 1.00 (air), θ₁ = 30°, and n₂ = 1.50 (glass), what is sin(θ₂) according to Snell’s Law?', ['0.25', '0.333', '0.50', '0.75'], 1, 'n₁ sin(θ₁) = n₂ sin(θ₂) ⇒ 1.00 × sin(30°) = 1.50 × sin(θ₂) ⇒ 0.50 / 1.50 = 0.333.'],
        ['An object dropped from rest on Earth (g ≈ 10 m/s²) falls freely for 3 seconds. How far does it drop?', ['15 m', '30 m', '45 m', '90 m'], 2, 'Distance d = ½ g t² = 0.5 × 10 × 3² = 45 meters.'],
        ['Two carts of masses 2 kg and 4 kg push apart from rest by a compressed spring. If the 2 kg cart moves at 6 m/s, what is the 4 kg cart’s speed?', ['1.5 m/s', '3 m/s', '6 m/s', '12 m/s'], 1, 'By momentum conservation, m₁v₁ = m₂v₂ ⇒ 2 × 6 = 4 × v₂ ⇒ v₂ = 3 m/s.'],
        ['Why does a high-index material like diamond (n = 2.42) sparkle strongly?', ['It emits nuclear light', 'High refractive index gives a small critical angle for total internal reflection', 'It absorbs all blue light', 'It conducts electricity'], 1, 'A high refractive index creates a small critical angle (~24.4°), trapping and reflecting light internally.'],
        ['A 100 N load is pushed up a smooth 4 m inclined plane to a height of 1 m. What is the ideal effort force required?', ['25 N', '50 N', '100 N', '400 N'], 0, 'IMA = length / height = 4 / 1 = 4, so ideal effort = 100 N / 4 = 25 N.'],
        ['What is the SI unit of magnetic flux density (magnetic field strength B)?', ['Joule', 'Tesla', 'Coulomb', 'Hertz'], 1, 'Magnetic flux density B is measured in Teslas (T).'],
        ['If two identical 6 Ω resistors are connected in parallel across 12 V, what is the total current from the battery?', ['1 A', '2 A', '4 A', '12 A'], 2, 'Parallel R_eq = (6×6)/(6+6) = 3 Ω, so total current I = 12 V / 3 Ω = 4 A.'],
        ['Which physical quantity is represented by the area under a Force-vs-Displacement graph?', ['Power', 'Momentum', 'Mechanical Work', 'Impulse'], 2, 'Work equals the integral (area under curve) of force over displacement: W = ∫ F dx.'],
        ['What happens to terminal velocity of a falling sphere if air density increases?', ['Increases', 'Decreases', 'Becomes infinite', 'Turns negative'], 1, 'Higher air density increases drag force at lower speeds, reducing terminal velocity.'],
        ['A 2 kg mass accelerates at 3 m/s² while overcoming 4 N of friction. What applied force is pulling it?', ['2 N', '6 N', '10 N', '14 N'], 2, 'Net force = m·a = 6 N; F_applied − 4 N = 6 N ⇒ F_applied = 10 N.']
      ])
    },
    Chemistry: {
      Easy: mapQ([
        ['What is the chemical symbol for Water?', ['HO', 'H₂O', 'H₂O₂', 'OH₂'], 1, 'Each water molecule consists of two hydrogen atoms covalently bonded to one oxygen atom (H₂O).'],
        ['On the pH scale, what value represents a completely neutral solution like pure water at 25°C?', ['0', '5', '7', '14'], 2, 'pH 7 is neutral; values below 7 are acidic and values above 7 are basic/alkaline.'],
        ['What is the chemical formula of common table salt?', ['KCl', 'NaCl', 'CaCO₃', 'MgSO₄'], 1, 'Table salt is sodium chloride (NaCl), an ionic compound of Na⁺ and Cl⁻ ions.'],
        ['Which gas forms the gentle fizzing bubbles when vinegar reacts with baking soda?', ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Helium'], 2, 'Acetic acid reacts with sodium bicarbonate to release harmless carbon dioxide (CO₂) gas.'],
        ['Which particle in an atom carries a negative electrical charge?', ['Proton', 'Neutron', 'Electron', 'Nucleus'], 2, 'Electrons carry a -1 elementary charge; protons are +1 and neutrons are neutral.'],
        ['What is the atomic number of Carbon?', ['4', '6', '8', '12'], 1, 'Carbon has atomic number 6, meaning every carbon atom has 6 protons in its nucleus.'],
        ['Which element is liquid at standard room temperature and is a metal?', ['Bromine', 'Gallium', 'Mercury', 'Sodium'], 2, 'Mercury (Hg) is the only metal that is liquid at standard room temperature; bromine is a liquid nonmetal.'],
        ['A substance with pH 2 (such as lemon juice) is classified as:', ['Strongly acidic', 'Neutral', 'Weakly basic', 'Strongly basic'], 0, 'Low pH values (0–3) indicate high H⁺ concentration and strong acidity.'],
        ['Which family of elements on the far right of the Periodic Table is famously unreactive?', ['Alkali metals', 'Halogens', 'Noble gases', 'Lanthanides'], 2, 'Noble gases (Group 18: He, Ne, Ar, Kr, Xe, Rn, Og) have full outer electron shells.'],
        ['What happens when solid NaCl dissolves in pure water?', ['It turns into pure sodium metal', 'It separates into hydrated Na⁺ and Cl⁻ ions', 'It evaporates immediately', 'It becomes magnetic'], 1, 'Polar water molecules pull Na⁺ and Cl⁻ ions apart into an aqueous electrolyte solution.']
      ]),
      Medium: mapQ([
        ['What 3D molecular geometry does a water (H₂O) molecule have?', ['Linear (180°)', 'Bent (~104.5°)', 'Tetrahedral (109.5°)', 'Trigonal planar (120°)'], 1, 'Two lone electron pairs on oxygen push the two O–H bonds into a bent ~104.5° angle.'],
        ['Why does saltwater conduct electricity much better than pure distilled water?', ['Water freezes faster', 'Dissolved Na⁺ and Cl⁻ ions act as mobile charge carriers', 'Salt adds protons to the wires', 'Salt lowers water density'], 1, 'Free-moving positive and negative ions carry electric charge through the solution.'],
        ['Each decrease of 1 unit on the pH scale increases H⁺ ion concentration by a factor of:', ['2', '5', '10', '100'], 2, 'pH is logarithmic (pH = −log₁₀[H⁺]), so 1 unit corresponds to a 10× change.'],
        ['In a double-displacement reaction forming a solid from two clear liquids, the solid is called a:', ['Solvent', 'Catalyst', 'Precipitate', 'Isotope'], 2, 'An insoluble solid formed from mixing two aqueous solutions is a precipitate.'],
        ['Which type of chemical bond involves sharing pairs of electrons between nonmetal atoms?', ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bridge'], 1, 'Covalent bonds form when atoms share valence electron pairs, as in H₂O, CO₂, and CH₄.'],
        ['What is the molecular geometry of Methane (CH₄)?', ['Linear', 'Bent', 'Tetrahedral', 'Octahedral'], 2, 'Four identical C–H bonds arrange symmetrically at 109.5° in a tetrahedron.'],
        ['Which Group 1 alkali metal defines the modern SI standard for one second in atomic clocks?', ['Lithium', 'Sodium', 'Potassium', 'Cesium'], 3, 'Cesium-133 hyperfine microwave transitions define the SI second.'],
        ['In the Periodic Table, elements in the same vertical column (Group) generally share:', ['The same atomic mass', 'The same number of valence electrons and similar reactivity', 'The same number of neutrons', 'Identical melting points'], 1, 'Valence electron count governs chemical behavior across a vertical group.'],
        ['Which element is the only nonmetal that is liquid at room temperature?', ['Iodine', 'Bromine', 'Fluorine', 'Phosphorus'], 1, 'Bromine (Br₂) is a reddish-brown fuming liquid at room temperature.'],
        ['Phenolphthalein indicator turns bright magenta/pink in:', ['Strong acids', 'Pure distilled water', 'Basic / alkaline solutions (pH > 8.2)', 'Liquid nitrogen'], 2, 'Phenolphthalein is colorless in acidic/neutral solutions and turns pink-magenta in bases.']
      ]),
      Hard: mapQ([
        ['How many total chemical elements are currently confirmed in the modern Periodic Table?', ['92', '108', '114', '118'], 3, 'Elements 1 (Hydrogen) through 118 (Oganesson) complete all 7 periods of the Periodic Table.'],
        ['Why is Carbon Dioxide (CO₂) a nonpolar molecule even though C=O bonds are polar?', ['Carbon has no electrons', 'Its linear 180° geometry causes the two equal bond dipoles to cancel', 'Oxygen atoms repel each other magnetically', 'CO₂ is an ionic crystal'], 1, 'Symmetrical 180° linear arrangement cancels the opposing dipole vectors cleanly.'],
        ['What crystal structure does solid Sodium Chloride (NaCl) form?', ['Face-centered cubic (rock salt) lattice', 'Simple hexagonal sheet', 'Isolated diatomic gas pairs', 'Body-centered tetrahedral chain'], 0, 'Na⁺ and Cl⁻ ions alternate in a 6-coordinate face-centered cubic ionic lattice.'],
        ['If a solution has [H⁺] = 1 × 10⁻⁴ M at 25°C, what is its pOH?', ['4', '7', '10', '14'], 2, 'pH = 4, and since pH + pOH = 14 at 25°C, pOH = 14 − 4 = 10.'],
        ['Which element has the highest electrical conductivity at room temperature?', ['Copper', 'Gold', 'Silver', 'Aluminium'], 2, 'Silver (Ag) has the highest electrical conductivity of all elements, followed closely by copper.'],
        ['Which lanthanide element is essential for optical fiber amplifiers across the internet?', ['Erbium', 'Cerium', 'Lanthanum', 'Europium'], 0, 'Erbium-doped fiber amplifiers (EDFAs) boost optical signals without converting them to electricity.'],
        ['What distinguishes an exothermic dissolution from an endothermic one?', ['Exothermic releases heat to the water; endothermic absorbs heat and cools the water', 'Exothermic always produces gas', 'Endothermic never dissolves ions', 'Exothermic increases atomic number'], 0, 'When hydration energy exceeds lattice energy, net heat is released (exothermic); otherwise cooling occurs.'],
        ['Which post-transition element is named after Japan ("Nihon")?', ['Flerovium', 'Nihonium (Z=113)', 'Tennessine', 'Moscovium'], 1, 'Element 113, Nihonium (Nh), was discovered by researchers at RIKEN in Japan.'],
        ['In VSEPR theory, why is Ammonia (NH₃) trigonal pyramidal with a ~107° bond angle instead of 109.5°?', ['Hydrogen atoms attract each other', 'The single lone pair on nitrogen exerts greater repulsion than bonding pairs', 'Nitrogen forms double bonds with hydrogen', 'Ammonia has 5 valence protons'], 1, 'Lone-pair–bonding-pair repulsion compresses the three N–H bond angles from 109.5° to ~107°.'],
        ['Which metal has the highest melting point of any metallic element (3,422°C)?', ['Iron', 'Titanium', 'Platinum', 'Tungsten'], 3, 'Tungsten (W) melts at 3,422°C, ideal for incandescent filaments and aerospace nozzles.']
      ])
    },
    Biology: {
      Easy: mapQ([
        ['Which organ pumps blood through the human circulatory system?', ['Brain', 'Lungs', 'Heart', 'Kidney'], 2, 'The muscular four-chambered heart pumps oxygenated and deoxygenated blood continuously.'],
        ['Which organelle is known as the "powerhouse of the cell" because it makes ATP?', ['Nucleus', 'Mitochondrion', 'Vacuole', 'Golgi body'], 1, 'Mitochondria convert nutrients and oxygen into ATP energy for cellular work.'],
        ['Which structure is found in PLANT cells but NOT in animal cells?', ['Nucleus', 'Plasma membrane', 'Chloroplast and cell wall', 'Ribosome'], 2, 'Plant cells possess rigid cellulose cell walls and chloroplasts for photosynthesis.'],
        ['What is the primary job of the human lungs?', ['Digest proteins', 'Exchange oxygen and carbon dioxide', 'Store calcium', 'Produce white bone marrow'], 1, 'Lungs absorb oxygen into blood and release carbon dioxide waste via alveoli.'],
        ['How many bones make up an adult human skeleton?', ['106', '206', '306', '412'], 1, 'An adult human skeleton contains 206 bones supporting and protecting organs.'],
        ['What shape best describes a DNA molecule?', ['Flat triangle', 'Single straight rod', 'Double helix (twisted ladder)', 'Hollow sphere'], 2, 'DNA consists of two complementary strands coiled around each other in a double helix.'],
        ['Which organelle holds genetic DNA and acts as the control center of a eukaryotic cell?', ['Nucleus', 'Lysosome', 'Cell wall', 'Chloroplast'], 0, 'The nucleus encloses chromosomes and regulates gene expression.'],
        ['Which part of a microscope do you look through at the top?', ['Stage clip', 'Eyepiece (ocular lens)', 'Condenser', 'Diaphragm'], 1, 'The eyepiece (ocular lens) sits at the top and typically provides 10× magnification.'],
        ['Which organ system controls thoughts, memory, and reflexes?', ['Nervous system (Brain & spinal cord)', 'Digestive system', 'Skeletal system', 'Urinary system'], 0, 'The brain and nerves process sensory inputs and coordinate responses.'],
        ['What green pigment inside chloroplasts captures sunlight for photosynthesis?', ['Hemoglobin', 'Melanin', 'Chlorophyll', 'Keratin'], 2, 'Chlorophyll absorbs red and blue wavelengths of sunlight while reflecting green light.']
      ]),
      Medium: mapQ([
        ['In DNA base pairing, Adenine (A) always pairs with:', ['Cytosine (C)', 'Guanine (G)', 'Thymine (T)', 'Uracil (U) in double-stranded DNA'], 2, 'In DNA, A pairs with T (2 hydrogen bonds) and C pairs with G (3 hydrogen bonds).'],
        ['Which chamber of the human heart has the thickest muscular wall?', ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'], 3, 'The left ventricle pumps oxygenated blood through the aorta to the entire body.'],
        ['If a microscope uses a 10× eyepiece and a 40× objective lens, what is the total magnification?', ['50×', '100×', '400×', '4000×'], 2, 'Total magnification equals Eyepiece × Objective = 10 × 40 = 400×.'],
        ['Which brain region specifically coordinates balance, posture, and fine motor coordination?', ['Cerebellum', 'Medulla only', 'Pituitary gland', 'Corpus callosum'], 0, 'The cerebellum ("little brain") fine-tunes balance and smooth movement.'],
        ['What organelle modifies, sorts, and packages proteins into vesicles for secretion?', ['Golgi apparatus', 'Central vacuole', 'Cell wall', 'Centriole'], 0, 'The Golgi apparatus processes proteins arriving from the ER and dispatches them.'],
        ['Why do plant leaves wilt when a plant lacks water?', ['Chloroplasts dissolve', 'Central vacuoles lose turgor pressure against the cell wall', 'The nucleus shrinks to zero', 'Mitochondria stop moving'], 1, 'Water-filled central vacuoles create turgor pressure that keeps plant cells rigid.'],
        ['Which organelle contains digestive enzymes to recycle worn-out cell components?', ['Lysosome', 'Chloroplast', 'Nucleolus', 'Ribosome'], 0, 'Lysosomes break down cellular debris and macromolecules using hydrolytic enzymes.'],
        ['Which tiny air sacs inside the lungs perform O₂ and CO₂ gas diffusion?', ['Bronchi', 'Trachea rings', 'Alveoli', 'Cilia'], 2, 'Millions of thin-walled alveoli provide massive surface area for rapid diffusion.'],
        ['Why does the left human lung have 2 lobes while the right lung has 3 lobes?', ['To hold more air', 'To leave room for the heart tilting slightly left', 'Because the trachea is shorter on the left', 'Random variation'], 1, 'The cardiac notch accommodates the heart on the left side of the chest cavity.'],
        ['Where are new red blood cells primarily manufactured in adults?', ['Brainstem', 'Red bone marrow', 'Stomach lining', 'Cartilage'], 1, 'Hematopoietic stem cells in red bone marrow continuously produce blood cells.']
      ]),
      Hard: mapQ([
        ['How many hydrogen bonds hold a Cytosine–Guanine (C–G) DNA base pair together?', ['1', '2', '3', '4'], 2, 'C–G pairs form 3 hydrogen bonds, whereas A–T pairs form 2 hydrogen bonds.'],
        ['Which specialized cells in the heart’s right atrium act as the natural pacemaker (SA node)?', ['Alveolar cells', 'Sinoatrial nodal cells', 'Osteocytes', 'Schwann cells'], 1, 'The sinoatrial (SA) node generates rhythmic electrical impulses triggering each heartbeat.'],
        ['Which two eukaryotic organelles contain their own circular DNA and double membranes?', ['Golgi & Lysosome', 'Mitochondria & Chloroplasts', 'Vacuole & Peroxisome', 'Ribosome & ER'], 1, 'Endosymbiotic origin explains why mitochondria and chloroplasts carry circular DNA.'],
        ['What term describes the opposite 5′→3′ and 3′→5′ orientation of the two DNA strands?', ['Isotonic', 'Antiparallel', 'Hydrophobic', 'Symbiotic'], 1, 'The two sugar-phosphate backbones run in opposite chemical directions (antiparallel).'],
        ['Which structure in the brainstem regulates automatic breathing rhythm and heart rate?', ['Prefrontal cortex', 'Medulla oblongata', 'Cerebellar cortex', 'Hippocampus'], 1, 'The medulla oblongata controls vital autonomic reflexes including respiration and blood pressure.'],
        ['What structural polysaccharide makes up plant cell walls?', ['Chitin', 'Glycogen', 'Cellulose', 'Starch'], 2, 'Beta-1,4-linked glucose chains form tough cellulose microfibrils in plant cell walls.'],
        ['Why should a microscopist always focus with the 4× or 10× objective before switching to 40× or 100×?', ['To save electricity', 'Working distance is larger at low power, preventing lens-slide collisions', '40× lenses cannot see glass', 'Oil evaporates at 4×'], 1, 'High-power objectives sit very close to the slide; coarse focusing there risks cracking the slide.'],
        ['Rough Endoplasmic Reticulum looks "rough" under electron microscopy because it is studded with:', ['Lysosomes', 'Ribosomes', 'Chloroplasts', 'Microtubules'], 1, 'Membrane-bound ribosomes synthesize proteins directly into the rough ER lumen.'],
        ['Approximately what fraction of total body oxygen does the resting human brain consume?', ['~2%', '~5%', '~20%', '~65%'], 2, 'Despite being ~2% of body mass, the brain uses roughly 20% of resting oxygen and glucose.'],
        ['Which bone is the longest and strongest bone in the human skeleton?', ['Humerus', 'Tibia', 'Femur', 'Clavicle'], 2, 'The femur (thigh bone) supports body weight and withstands enormous compressive forces.']
      ])
    },
    Astronomy: {
      Easy: mapQ([
        ['Which star sits at the center of our Solar System?', ['Sirius', 'Proxima Centauri', 'The Sun', 'Polaris'], 2, 'The Sun is our Solar System’s central G-type star holding 99.86% of its mass.'],
        ['Which planet is closest to the Sun?', ['Venus', 'Mercury', 'Mars', 'Earth'], 1, 'Mercury orbits closest to the Sun at an average distance of 0.39 AU.'],
        ['Which planet is famous for its wide, bright icy ring system?', ['Jupiter', 'Mars', 'Saturn', 'Mercury'], 2, 'Saturn’s expansive rings are made of billions of water-ice and rock fragments.'],
        ['Why is Mars often called the "Red Planet"?', ['Lava oceans cover it', 'Iron oxide (rust) dust covers its surface', 'Its atmosphere is pure neon', 'It reflects Jupiter’s light'], 1, 'Oxidized iron minerals in Martian soil give the planet its rusty red color.'],
        ['How long does it take Earth to complete one full orbit around the Sun?', ['24 hours', '27.3 days', '365.25 days', '12 years'], 2, 'One Earth orbital year is approximately 365.25 days.'],
        ['Which is the largest planet in our Solar System?', ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], 2, 'Jupiter is a gas giant more than 11 times wider than Earth.'],
        ['What causes the Moon to shine brightly in the night sky?', ['Nuclear fusion inside the Moon', 'Reflected sunlight off its surface', 'Bioluminescent dust', 'Earth’s city lights'], 1, 'The Moon reflects sunlight; its changing angle relative to Earth produces lunar phases.'],
        ['Which planet is known as Earth’s "twin" in size yet is the hottest planet?', ['Mars', 'Venus', 'Mercury', 'Neptune'], 1, 'Venus has nearly Earth’s diameter but reaches ~465°C due to a dense CO₂ greenhouse atmosphere.'],
        ['What is the name of the galaxy that contains our Solar System?', ['Andromeda Galaxy', 'Milky Way Galaxy', 'Sombrero Galaxy', 'Whirlpool Galaxy'], 1, 'Our Solar System resides in the Orion Spur of the Milky Way spiral galaxy.'],
        ['Which planet appears deep blue and has supersonic winds over 2,000 km/h?', ['Uranus', 'Neptune', 'Mercury', 'Saturn'], 1, 'Neptune is the outermost major planet, known for intense winds and deep blue methane color.']
      ]),
      Medium: mapQ([
        ['What does 1 Astronomical Unit (AU) represent?', ['Distance from Earth to the Moon', 'Average distance from Earth to the Sun (~149.6 million km)', 'Diameter of the Sun', 'One light-year'], 1, '1 AU equals the mean Earth–Sun distance of ~149.6 million kilometers.'],
        ['Which two planets in our Solar System rotate backward (retrograde) compared to most others?', ['Mars & Jupiter', 'Venus & Uranus', 'Mercury & Neptune', 'Earth & Saturn'], 1, 'Venus spins backward slowly and Uranus is tilted ~98° sideways with retrograde spin.'],
        ['What is the Great Red Spot on Jupiter?', ['An active volcano', 'A giant persistent high-pressure storm larger than Earth', 'An iron crater', 'A captured asteroid'], 1, 'The Great Red Spot is a centuries-old anticyclonic storm in Jupiter’s southern hemisphere.'],
        ['Roughly how long does it take the Moon to orbit Earth once relative to the stars (sidereal period)?', ['7 days', '14 days', '27.3 days', '365 days'], 2, 'The Moon’s sidereal orbital period is ~27.3 days (synodic phase cycle is ~29.5 days).'],
        ['Why is Saturn’s average density remarkable among Solar System planets?', ['It is denser than iron', 'Its average density (0.687 g/cm³) is less than liquid water', 'It has zero mass', 'It is made of solid gold'], 1, 'Composed largely of hydrogen and helium, Saturn has a mean density below 1.0 g/cm³.'],
        ['Which planet hosts Olympus Mons, the tallest known volcano in the Solar System?', ['Venus', 'Earth', 'Mars', 'Mercury'], 2, 'Mars’s shield volcano Olympus Mons rises roughly 21.9 km high.'],
        ['Which gas gives Uranus and Neptune their blue-cyan appearance?', ['Nitrogen', 'Oxygen', 'Methane', 'Argon'], 2, 'Upper-atmosphere methane absorbs red wavelengths and scatters blue/cyan sunlight back.'],
        ['How long does light take to travel from the Sun to Earth?', ['1.3 seconds', '8 minutes 20 seconds', '4 hours', '1 year'], 1, 'At ~300,000 km/s, sunlight crosses 1 AU in ~500 seconds (8 min 20 sec).'],
        ['Which planet has the shortest day (fastest spin, under 10 hours)?', ['Mercury', 'Earth', 'Jupiter', 'Neptune'], 2, 'Jupiter completes one rotation in about 9 hours 55 minutes.'],
        ['What primarily causes ocean tides on Earth?', ['Earth’s magnetic field', 'Gravitational pull of the Moon (and Sun)', 'Solar flares', 'Plate tectonics'], 1, 'Differential lunar gravity creates tidal bulges in Earth’s oceans.']
      ]),
      Hard: mapQ([
        ['Which planet was discovered in 1846 after mathematical predictions based on gravitational perturbations of Uranus?', ['Uranus', 'Neptune', 'Pluto', 'Saturn'], 1, 'Urbain Le Verrier and John Couch Adams independently calculated Neptune’s position before telescopic confirmation.'],
        ['According to Kepler’s Third Law (T² ∝ a³), if a planet orbits at 4 AU from the Sun, what is its orbital period?', ['4 years', '8 years', '16 years', '64 years'], 1, 'T = a^(3/2) = 4^(3/2) = √64 = 8 Earth years.'],
        ['Why does Mercury experience extreme temperature swings (+430°C to -180°C)?', ['It has no internal core', 'It lacks a substantial atmosphere to retain or distribute heat', 'It orbits backward', 'It is made of ice'], 1, 'Without a blanketing atmosphere, daytime heat blasts the surface and escapes rapidly at night.'],
        ['What keeps the Moon always showing the same hemisphere toward Earth?', ['Solar wind pressure', 'Tidal locking (spin period equals orbital period)', 'Magnetic attraction', 'Zero rotation'], 1, 'Tidal friction synchronized the Moon’s rotation period with its orbital period around Earth.'],
        ['What approximate fraction of the Solar System’s total mass is contained in the Sun?', ['50%', '75%', '90%', '99.86%'], 3, 'The Sun accounts for 99.86% of the Solar System’s mass; Jupiter holds most of the remaining 0.14%.'],
        ['Which Saturnian moon possesses a thick nitrogen atmosphere and liquid hydrocarbon lakes?', ['Europa', 'Io', 'Titan', 'Triton'], 2, 'Titan is Saturn’s largest moon and the only moon with a dense atmosphere and surface liquids.'],
        ['Approximately how long is one orbital year on Neptune (~30.1 AU)?', ['29.5 Earth years', '84 Earth years', '164.8 Earth years', '248 Earth years'], 2, 'Neptune takes ~164.8 Earth years to complete one orbit around the Sun.'],
        ['What is the primary nuclear reaction powering the Sun’s core?', ['Uranium fission', 'Proton-proton hydrogen fusion into helium', 'Carbon combustion', 'Gravitational decay'], 1, 'The Sun fuses ~600 million tons of hydrogen into helium every second via the proton-proton chain.'],
        ['Which large moon of Neptune orbits backward (retrograde), suggesting it was captured from the Kuiper Belt?', ['Callisto', 'Enceladus', 'Triton', 'Phobos'], 2, 'Triton’s retrograde orbit indicates it is a captured Kuiper Belt object.'],
        ['Why must 3D Solar System visualizations use non-linear scale approximations?', ['Planets have no true radii', 'True AU distances are thousands of times larger than planet diameters, making true-scale planets invisible pixels', 'Light travels in curves', '3D graphics cannot render spheres'], 1, 'At true scale, Earth would be a sub-millimeter speck meters away from a basketball Sun.']
      ])
    }
  };
})(window.VSL = window.VSL || {});
