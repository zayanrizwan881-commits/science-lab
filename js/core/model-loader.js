/* VIRTUAL SCIENCE LAB 3D - Local 3D Model JSON Loader with Embedded Fallback */
(function (VSL) {
  'use strict';

  const FALLBACK_MODELS = {
    molecules: {
      H2O: {
        name: 'Water (H2O)', formula: 'H₂O', geometry: 'Bent (104.5°)',
        description: 'Polar covalent molecule essential for life and universal aqueous solutions.',
        atoms: [
          { el: 'O', pos: [0, 0.2, 0], radius: 0.55, color: '#ef4444' },
          { el: 'H', pos: [-0.85, -0.42, 0], radius: 0.34, color: '#f8fafc' },
          { el: 'H', pos: [0.85, -0.42, 0], radius: 0.34, color: '#f8fafc' }
        ],
        bonds: [[0, 1, 1], [0, 2, 1]]
      },
      CO2: {
        name: 'Carbon Dioxide (CO2)', formula: 'CO₂', geometry: 'Linear (180°)',
        description: 'Non-polar linear molecule produced in respiration and used by plants in photosynthesis.',
        atoms: [
          { el: 'C', pos: [0, 0, 0], radius: 0.52, color: '#64748b' },
          { el: 'O', pos: [-1.25, 0, 0], radius: 0.48, color: '#ef4444' },
          { el: 'O', pos: [1.25, 0, 0], radius: 0.48, color: '#ef4444' }
        ],
        bonds: [[0, 1, 2], [0, 2, 2]]
      },
      CH4: {
        name: 'Methane (CH4)', formula: 'CH₄', geometry: 'Tetrahedral (109.5°)',
        description: 'Simplest alkane hydrocarbon with four symmetrical single C–H covalent bonds.',
        atoms: [
          { el: 'C', pos: [0, 0, 0], radius: 0.52, color: '#64748b' },
          { el: 'H', pos: [0, 1.05, 0], radius: 0.32, color: '#f8fafc' },
          { el: 'H', pos: [0.99, -0.35, 0], radius: 0.32, color: '#f8fafc' },
          { el: 'H', pos: [-0.49, -0.35, 0.86], radius: 0.32, color: '#f8fafc' },
          { el: 'H', pos: [-0.49, -0.35, -0.86], radius: 0.32, color: '#f8fafc' }
        ],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]
      },
      NaCl: {
        name: 'Sodium Chloride Lattice Unit (NaCl)', formula: 'NaCl', geometry: 'Face-Centered Cubic Crystal',
        description: 'Ionic crystal lattice formed by electrostatic attraction between Na⁺ cations and Cl⁻ anions.',
        atoms: [
          { el: 'Na+', pos: [-0.65, -0.65, -0.65], radius: 0.38, color: '#a855f7' },
          { el: 'Cl-', pos: [0.65, -0.65, -0.65], radius: 0.48, color: '#22c55e' },
          { el: 'Cl-', pos: [-0.65, 0.65, -0.65], radius: 0.48, color: '#22c55e' },
          { el: 'Na+', pos: [0.65, 0.65, -0.65], radius: 0.38, color: '#a855f7' },
          { el: 'Cl-', pos: [-0.65, -0.65, 0.65], radius: 0.48, color: '#22c55e' },
          { el: 'Na+', pos: [0.65, -0.65, 0.65], radius: 0.38, color: '#a855f7' },
          { el: 'Na+', pos: [-0.65, 0.65, 0.65], radius: 0.38, color: '#a855f7' },
          { el: 'Cl-', pos: [0.65, 0.65, 0.65], radius: 0.48, color: '#22c55e' }
        ],
        bonds: [[0,1,1],[0,2,1],[0,4,1],[1,3,1],[1,5,1],[2,3,1],[2,6,1],[3,7,1],[4,5,1],[4,6,1],[5,7,1],[6,7,1]]
      },
      NH3: {
        name: 'Ammonia (NH3)', formula: 'NH₃', geometry: 'Trigonal Pyramidal (107°)',
        description: 'Nitrogen atom bonded to three hydrogens with one lone electron pair at the apex.',
        atoms: [
          { el: 'N', pos: [0, 0.35, 0], radius: 0.5, color: '#3b82f6' },
          { el: 'H', pos: [0.86, -0.25, 0], radius: 0.32, color: '#f8fafc' },
          { el: 'H', pos: [-0.43, -0.25, 0.75], radius: 0.32, color: '#f8fafc' },
          { el: 'H', pos: [-0.43, -0.25, -0.75], radius: 0.32, color: '#f8fafc' }
        ],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]]
      }
    }
  };

  let cachedMolecules = null;

  async function loadMolecules() {
    if (cachedMolecules) return cachedMolecules;
    try {
      const res = await fetch('assets/models/molecules.json');
      if (res.ok) {
        const json = await res.json();
        cachedMolecules = json.molecules || FALLBACK_MODELS.molecules;
        return cachedMolecules;
      }
    } catch (err) {
      // Expected on file:// protocol due to browser CORS; seamlessly use embedded model data
    }
    cachedMolecules = FALLBACK_MODELS.molecules;
    return cachedMolecules;
  }

  VSL.ModelLoader = { loadMolecules, FALLBACK_MODELS };
})(window.VSL = window.VSL || {});
