/* VIRTUAL SCIENCE LAB 3D - Biology Models & Virtual Microscope Data */
(function (VSL) {
  'use strict';

  VSL.BIOLOGY_MODELS = {
    human_body: {
      id: 'human_body',
      name: 'Human Body Overview',
      summary: 'Interactive 3D anatomical overview featuring clickable Heart, Brain, Lungs, and Skeleton.',
      parts: {
        brain: {
          name: 'Human Brain',
          function: 'Central command center for thoughts, memory, senses, and involuntary survival functions.',
          description: 'Composed of ~86 billion neurons organized into the cerebrum, cerebellum, and brainstem.',
          facts: [
            'Uses roughly 20% of the body’s total oxygen and energy despite weighing ~1.4 kg.',
            'Neural signals can travel at speeds over 100 meters per second along myelinated axons.'
          ]
        },
        heart: {
          name: 'Human Heart',
          function: 'Muscular four-chambered pump circulating oxygenated and deoxygenated blood throughout the body.',
          description: 'Contains right & left atria and right & left ventricles separated by one-way valves.',
          facts: [
            'Beats roughly 100,000 times every day, pumping about 7,500 liters of blood.',
            'The left ventricle has the thickest muscular wall because it pumps blood to the entire body.'
          ]
        },
        lungs: {
          name: 'Human Lungs',
          function: 'Gas exchange organs absorbing oxygen (O₂) into blood and expelling carbon dioxide (CO₂).',
          description: 'Spongy paired organs housing hundreds of millions of microscopic alveoli sacs.',
          facts: [
            'The right lung has 3 lobes while the left lung has 2 lobes to make space for the heart.',
            'If flattened out, human alveolar surface area covers roughly the size of a tennis court.'
          ]
        },
        skeleton: {
          name: 'Human Skeleton',
          function: 'Provides structural support, protects vital organs, anchors muscles, and produces blood cells.',
          description: 'An adult human skeleton consists of 206 bones including skull, spine, ribcage, and limbs.',
          facts: [
            'Bone marrow inside long and flat bones produces millions of red blood cells every second.',
            'The femur (thigh bone) is the longest and strongest bone in the human body.'
          ]
        }
      }
    },
    heart: {
      id: 'heart',
      name: '3D Heart Model',
      summary: 'Detailed beating 3D heart showing chambers, aorta, and pulmonary vessels.',
      parts: {
        left_ventricle: {
          name: 'Left Ventricle & Systemic Pump',
          function: 'Pumps oxygen-rich blood into the aorta to reach all body tissues.',
          description: 'Thickest myocardial chamber capable of generating high arterial pressure.',
          facts: ['Normal resting cardiac output is ~5 liters per minute.']
        },
        aorta: {
          name: 'Aorta & Major Vessels',
          function: 'Largest elastic artery carrying oxygenated blood out of the heart.',
          description: 'Arches above the heart and branches toward the head, arms, and lower body.',
          facts: ['Elastic walls stretch during heartbeat to smooth blood flow.']
        },
        atria: {
          name: 'Atria (Receiving Chambers)',
          function: 'Receive returning blood from veins and pass it into the ventricles.',
          description: 'Right atrium receives body venous blood; left atrium receives oxygenated blood from lungs.',
          facts: ['Contains the sinoatrial (SA) node — the heart’s natural pacemaker.']
        }
      }
    },
    brain: {
      id: 'brain',
      name: '3D Brain Model',
      summary: 'Interactive 3D cerebrum hemispheres, cerebellum, and brainstem.',
      parts: {
        cerebrum: {
          name: 'Cerebral Cortex (Left & Right Hemispheres)',
          function: 'Controls reasoning, language, vision, voluntary movement, and memory.',
          description: 'Folded outer layer (gyri and sulci) that maximizes neural surface area.',
          facts: ['Left hemisphere mostly controls the right side of the body and vice versa.']
        },
        cerebellum: {
          name: 'Cerebellum',
          function: 'Coordinates balance, posture, and smooth motor precision.',
          description: 'Located beneath the back of the cerebrum ("little brain").',
          facts: ['Contains over half of all neurons in the entire brain despite its compact size.']
        },
        brainstem: {
          name: 'Brainstem',
          function: 'Regulates automatic life functions like breathing, heart rate, and blood pressure.',
          description: 'Connects the brain to the spinal cord.',
          facts: ['Works continuously even during deep sleep.']
        }
      }
    },
    lungs: {
      id: 'lungs',
      name: '3D Lungs & Trachea',
      summary: 'Animated breathing respiratory tree showing trachea, bronchi, and twin lungs.',
      parts: {
        trachea: {
          name: 'Trachea & Bronchi',
          function: 'Airway conduit reinforced with cartilage rings guiding inhaled air to the lungs.',
          description: 'Branches into left and right primary bronchi and finer bronchioles.',
          facts: ['Cilia and mucus line the airway to trap dust and microbes.']
        },
        alveolar_lobes: {
          name: 'Lung Lobes & Alveoli',
          function: 'Facilitates passive diffusion of O₂ into capillaries and CO₂ out.',
          description: 'Elastic tissues expand as the diaphragm contracts downward.',
          facts: ['Humans take approximately 20,000 breaths per day.']
        }
      }
    },
    skeleton: {
      id: 'skeleton',
      name: '3D Human Skeleton',
      summary: 'Interactive skeletal frame featuring skull, vertebral column, ribcage, and limbs.',
      parts: {
        skull: {
          name: 'Cranium (Skull)',
          function: 'Protects the delicate brain and sensory organs.',
          description: 'Fused cranial plates enclosing the brain cavity plus the hinged mandible.',
          facts: ['Newborns have soft fontanelles between skull plates to allow brain growth.']
        },
        ribcage: {
          name: 'Thoracic Ribcage',
          function: 'Shields the heart and lungs while flexing during breathing.',
          description: '12 pairs of curved ribs attached posteriorly to the spine and anteriorly to the sternum.',
          facts: ['The bottom two pairs are called floating ribs because they do not attach in front.']
        },
        spine: {
          name: 'Vertebral Column (Spine)',
          function: 'Supports upright posture and encases the spinal cord.',
          description: '33 vertebrae stacked with shock-absorbing intervertebral discs.',
          facts: ['You are slightly taller in the morning before gravity compresses spinal discs.']
        }
      }
    },
    plant_cell: {
      id: 'plant_cell',
      name: '3D Plant Cell',
      summary: 'Eukaryotic plant cell with rigid cell wall, chloroplasts, large vacuole, nucleus, and mitochondria.',
      parts: {
        cell_wall: {
          name: 'Cell Wall',
          function: 'Provides rigid structural strength and prevents osmotic bursting.',
          description: 'Tough outer layer made primarily of cellulose fibers.',
          facts: ['Gives plant stems and leaves the stiffness to stand upright.']
        },
        chloroplast: {
          name: 'Chloroplast',
          function: 'Captures sunlight to synthesize glucose from CO₂ and water (photosynthesis).',
          description: 'Double-membrane green organelle filled with chlorophyll-rich thylakoid stacks.',
          facts: ['Chloroplasts carry their own small circular DNA!']
        },
        vacuole: {
          name: 'Central Vacuole',
          function: 'Stores water, nutrients, and pigments while maintaining turgor pressure.',
          description: 'Large fluid-filled sac occupying up to 80% of a mature plant cell.',
          facts: ['Wilting happens when central vacuoles lose water pressure.']
        },
        nucleus: {
          name: 'Nucleus',
          function: 'Houses chromosomal DNA and coordinates gene expression.',
          description: 'Membrane-bound control organelle containing a dense nucleolus.',
          facts: ['Nuclear pores selectively transport RNA and proteins.']
        },
        mitochondrion: {
          name: 'Mitochondrion',
          function: 'Generates ATP chemical energy via cellular respiration.',
          description: 'Bean-shaped organelle with folded inner cristae.',
          facts: ['Plant cells need mitochondria too, especially at night when photosynthesis pauses.']
        }
      }
    },
    animal_cell: {
      id: 'animal_cell',
      name: '3D Animal Cell',
      summary: 'Flexible eukaryotic animal cell with nucleus, mitochondria, Golgi body, ER, and lysosomes.',
      parts: {
        membrane: {
          name: 'Plasma Membrane',
          function: 'Selectively regulates entry and exit of ions, nutrients, and wastes.',
          description: 'Flexible phospholipid bilayer embedded with transport proteins.',
          facts: ['Lacking a rigid wall lets animal cells adopt diverse shapes like neurons and muscle cells.']
        },
        nucleus: {
          name: 'Nucleus & Nucleolus',
          function: 'Stores genetic DNA and assembles ribosome subunits.',
          description: 'Spherical central organelle enclosed by a double nuclear envelope.',
          facts: ['Each human diploid cell holds ~2 meters of DNA packed into microscopic chromosomes.']
        },
        mitochondrion: {
          name: 'Mitochondria',
          function: 'Powerhouse converting glucose and oxygen into ATP energy.',
          description: 'Contains its own mitochondrial DNA inherited maternally.',
          facts: ['Active heart muscle cells contain thousands of mitochondria per cell.']
        },
        golgi: {
          name: 'Golgi Apparatus',
          function: 'Modifies, sorts, and packages proteins into vesicles for secretion.',
          description: 'Stack of flattened membrane-bound cisternae.',
          facts: ['Acts like the cell’s postal sorting and shipping hub.']
        },
        lysosome: {
          name: 'Lysosome',
          function: 'Digests worn-out organelles, macromolecules, and engulfed microbes.',
          description: 'Acidic vesicle packed with hydrolytic enzymes.',
          facts: ['Essential for cellular recycling (autophagy).']
        }
      }
    },
    dna: {
      id: 'dna',
      name: '3D DNA Double Helix',
      summary: 'Twisted double-stranded genetic molecule with sugar-phosphate rails and A–T / C–G rungs.',
      parts: {
        backbone: {
          name: 'Sugar-Phosphate Backbone',
          function: 'Provides structural stability to each DNA strand.',
          description: 'Alternating deoxyribose sugar and phosphate groups linked by phosphodiester bonds.',
          facts: ['The two strands run in opposite (antiparallel) 5′→3′ and 3′→5′ directions.']
        },
        at_pair: {
          name: 'Adenine – Thymine (A–T) Base Pair',
          function: 'Encodes genetic sequence via complementary double hydrogen bonding.',
          description: 'Purine Adenine always pairs specifically with pyrimidine Thymine.',
          facts: ['Joined by 2 hydrogen bonds.']
        },
        cg_pair: {
          name: 'Cytosine – Guanine (C–G) Base Pair',
          function: 'Encodes genetic sequence with extra thermal stability.',
          description: 'Pyrimidine Cytosine pairs exclusively with purine Guanine.',
          facts: ['Joined by 3 hydrogen bonds, making CG-rich DNA slightly harder to unzip.']
        }
      }
    },
    microscope: {
      id: 'microscope',
      name: '3D Laboratory Microscope',
      summary: 'Interactive 3D compound light microscope showing eyepiece, objectives, stage, and illuminator.',
      parts: {
        eyepiece: {
          name: 'Ocular Lens (Eyepiece)',
          function: 'Further magnifies the real image formed by the objective lens (typically 10×).',
          description: 'Top optical lens through which the observer views the magnified specimen.',
          facts: ['Total magnification = Eyepiece (10×) × Objective Lens (4×, 10×, 40×, or 100×).']
        },
        objectives: {
          name: 'Revolving Objective Lenses',
          function: 'Primary lenses closest to the slide providing 4×, 10×, 40×, or 100× magnification.',
          description: 'Mounted on a rotating nosepiece for quick magnification switching.',
          facts: ['High-power 100× objectives often use immersion oil to reduce light refraction.']
        },
        stage: {
          name: 'Mechanical Stage & Clips',
          function: 'Holds the glass specimen slide steady above the light condenser.',
          description: 'Includes precision X-Y knobs for scanning samples under high magnification.',
          facts: ['Always start focusing at the lowest magnification so the lens never strikes the slide.']
        },
        illuminator: {
          name: 'LED Sub-Stage Illuminator',
          function: 'Directs controlled bright light upward through translucent cellular specimens.',
          description: 'Paired with an iris diaphragm to tune contrast and brightness.',
          facts: ['Modern LEDs illuminate samples clearly without overheating living cells.']
        }
      }
    }
  };

  VSL.MICROSCOPE_SAMPLES = {
    plant_cell: {
      id: 'plant_cell',
      title: 'Plant Cell (Elodea / Onion Leaf)',
      subtitle: 'Eukaryotic cell with rigid cellulose wall, chloroplasts & central vacuole',
      background: '#082026',
      organelles: [
        { id: 'cw', name: 'Cell Wall', x: 0.5, y: 0.12, r: 0.08, color: '#34d399', role: 'Rigid cellulose outer barrier maintaining rectangular cell shape and preventing bursting.' },
        { id: 'nuc', name: 'Nucleus', x: 0.34, y: 0.42, r: 0.11, color: '#a855f7', role: 'Contains chromosomal DNA and directs protein synthesis and cell division.' },
        { id: 'vac', name: 'Central Vacuole', x: 0.58, y: 0.52, r: 0.18, color: '#38bdf8', role: 'Large water-filled sac generating turgor pressure to keep plant tissues crisp.' },
        { id: 'chl', name: 'Chloroplasts', x: 0.25, y: 0.66, r: 0.07, color: '#22c55e', role: 'Green chlorophyll organelles performing photosynthesis using sunlight and CO₂.' },
        { id: 'mit', name: 'Mitochondria', x: 0.72, y: 0.30, r: 0.06, color: '#f97316', role: 'Produces ATP cellular energy through aerobic respiration.' },
        { id: 'mem', name: 'Plasma Membrane', x: 0.17, y: 0.50, r: 0.06, color: '#facc15', role: 'Selectively permeable membrane tucked just inside the cell wall.' }
      ]
    },
    animal_cell: {
      id: 'animal_cell',
      title: 'Animal Cell (Human Cheek Epithelium)',
      subtitle: 'Flexible eukaryotic cell lacking cell wall & chloroplasts',
      background: '#170f2e',
      organelles: [
        { id: 'mem', name: 'Plasma Membrane', x: 0.5, y: 0.15, r: 0.07, color: '#38bdf8', role: 'Flexible phospholipid bilayer controlling nutrient intake and signaling.' },
        { id: 'nuc', name: 'Nucleus & Nucleolus', x: 0.5, y: 0.48, r: 0.14, color: '#c084fc', role: 'Houses genetic DNA and dark central nucleolus for ribosome production.' },
        { id: 'mit', name: 'Mitochondria', x: 0.29, y: 0.38, r: 0.07, color: '#fb7185', role: 'Double-membrane powerhouse converting glucose into ATP energy.' },
        { id: 'gol', name: 'Golgi Apparatus', x: 0.68, y: 0.62, r: 0.08, color: '#fbbf24', role: 'Flattened membrane stacks sorting and shipping proteins in vesicles.' },
        { id: 'lys', name: 'Lysosomes', x: 0.32, y: 0.68, r: 0.06, color: '#2dd4bf', role: 'Enzyme-filled sacs recycling worn organelles and digesting waste.' },
        { id: 'er', name: 'Endoplasmic Reticulum', x: 0.68, y: 0.36, r: 0.08, color: '#60a5fa', role: 'Folded membrane network synthesizing proteins (rough ER) and lipids (smooth ER).' }
      ]
    }
  };
})(window.VSL = window.VSL || {});
