// Programme content and links for the 2027 Enclaves website.

export const APPLY_URL = process.env.NEXT_PUBLIC_APPLY_URL || 'https://forms.gle/WXgSnHFbgLiU5AK78'
export const BROCHURE_URL = process.env.NEXT_PUBLIC_BROCHURE_URL ||
  'https://mxynzemoflahdhgduplt.supabase.co/storage/v1/object/public/brochures/Enclaves%202027.pdf'
export const EMAIL = 'hello@create-ed.in'
export const PHONE = '+91 72083 28785'
export const PHONE_HREF = 'tel:+917208328785'
export const DEADLINE = '10 May 2027'

export const colors = {
  yellow: '#F1CA01',
  red: '#EC4E20',
  green: '#95C623',
  blue: '#649CF4',
  ink: '#232323',
  paper: '#FFFDF3',
  paper2: '#EEE9D3',
}

export const nav = [
  { href: '/#programme', label: 'Programme' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#cohorts', label: 'Cohorts' },
  { href: '/#faq', label: 'FAQ' },
]

export const hero = {
  season: 'Summer 2027',
  grades: 'Grades 7–11',
  title: ['Explore.', 'Build.', 'Showcase.'],
  intro: 'Eight ambitious projects. Four fast-moving domains. One focused online week to make something real.',
  tags: ['Online', 'Kit included'],
  stats: [
    { n: 8, l: 'Projects', c: colors.green },
    { n: 4, l: 'Domains', c: colors.blue },
    { n: 4, l: 'Cohorts', c: colors.yellow },
    { n: 5, l: 'Days', c: colors.red },
  ],
}

export const programme = {
  kicker: 'The programme',
  title: ['A week for the', 'seriously curious.'],
  body: 'CreatED Enclaves are hands-on creation labs where students explore a subject, learn practical skills and build something worth showcasing—guided by a subject expert mentor.',
  phases: [
    { days: 'Mon–Thu', name: 'Build', body: 'Explore the problem, learn the tools, experiment and develop your project.' },
    { days: 'Fri', name: 'Showcase', body: 'Demonstrate your creation, explain how it works and share what you learned.' },
  ],
}

export type GradeBand = 'junior' | 'senior'
export const gradeLabels: Record<GradeBand, string> = { junior: 'Grades 7–9', senior: 'Grades 9–11' }

export type Domain = { id: string; n: string; name: string; short: string; color: string; fg: string }
export const domains: Domain[] = [
  { id: 'bio', n: '01', name: 'Biochemistry & Material Science', short: 'Biochemistry', color: colors.green, fg: colors.ink },
  { id: 'cs', n: '02', name: 'Computer Science & AI', short: 'Computer Science & AI', color: colors.blue, fg: colors.ink },
  { id: 'hw', n: '03', name: 'Hardware & Embedded Systems', short: 'Hardware', color: colors.yellow, fg: colors.ink },
  { id: 'econ', n: '04', name: 'Economics & FinTech', short: 'Economics & FinTech', color: colors.red, fg: colors.paper },
]

export type Project = {
  slug: string
  name: string
  domain: string
  band: GradeBand
  level: string
  advanced?: boolean
  python?: boolean
  caption: string
  summary: string
  img: string
  alt: string
  fee: string
  challenge: string
  outcome: string
  explore: string[]
  journey: { day: string; title: string; body: string }[]
  next: string
}

const SHOWCASE = { day: 'Fri', title: 'Showcase', body: 'Demonstrate your creation, explain how it works and share what you learned.' }

export const projects: Project[] = [
  {
    slug: 'magniclean', name: 'MagniClean', domain: 'bio', band: 'junior', level: 'Grades 7–9',
    caption: 'Clean polluted water with magnetic nanoparticles.',
    summary: 'Make biodegradable hydrogel beads that capture textile dyes and can be recovered with a magnet.',
    img: '/images/projects/magniclean.webp', alt: 'Magnetic beads being lifted from dyed water in a glass vessel', fee: '₹50,000 + GST',
    challenge: 'Develop biodegradable hydrogel beads embedded with magnetic iron oxide particles to remove synthetic dyes from contaminated water. Test adsorption, explore sustainable materials and recover the beads magnetically.',
    outcome: 'A reusable, magnetically recoverable water-treatment prototype designed around textile dye pollution.',
    explore: ['Adsorption and water purification', 'Sustainable material design', 'Magnetic recovery and reuse'],
    journey: [
      { day: 'Mon', title: 'Investigate', body: 'Study textile dye pollution and test how materials interact with coloured water.' },
      { day: 'Tue', title: 'Formulate', body: 'Prepare biodegradable hydrogel mixtures and introduce magnetic particles.' },
      { day: 'Wed', title: 'Experiment', body: 'Compare dye removal, bead strength and recovery across formulations.' },
      { day: 'Thu', title: 'Refine', body: 'Improve the strongest prototype and document a repeatable process.' },
      SHOWCASE,
    ],
    next: 'farmsoap',
  },
  {
    slug: 'farmsoap', name: 'FarmSoap', domain: 'bio', band: 'senior', level: 'Grades 9–11',
    caption: 'Make science that protects hands.',
    summary: 'Explore pesticide chemistry and natural surfactants to formulate a soap for farmworkers’ hands.',
    img: '/images/projects/farmsoap.webp', alt: 'Plant-based hand soap with molecular forms and a protective shield', fee: '₹50,000 + GST',
    challenge: 'Develop a specialised hand soap designed to remove pesticide residues while remaining gentle on skin. Use bioinformatics tools to guide ingredient selection, then translate the chemistry into a practical formulation.',
    outcome: 'A formulated soap prototype combining computational chemistry with hands-on product development.',
    explore: ['Pesticide chemistry', 'Natural surfactants', 'Bioinformatics-guided formulation'],
    journey: [
      { day: 'Mon', title: 'Understand', body: 'Explore how pesticide residues behave and what an effective cleanser must do.' },
      { day: 'Tue', title: 'Research', body: 'Use molecular information to compare surfactants and supporting ingredients.' },
      { day: 'Wed', title: 'Formulate', body: 'Make and evaluate candidate soap formulations.' },
      { day: 'Thu', title: 'Optimise', body: 'Balance cleansing performance, usability and a clear product rationale.' },
      SHOWCASE,
    ],
    next: 'magniclean',
  },
  {
    slug: 'spellmotion', name: 'SpellMotion', domain: 'cs', band: 'junior', level: 'Grades 7–9',
    caption: 'Cast spells with your movements.',
    summary: 'Build a wizard game that recognises arm and hand gestures through a webcam.',
    img: '/images/projects/spellmotion.webp', alt: 'A webcam tracking a hand gesture into a glowing game portal', fee: '₹25,000 + GST',
    challenge: 'Transform upper-limb rehabilitation exercises into an interactive wizard game. Use computer vision and a laptop webcam to recognise arm, shoulder and hand movements, then respond with visual and audio feedback.',
    outcome: 'An interactive rehabilitation-inspired game that encourages movement through playful feedback.',
    explore: ['Computer vision', 'Gesture recognition', 'Interaction and game design'],
    journey: [
      { day: 'Mon', title: 'Map movement', body: 'Explore how a webcam sees the body and choose useful gestures.' },
      { day: 'Tue', title: 'Recognise', body: 'Build gesture logic that distinguishes deliberate arm and hand movements.' },
      { day: 'Wed', title: 'Make magic', body: 'Connect recognised movements to spells, sound and visual feedback.' },
      { day: 'Thu', title: 'Playtest', body: 'Tune responsiveness and shape the experience around clear movement.' },
      SHOWCASE,
    ],
    next: 'soundcipher',
  },
  {
    slug: 'soundcipher', name: 'SoundCipher', domain: 'cs', band: 'senior', level: 'Grades 9–11', python: true,
    caption: 'Hide messages inside sound.',
    summary: 'Encode images and text into audio, reveal them with spectrograms, and build a Python decoder.',
    img: '/images/projects/soundcipher.webp', alt: 'Headphones and a speaker transforming sound into a spectrogram', fee: '₹25,000 + GST',
    challenge: 'Build a secret messaging system that converts images, symbols and text into sound frequencies. Visualise the result as a spectrogram and investigate how background noise changes information recovery.',
    outcome: 'A functional Python audio encoder and decoder for exchanging and revealing hidden messages.',
    explore: ['Signal processing', 'Spectrograms', 'Python encoding and decoding'],
    journey: [
      { day: 'Mon', title: 'See sound', body: 'Explore frequency, amplitude and how spectrograms turn audio into images.' },
      { day: 'Tue', title: 'Encode', body: 'Translate simple visual information into a structured sound signal.' },
      { day: 'Wed', title: 'Decode', body: 'Build Python tools that reconstruct hidden information from audio.' },
      { day: 'Thu', title: 'Stress test', body: 'Test noise, refine accuracy and create a secret transmission.' },
      SHOWCASE,
    ],
    next: 'spellmotion',
  },
  {
    slug: 'reflectiq', name: 'ReflectIQ', domain: 'hw', band: 'junior', level: 'Grades 7–9',
    caption: 'Wear fashion that lights up.',
    summary: 'Create a backpack accessory that responds to darkness using light sensors and LEDs.',
    img: '/images/projects/reflectiq.webp', alt: 'A backpack strap with a light sensor and glowing LED strip', fee: '₹40,000 + GST',
    challenge: 'Design a smart wearable accessory that improves pedestrian visibility in low-light environments. Combine an ambient-light sensor, a microcontroller and flexible LEDs in a practical fashion object.',
    outcome: 'A functional smart-fashion accessory combining electronics, wearable design and pedestrian safety.',
    explore: ['Ambient-light sensing', 'Microcontrollers and LEDs', 'Wearable product design'],
    journey: [
      { day: 'Mon', title: 'Sense light', body: 'Measure changing light levels and define when the accessory should respond.' },
      { day: 'Tue', title: 'Build the circuit', body: 'Connect the sensor, controller and LEDs into a working system.' },
      { day: 'Wed', title: 'Design the wearable', body: 'Shape the electronics into a practical backpack or clothing accessory.' },
      { day: 'Thu', title: 'Test at dusk', body: 'Tune visibility, behaviour and physical construction.' },
      SHOWCASE,
    ],
    next: 'mindmusic',
  },
  {
    slug: 'mindmusic', name: 'MindMusic', domain: 'hw', band: 'senior', level: 'Younger + Senior cohorts', python: true,
    caption: 'Control music using just your thoughts.',
    summary: 'Use EEG, signal processing and machine learning to build an experimental music controller.',
    img: '/images/projects/mindmusic.webp', alt: 'An EEG headband sending brainwave signals to a music system', fee: '₹60,000 + GST',
    challenge: 'Offered in both Younger and Senior cohorts, MindMusic develops a brain-computer interface that uses EEG signals to control music playback through deliberately practised mental tasks. Students process brainwave data and use machine learning to look for repeatable command patterns.',
    outcome: 'An experimental EEG-based interface that attempts playback actions without conventional physical input.',
    explore: ['EEG and brainwave signals', 'Filtering and feature extraction', 'Machine-learning classification'],
    journey: [
      { day: 'Mon', title: 'Read signals', body: 'Understand EEG data, noise and the limits of a brain-computer interface.' },
      { day: 'Tue', title: 'Process', body: 'Filter signals and identify measurable features from mental tasks.' },
      { day: 'Wed', title: 'Classify', body: 'Train a simple model to distinguish repeatable signal patterns.' },
      { day: 'Thu', title: 'Connect', body: 'Map model output to music controls and evaluate reliability.' },
      SHOWCASE,
    ],
    next: 'reflectiq',
  },
  {
    slug: 'mandi-mitra', name: 'Mandi Mitra', domain: 'econ', band: 'junior', level: 'Grades 7–9',
    caption: 'Help farmers make smarter selling decisions.',
    summary: 'Compare crop prices and transport costs across markets using real-world data.',
    img: '/images/projects/mandimitra.webp', alt: 'A crop market decision device surrounded by produce and route lines', fee: '₹25,000 + GST',
    challenge: 'Build a farmer-focused decision tool that compares crop prices across nearby agricultural markets. Use market data, transportation costs and basic economic reasoning to evaluate sell-or-hold choices.',
    outcome: 'An interactive market advisory application that supports better-informed agricultural trading decisions.',
    explore: ['Market price data', 'Transport and opportunity cost', 'Decision-tool design'],
    journey: [
      { day: 'Mon', title: 'Frame the choice', body: 'Explore the real costs and trade-offs behind a farmer’s selling decision.' },
      { day: 'Tue', title: 'Work with data', body: 'Organise crop prices and compare markets in a useful way.' },
      { day: 'Wed', title: 'Build the model', body: 'Combine price, distance and transport assumptions into recommendations.' },
      { day: 'Thu', title: 'Design for clarity', body: 'Turn the model into an approachable interactive tool.' },
      SHOWCASE,
    ],
    next: 'tradewars',
  },
  {
    slug: 'tradewars', name: 'Trade Wars', domain: 'econ', band: 'senior', level: 'Grades 9–11',
    caption: 'Move sliders. Reshape the world.',
    summary: 'Build a web-based 3D globe showing how tariffs may affect trade routes, supply chains and prices.',
    img: '/images/projects/tradewars.webp', alt: 'An illustrated globe crossed by trade routes and economic controls', fee: '₹25,000 + GST',
    challenge: 'Develop an interactive 3D globe where users modify international tariffs and visualise potential changes in trade relationships. Combine economics, strategy and AI-assisted web development using simplified assumptions.',
    outcome: 'A deployed web application for experimenting with trade policies and exploring possible economic consequences.',
    explore: ['Tariffs and trade relationships', 'Simplified economic modelling', 'AI-assisted 3D web development'],
    journey: [
      { day: 'Mon', title: 'Model trade', body: 'Translate tariffs, routes and prices into understandable assumptions.' },
      { day: 'Tue', title: 'Build the globe', body: 'Create a 3D world view with countries and trade relationships.' },
      { day: 'Wed', title: 'Make it interactive', body: 'Add tariff controls and visualise changing trade outcomes.' },
      { day: 'Thu', title: 'Refine the story', body: 'Polish the interface and communicate what the model can—and cannot—show.' },
      SHOWCASE,
    ],
    next: 'mandi-mitra',
  },
]

export const projectsIntro = {
  kicker: 'Choose your enclave',
  title: ['What will you', 'build this summer?'],
  body: 'Pick a project. Enter a new domain. Leave with a working creation and the story behind it.',
}

export const cohortsIntro = {
  kicker: 'Summer calendar',
  title: ['Four chances', 'to make it happen.'],
  body: `Morning and evening slots are available on all five days. Applications close ${DEADLINE}.`,
}
export const cohorts = [
  { n: '01', name: 'Cohort 1', dates: '7–11 June 2027', color: colors.green },
  { n: '02', name: 'Cohort 2', dates: '21–25 June 2027', color: colors.blue },
  { n: '03', name: 'Cohort 3', dates: '5–9 July 2027', color: colors.yellow },
  { n: '04', name: 'Cohort 4', dates: '19–23 July 2027', color: colors.red },
]

export const who = {
  kicker: 'Who should do an enclave?',
  title: ['Not ready to specialise.', 'Ready to start.'],
  points: [
    'Curious about new fields but looking for a focused way in.',
    'More excited by making and testing than passive learning.',
    'Ready to turn one week of effort into a tangible prototype.',
    'Looking for a strong starting point for deeper research or creation.',
  ],
}

export const faq = {
  kicker: 'Good to know',
  title: ['Questions,', 'answered.'],
  items: [
    { q: 'Do students need prior experience?', a: 'Most projects are designed to be approachable without prior experience. SoundCipher and MindMusic require Python; MindMusic is offered in both Younger and Senior cohorts.' },
    { q: 'How does the online format work?', a: 'Students join live online sessions with a subject expert mentor. Each Enclave runs Monday to Friday, with morning and evening slots available across all four cohorts.' },
    { q: 'What happens at the end of the week?', a: 'Friday is Showcase Day. Students demonstrate what they built, explain how it works and reflect on what they learned.' },
    { q: 'Will materials be provided?', a: 'Yes. A project kit is included for Enclaves that use physical materials or hardware. Setup details are shared before the cohort begins.' },
    { q: 'How much does an Enclave cost?', a: 'Fees range from ₹25,000 to ₹60,000 depending on the project. All listed fees are exclusive of GST.' },
  ],
}

export const domainOf = (id: string) => domains.find((d) => d.id === id)!
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
