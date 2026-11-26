export type Domain = "bio" | "ai" | "hardware" | "economics";

export type EnclaveProject = {
  slug: string;
  title: string;
  tagline: string;
  domain: string;
  domainShort: string;
  domainKey: Domain;
  number: string;
  grade: string;
  fee: string;
  prerequisite?: string;
  summary: string;
  description: string;
  outcome: string;
  explore: string[];
  journey: { day: string; title: string; copy: string }[];
};

const sharedFriday = {
  day: "FRI",
  title: "Showcase",
  copy: "Demonstrate your creation, explain how it works and share what you learned.",
};

export const projects: EnclaveProject[] = [
  {
    slug: "magniclean",
    title: "MagniClean",
    tagline: "Clean polluted water with magnetic nanoparticles.",
    domain: "Biochemistry & Material Science",
    domainShort: "BIOCHEMISTRY",
    domainKey: "bio",
    number: "01",
    grade: "Grades 7–9",
    fee: "₹50,000 + GST",
    summary: "Make biodegradable hydrogel beads that capture textile dyes and can be recovered with a magnet.",
    description: "Develop biodegradable hydrogel beads embedded with magnetic iron oxide particles to remove synthetic dyes from contaminated water. Test adsorption, explore sustainable materials and recover the beads magnetically.",
    outcome: "A reusable, magnetically recoverable water-treatment prototype designed around textile dye pollution.",
    explore: ["Adsorption and water purification", "Sustainable material design", "Magnetic recovery and reuse"],
    journey: [
      { day: "MON", title: "Investigate", copy: "Study textile dye pollution and test how materials interact with coloured water." },
      { day: "TUE", title: "Formulate", copy: "Prepare biodegradable hydrogel mixtures and introduce magnetic particles." },
      { day: "WED", title: "Experiment", copy: "Compare dye removal, bead strength and recovery across formulations." },
      { day: "THU", title: "Refine", copy: "Improve the strongest prototype and document a repeatable process." },
      sharedFriday,
    ],
  },
  {
    slug: "farmsoap",
    title: "FarmSoap",
    tagline: "Make science that protects hands.",
    domain: "Biochemistry & Material Science",
    domainShort: "BIOCHEMISTRY",
    domainKey: "bio",
    number: "01",
    grade: "Grades 9–11",
    fee: "₹50,000 + GST",
    summary: "Explore pesticide chemistry and natural surfactants to formulate a soap for farmworkers’ hands.",
    description: "Develop a specialised hand soap designed to remove pesticide residues while remaining gentle on skin. Use bioinformatics tools to guide ingredient selection, then translate the chemistry into a practical formulation.",
    outcome: "A formulated soap prototype combining computational chemistry with hands-on product development.",
    explore: ["Pesticide chemistry", "Natural surfactants", "Bioinformatics-guided formulation"],
    journey: [
      { day: "MON", title: "Understand", copy: "Explore how pesticide residues behave and what an effective cleanser must do." },
      { day: "TUE", title: "Research", copy: "Use molecular information to compare surfactants and supporting ingredients." },
      { day: "WED", title: "Formulate", copy: "Make and evaluate candidate soap formulations." },
      { day: "THU", title: "Optimise", copy: "Balance cleansing performance, usability and a clear product rationale." },
      sharedFriday,
    ],
  },
  {
    slug: "spellmotion",
    title: "SpellMotion",
    tagline: "Cast spells with your movements.",
    domain: "Computer Science & AI",
    domainShort: "COMPUTER SCIENCE & AI",
    domainKey: "ai",
    number: "02",
    grade: "Grades 7–9",
    fee: "₹25,000 + GST",
    summary: "Build a wizard game that recognises arm and hand gestures through a webcam.",
    description: "Transform upper-limb rehabilitation exercises into an interactive wizard game. Use computer vision and a laptop webcam to recognise arm, shoulder and hand movements, then respond with visual and audio feedback.",
    outcome: "An interactive rehabilitation-inspired game that encourages movement through playful feedback.",
    explore: ["Computer vision", "Gesture recognition", "Interaction and game design"],
    journey: [
      { day: "MON", title: "Map movement", copy: "Explore how a webcam sees the body and choose useful gestures." },
      { day: "TUE", title: "Recognise", copy: "Build gesture logic that distinguishes deliberate arm and hand movements." },
      { day: "WED", title: "Make magic", copy: "Connect recognised movements to spells, sound and visual feedback." },
      { day: "THU", title: "Playtest", copy: "Tune responsiveness and shape the experience around clear movement." },
      sharedFriday,
    ],
  },
  {
    slug: "soundcipher",
    title: "SoundCipher",
    tagline: "Hide messages inside sound.",
    domain: "Computer Science & AI",
    domainShort: "COMPUTER SCIENCE & AI",
    domainKey: "ai",
    number: "02",
    grade: "Grades 9–11",
    fee: "₹25,000 + GST",
    prerequisite: "Python prerequisite",
    summary: "Encode images and text into audio, reveal them with spectrograms, and build a Python decoder.",
    description: "Build a secret messaging system that converts images, symbols and text into sound frequencies. Visualise the result as a spectrogram and investigate how background noise changes information recovery.",
    outcome: "A functional Python audio encoder and decoder for exchanging and revealing hidden messages.",
    explore: ["Signal processing", "Spectrograms", "Python encoding and decoding"],
    journey: [
      { day: "MON", title: "See sound", copy: "Explore frequency, amplitude and how spectrograms turn audio into images." },
      { day: "TUE", title: "Encode", copy: "Translate simple visual information into a structured sound signal." },
      { day: "WED", title: "Decode", copy: "Build Python tools that reconstruct hidden information from audio." },
      { day: "THU", title: "Stress test", copy: "Test noise, refine accuracy and create a secret transmission." },
      sharedFriday,
    ],
  },
  {
    slug: "reflectiq",
    title: "ReflectIQ",
    tagline: "Wear fashion that lights up.",
    domain: "Hardware & Embedded Systems",
    domainShort: "HARDWARE",
    domainKey: "hardware",
    number: "03",
    grade: "Grades 7–9",
    fee: "₹40,000 + GST",
    summary: "Create a backpack accessory that responds to darkness using light sensors and LEDs.",
    description: "Design a smart wearable accessory that improves pedestrian visibility in low-light environments. Combine an ambient-light sensor, a microcontroller and flexible LEDs in a practical fashion object.",
    outcome: "A functional smart-fashion accessory combining electronics, wearable design and pedestrian safety.",
    explore: ["Ambient-light sensing", "Microcontrollers and LEDs", "Wearable product design"],
    journey: [
      { day: "MON", title: "Sense light", copy: "Measure changing light levels and define when the accessory should respond." },
      { day: "TUE", title: "Build the circuit", copy: "Connect the sensor, controller and LEDs into a working system." },
      { day: "WED", title: "Design the wearable", copy: "Shape the electronics into a practical backpack or clothing accessory." },
      { day: "THU", title: "Test at dusk", copy: "Tune visibility, behaviour and physical construction." },
      sharedFriday,
    ],
  },
  {
    slug: "mindmusic",
    title: "MindMusic",
    tagline: "Control music using just your thoughts.",
    domain: "Hardware & Embedded Systems",
    domainShort: "HARDWARE",
    domainKey: "hardware",
    number: "03",
    grade: "Younger + Senior cohorts",
    fee: "₹60,000 + GST",
    prerequisite: "Python prerequisite",
    summary: "Use EEG, signal processing and machine learning to build an experimental music controller.",
    description: "Offered in both Younger and Senior cohorts, MindMusic develops a brain-computer interface that uses EEG signals to control music playback through deliberately practised mental tasks. Students process brainwave data and use machine learning to look for repeatable command patterns.",
    outcome: "An experimental EEG-based interface that attempts playback actions without conventional physical input.",
    explore: ["EEG and brainwave signals", "Filtering and feature extraction", "Machine-learning classification"],
    journey: [
      { day: "MON", title: "Read signals", copy: "Understand EEG data, noise and the limits of a brain-computer interface." },
      { day: "TUE", title: "Process", copy: "Filter signals and identify measurable features from mental tasks." },
      { day: "WED", title: "Classify", copy: "Train a simple model to distinguish repeatable signal patterns." },
      { day: "THU", title: "Connect", copy: "Map model output to music controls and evaluate reliability." },
      sharedFriday,
    ],
  },
  {
    slug: "mandi-mitra",
    title: "Mandi Mitra",
    tagline: "Help farmers make smarter selling decisions.",
    domain: "Economics & FinTech",
    domainShort: "ECONOMICS & FINTECH",
    domainKey: "economics",
    number: "04",
    grade: "Grades 7–9",
    fee: "₹25,000 + GST",
    summary: "Compare crop prices and transport costs across markets using real-world data.",
    description: "Build a farmer-focused decision tool that compares crop prices across nearby agricultural markets. Use market data, transportation costs and basic economic reasoning to evaluate sell-or-hold choices.",
    outcome: "An interactive market advisory application that supports better-informed agricultural trading decisions.",
    explore: ["Market price data", "Transport and opportunity cost", "Decision-tool design"],
    journey: [
      { day: "MON", title: "Frame the choice", copy: "Explore the real costs and trade-offs behind a farmer’s selling decision." },
      { day: "TUE", title: "Work with data", copy: "Organise crop prices and compare markets in a useful way." },
      { day: "WED", title: "Build the model", copy: "Combine price, distance and transport assumptions into recommendations." },
      { day: "THU", title: "Design for clarity", copy: "Turn the model into an approachable interactive tool." },
      sharedFriday,
    ],
  },
  {
    slug: "tradewars",
    title: "Trade Wars",
    tagline: "Move sliders. Reshape the world.",
    domain: "Economics & FinTech",
    domainShort: "ECONOMICS & FINTECH",
    domainKey: "economics",
    number: "04",
    grade: "Grades 9–11",
    fee: "₹25,000 + GST",
    summary: "Build a web-based 3D globe showing how tariffs may affect trade routes, supply chains and prices.",
    description: "Develop an interactive 3D globe where users modify international tariffs and visualise potential changes in trade relationships. Combine economics, strategy and AI-assisted web development using simplified assumptions.",
    outcome: "A deployed web application for experimenting with trade policies and exploring possible economic consequences.",
    explore: ["Tariffs and trade relationships", "Simplified economic modelling", "AI-assisted 3D web development"],
    journey: [
      { day: "MON", title: "Model trade", copy: "Translate tariffs, routes and prices into understandable assumptions." },
      { day: "TUE", title: "Build the globe", copy: "Create a 3D world view with countries and trade relationships." },
      { day: "WED", title: "Make it interactive", copy: "Add tariff controls and visualise changing trade outcomes." },
      { day: "THU", title: "Refine the story", copy: "Polish the interface and communicate what the model can—and cannot—show." },
      sharedFriday,
    ],
  },
];

export const cohorts = [
  { label: "Cohort 1", dates: "7–11 June 2027", tone: "bio" },
  { label: "Cohort 2", dates: "21–25 June 2027", tone: "ai" },
  { label: "Cohort 3", dates: "5–9 July 2027", tone: "hardware" },
  { label: "Cohort 4", dates: "19–23 July 2027", tone: "economics" },
] as const;

export const siteConfig = {
  applyUrl: process.env.NEXT_PUBLIC_APPLY_URL || "mailto:hello@create-ed.in?subject=CreatED%20Enclaves%202027",
  brochureUrl: process.env.NEXT_PUBLIC_BROCHURE_URL || "https://storage.example.com/created-enclaves-2027.pdf",
  email: "hello@create-ed.in",
  phone: "+91 72083 28785",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
