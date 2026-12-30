/* VIRTUAL SCIENCE LAB 3D - Science Facts, Glossary & Help Center Data */
(function (VSL) {
  'use strict';

  VSL.SCIENCE_FACTS = [
    'A teaspoon of neutron star matter would weigh roughly 4 billion tons on Earth due to extreme atomic compression.',
    'Water is one of the very few substances whose solid form (ice) is less dense than its liquid form, allowing aquatic life to survive winter.',
    'Light from the Sun takes about 8 minutes and 20 seconds to travel 150 million kilometers to reach Earth.',
    'Human DNA inside every cell would stretch about 2 meters long if completely uncoiled, yet fits inside a nucleus 6 micrometers wide.',
    'Lightning heats the surrounding air to ~30,000 Kelvin — roughly five times hotter than the surface of the Sun.',
    'Venus spins so slowly on its axis that a single Venusian day (243 Earth days) is longer than its entire year (225 Earth days).',
    'Chloroplasts and mitochondria contain their own DNA, supporting the endosymbiotic theory of eukaryotic evolution.',
    'Sound travels more than four times faster in water (~1,480 m/s) than in air (~343 m/s) because water molecules are packed closer together.',
    'Table salt (NaCl) is made of two reactive elements — soft metal sodium and toxic gas chlorine — yet forms an essential nutrient crystal.',
    'A single red blood cell completes a full circuit around the human body in roughly 60 seconds.',
    'Diamond and pencil graphite are both made entirely of pure carbon atoms arranged in different crystal lattices.',
    'Because there is no atmosphere on the Moon, footprints left by astronauts can remain undisturbed for millions of years.'
  ];

  VSL.GLOSSARY = [
    { term: 'Acid-Base Indicator', field: 'Chemistry', def: 'A substance that changes color depending on the pH (acidity or alkalinity) of a solution.' },
    { term: 'ATP (Adenosine Triphosphate)', field: 'Biology', def: 'The primary energy-carrying molecule inside all living cells, produced mainly in mitochondria.' },
    { term: 'Astronomical Unit (AU)', field: 'Astronomy', def: 'Average distance between Earth and the Sun, approximately 149.6 million kilometers.' },
    { term: 'Chloroplast', field: 'Biology', def: 'Plant cell organelle containing chlorophyll that converts sunlight, CO₂, and water into sugar.' },
    { term: 'Covalent Bond', field: 'Chemistry', def: 'Chemical bond formed when two atoms share one or more pairs of outer-shell electrons.' },
    { term: 'Dissolution', field: 'Chemistry', def: 'Process in which a solute (like NaCl salt) separates into dispersed ions or molecules within a solvent.' },
    { term: 'DNA Double Helix', field: 'Biology', def: 'Twisted ladder-like molecule carrying hereditary instructions using A-T and C-G base pairs.' },
    { term: 'Electrolyte', field: 'Chemistry', def: 'A substance that produces electrically conducting mobile ions when dissolved in water.' },
    { term: 'Inertia', field: 'Physics', def: 'Tendency of an object to resist changes in its state of motion or rest (Newton’s First Law).' },
    { term: 'Ionic Bond', field: 'Chemistry', def: 'Electrostatic attraction between positively charged cations and negatively charged anions.' },
    { term: 'Magnetic Flux', field: 'Physics', def: 'Measure of the total magnetic field passing through a given surface area.' },
    { term: 'Mechanical Advantage', field: 'Physics', def: 'Ratio of output load force to input effort force provided by a simple machine.' },
    { term: 'Mitochondrion', field: 'Biology', def: 'Organelle responsible for aerobic cellular respiration and ATP energy synthesis.' },
    { term: 'Ohm’s Law', field: 'Physics', def: 'Relationship stating electric current equals voltage divided by resistance (I = V / R).' },
    { term: 'pH Scale', field: 'Chemistry', def: 'Logarithmic scale from 0 to 14 measuring hydrogen ion concentration (0–6 acidic, 7 neutral, 8–14 basic).' },
    { term: 'Precipitate', field: 'Chemistry', def: 'Insoluble solid particle that forms out of a liquid chemical reaction.' },
    { term: 'Refraction', field: 'Physics', def: 'Bending of light waves when crossing between media of different optical densities (Snell’s Law).' },
    { term: 'Retrograde Rotation', field: 'Astronomy', def: 'Spinning of a planet clockwise (opposite to most Solar System planets), seen on Venus and Uranus.' },
    { term: 'Turgor Pressure', field: 'Biology', def: 'Outward water pressure inside a plant cell vacuole pressing against the rigid cell wall.' },
    { term: 'Vacuole', field: 'Biology', def: 'Membrane-bound sac storing water, nutrients, or waste; very large in mature plant cells.' }
  ];

  VSL.HELP_ITEMS = [
    {
      q: 'How do I rotate and zoom 3D laboratories?',
      a: 'Click and drag (or touch-drag on mobile) inside any 3D canvas to orbit around models. Use your mouse wheel or the on-screen Zoom In / Zoom Out / Reset View HUD buttons at the bottom of each 3D viewport.'
    },
    {
      q: 'How do I inspect organs, planets, or cell organelles?',
      a: 'Click directly on any 3D planet in Space Lab, organ/part in Biology Lab, or organelle in the Virtual Microscope eyepiece. Quick-select buttons are also provided in the control panel for easy access on mobile screens.'
    },
    {
      q: 'How does Student Dashboard progress work?',
      a: 'Every experiment you mark as completed, favorite, or explore, along with all Science Quiz scores, is saved automatically in your browser’s localStorage — no account or login is required.'
    },
    {
      q: 'What is School Exhibition Mode?',
      a: 'Click "Exhibition Mode" in the top bar or homepage to enter a clean full-screen 10-slide presentation deck designed for science fair displays, complete with Next, Previous, keyboard arrow navigation, and quick jumps to live 3D demos.'
    },
    {
      q: 'What happens if WebGL is unavailable or I am offline?',
      a: 'Virtual Science Lab 3D includes an automatic WebGL check and 2D interactive simulation fallback so every experiment, quiz, and microscope remains functional even on older school hardware.'
    }
  ];
})(window.VSL = window.VSL || {});
