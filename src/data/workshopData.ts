/**
 * CENTRALIZED WORKSHOP CONFIGURATION & CONTENT DATA
 * =================================================
 * Update text, media paths, confirmed statistics, FAQs, and contact details here
 * without modifying any UI components.
 *
 * Media slots:
 * - Real images & videos from the provided archive are placed under /public/assets/
 * - For pending slots (where `src` is null or undefined), components render
 *   high-craft replaceable placeholders with zero broken image icons.
 */

export interface MediaSlot {
  id: string;
  title: string;
  caption: string;
  category: 'Workshop' | 'Students' | 'VR Equipment' | 'Learning Experiences';
  /** Path under /public/assets/... or null if awaiting real upload */
  src: string | null;
  alt: string;
  /** Optional guidance shown on placeholder cards so presenters/editors know what to drop in */
  placeholderSlotLabel: string;
  featured?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  category:
    | 'VR Learning Experience'
    | 'Workshop Demonstration'
    | 'Students Using VR'
    | 'Inside the Virtual World';
  description: string;
  /** Local MP4 path under /public/assets/videos/... */
  src: string | null;
  /** Optional YouTube or Vimeo embed URL if hosted externally */
  externalUrl?: string;
  /** Optional poster image path under /public/assets/images/... */
  poster?: string | null;
  locationLabel?: string;
  placeholderNote: string;
}

export interface EducationalSubject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  visualTheme: 'science' | 'space' | 'anatomy' | 'biology' | 'physics' | 'chemistry' | 'geography' | 'other';
  /** Replace with actual fotonVR subject preview image when uploaded, e.g. /assets/images/education/space.jpg */
  previewImage: string | null;
  placeholderSlotLabel: string;
  supportedTopics: string[];
  curriculumNote: string;
  sampleModules: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  institution: string;
}

export interface KitOption {
  id: string;
  size: string;
  title: string;
  description: string;
  includes: string[];
}

export interface WorkshopStep {
  number: string;
  title: string;
  description: string;
  editableNote: string;
  imageSrc: string | null;
  placeholderSlotLabel: string;
}

export interface StatisticItem {
  id: string;
  label: string;
  /** Set `confirmed: true` once verified numbers are entered */
  confirmed: boolean;
  value: string;
  fallbackQualitative: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  /** Optional editable policy note for school-specific arrangements */
  editablePolicyField?: string;
}

export const workshopData = {
  company: {
    brandName: 'fotonVR',
    legalName: 'Kachhua Solutions Pvt. Ltd.',
    officialWebsite: 'https://fotonvr.com/',
    labsPageUrl: 'https://fotonvr.com/explore-fotonvr-labs-in-schools',
    schoolVrPageUrl: 'https://fotonvr.com/virtual-reality-for-school-education',
    positioning: 'Making Learning More Experiential Through Virtual Reality.',
    /**
     * LOGO SLOT:
     * 1. Place the exact original fotonVR logo file at:
     *    public/assets/logo/fotonvr-logo.png
     * 2. Set `logoUploaded: true` below.
     * Keep original colors intact. Never place a blue box behind the logo.
     */
    logoUploaded: false,
    logoPath: '/assets/logo/fotonvr-logo.png',
    aboutHeadingPrefix: 'ABOUT ',
    aboutHeadingBrand: 'fotonVR.',
    aboutDescription:
      'fotonVR is an ISO 9001:2015 certified educational technology brand by Kachhua Solutions Pvt. Ltd., dedicated to bringing immersive 3D and 360° virtual reality experiences into K-12 classrooms.',
    aboutExtended:
      'Featuring 850+ to 1,200+ curriculum-aligned concepts (including complete NCERT Science, Maths, and History for Std 5–10) and a Teacher-First pairing system, fotonVR empowers schools such as DPS, KVS, JNVS, PM SHRI Schools, Birla Open Minds, and Maratha Mandal to turn abstract chapters into joyful experiential learning.',
    certificationsAndAwards: [
      'ISO 9001:2015 Certified Company',
      'E-Governance & National Startup Award',
      'ET Award & GESIA Award',
      'Smart City Surat & Maharashtra Startup Week Award',
    ],
  },

  contact: {
    email: 'business@fotonvr.com',
    schoolSupportEmail: 'school@fotonvr.com',
    /**
     * PHONE & WHATSAPP CONFIGURATION:
     * Update with your confirmed school-outreach number (country code + digits, no + or spaces)
     * Set `whatsappConfigured: true` when verified for your region/visit.
     */
    phoneDisplay: '+91 96625 23399',
    phoneHref: 'tel:+919662523399',
    whatsappNumber: '919662523399',
    whatsappDisplay: '+91 96625 23399',
    whatsappConfigured: true,
    defaultBookingMessage:
      'Hello fotonVR team, we would like to book an immersive VR Workshop / live demonstration for our school.',
    defaultDemoMessage:
      'Hello fotonVR team, we are interested in scheduling a live product demonstration for our school leadership and teachers.',
    locationLine: 'Kachhua Solutions Pvt. Ltd. • India',
  },

  hero: {
    brandLabel: 'fotonVR',
    labelSuffix: 'PRESENTS | IMMERSIVE LEARNING EXPERIENCE',
    hardwareBadge: 'Powered by Meta Quest 3S Standalone VR',
    headline: 'THE FUTURE OF LEARNING IS HERE.',
    subheading:
      'Step beyond traditional learning. Enter an immersive world of exploration, discovery and experiential education.',
    primaryCta: 'ENTER THE VR EXPERIENCE',
    scrollPrompt: 'SCROLL TO EXPLORE ↓',
    insideWorldHeading: 'WELCOME TO A NEW WAY OF LEARNING.',
    insideWorldDescription:
      'With fotonVR, students can explore educational concepts beyond the boundaries of traditional classrooms.',
    insideWorldTagline: 'Imagine. Explore. Experience. Learn.',
  },

  leadershipHighlights: {
    badge: 'For School Owners, Principals & Management',
    heading: 'DESIGNED FOR EFFORTLESS SCHOOL ADOPTION.',
    subtitle:
      'Built around fotonVR’s 4 Classroom Pillars (Virtual Lab, Fun with VR, Teacher First, Field Trips), giving principals an Admin Dashboard and parents a dedicated Parent App.',
    cards: [
      {
        id: 'turnkey',
        title: 'Teacher-First Tablet Control',
        description:
          'Teachers describe and narrate every topic via the Teacher Control Tablet while students explore synchronized 3D scenes together.',
      },
      {
        id: 'principal-preview',
        title: 'Admin Dashboard & Parent App',
        description:
          'Principals monitor sessions, teachers, attending classes, and assessments via the Admin Dashboard; parents track progress via the fotonVR Parent App.',
      },
      {
        id: 'safe-supervised',
        title: '360° Virtual Science Lab & Field Trips',
        description:
          'Safe, controlled virtual experiments and virtual trips to historical landmarks and cosmic environments—complete with eye-safety break guidance.',
      },
      {
        id: 'campus-distinction',
        title: 'Flexible Workshop or 5–20 Device VR Kit',
        description:
          'Start with a campus VR Workshop, or deploy a complete 5, 10, 15, or 20-device VR Kit (headsets, tablet, router, multi-charger, storage case & 1-yr content).',
      },
    ],
    kitOptions: [
      {
        id: 'workshop-visit',
        size: 'Campus Event',
        title: 'School VR Workshop',
        description: 'Our facilitator team brings standalone VR headsets to your school for guided student batches and a live principal/faculty preview.',
        includes: ['Facilitator-led setup', 'Live leadership & teacher demo', 'Curated K-12 science & space modules'],
      },
      {
        id: 'vr-kit-school',
        size: '5 / 10 / 15 / 20 Headsets',
        title: 'Turnkey VR Kit for School',
        description: 'Official fotonVR Classroom hardware bundle designed for daily curriculum integration across Std 5–10 and K-12 labs.',
        includes: ['5–20 VR Headsets + 1 Teacher Tablet', '1 Router + 1 Multi-Charger + 1 Storage Case', 'Curriculum VR Content (1 Year) + Admin Dashboard'],
      },
      {
        id: 'hardware-ecosystem',
        size: 'Multi-Device Ready',
        title: 'Compatible XR Hardware',
        description: 'Supports foton4K, fotonVR 25D2, Meta Quest 3S (13+ compliance), Meta Quest 3, Pico 4, Lenovo Tab M11, and Interactive Flat Panels.',
        includes: ['foton4K & fotonVR 25D2 for all grades', 'Meta Quest 3S (for users aged 13+)', 'Teacher training & implementation support'],
      },
    ] as KitOption[],
    complianceNote:
      'Meta Quest compliance note: fotonVR on Meta Quest is available for users older than 13 years per Meta platform requirements; dedicated foton4K / fotonVR 25D2 school headsets support younger K-12 learners. Recommended break: 10–15 min after 30 min of continuous use.',
  },

  journeyStages: [
    { id: 'hero-outside', code: '01', label: 'INTRODUCTION' },
    { id: 'enter-vr', code: '02', label: 'ENTER VR' },
    { id: 'virtual-world', code: '03', label: 'EXPLORE' },
    { id: 'workshop-intro', code: '04', label: 'WORKSHOP' },
    { id: 'school-cta', code: '05', label: 'CONNECT' },
  ],

  whatIsWorkshop: {
    heading: 'WHAT IF STUDENTS COULD EXPERIENCE WHAT THEY LEARN?',
    description:
      'A VR workshop introduces students to immersive, three-dimensional learning experiences through virtual reality headsets. Instead of only reading about concepts or viewing flat images, students can explore specially designed virtual environments.',
    highlights: [
      'Turnkey classroom setup guided by trained facilitators and teachers',
      'Curated 360° and 3D educational modules aligned with school concepts',
      'Designed for principals, teachers, and students to experience together',
    ],
    /** Real fotonVR classroom workshop photograph from provided media archive */
    featuredPhoto: {
      src: '/assets/images/workshop/high-school-vr-session.jpg',
      alt: 'Students wearing fotonVR virtual reality headsets during an organized school classroom VR workshop',
      caption: 'Students immersed in a guided fotonVR classroom workshop session',
      placeholderSlotLabel: 'Replace at /public/assets/images/workshop/high-school-vr-session.jpg',
    },
  },

  insideWorkshopSection: {
    heading: 'ONE WORKSHOP. A WORLD OF POSSIBILITIES.',
    subtitle:
      'From putting on the headset for the first time to exploring virtual classrooms together—every moment is designed for curiosity and guided discovery.',
    showcaseItems: [
      {
        id: 'ws-1',
        title: 'Students Experiencing VR',
        caption: 'High school students deeply engaged inside 3D virtual learning environments.',
        category: 'Students',
        src: '/assets/images/workshop/high-school-vr-session.jpg',
        alt: 'High school students seated in rows wearing silver and black fotonVR headsets',
        placeholderSlotLabel: 'public/assets/images/workshop/high-school-vr-session.jpg',
        featured: true,
      },
      {
        id: 'ws-2',
        title: 'Students Wearing VR Headsets',
        caption: 'Young learners comfortably wearing ergonomically fitted fotonVR headsets during a group activity.',
        category: 'Students',
        src: '/assets/images/students/primary-students-vr-session.jpg',
        alt: 'Primary school students wearing matte dark fotonVR headsets looking around in wonder',
        placeholderSlotLabel: 'public/assets/images/students/primary-students-vr-session.jpg',
        featured: true,
      },
      {
        id: 'ws-3',
        title: 'Teachers Guiding Students',
        caption: 'Educators and workshop coordinators guiding students through each virtual learning module.',
        category: 'Workshop',
        src: null,
        alt: 'Editable media slot for teachers guiding students during VR workshop',
        placeholderSlotLabel: 'Insert photo at /public/assets/images/teachers/teachers-guiding-vr.jpg',
      },
      {
        id: 'ws-4',
        title: 'VR Classroom Demonstrations',
        caption: 'Synchronized classroom demonstrations connecting what students see inside the headset with lesson goals.',
        category: 'Learning Experiences',
        src: null,
        alt: 'Editable media slot for VR classroom demonstration',
        placeholderSlotLabel: 'Insert photo at /public/assets/images/workshop/classroom-demo.jpg',
      },
      {
        id: 'ws-5',
        title: 'Group Learning Activities',
        caption: 'Collaborative group sessions where classmates explore the same topic and share observations.',
        category: 'Workshop',
        src: '/assets/images/students/primary-students-vr-session.jpg',
        alt: 'Group of students experiencing virtual reality together in an interactive classroom setting',
        placeholderSlotLabel: 'public/assets/images/students/primary-students-vr-session.jpg',
      },
      {
        id: 'ws-6',
        title: 'VR Equipment & Headset Demonstrations',
        caption: 'Dedicated educational VR headsets engineered for crisp optics, comfort, and classroom readiness.',
        category: 'VR Equipment',
        src: null,
        alt: 'Editable media slot for fotonVR headset hardware closeup',
        placeholderSlotLabel: 'Insert photo at /public/assets/images/headset/fotonvr-headset-closeup.jpg',
      },
    ] as MediaSlot[],
  },

  videoSection: {
    heading: 'SEE THE EXPERIENCE. UNDERSTAND THE IMPACT.',
    subtitle:
      'Watch real fotonVR school workshops in action—capturing student reactions, classroom demonstrations, and authentic voices from schools.',
    videos: [
      {
        id: 'vid-highlights',
        title: 'VR Workshop Highlights',
        category: 'VR Learning Experience',
        description: 'An overview of how a fotonVR school workshop unfolds—from headset setup to immersive student discovery.',
        src: '/assets/videos/experience/vr-workshop-highlights.mp4',
        poster: null,
        locationLabel: 'Featured Workshop Reel',
        placeholderNote: 'public/assets/videos/experience/vr-workshop-highlights.mp4',
      },
      {
        id: 'vid-amaravati-1',
        title: 'School of Scholars, Amaravati — VR Workshop',
        category: 'Students Using VR',
        description: 'Students experiencing curriculum-inspired 3D virtual reality modules inside their school.',
        src: '/assets/videos/workshop/school-of-scholars-amaravati.mp4',
        poster: null,
        locationLabel: 'School of Scholars, Amaravati',
        placeholderNote: 'public/assets/videos/workshop/school-of-scholars-amaravati.mp4',
      },
      {
        id: 'vid-hudkeshwar',
        title: 'School of Scholars, Hudkeshwar — Workshop Session',
        category: 'Workshop Demonstration',
        description: 'Classroom demonstration showing coordinated VR learning with active student participation.',
        src: '/assets/videos/workshop/school-of-scholars-hudkeshwar.mp4',
        poster: null,
        locationLabel: 'School of Scholars, Hudkeshwar',
        placeholderNote: 'public/assets/videos/workshop/school-of-scholars-hudkeshwar.mp4',
      },
      {
        id: 'vid-student-review',
        title: 'Student Experience & Review — Maharashtra',
        category: 'Students Using VR',
        description: 'First-hand reflections from a young participant sharing what exploring inside VR felt like.',
        src: '/assets/videos/experience/student-review-maharashtra.mp4',
        poster: null,
        locationLabel: 'Maharashtra School Workshop',
        placeholderNote: 'public/assets/videos/experience/student-review-maharashtra.mp4',
      },
      {
        id: 'vid-amaravati-2',
        title: 'School of Scholars, Amaravati — Extended Session',
        category: 'Inside the Virtual World',
        description: 'Additional workshop footage showcasing student excitement and immersive visual engagement.',
        src: '/assets/videos/workshop/school-of-scholars-amaravati-2.mp4',
        poster: null,
        locationLabel: 'School of Scholars, Amaravati',
        placeholderNote: 'public/assets/videos/workshop/school-of-scholars-amaravati-2.mp4',
      },
      {
        id: 'vid-students-vr',
        title: 'Immersive Classroom Moments',
        category: 'VR Learning Experience',
        description: 'Candid classroom moments as students look around virtual environments in 360 degrees.',
        src: '/assets/videos/experience/students-experiencing-vr.mp4',
        poster: null,
        locationLabel: 'Live Classroom Clip',
        placeholderNote: 'public/assets/videos/experience/students-experiencing-vr.mp4',
      },
      {
        id: 'vid-demo-clip',
        title: 'Quick Classroom VR Demo',
        category: 'Workshop Demonstration',
        description: 'Short clip demonstrating how quickly a classroom transforms into a virtual exploration zone.',
        src: '/assets/videos/workshop/classroom-vr-demo-clip.mp4',
        poster: null,
        locationLabel: 'Classroom Demo',
        placeholderNote: 'public/assets/videos/workshop/classroom-vr-demo-clip.mp4',
      },
    ] as VideoItem[],
  },

  howItWorks: {
    heading: 'FROM THE CLASSROOM INTO THE VIRTUAL WORLD.',
    subtitle: 'A structured, teacher-friendly four-stage flow designed to fit smoothly into your school schedule.',
    steps: [
      {
        number: '01',
        title: 'Introduction',
        description:
          'Students are introduced to virtual reality and understand how immersive learning works before beginning their visual journey.',
        editableNote: 'Editable schedule & grade-level briefing format',
        imageSrc: null,
        placeholderSlotLabel: 'Slot: /public/assets/images/workshop/step-01-introduction.jpg',
      },
      {
        number: '02',
        title: 'Wear the VR Headset',
        description:
          'Students are guided through the process of wearing and adjusting the VR headset safely and comfortably.',
        editableNote: 'Facilitator-assisted fitting & comfort check',
        imageSrc: '/assets/images/students/primary-students-vr-session.jpg',
        placeholderSlotLabel: 'public/assets/images/students/primary-students-vr-session.jpg',
      },
      {
        number: '03',
        title: 'Explore the Virtual World',
        description:
          'Students experience immersive 3D educational environments and explore different concepts from inside the scene.',
        editableNote: 'Curriculum-aligned 3D & 360° modules',
        imageSrc: '/assets/images/workshop/high-school-vr-session.jpg',
        placeholderSlotLabel: 'public/assets/images/workshop/high-school-vr-session.jpg',
      },
      {
        number: '04',
        title: 'Learn and Reflect',
        description:
          'Students discuss their experience with teachers and connect what they explored visually with classroom learning.',
        editableNote: 'Post-experience teacher discussion & Q&A',
        imageSrc: null,
        placeholderSlotLabel: 'Slot: /public/assets/images/teachers/step-04-reflect.jpg',
      },
    ] as WorkshopStep[],
  },

  educationalExperiences: {
    heading: 'LEARNING THAT GOES BEYOND THE TEXTBOOK.',
    subtitle:
      'Explore fotonVR’s curriculum-aligned K-12 learning library (850+ to 1,200+ concepts spanning NCERT Science, Maths, Geography & History). Click any subject to inspect sample modules.',
    subjects: [
      {
        id: 'science',
        name: 'Science',
        tagline: 'Experiential Scientific Discovery',
        description:
          'Explore foundational scientific principles through interactive 3D visualizations that turn abstract textbook diagrams into spatial scenes.',
        visualTheme: 'science',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/science-preview.jpg',
        supportedTopics: ['Scientific Inquiry', '3D Visual Models', 'Concept Demonstrations'],
        curriculumNote: 'Aligned with NCERT Science & K-12 school curricula',
        sampleModules: ['360° Virtual Science Lab', 'Interactive Concept Experiments', 'Teacher-Guided Visual Demos'],
      },
      {
        id: 'space',
        name: 'Space & Astronomy',
        tagline: 'Journey Beyond Earth',
        description:
          'Travel to planets, stand on surfaces, and observe celestial movements at true cosmic scale in 360 degrees.',
        visualTheme: 'space',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/space-astronomy.jpg',
        supportedTopics: ['Solar System', 'Planetary Surfaces', 'Celestial Motion'],
        curriculumNote: '360° Planetary & Astronomical Exploration',
        sampleModules: ['Planetary Orbits & Scale', 'Standing on Distant Worlds', 'Solar & Lunar Phenomena'],
      },
      {
        id: 'anatomy',
        name: 'Human Anatomy',
        tagline: 'Virtual Dive Into the Human Body',
        description:
          'Observe blood flow, hear the heartbeat, and inspect organs such as the human heart and virtual cells in 3D.',
        visualTheme: 'anatomy',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/human-anatomy.jpg',
        supportedTopics: ['Human Heart', 'Blood Flow', 'Organ Systems'],
        curriculumNote: 'Std 5–10 & Higher Biology Human Physiology',
        sampleModules: ['Inside the Human Heart', 'Blood Circulation Journey', 'Interacting with Virtual Cells'],
      },
      {
        id: 'biology',
        name: 'Biology',
        tagline: 'Living Systems Up Close',
        description:
          'Understand biological processes, inside-a-cell environments, and plant life by viewing living systems in three dimensions.',
        visualTheme: 'biology',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/biology.jpg',
        supportedTopics: ['Inside a Cell', 'Botany & Plants', 'Life Processes'],
        curriculumNote: 'K-12 Cellular, Plant & Animal Biology',
        sampleModules: ['Plant Photosynthesis in 3D', 'Cellular Organelles Walkthrough', 'Ecosystem Interactions'],
      },
      {
        id: 'physics',
        name: 'Physics',
        tagline: 'Forces, Light & Motion',
        description:
          'Visualize invisible forces, electromagnetic fields, optics, and mechanics inside a safe, guided virtual laboratory space.',
        visualTheme: 'physics',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/physics.jpg',
        supportedTopics: ['Mechanics & Motion', 'Optics & Light', 'Electromagnetic Fields'],
        curriculumNote: 'Std 5–10 NCERT Physics Concepts',
        sampleModules: ['Electromagnetic Fields in 3D', 'Optics & Refraction Lab', 'Laws of Motion Visualizations'],
      },
      {
        id: 'chemistry',
        name: 'Chemistry',
        tagline: 'Exploring Chemistry Beyond Text',
        description:
          'Explore 3D molecules, atomic structures, and chemical reactions inside a hazard-free virtual experiment environment.',
        visualTheme: 'chemistry',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/chemistry.jpg',
        supportedTopics: ['3D Molecules', 'Chemical Reactions', 'Virtual Lab Safety'],
        curriculumNote: 'Hazard-Free Virtual Chemistry Lab (Zero Chemical Risk)',
        sampleModules: ['Atomic Structures in 3D', 'Virtual Chemical Reactions', 'Molecular Bonding Explorer'],
      },
      {
        id: 'geography',
        name: 'Geography & EVS',
        tagline: 'Earth, Plants & Virtual Field Trips',
        description:
          'Travel virtually across ecosystems, geological formations, plants, and butterfly habitats right from the classroom.',
        visualTheme: 'geography',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/geography-evs.jpg',
        supportedTopics: ['Plants & Butterfly', 'Landforms', 'Virtual Field Trips'],
        curriculumNote: 'Primary EVS & Middle/High School Geography',
        sampleModules: ['Butterfly & Plant Life Cycles', 'Mountain & Volcano Formations', 'Ecosystem Field Trips'],
      },
      {
        id: 'other',
        name: 'History & Mathematics',
        tagline: 'Taj Mahal, Chichen Itza & Spatial Maths',
        description:
          'Step inside historical monuments like the Taj Mahal and Chichen Itza or explore spatial 3D geometry concepts.',
        visualTheme: 'other',
        previewImage: null,
        placeholderSlotLabel: 'Editable slot: /public/assets/images/education/other-experiences.jpg',
        supportedTopics: ['Taj Mahal & Chichen Itza', 'Spatial Maths', 'Virtual Heritage Tours'],
        curriculumNote: 'Complete Science, Maths & History for Std 5–10',
        sampleModules: ['Taj Mahal 360° Heritage Tour', 'Chichen Itza Virtual Trip', '3D Geometry & Mensuration'],
      },
    ] as EducationalSubject[],
  },

  whySchoolsSection: {
    heading: 'MAKE LEARNING MORE VISUAL. MORE IMMERSIVE. MORE MEMORABLE.',
    subtitle:
      'Designed specifically as a teaching companion for modern classrooms—bridging the gap between reading about a concept and seeing it unfold.',
    pillars: [
      {
        id: 'visual',
        index: '01',
        title: 'Visual Understanding of Complex Concepts',
        description:
          'Helps students grasp spatial relationships and multi-dimensional structures that are difficult to convey on a flat chalkboard or page.',
      },
      {
        id: 'immersive',
        index: '02',
        title: 'Immersive Exploration',
        description:
          'Places learners inside 360° environments where curiosity naturally drives attention toward the subject matter.',
      },
      {
        id: 'interactive',
        index: '03',
        title: 'Interactive Learning Experiences',
        description:
          'Encourages active observation rather than passive listening, turning classroom sessions into shared visual experiences.',
      },
      {
        id: 'engagement',
        index: '04',
        title: 'Better Engagement Through Visual Experiences',
        description:
          'Captivates diverse learners by transforming abstract school topics into vivid, memorable classroom moments.',
      },
      {
        id: 'bridge',
        index: '05',
        title: 'Connecting Theoretical Topics with 3D Demonstrations',
        description:
          'Supports teachers in linking textbook chapters directly with structured 3D demonstrations during the session.',
      },
      {
        id: 'discovery',
        index: '06',
        title: 'Learning Through Exploration and Discovery',
        description:
          'Creates space for guided wonder—inspiring students to ask deeper questions when they return to classroom reflection.',
      },
    ],
  },

  testimonialsAndPartners: {
    heading: 'TRUSTED BY PRINCIPALS, EDUCATORS & LEADING SCHOOLS.',
    subtitle: 'Verified institutional deployments and feedback published on fotonVR.com.',
    partnerSchools: [
      'Delhi Public School (DPS)',
      'Kendriya Vidyalaya Sangathan (KVS)',
      'Jawahar Navodaya Vidyalayas (JNVS)',
      'PM SHRI Schools',
      'NCERT & SCERT',
      'Birla Open Minds School',
      'Army Public School (APS)',
      'Air Force School',
      'Maratha Mandal School',
      'NPS Koramangala',
      'DAV Schools',
      'DIET Institutes',
    ],
    testimonials: [
      {
        id: 'test-1',
        quote:
          'Very useful products and can be used as a good technology-learning tool. It is a time saving gadget especially when we lack time to cover the portion.',
        author: 'Devendra Singh',
        role: 'Vice Principal',
        institution: 'Vallabha Ashram, Valsad',
      },
      {
        id: 'test-2',
        quote:
          'Virtual labs incorporate various pedagogical techniques that help learners to better understand the theoretical information. Through VR technology students feel like they have entered a magical world.',
        author: 'Manju Singh',
        role: 'Educator',
        institution: 'Methodist Girls Inter College, Moradabad',
      },
      {
        id: 'test-3',
        quote:
          'Using it, a child can virtually touch body parts and atomic structures in 3D, which is a completely new experience and knowledge for them. Thanks to fotonVR for building this incredible technology.',
        author: 'Kiri Lakshminarayan',
        role: 'Educator',
        institution: 'M.G. Girls Sainik School, Mahesana',
      },
      {
        id: 'test-4',
        quote:
          'Students are literally dancing and laughing while studying. Students really love to attend VR lab and there is a gradual increase in their results too, because it allows students to have fun with learn.',
        author: 'Pallavi N',
        role: 'Educator',
        institution: 'Maratha Mandal School, Belagavi',
      },
      {
        id: 'test-5',
        quote:
          'Relishable experience—an astonishing technology by which students of our school are able to understand the mechanism of various science concepts with keen interest.',
        author: 'Aparana Kohli',
        role: 'Educator',
        institution: 'Birla Open Minds School, Jammu',
      },
      {
        id: 'test-6',
        quote:
          'This looks a very good concept for students to have a virtual experience. It gives a feel as if you are within the subject disclosed.',
        author: 'Sylvester',
        role: 'Trustee',
        institution: 'Vyom, Baroda',
      },
    ] as TestimonialItem[],
    officialMetrics: [
      { value: '100%', label: 'Student Interest' },
      { value: '99%', label: 'Makes Learning Easy' },
      { value: '99%', label: "Improved Teacher's Communication" },
      { value: '98%', label: 'Comfortable Hardware' },
    ],
  },

  gallerySection: {
    heading: 'TAKE A LOOK INSIDE THE EXPERIENCE.',
    subtitle:
      'An interactive visual exhibition of fotonVR workshops, student participation, and replaceable exhibition slots.',
    categories: ['All', 'Workshop', 'Students', 'VR Equipment', 'Learning Experiences'] as const,
    items: [
      {
        id: 'gal-1',
        title: 'Guided High School VR Session',
        caption: 'Students wearing fotonVR headsets during a coordinated classroom session.',
        category: 'Workshop',
        src: '/assets/images/workshop/high-school-vr-session.jpg',
        alt: 'High school students seated together wearing fotonVR headsets in a classroom workshop',
        placeholderSlotLabel: 'public/assets/images/workshop/high-school-vr-session.jpg',
        featured: true,
      },
      {
        id: 'gal-2',
        title: 'Primary Classroom VR Exploration',
        caption: 'Young students exploring virtual worlds together with curiosity and excitement.',
        category: 'Students',
        src: '/assets/images/students/primary-students-vr-session.jpg',
        alt: 'Primary school students wearing dark fotonVR headsets on a green classroom floor',
        placeholderSlotLabel: 'public/assets/images/students/primary-students-vr-session.jpg',
        featured: true,
      },
      {
        id: 'gal-3',
        title: 'fotonVR Headset Hardware',
        caption: 'Classroom-ready standalone educational VR headsets engineered for school workshops.',
        category: 'VR Equipment',
        src: null,
        alt: 'Editable slot for fotonVR headset studio photo',
        placeholderSlotLabel: 'Add photo: /public/assets/images/gallery/equipment-headsets.jpg',
      },
      {
        id: 'gal-4',
        title: 'Teacher Facilitation & Guidance',
        caption: 'Teachers and facilitators guiding classroom pacing during VR exploration.',
        category: 'Workshop',
        src: null,
        alt: 'Editable slot for teacher interaction photograph',
        placeholderSlotLabel: 'Add photo: /public/assets/images/gallery/teacher-interaction.jpg',
      },
      {
        id: 'gal-5',
        title: '3D Virtual Learning Scene Preview',
        caption: 'Inside-the-headset view of interactive 3D educational content.',
        category: 'Learning Experiences',
        src: null,
        alt: 'Editable slot for educational VR content screenshot',
        placeholderSlotLabel: 'Add screenshot: /public/assets/images/gallery/vr-content-preview.jpg',
      },
      {
        id: 'gal-6',
        title: 'Classroom Presentation & Discussion',
        caption: 'Post-VR reflection connecting virtual observation with school curriculum.',
        category: 'Students',
        src: null,
        alt: 'Editable slot for classroom reflection photo',
        placeholderSlotLabel: 'Add photo: /public/assets/images/gallery/classroom-discussion.jpg',
      },
    ] as MediaSlot[],
  },

  /**
   * VERIFIED STATISTICS FROM FOTONVR.COM (fotonvr.com & explore-fotonvr-labs-in-schools)
   * Centrally editable here.
   */
  statistics: [
    {
      id: 'vr-labs',
      label: 'Schools & VR Labs',
      confirmed: true,
      value: '1,200+',
      fallbackQualitative: 'Adopted across private, KVS, NVS & PM SHRI schools',
    },
    {
      id: 'students-reached',
      label: 'Students Empowered',
      confirmed: true,
      value: '300,000+',
      fallbackQualitative: 'Across pre-primary to K-12 classrooms',
    },
    {
      id: 'countries',
      label: 'Countries Served',
      confirmed: true,
      value: '15+',
      fallbackQualitative: 'India, USA, UK, UAE, Australia, Singapore & more',
    },
    {
      id: 'educational-content',
      label: '3D & 360° Modules',
      confirmed: true,
      value: '1,200+',
      fallbackQualitative: 'Curriculum-aligned concepts in 10+ languages',
    },
  ] as StatisticItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'What is a fotonVR workshop?',
      answer:
        'A fotonVR workshop is a guided, hands-on classroom session where students wear standalone VR headsets to explore curriculum-aligned 3D and 360° educational environments—turning abstract topics from science, space, anatomy, and history into visual experiences.',
    },
    {
      id: 'faq-2',
      question: 'How do students use a VR headset safely?',
      answer:
        'Before starting, students receive a clear orientation. Our facilitators and teachers help each student comfortably wear and adjust the headset, ensuring a safe seated or supervised posture while teachers control the pacing via the Teacher–Student Pairing tablet.',
    },
    {
      id: 'faq-3',
      question: 'Is the workshop suitable for different age groups and boards?',
      answer:
        'Yes. fotonVR offers over 1,200+ modules spanning Pre-Primary to K-12, aligned with NCERT, SCERT, and state/international boards, with support for 10+ languages including English, Hindi, Gujarati, and Kannada.',
      editablePolicyField: 'Grade-group batching and topic selection are customized for each school visit.',
    },
    {
      id: 'faq-4',
      question: 'What educational experiences are available?',
      answer:
        'Experiences include Physics, Chemistry (hazard-free virtual lab experiments), Biology, Human Anatomy, Space & Astronomy, Mathematics, Environmental Studies (EVS), Geography, and History virtual field trips.',
    },
    {
      id: 'faq-5',
      question: 'Do teachers guide students during the experience?',
      answer:
        'Yes. Through fotonVR’s Teacher-First pairing approach, teachers use a synchronized control tablet to select modules, monitor progress, and explain concepts aloud while students explore in 3D.',
    },
    {
      id: 'faq-6',
      question: 'What infrastructure or space is required for a Workshop or School VR Lab?',
      answer:
        'For a workshop, our team brings standalone VR headsets and setup directly to your campus. For schools setting up a permanent fotonVR Lab, it scales cleanly into a standard 300–400 sq. ft. classroom space with headsets, a teacher tablet, router, and charging/storage cases.',
      editablePolicyField: 'Batch logistics and space arrangements are coordinated directly with your school.',
    },
    {
      id: 'faq-7',
      question: 'How can our school organize a VR workshop or set up a fotonVR Lab?',
      answer:
        'School principals, owners, or coordinators can connect directly via our WhatsApp, Phone, or Email links below to schedule a workshop or discuss a turnkey fotonVR Lab setup.',
      editablePolicyField: 'Dates, batch sizes, and program options are finalized during school coordination.',
    },
    {
      id: 'faq-8',
      question: 'Can the school leadership and teachers experience a live demonstration first?',
      answer:
        'Yes! Principals, management teams, and faculty can request a live on-campus demonstration to experience the Meta Quest 3S headsets and fotonVR curriculum modules firsthand.',
    },
  ] as FAQItem[],

  finalCta: {
    heading: 'BRING THE VIRTUAL WORLD INTO YOUR CLASSROOM.',
    subheading:
      'Give your students an opportunity to explore, experience and discover learning in an entirely new way.',
    primaryCta: 'BOOK A VR WORKSHOP FOR YOUR SCHOOL',
    secondaryCta: 'REQUEST A LIVE DEMONSTRATION',
  },
};
