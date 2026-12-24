import { icons } from "../assets/icons.js";

// Master Registry of Virtual Laboratories (Classified by Chemistry, Physics, Biology)
// Adding new labs here or via registerVirtualLab() automatically categorizes and sorts them alphabetically (A-Z).
export const VIRTUAL_LABS_REGISTRY = [
  // Chemistry Laboratories
  { id: "titration", subject: "chem", title: "Acid-Base Titration", icon: icons.titration, ariaLabel: "Acid-Base Titration Virtual Lab", href: "#labs/titration" },
  { id: "beerlambert", subject: "chem", title: "Beer-Lambert Law", icon: icons.beerLambert, ariaLabel: "Spectrophotometry and Beer-Lambert Law Lab", href: "#labs/beerlambert" },
  { id: "calorimetry", subject: "chem", title: "Calorimetry & ΔH", icon: icons.calorimetry, ariaLabel: "Calorimetry and Thermochemistry Virtual Lab", href: "#labs/calorimetry" },
  { id: "kinetics", subject: "chem", title: "Chemical Kinetics & Rates", icon: icons.reactionKinetics, ariaLabel: "Chemical Kinetics and Reaction Rates Lab", href: "#labs/kinetics" },
  { id: "chromatography", subject: "chem", title: "Chromatography & Rf Separation", icon: icons.chromatography || icons.titration, ariaLabel: "Thin-Layer, Column and HPLC Chromatography Lab", href: "#labs/chromatography" },
  { id: "colligative", subject: "chem", title: "Colligative Properties", icon: icons.colligative, ariaLabel: "Colligative Properties and Freezing Point Lab", href: "#labs/colligative" },
  { id: "electrochem", subject: "chem", title: "Electrochemistry & Voltaic", icon: icons.electrochem, ariaLabel: "Electrochemistry and Voltaic Cells Lab", href: "#labs/electrochem" },
  { id: "equilibrium", subject: "chem", title: "Equilibrium & Le Chatelier", icon: icons.equilibrium, ariaLabel: "Chemical Equilibrium and Le Chatelier Lab", href: "#labs/equilibrium" },
  { id: "flametest", subject: "chem", title: "Flame Test & Spectroscopy", icon: icons.flameTest, ariaLabel: "Flame Test and Atomic Emission Spectroscopy Lab", href: "#labs/flametest" },
  { id: "gaslaws", subject: "chem", title: "Gas Laws & Kinetic Theory", icon: icons.gasLaws, ariaLabel: "Gas Laws and Kinetic Theory Lab", href: "#labs/gaslaws" },
  { id: "ptable", subject: "chem", title: "Interactive Periodic Table", icon: icons.periodicTable, ariaLabel: "Interactive Periodic Table Lab", href: "#labs/ptable" },
  { id: "activityseries", subject: "chem", title: "Metal Activity Series", icon: icons.activitySeries, ariaLabel: "Metal Activity Series and Single Displacement Lab", href: "#labs/activityseries" },
  { id: "decay", subject: "chem", title: "Nuclear Decay & Kinetics", icon: icons.nuclearDecay, ariaLabel: "Radioactive Decay and Nuclear Kinetics Lab", href: "#labs/decay" },
  { id: "organic", subject: "chem", title: "Organic Mechanisms", icon: icons.organicReactions, ariaLabel: "Organic Reaction Mechanisms Lab", href: "#labs/organic" },
  { id: "precipitation", subject: "chem", title: "Precipitation & Solubility", icon: icons.precipitation, ariaLabel: "Precipitation and Solubility Rules Lab", href: "#labs/precipitation" },
  { id: "vsepr", subject: "chem", title: "VSEPR 3D Modeler", icon: icons.vsepr, ariaLabel: "VSEPR 3D Modeler Lab", href: "#labs/vsepr" },

  // Physics Laboratories
  { id: "arduino", subject: "phys", title: "Arduino & Microcontrollers", icon: icons.arduino || icons.circuit, ariaLabel: "Arduino Uno and Microcontroller Circuits Lab", href: "#labs/arduino" },
  { id: "electrostatics", subject: "phys", title: "Coulomb & Electric Fields", icon: icons.electrostatics, ariaLabel: "Coulomb's Law and Electrostatic Field Mapping Lab", href: "#labs/electrostatics" },
  { id: "circuits", subject: "phys", title: "DC Circuits & Ohm's Law", icon: icons.circuit, ariaLabel: "DC Circuits and Ohm's Law Lab", href: "#labs/circuits" },
  { id: "induction", subject: "phys", title: "Electromagnetic Induction & Faraday", icon: icons.induction, ariaLabel: "Electromagnetic Induction and Faraday Lab", href: "#labs/induction" },
  { id: "engine-piston", subject: "phys", title: "Engine Piston & Otto Cycle", icon: icons.enginePiston, ariaLabel: "Four-Stroke Engine Piston and Otto Cycle Lab", href: "#labs/engine-piston" },
  { id: "fluids", subject: "phys", title: "Fluid Dynamics & Buoyancy", icon: icons.fluidsBuoyancy, ariaLabel: "Fluid Dynamics and Buoyancy Lab", href: "#labs/fluids" },
  { id: "optics", subject: "phys", title: "Geometric Optics Ray Tracing", icon: icons.optics, ariaLabel: "Geometric Optics Ray Tracing Lab", href: "#labs/optics" },
  { id: "harmonic", subject: "phys", title: "Harmonic Motion & Hooke", icon: icons.harmonic, ariaLabel: "Harmonic Motion and Hooke's Law Lab", href: "#labs/harmonic" },
  { id: "projectile", subject: "phys", title: "Kinematics & Projectiles", icon: icons.projectile, ariaLabel: "Kinematics and Projectiles Virtual Lab", href: "#labs/projectile" },
  { id: "collisions", subject: "phys", title: "Linear Momentum & Collisions", icon: icons.collisions, ariaLabel: "Linear Momentum and Collisions Virtual Lab", href: "#labs/collisions" },
  { id: "magnetism", subject: "phys", title: "Magnetic Force & e/m", icon: icons.magnetism, ariaLabel: "Magnetic Force and Lorentz e/m Lab", href: "#labs/magnetism" },
  { id: "manual-gearbox", subject: "phys", title: "Manual Gearbox Transmission", icon: icons.manualGearbox, ariaLabel: "Manual Gearbox and Transmission Mechanics Lab", href: "#labs/manual-gearbox" },
  { id: "orbital", subject: "phys", title: "Orbital Mechanics & Kepler", icon: icons.orbital, ariaLabel: "Keplerian Orbital Mechanics and Gravitation Lab", href: "#labs/orbital" },
  { id: "photoelectric", subject: "phys", title: "Photoelectric Effect", icon: icons.photoelectric, ariaLabel: "Photoelectric Effect and Quantum Physics Lab", href: "#labs/photoelectric" },
  { id: "rotational", subject: "phys", title: "Rotational Dynamics", icon: icons.rotationalDynamics, ariaLabel: "Rotational Dynamics and Moment of Inertia Lab", href: "#labs/rotational" },
  { id: "resonance", subject: "phys", title: "Sound Resonance Tube", icon: icons.soundResonance, ariaLabel: "Acoustic Resonance Tube and Speed of Sound Lab", href: "#labs/resonance" },
  { id: "conduction", subject: "phys", title: "Thermal Conduction", icon: icons.thermalConduction, ariaLabel: "Thermal Conduction and Fourier Law Lab", href: "#labs/conduction" },
  { id: "waves", subject: "phys", title: "Wave Interference & Slits", icon: icons.waveInterference, ariaLabel: "Wave Interference and Slits Lab", href: "#labs/waves" },

  // Biology Laboratories - Suite Navigation href="#labs/anatomy"
  { id: "anatomy", subject: "bio", title: "4K Human Anatomy Atlas", icon: "🏛️", ariaLabel: "4K Human Anatomy Atlas and Histology Lab", href: "#labs/anatomy" },
  { id: "actionpotential", subject: "bio", title: "Action Potential Patch Clamp", icon: icons.actionPotential, ariaLabel: "Neurobiology and Action Potential Patch Clamp Lab", href: "#labs/actionpotential" },
  { id: "mitosis", subject: "bio", title: "Cell Cycle & Mitosis", icon: icons.mitosis, ariaLabel: "Cell Cycle and Mitosis Cytogenetics Lab", href: "#labs/mitosis" },
  { id: "osmosis", subject: "bio", title: "Cell Membrane & Osmosis", icon: icons.osmosis, ariaLabel: "Cell Membrane and Osmosis Virtual Lab", href: "#labs/osmosis" },
  { id: "respiration", subject: "bio", title: "Cellular Respiration", icon: icons.respiration, ariaLabel: "Cellular Respiration and Respirometer Lab", href: "#labs/respiration" },
  { id: "dnaprotein", subject: "bio", title: "DNA & Protein Synthesis", icon: icons.dna, ariaLabel: "DNA and Protein Synthesis Lab", href: "#labs/dnaprotein" },
  { id: "elisa", subject: "bio", title: "ELISA Immunoassay", icon: icons.elisa, ariaLabel: "ELISA Antigen-Antibody Immunoassay Lab", href: "#labs/elisa" },
  { id: "enzymes", subject: "bio", title: "Enzyme Kinetics", icon: icons.enzymes, ariaLabel: "Enzyme Kinetics and Catalysis Lab", href: "#labs/enzymes" },
  { id: "electrophoresis", subject: "bio", title: "Gel Electrophoresis", icon: icons.gelElectrophoresis, ariaLabel: "Agarose Gel Electrophoresis Lab", href: "#labs/electrophoresis" },
  { id: "antibiotic", subject: "bio", title: "Kirby-Bauer Antibiotic", icon: icons.antibiotic, ariaLabel: "Kirby-Bauer Antibiotic Resistance Lab", href: "#labs/antibiotic" },
  { id: "pcrcrispr", subject: "bio", title: "PCR & CRISPR Gene Editing", icon: icons.pcrCrispr || icons.dna, ariaLabel: "PCR Thermal Cycler and CRISPR-Cas9 Gene Editing Lab", href: "#labs/pcrcrispr" },
  { id: "photosynthesis", subject: "bio", title: "Photosynthesis & Bioenergetics", icon: icons.photosynthesis, ariaLabel: "Photosynthesis and Bioenergetics Lab", href: "#labs/photosynthesis" },
  { id: "transpiration", subject: "bio", title: "Plant Transpiration & Stomata", icon: icons.transpiration, ariaLabel: "Plant Transpiration Potometer and Stomata Lab", href: "#labs/transpiration" },
  { id: "ecology", subject: "bio", title: "Population Ecology", icon: icons.populationEcology, ariaLabel: "Population Ecology and Lotka-Volterra Lab", href: "#labs/ecology" },
  { id: "punnett", subject: "bio", title: "Punnett Genetics Cross", icon: icons.punnett, ariaLabel: "Punnett Genetics Cross Lab", href: "#labs/punnett" },
  { id: "microscope", subject: "bio", title: "Ultra-HD Microscope", icon: icons.microscope, ariaLabel: "Ultra-HD Microscope Virtual Lab", href: "#labs/microscope" }
];

export const LAB_SUBJECT_CONFIG = {
  chem: {
    id: "chem",
    label: "Chemistry",
    shortCode: "CHE",
    icon: "🧪",
    color: "#06b6d4",
    description: "Titration, Chromatography, Equilibrium, Gas Laws, Thermodynamics, VSEPR & Kinetics"
  },
  phys: {
    id: "phys",
    label: "Physics",
    shortCode: "PHY",
    icon: "⚛️",
    color: "#6366f1",
    description: "Kinematics, DC Circuits, Arduino, Wave Optics, Harmonic Motion & Quantum Phenomena"
  },
  bio: {
    id: "bio",
    label: "Biology",
    shortCode: "BIO",
    icon: "🧬",
    color: "#10b981",
    description: "4K Human Anatomy Atlas, PCR & CRISPR, Microscopy, Genetics, Enzymes & Bioenergetics"
  }
};

export function registerVirtualLab(labDef) {
  if (!labDef || !labDef.id) return;
  const idx = VIRTUAL_LABS_REGISTRY.findIndex(l => l.id === labDef.id);
  const entry = {
    href: `#labs/${labDef.id}`,
    ariaLabel: labDef.ariaLabel || `${labDef.title} Virtual Lab`,
    ...labDef
  };
  if (idx >= 0) {
    VIRTUAL_LABS_REGISTRY[idx] = { ...VIRTUAL_LABS_REGISTRY[idx], ...entry };
  } else {
    VIRTUAL_LABS_REGISTRY.push(entry);
  }
}

export function getClassifiedVirtualLabs() {
  const subjects = ["chem", "phys", "bio"];
  const result = {};

  subjects.forEach(sub => {
    const list = VIRTUAL_LABS_REGISTRY.filter(lab => (lab.subject || "phys").toLowerCase().startsWith(sub));
    // Sort strictly alphabetically by title (A to Z) using localeCompare
    list.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "base" }));
    result[sub] = list;
  });

  return result;
}
