export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface MaterialCategory {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  applications: string[];
  image: string;
  imageAlt: string;
}

export interface EngineeringStage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  monogram: string;
  photo?: string;
}

export const siteContent = {
  company: {
    name: 'Gallard Steel Limited',
    shortName: 'GALLARD STEEL',
    domain: 'gallardsteel.com',
    established: '2015',
    tagline: 'Precision Engineering. Built For What’s Next.',
    shortDescription:
      'An Indore-based precision engineering and industrial manufacturing enterprise delivering engineered metallic components for demanding railway, defence, automotive, and industrial applications.',
    registeredOffice: {
      label: 'Registered Office',
      city: 'Indore, Madhya Pradesh, India',
      lines: [
        'G-1, 168, Sukh Sneh Apartment,',
        'Khatiwala Tank,',
        'Indore, Madhya Pradesh, India.',
      ],
    },
    manufacturingFacility: {
      label: 'Manufacturing Facility',
      city: 'Pithampur, Dhar, Madhya Pradesh, India',
      lines: [
        'Plot No. 66, Sector-3,',
        'Industrial Growth Centre,',
        'Pithampur, Dhar,',
        'Madhya Pradesh, India.',
      ],
    },
  },

  navigation: [
    { label: 'Home', href: '#hero', sectionId: 'hero' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Capabilities', href: '#blueprint', sectionId: 'blueprint' },
    { label: 'Industries', href: '#industries', sectionId: 'industries' },
    { label: 'Products', href: '#products', sectionId: 'products' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ] as NavItem[],

  hero: {
    eyebrow: 'GALLARD STEEL LIMITED',
    headlineLine1: 'PRECISION ENGINEERING.',
    headlineLine2: "BUILT FOR WHAT'S NEXT.",
    supportingCopy:
      'Engineering precision components and manufacturing solutions for demanding railway, defence and industrial applications.',
    primaryCta: {
      label: 'Explore Our Capabilities',
      href: '#blueprint',
    },
    secondaryCta: {
      label: 'Connect With Us',
      href: '#contact',
    },
    technicalLabels: [
      'PRECISION ENGINEERING / INDIA',
      'EST. 2015',
      'RAILWAY & INDUSTRIAL APPLICATIONS',
    ],
    modelSlot: '/models/hero-component.glb',
    annotations: [
      { id: 'A-01', label: 'CONCENTRIC STATOR HOUSING', code: 'AXIS // PRIMARY' },
      { id: 'A-02', label: 'MACHINED MOUNTING FLANGE', code: 'TOLERANCE // FINISH' },
      { id: 'A-03', label: 'STRUCTURAL COOLING RIBS', code: 'METALLURGY // CAST' },
    ],
  },

  blueprint: {
    eyebrow: '02 // ENGINEERING TO MANUFACTURING',
    headlineLine1: 'FROM ENGINEERING DESIGN',
    headlineLine2: 'TO PRECISION MANUFACTURING.',
    supportingCopy:
      'Every component begins with precision. Through engineering knowledge, material expertise and disciplined manufacturing processes, design becomes a functional reality.',
    stages: [
      { label: '01 / CAD GEOMETRY', detail: 'Sectional geometry & functional intent' },
      { label: '02 / STRUCTURAL FORM', detail: 'Volumetric mass & casting allowances' },
      { label: '03 / FINISHED COMPONENT', detail: 'Machined metallic surfaces & assembly readiness' },
    ],
    modelSlot: '/models/railway-component.glb',
  },

  about: {
    eyebrow: '03 // COMPANY INTRODUCTION',
    headlineLine1: 'ENGINEERING THE COMPONENTS',
    headlineLine2: 'THAT MOVE INDUSTRIES FORWARD.',
    paragraphs: [
      'Established in 2015, Gallard Steel Limited is an Indore-based precision engineering and manufacturing company focused on delivering engineered components for demanding industrial applications.',
      'With a primary focus on railway and defence-related engineering applications, the company also serves automotive, industrial machinery and broader engineering sectors.',
      'Its manufacturing expertise includes S.G. Iron, Grey Cast Iron and special alloy castings, supported by engineering knowledge and production processes focused on product quality and reliability.',
    ],
    editorialDetails: [
      'INDORE, MADHYA PRADESH, INDIA',
      'ESTABLISHED 2015',
    ],
    visualSlot: {
      src: '/images/company-intro-facility.jpg',
      alt: 'Illustrative dark precision engineering and metallic component machining environment',
      caption: 'ILLUSTRATIVE PRECISION ENGINEERING ENVIRONMENT // REPLACEABLE VISUAL SLOT',
    },
  },

  industriesSection: {
    eyebrow: '04 // INDUSTRY APPLICATIONS',
    headline: 'ENGINEERED FOR CRITICAL INDUSTRIES.',
    subtitle:
      'Application-focused precision engineering across critical transportation, defence-related manufacturing, automotive, and heavy industrial sectors.',
    applicationAreas: [
      'Traction Motor Components',
      'Bogie Assembly Components',
      'Thermal and Hydro Turbine Components',
      'Automotive Castings',
      'Industrial Machinery Components',
      'Railway Components',
      'Special Alloy Castings',
    ],
  },

  productsSection: {
    eyebrow: '05 // PRECISION COMPONENTS PORTFOLIO',
    headline: 'PRECISION IN EVERY COMPONENT.',
    subtitle:
      'Engineered castings and machined assemblies manufactured to support railway traction systems, bogie assemblies, turbine equipment, and industrial machinery.',
  },

  materialsSection: {
    eyebrow: '06 // MANUFACTURING & MATERIAL EXPERTISE',
    headlineLine1: 'MATERIAL KNOWLEDGE.',
    headlineLine2: 'ENGINEERING PRECISION.',
    subtitle:
      'Metallurgical capability matched to structural, thermal, and mechanical application demands.',
    categories: [
      {
        id: 'sg-iron',
        code: 'MAT-01',
        name: 'S.G. IRON',
        subtitle: 'Spheroidal Graphite / Ductile Iron',
        description:
          'Spheroidal graphite iron for engineered component applications.',
        applications: [
          'Bogie Assembly Components',
          'Suspension Tube',
          'Control Arm',
          'Gear Cases',
        ],
        image: '/images/material-sg-iron.jpg',
        imageAlt: 'Macro view of machined S.G. Iron metallic surface and cylindrical bore',
      },
      {
        id: 'grey-cast-iron',
        code: 'MAT-02',
        name: 'GREY CAST IRON',
        subtitle: 'Flake Graphite Engineering Iron',
        description:
          'Cast iron solutions for industrial and mechanical component applications.',
        applications: [
          'Industrial Machinery Components',
          'Oil Guard Ring Segment',
          'Gear Cases',
          'Boss',
        ],
        image: '/images/material-grey-cast.jpg',
        imageAlt: 'Macro view of precision-milled Grey Cast Iron structural housing flange',
      },
      {
        id: 'special-alloy-castings',
        code: 'MAT-03',
        name: 'SPECIAL ALLOY CASTINGS',
        subtitle: 'Application-Specific Alloy Metallurgy',
        description:
          'Special alloy casting capabilities for specific engineering requirements.',
        applications: [
          'Traction Motor Components',
          'Thermal and Hydro Turbine Components',
          'Stator Frame',
          'Magnet Frame',
        ],
        image: '/images/material-special-alloy.jpg',
        imageAlt: 'Macro view of precision-finished Special Alloy Casting component',
      },
    ] as MaterialCategory[],
  },

  facilitySection: {
    eyebrow: '07 // MANUFACTURING FACILITY',
    headlineLine1: 'ENGINEERED WITH PURPOSE.',
    headlineLine2: 'MANUFACTURED WITH PRECISION.',
    description:
      'Located within the Industrial Growth Centre in Pithampur, Dhar, Madhya Pradesh, our manufacturing operations integrate metallurgical casting expertise with disciplined component finishing for industrial supply.',
    mediaSlot: {
      imageSrc: '/images/facility-overview.jpg',
      imageAlt: 'Illustrative industrial manufacturing environment — replaceable Pithampur facility media slot',
      placeholderNotice:
        'ILLUSTRATIVE INDUSTRIAL VISUAL // REPLACEABLE SLOT FOR PITHAMPUR FACILITY PHOTOGRAPHY OR VIDEO',
      videoSrc: '',
    },
    pillars: [
      { code: 'OP-01', label: 'Manufacturing Environment' },
      { code: 'OP-02', label: 'Engineering & Production' },
      { code: 'OP-03', label: 'Component Inspection' },
      { code: 'OP-04', label: 'Material Handling' },
      { code: 'OP-05', label: 'Finished Component Readiness' },
    ],
  },

  approachSection: {
    eyebrow: '08 // QUALITY & ENGINEERING APPROACH',
    headline: 'PRECISION IS BUILT INTO EVERY STAGE.',
    subtitle:
      'An integrated operational framework guiding material selection, component engineering, and manufacturing execution.',
    stages: [
      {
        number: '01',
        title: 'MATERIAL EXPERTISE',
        description:
          'Understanding the properties and applications of different casting materials.',
        detail: 'S.G. Iron, Grey Cast Iron & Special Alloy Castings',
      },
      {
        number: '02',
        title: 'ENGINEERING',
        description:
          'Focus on precision, component requirements and application-specific manufacturing.',
        detail: 'Geometry Alignment & Machining Readiness',
      },
      {
        number: '03',
        title: 'MANUFACTURING',
        description:
          'Disciplined production processes and manufacturing expertise.',
        detail: 'Controlled Casting & Component Finishing',
      },
      {
        number: '04',
        title: 'QUALITY FOCUS',
        description:
          'Emphasis on product quality and reliable manufacturing outcomes.',
        detail: 'Dimensional Verification & Consistency',
      },
      {
        number: '05',
        title: 'CUSTOMER REQUIREMENTS',
        description:
          'Solutions developed around industrial application requirements.',
        detail: 'Railway, Defence-Related & Industrial Sectors',
      },
    ] as EngineeringStage[],
  },

  leadershipSection: {
    eyebrow: '09 // EXECUTIVE LEADERSHIP',
    headline: 'LEADERSHIP WITH AN ENGINEERING VISION.',
    subtitle:
      'Guided by operational discipline, financial stewardship, and a long-term commitment to Indian precision manufacturing.',
    members: [
      {
        name: 'ZAKIUDDIN SUJAUDDIN',
        role: 'Managing Director',
        monogram: 'ZS',
      },
      {
        name: 'HAKIMUDDIN GHANTAWALA',
        role: 'Whole Time Director and CFO',
        monogram: 'HG',
      },
      {
        name: 'KAID JOHAR KALABHAI',
        role: 'COO',
        monogram: 'KJ',
      },
    ] as LeadershipMember[],
  },

  contact: {
    eyebrow: '10 // ENGAGE WITH GALLARD STEEL',
    headlineLine1: "LET'S ENGINEER",
    headlineLine2: 'WHAT COMES NEXT.',
    supportingText:
      'Connect with Gallard Steel Limited to discuss your precision engineering and manufacturing requirements.',
    ctaLabel: 'Start a Conversation',
    phone: '+91-96444 22252',
    phoneHref: 'tel:+919644422252',
    email: 'cs@gallardsteel.com',
    emailHref: 'mailto:cs@gallardsteel.com',
    /**
     * Configure a real POST endpoint (e.g., Formspree, custom API route, or CRM webhook)
     * in production. When empty, the form validates all fields and offers a pre-filled
     * mailto dispatch without faking a backend response.
     */
    formEndpoint: '',
    industryOptions: [
      'Railways & Traction Systems',
      'Defence-Related Engineering',
      'Automotive Castings',
      'Industrial Machinery',
      'Thermal & Hydro Turbine Components',
      'Special Alloy Castings',
      'Other Industrial Application',
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Gallard Steel Limited. All rights reserved.`,
    applicationAreas: [
      'Traction Motor Components',
      'Bogie Assembly Components',
      'Thermal and Hydro Turbine Components',
      'Automotive Castings',
      'Industrial Machinery Components',
      'Railway Components',
      'Special Alloy Castings',
    ],
  },
} as const;
