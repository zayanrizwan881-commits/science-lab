/* VIRTUAL SCIENCE LAB 3D - Solar System & Space Dataset */
(function (VSL) {
  'use strict';

  // Visual radii and orbit distances are compressed logarithmically for 3D exhibition clarity.
  VSL.SPACE_BODIES = [
    {
      id: 'sun',
      name: 'The Sun',
      type: 'G-Type Main-Sequence Star',
      color: '#fbbf24',
      emissive: '#f97316',
      visualRadius: 2.3,
      orbitRadius: 0,
      orbitSpeed: 0,
      rotSpeed: 0.25,
      diameter: '1,392,700 km (109× Earth)',
      distanceFromSun: '0 AU (Center of Solar System)',
      orbitalPeriod: 'Orbits Milky Way center every ~230 million years',
      moons: '8 planets, 5+ dwarf planets, millions of asteroids',
      facts: [
        'Contains 99.86% of the entire mass of our Solar System.',
        'Fuses about 600 million tons of hydrogen into helium every second in its core.'
      ]
    },
    {
      id: 'mercury',
      name: 'Mercury',
      type: 'Terrestrial Planet',
      color: '#94a3b8',
      visualRadius: 0.32,
      orbitRadius: 4.1,
      orbitSpeed: 1.6,
      rotSpeed: 0.2,
      diameter: '4,879 km',
      distanceFromSun: '57.9 million km (0.39 AU)',
      orbitalPeriod: '88 Earth days',
      moons: '0',
      facts: [
        'Smallest planet in the Solar System and closest to the Sun.',
        'Temperatures swing from 430°C in daylight to -180°C at night due to almost no atmosphere.'
      ]
    },
    {
      id: 'venus',
      name: 'Venus',
      type: 'Terrestrial Planet',
      color: '#f59e0b',
      visualRadius: 0.52,
      orbitRadius: 5.7,
      orbitSpeed: 1.18,
      rotSpeed: -0.12,
      diameter: '12,104 km',
      distanceFromSun: '108.2 million km (0.72 AU)',
      orbitalPeriod: '225 Earth days',
      moons: '0',
      facts: [
        'Hottest planet (~465°C) because of its dense CO₂ runaway greenhouse atmosphere.',
        'Rotates backward (retrograde), so the Sun rises in the west and sets in the east.'
      ]
    },
    {
      id: 'earth',
      name: 'Earth',
      type: 'Terrestrial Planet',
      color: '#3b82f6',
      visualRadius: 0.56,
      orbitRadius: 7.7,
      orbitSpeed: 0.92,
      rotSpeed: 0.9,
      diameter: '12,742 km',
      distanceFromSun: '149.6 million km (1.00 AU)',
      orbitalPeriod: '365.25 days',
      moons: '1 (The Moon)',
      facts: [
        'Only known world with stable liquid oceans on its surface and life.',
        'Protected from solar wind by its magnetic dipole field generated in its liquid iron core.'
      ]
    },
    {
      id: 'moon',
      name: 'The Moon (Luna)',
      type: 'Natural Satellite of Earth',
      color: '#cbd5e1',
      visualRadius: 0.19,
      orbitRadius: 1.15,
      orbitSpeed: 3.4,
      rotSpeed: 0.4,
      parent: 'earth',
      diameter: '3,474 km',
      distanceFromSun: '~149.6 million km (384,400 km from Earth)',
      orbitalPeriod: '27.3 days around Earth',
      moons: 'Natural satellite',
      facts: [
        'Drives Earth’s ocean tides through gravitational pull.',
        'Tidally locked to Earth, always showing the same near side.'
      ]
    },
    {
      id: 'mars',
      name: 'Mars',
      type: 'Terrestrial Planet',
      color: '#ef4444',
      visualRadius: 0.42,
      orbitRadius: 9.8,
      orbitSpeed: 0.72,
      rotSpeed: 0.85,
      diameter: '6,779 km',
      distanceFromSun: '227.9 million km (1.52 AU)',
      orbitalPeriod: '687 Earth days',
      moons: '2 (Phobos & Deimos)',
      facts: [
        'Red color comes from iron oxide (rust) dust covering its surface.',
        'Home to Olympus Mons, a volcano roughly 3× taller than Mount Everest.'
      ]
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      type: 'Gas Giant',
      color: '#d97706',
      visualRadius: 1.25,
      orbitRadius: 13.0,
      orbitSpeed: 0.42,
      rotSpeed: 1.5,
      diameter: '139,820 km',
      distanceFromSun: '778.5 million km (5.20 AU)',
      orbitalPeriod: '11.86 Earth years',
      moons: '95 confirmed moons',
      facts: [
        'Largest planet in the Solar System with a Great Red Spot storm wider than Earth.',
        'Spins faster than any other planet — one Jovian day lasts under 10 hours.'
      ]
    },
    {
      id: 'saturn',
      name: 'Saturn',
      type: 'Gas Giant',
      color: '#eab308',
      visualRadius: 1.05,
      orbitRadius: 16.8,
      orbitSpeed: 0.30,
      rotSpeed: 1.35,
      hasRings: true,
      diameter: '116,460 km',
      distanceFromSun: '1.43 billion km (9.58 AU)',
      orbitalPeriod: '29.45 Earth years',
      moons: '146 confirmed moons (including Titan)',
      facts: [
        'Iconic ring system consists of billions of water-ice and rock particles.',
        'Average density is lower than liquid water (0.687 g/cm³).'
      ]
    },
    {
      id: 'uranus',
      name: 'Uranus',
      type: 'Ice Giant',
      color: '#22d3ee',
      visualRadius: 0.78,
      orbitRadius: 20.2,
      orbitSpeed: 0.21,
      rotSpeed: -1.0,
      hasFaintRing: true,
      diameter: '50,724 km',
      distanceFromSun: '2.87 billion km (19.2 AU)',
      orbitalPeriod: '84 Earth years',
      moons: '28 known moons',
      facts: [
        'Tilted sideways at ~98°, essentially rolling along its orbit around the Sun.',
        'Methane gas in its upper atmosphere absorbs red light, giving it a cyan glow.'
      ]
    },
    {
      id: 'neptune',
      name: 'Neptune',
      type: 'Ice Giant',
      color: '#2563eb',
      visualRadius: 0.75,
      orbitRadius: 23.2,
      orbitSpeed: 0.15,
      rotSpeed: 1.05,
      diameter: '49,244 km',
      distanceFromSun: '4.50 billion km (30.1 AU)',
      orbitalPeriod: '164.8 Earth years',
      moons: '16 known moons (including Triton)',
      facts: [
        'First planet predicted by mathematics before being seen through a telescope in 1846.',
        'Supersonic winds blow at speeds exceeding 2,000 km/h.'
      ]
    }
  ];
})(window.VSL = window.VSL || {});
