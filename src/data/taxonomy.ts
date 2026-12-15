export type SectorType = "core" | "niche";
export type ExamIntensity = "low" | "med" | "high";

export interface SectorItem {
  name: string;
  type: SectorType;
  env: string;
  exam: ExamIntensity;
}

export interface Subcategory {
  name: string;
  sectors: SectorItem[];
}

export interface Cluster {
  id: string;
  name: string;
  short: string;
  color: string;
  desc: string;
  subcategories: Subcategory[];
}

export interface FlatSector extends SectorItem {
  clusterId: string;
  clusterName: string;
  clusterColor: string;
  subcategory: string;
}

export interface SectorDeepDiveData {
  subfields: string[];
  paths: {
    jobs: string;
    startup: string;
    abroad: string;
  };
  privateTrack: {
    roles: string;
    skills: string;
    proof: string;
  };
  govtTrack: {
    exams: string;
    syllabus: string;
    deadlines: string;
  };
  quotes: Array<{ text: string; author?: string }>;
}

export interface AssessmentOption {
  text: string;
  weights?: Record<string, number>;
  tag?: string;
}

export interface AssessmentQuestion {
  id: string;
  key: string;
  block: string;
  q: string;
  options: AssessmentOption[];
}

export interface JourneyStep {
  num: number;
  title: string;
  sub: string;
  badge: string;
  previewTitle: string;
  previewBody: string;
  ctaText: string;
  ctaFn: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DetailPillar {
  num: string;
  title: string;
  desc: string;
  badge: string;
  headline: string;
  detail: string;
  ctaLabel: string;
  ctaAction: string;
}

export const CLUSTERS: Cluster[] = [
  {
    id: 'A',
    name: 'Computing, Digital & Deep Tech',
    short: 'Computing & AI',
    color: '#0369A1',
    desc: 'Software architecture, artificial intelligence, data intelligence, cloud infrastructure, and cybersecurity.',
    subcategories: [
      {
        name: 'AI & Data Intelligence',
        sectors: [
          { name: 'Artificial Intelligence', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Data Science', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Mathematics and Computing', type: 'core', env: 'Urban Office / Research', exam: 'med' },
          { name: 'Generative AI & LLMs', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Computer Vision', type: 'niche', env: 'Urban Office / Lab', exam: 'low' },
          { name: 'MLOps', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Big Data Engineering', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Natural Language Processing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Information & Software',
        sectors: [
          { name: 'Information Science & Engineering (ISE)', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Cloud Computing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'SaaS Platforms', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'DevOps & SRE', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Web3 & Blockchain', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Full-Stack Development', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Security & Frontier Tech',
        sectors: [
          { name: 'Cyber Security', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Quantum Computing', type: 'core', env: 'Lab / Research', exam: 'high' },
          { name: 'Ethical Hacking & Pen-Testing', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Cryptography', type: 'niche', env: 'Urban Office / Research', exam: 'med' },
          { name: 'Edge Computing', type: 'niche', env: 'Urban Office / Lab', exam: 'low' },
          { name: 'Extended Reality (AR/VR/XR)', type: 'niche', env: 'Studio / Office', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'B',
    name: 'Core Engineering, Hardware & Mobility',
    short: 'Engineering & Mobility',
    color: '#B45309',
    desc: 'Physical systems, semiconductor electronics, industrial robotics, transportation, and civil infrastructure.',
    subcategories: [
      {
        name: 'Electronics & Instrumentation',
        sectors: [
          { name: 'Electronics & Communication (ECE)', type: 'core', env: 'Lab / Office', exam: 'med' },
          { name: 'Electrical & Electronics (EEE)', type: 'core', env: 'Plant / Office', exam: 'med' },
          { name: 'Electronics & Telecommunication (ETE)', type: 'core', env: 'Lab / Office', exam: 'med' },
          { name: 'Electronics & Instrumentation (EIE)', type: 'core', env: 'Plant / Lab', exam: 'med' },
          { name: 'VLSI & Semiconductor Design', type: 'niche', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Embedded Systems', type: 'niche', env: 'Lab / Office', exam: 'low' },
          { name: 'Internet of Things (IoT)', type: 'niche', env: 'Lab / Office', exam: 'low' },
          { name: 'RF & Satellite Comms', type: 'niche', env: 'Lab / Research', exam: 'med' }
        ]
      },
      {
        name: 'Mechanical & Robotics',
        sectors: [
          { name: 'Mechanical Engineering', type: 'core', env: 'Factory / Office', exam: 'med' },
          { name: 'Mechatronics', type: 'core', env: 'Lab / Factory', exam: 'low' },
          { name: 'Industrial Engineering & Management (IEM)', type: 'core', env: 'Factory / Office', exam: 'low' },
          { name: 'Industrial Automation & Robotics', type: 'niche', env: 'Lab / Factory', exam: 'low' },
          { name: 'Additive Manufacturing (3D Printing)', type: 'niche', env: 'Lab / Workshop', exam: 'low' },
          { name: 'HVAC & Thermal Systems', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Supply Chain Engineering', type: 'niche', env: 'Urban Office / Plant', exam: 'low' }
        ]
      },
      {
        name: 'Mobility & Transit',
        sectors: [
          { name: 'Automobile Engineering', type: 'core', env: 'Factory / R&D Lab', exam: 'low' },
          { name: 'Aerospace Engineering (Aviation)', type: 'core', env: 'R&D Lab / Hangar', exam: 'med' },
          { name: 'Railway Sector', type: 'core', env: 'Field / Office', exam: 'high' },
          { name: 'Marine Engineering', type: 'core', env: 'Remote / At Sea', exam: 'med' },
          { name: 'Electric Vehicles (EV) & Battery Tech', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Autonomous Drones & UAVs', type: 'niche', env: 'Lab / Field', exam: 'low' },
          { name: 'SpaceTech & Propulsion', type: 'niche', env: 'R&D Lab / Cleanroom', exam: 'med' },
          { name: 'Naval Architecture', type: 'niche', env: 'Shipyard / Office', exam: 'med' }
        ]
      },
      {
        name: 'Built Environment & Trades',
        sectors: [
          { name: 'Civil Engineering', type: 'core', env: 'Outdoor / Site', exam: 'med' },
          { name: 'Architecture', type: 'core', env: 'Studio / Site', exam: 'med' },
          { name: 'Plumbing Industry', type: 'core', env: 'Field / Trade', exam: 'low' },
          { name: 'Urban Planning & Smart Cities', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Structural Engineering', type: 'niche', env: 'Office / Site', exam: 'med' },
          { name: 'Interior Design', type: 'niche', env: 'Studio / Site', exam: 'low' },
          { name: 'Green Building & Construction Tech', type: 'niche', env: 'Office / Site', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'C',
    name: 'Life Sciences, Healthcare & Earth Sciences',
    short: 'Life & Earth Sciences',
    color: '#047857',
    desc: 'Clinical healthcare, biomedical devices, pure sciences, climate systems, and geological exploration.',
    subcategories: [
      {
        name: 'Healthcare & MedTech',
        sectors: [
          { name: 'Medical Sector', type: 'core', env: 'Hospital / Clinic', exam: 'high' },
          { name: 'Medical Electronics', type: 'core', env: 'Lab / Hospital', exam: 'low' },
          { name: 'Bio Technology', type: 'core', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Pharmaceuticals & Drug Discovery', type: 'niche', env: 'Lab / Cleanroom', exam: 'med' },
          { name: 'Genomics & Bioinformatics', type: 'niche', env: 'Lab / Office', exam: 'med' },
          { name: 'Telemedicine & HealthTech', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Clinical Diagnostics', type: 'niche', env: 'Lab / Hospital', exam: 'med' }
        ]
      },
      {
        name: 'Pure & Applied Sciences',
        sectors: [
          { name: 'Physics', type: 'core', env: 'Lab / Academia', exam: 'high' },
          { name: 'Mathematics', type: 'core', env: 'Office / Academia', exam: 'high' },
          { name: 'Environmental Science', type: 'core', env: 'Field / Lab', exam: 'med' },
          { name: 'Nanotechnology', type: 'niche', env: 'Lab / Cleanroom', exam: 'high' },
          { name: 'Climatology & Carbon Capture', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Renewable Energy Systems', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Actuarial Science', type: 'niche', env: 'Urban Office', exam: 'high' }
        ]
      },
      {
        name: 'Earth, Resources & Heritage',
        sectors: [
          { name: 'Geology Department', type: 'core', env: 'Remote / Outdoor', exam: 'high' },
          { name: 'Mining Engineering', type: 'core', env: 'Remote / Outdoor', exam: 'med' },
          { name: 'Petroleum Engineering', type: 'core', env: 'Remote / Offshore', exam: 'med' },
          { name: 'Archaeological Department', type: 'core', env: 'Field / Museum', exam: 'high' },
          { name: 'Geophysics & Remote Sensing', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Seismology', type: 'niche', env: 'Lab / Field', exam: 'med' },
          { name: 'Paleontology', type: 'niche', env: 'Field / Lab', exam: 'high' },
          { name: 'Cultural Heritage Conservation', type: 'niche', env: 'Field / Studio', exam: 'med' }
        ]
      }
    ]
  },
  {
    id: 'D',
    name: 'Materials, Chemical & Process Manufacturing',
    short: 'Materials & Chemical',
    color: '#6D28D9',
    desc: 'Industrial chemical formulation, polymer engineering, metallurgy, specialty coatings, and textile science.',
    subcategories: [
      {
        name: 'Chemicals & Polymers',
        sectors: [
          { name: 'Chemical Engineering', type: 'core', env: 'Factory / Plant', exam: 'med' },
          { name: 'Chemical and Alcohol Technology', type: 'core', env: 'Plant / Lab', exam: 'low' },
          { name: 'Plastic Technology', type: 'core', env: 'Factory / Lab', exam: 'low' },
          { name: 'Paint Industry', type: 'core', env: 'Factory / Lab', exam: 'low' },
          { name: 'Oil Technology', type: 'core', env: 'Plant / Lab', exam: 'low' },
          { name: 'Petrochemicals', type: 'niche', env: 'Plant / Refinery', exam: 'med' },
          { name: 'Agrochemicals & Fertilizers', type: 'niche', env: 'Plant / Lab', exam: 'low' },
          { name: 'Specialty Coatings & Adhesives', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Bio-Polymers & Packaging', type: 'niche', env: 'Lab / Factory', exam: 'low' }
        ]
      },
      {
        name: 'Metallurgy & Textiles',
        sectors: [
          { name: 'Material Engineering', type: 'core', env: 'Lab / Plant', exam: 'med' },
          { name: 'Metallurgical Engineering', type: 'core', env: 'Factory / Plant', exam: 'med' },
          { name: 'Textile Engineering', type: 'core', env: 'Factory / Studio', exam: 'low' },
          { name: 'Leather Technology', type: 'core', env: 'Factory / Workshop', exam: 'low' },
          { name: 'Ceramics & Composites', type: 'niche', env: 'Lab / Plant', exam: 'low' },
          { name: 'Technical Textiles & Smart Fabrics', type: 'niche', env: 'Lab / Studio', exam: 'low' },
          { name: 'Footwear Technology', type: 'niche', env: 'Factory / Studio', exam: 'low' },
          { name: 'Foundry & Casting', type: 'niche', env: 'Factory / Plant', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'E',
    name: 'Finance, Investing & Trading',
    short: 'Finance & Trading',
    color: '#3730A3',
    desc: 'Banking, quantitative finance, financial technology, investing, trading, and careers across the stock market.',
    subcategories: [
      {
        name: 'Banking, Quant & FinTech',
        sectors: [
          { name: 'Finance Sector (Quant, etc.)', type: 'core', env: 'Urban Office', exam: 'med' },
          { name: 'FinTech', type: 'core', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Banking Sector', type: 'core', env: 'Urban Office', exam: 'high' },
          { name: 'Insurance & InsurTech', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Wealth & Asset Management', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Venture Capital & Private Equity', type: 'niche', env: 'Urban Office', exam: 'low' },
          { name: 'RegTech', type: 'niche', env: 'Urban Office / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Investing',
        sectors: [
          { name: 'Investing', type: 'core', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Equity & Value Investing', type: 'niche', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Mutual Funds & Index Investing', type: 'niche', env: 'Urban Office / Remote', exam: 'med' },
          { name: 'Real Estate & REITs', type: 'niche', env: 'Urban Office / Field', exam: 'low' },
          { name: 'Angel Investing & Private Markets', type: 'niche', env: 'Urban Office', exam: 'low' }
        ]
      },
      {
        name: 'Trading',
        sectors: [
          { name: 'Stock Trading', type: 'core', env: 'Trading Desk / Remote', exam: 'med' },
          { name: 'Crypto Trading', type: 'niche', env: 'Remote / Trading Desk', exam: 'low' },
          { name: 'Forex Trading', type: 'niche', env: 'Trading Desk / Global', exam: 'med' }
        ]
      },
      {
        name: 'Stock Market',
        sectors: [
          { name: 'Stock Market Overview', type: 'core', env: 'Guide / Start here', exam: 'low' },
          { name: 'Equity Research Analyst', type: 'core', env: 'Brokerage / Fund Office', exam: 'med' },
          { name: 'Quant Trading & Research', type: 'niche', env: 'Trading Firm / Remote', exam: 'med' },
          { name: 'Trading Desk Roles', type: 'core', env: 'Trading Desk', exam: 'med' },
          { name: 'Market Data & Business Analysis', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Portfolio, Fund & Advice Roles', type: 'core', env: 'Urban Office / Client-Facing', exam: 'med' },
          { name: 'Investment Banking & Corporate Finance', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Market Risk, Compliance & Operations', type: 'niche', env: 'Urban Office', exam: 'low' },
          { name: 'Sales, Broking & Client Roles', type: 'niche', env: 'Branch / Sales Desk', exam: 'low' },
          { name: 'Stock Market Courses & Routes', type: 'niche', env: 'Guide', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'F',
    name: 'Creative Arts, Media, Fashion & Lifestyle',
    short: 'Creative & Lifestyle',
    color: '#BE185D',
    desc: 'Film, animation, music, interactive gaming, apparel design, luxury goods, wellness, and live events.',
    subcategories: [
      {
        name: 'Film, Music & Digital Media',
        sectors: [
          { name: 'Film Industry', type: 'core', env: 'Studio / On-Set', exam: 'low' },
          { name: 'Animation Industry', type: 'core', env: 'Studio / Remote', exam: 'low' },
          { name: 'Music Industry', type: 'core', env: 'Studio / Live Stage', exam: 'low' },
          { name: 'Fine Arts', type: 'core', env: 'Studio', exam: 'low' },
          { name: 'Gaming & Esports', type: 'niche', env: 'Studio / Remote', exam: 'low' },
          { name: 'VFX & Post-Production', type: 'niche', env: 'Studio / Remote', exam: 'low' },
          { name: 'Sound Engineering & Acoustics', type: 'niche', env: 'Studio / Live', exam: 'low' },
          { name: 'UI/UX & Graphic Design', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'OTT & Creator Economy', type: 'niche', env: 'Studio / Remote', exam: 'low' }
        ]
      },
      {
        name: 'Fashion, Luxury & Beauty',
        sectors: [
          { name: 'Fashion Sector (Clothing & Design)', type: 'core', env: 'Studio / Retail', exam: 'low' },
          { name: 'Beauty and Cosmetics Industry', type: 'core', env: 'Studio / Lab', exam: 'low' },
          { name: 'Ornaments (Gems and Jewellery)', type: 'core', env: 'Studio / Workshop', exam: 'low' },
          { name: 'Luxury Retail', type: 'niche', env: 'Urban Retail / Office', exam: 'low' },
          { name: 'Gemology & Watchmaking', type: 'niche', env: 'Workshop / Lab', exam: 'low' },
          { name: 'Perfumery & Fragrance Tech', type: 'niche', env: 'Lab / Studio', exam: 'low' },
          { name: 'Sustainable & Slow Fashion', type: 'niche', env: 'Studio / Workshop', exam: 'low' }
        ]
      },
      {
        name: 'Fitness, Wellness & Events',
        sectors: [
          { name: 'Gym Industry', type: 'core', env: 'Fitness Studio', exam: 'low' },
          { name: 'Event Organizers', type: 'core', env: 'Field / Venue', exam: 'low' },
          { name: 'Sports Science & Athletics', type: 'niche', env: 'Field / Lab', exam: 'low' },
          { name: 'Mental Health & Mindfulness', type: 'niche', env: 'Clinic / Remote', exam: 'med' },
          { name: 'Nutrition & Dietetics', type: 'niche', env: 'Clinic / Remote', exam: 'med' },
          { name: 'MICE & Wedding Planning', type: 'niche', env: 'Venue / Travel', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'G',
    name: 'Agriculture, Food & Hospitality',
    short: 'Agri, Food & Hospitality',
    color: '#15803D',
    desc: 'Modern cultivation, dairy & aquaculture production, food science, culinary arts, and hospitality management.',
    subcategories: [
      {
        name: 'AgriTech, Dairy & Aqua',
        sectors: [
          { name: 'Agriculture Sector', type: 'core', env: 'Outdoor / Farm', exam: 'med' },
          { name: 'Dairy Industry', type: 'core', env: 'Plant / Farm', exam: 'low' },
          { name: 'Aqua Industry', type: 'core', env: 'Field / Coastal', exam: 'low' },
          { name: 'Precision Farming & AgriTech', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Horticulture & Floriculture', type: 'niche', env: 'Outdoor / Greenhouse', exam: 'low' },
          { name: 'Forestry & Sericulture', type: 'niche', env: 'Outdoor / Field', exam: 'high' },
          { name: 'Veterinary Science & Poultry', type: 'niche', env: 'Clinic / Farm', exam: 'high' }
        ]
      },
      {
        name: 'Food Processing & Hospitality',
        sectors: [
          { name: 'Food Industry', type: 'core', env: 'Plant / Kitchen', exam: 'low' },
          { name: 'Hotel Management', type: 'core', env: 'Hotel / Hospitality', exam: 'low' },
          { name: 'Food Technology & Nutraceuticals', type: 'niche', env: 'Lab / Plant', exam: 'med' },
          { name: 'Culinary Arts & Cloud Kitchens', type: 'niche', env: 'Commercial Kitchen', exam: 'low' },
          { name: 'Travel & Eco-Tourism', type: 'niche', env: 'Field / Office', exam: 'low' },
          { name: 'Cold-Chain Logistics', type: 'niche', env: 'Warehouse / Office', exam: 'low' }
        ]
      }
    ]
  },
  {
    id: 'H',
    name: 'Education, Public Policy & Government Services',
    short: 'Education & Govt',
    color: '#B91C1C',
    desc: 'Academic institutions, EdTech platforms, competitive civil service examinations, defense, and public policy.',
    subcategories: [
      {
        name: 'Education & Test Prep',
        sectors: [
          { name: 'Education Sector', type: 'core', env: 'Campus / Remote', exam: 'med' },
          { name: 'Competitive Exams (All Streams)', type: 'core', env: 'Study / Exam Track', exam: 'high' },
          { name: 'EdTech & LMS Platforms', type: 'niche', env: 'Urban Office / Remote', exam: 'low' },
          { name: 'Skill Development & Vocational Training', type: 'niche', env: 'Campus / Workshop', exam: 'low' },
          { name: 'Academic Research & Publishing', type: 'niche', env: 'Campus / Lab', exam: 'high' },
          { name: 'K-12 & Higher Ed Leadership', type: 'niche', env: 'Campus / Office', exam: 'med' }
        ]
      },
      {
        name: 'Government & Civic Sector',
        sectors: [
          { name: 'Employment in Government Sector', type: 'core', env: 'Govt Office / Field', exam: 'high' },
          { name: 'Civil Services & Public Administration', type: 'niche', env: 'Govt Office / District', exam: 'high' },
          { name: 'Defense & Paramilitary', type: 'niche', env: 'Field / Base', exam: 'high' },
          { name: 'Public Policy & Think Tanks', type: 'niche', env: 'Urban Office', exam: 'med' },
          { name: 'Non-Profit & Social Impact (NGOs)', type: 'niche', env: 'Field / Office', exam: 'low' }
        ]
      }
    ]
  }
];

export const DEEP_DIVE_OVERRIDES: Record<string, SectorDeepDiveData> = {
  'VLSI & Semiconductor Design': {
    subfields: ['RTL Digital Design (Verilog/SystemVerilog)', 'Design Verification (UVM)', 'Physical Design & Timing Closure', 'Analog & Mixed-Signal Layout', 'DFT (Design for Testability)'],
    paths: {
      jobs: 'ASIC Design Engineer, Verification Engineer, Physical Design Lead at fabless chip companies (Qualcomm, NVIDIA, AMD, Intel, Texas Instruments).',
      startup: 'Chiplet IP cores, open-source RISC-V verification tools, or semiconductor design services boutique.',
      abroad: 'High global demand in Taiwan (TSMC ecosystem), USA (Silicon Valley/Austin), Germany, and Japan.'
    },
    privateTrack: {
      roles: 'RTL Engineer, DV Engineer, STA Engineer',
      skills: 'Verilog, SystemVerilog, UVM, CMOS fundamentals, Linux scripting (Tcl/Python), Synopsys/Cadence EDA tools.',
      proof: 'Build a 32-bit RISC-V processor core on FPGA, verify it with UVM testbenches, and publish waveforms on GitHub.'
    },
    govtTrack: {
      exams: 'GATE (EC/EE) for PSU recruitment, ISRO ICRB, DRDO Scientist B, MeitY Chips-to-Startup (C2S) fellowships.',
      syllabus: 'Digital Circuits, Analog Electronics, Network Theory, Signals & Systems, Electronic Devices (EDC).',
      deadlines: 'GATE Registration: Aug–Sep | Exam: Feb | ISRO/DRDO notifications: Rolling Q2–Q4.'
    },
    quotes: [
      { text: 'Most ECE students think software is the only high-paying route. A strong SystemVerilog + UVM portfolio puts you in core silicon roles with unmatched stability.' },
      { text: 'Focus on digital timing fundamentals first—setup/hold violations matter far more in interviews than memorizing tool GUIs.' }
    ]
  },
  'Data Science': {
    subfields: ['Applied Machine Learning', 'Experimentation & Causal Inference', 'Business & Product Analytics', 'Time-Series Forecasting', 'Decision Science'],
    paths: {
      jobs: 'Data Scientist, Product Analyst, ML Scientist across tech, banking, healthcare, and e-commerce.',
      startup: 'Vertical AI analytics SaaS, automated demand forecasting for D2C/supply chains.',
      abroad: 'Strong hiring in USA, UK, Netherlands, Singapore, and Germany.'
    },
    privateTrack: {
      roles: 'Product Data Scientist, ML Engineer, Quantitative Analyst',
      skills: 'Python (Pandas, PyTorch, Scikit-Learn), SQL, Probability & Statistics, A/B Testing, Data Storytelling.',
      proof: 'End-to-end deployed ML pipeline solving a messy real-world dataset with clear business metrics.'
    },
    govtTrack: {
      exams: 'GATE (DA - Data Science & AI), Indian Statistical Service (ISS), RBI Grade B (DSIM).',
      syllabus: 'Probability & Statistics, Linear Algebra, Calculus, Database Management, Machine Learning.',
      deadlines: 'GATE DA: Feb | UPSC ISS: June | RBI DSIM: July.'
    },
    quotes: [
      { text: 'Companies rarely hire you just to call model.fit(). Your edge comes from framing ambiguous business problems into clean statistical experiments.' }
    ]
  },
  'Mathematics and Computing': {
    subfields: [
      'Quantitative Finance & Algorithmic Trading',
      'Core Software, Systems & Algorithm Engineering',
      'Actuarial Science & Insurance Mathematics',
      'Cryptography, Post-Quantum Security & Formal Verification',
      'Operations Research, ML Theory & Scientific Computing'
    ],
    paths: {
      jobs: 'Quant Researcher, Algorithm/Systems Engineer, Actuarial Analyst, Cryptographer, Operations Research Scientist, and Computational R&D Engineer.',
      startup: 'Algorithmic risk & pricing engines, post-quantum cryptography products, formal verification tools, or MILP supply-chain optimization SaaS.',
      abroad: 'Strong quantitative and systems research demand in the US (BLS projects +10% growth 2025–2035), London, Zurich, Singapore, and Hong Kong.'
    },
    privateTrack: {
      roles: 'Quant Research Analyst, C++/Systems SDE, Actuarial Trainee, Operations Research Analyst',
      skills: 'Real & Complex Analysis, Linear Algebra, Stochastic Calculus, C++/Python, Algorithms & Data Structures, MILP/Optimization, or Lean 4 formal proofs.',
      proof: 'Published pricing/simulation engine, C++ low-latency systems repository, verifiable algorithmic/Lean 4 proofs, or cleared IAI Core Principles actuarial papers.'
    },
    govtTrack: {
      exams: 'GATE (MA / CS / DA), IIT JAM (MA / MS), NBHM Doctoral/Masters Fellowships, UPSC Indian Statistical Service (ISS), RBI Grade B (DSIM), ISRO/DRDO/BARC OCES.',
      syllabus: 'Linear Algebra, Real & Complex Analysis, Probability & Statistics, Differential Equations, Algorithms, Automata & Discrete Mathematics.',
      deadlines: 'IIT JAM: Feb | GATE: Feb | ISI/CMI Entrance: May | UPSC ISS: June | IAI ACET: Rolling/Quarterly windows.'
    },
    quotes: [
      { text: 'Mathematics and Computing is not soft computer science—it trains you to design algorithms, prove guarantees, and price risk from first principles.' }
    ]
  },
  'Mechatronics': {
    subfields: ['Autonomous Mobile Robots (AMR)', 'Industrial PLC & SCADA Control', 'Actuators & Motion Control', 'Sensor Fusion & Embedded Vision'],
    paths: {
      jobs: 'Robotics Engineer, Automation Architect, Controls Engineer in EV factories, warehouse robotics, and med-devices.',
      startup: 'Warehouse pick-and-place bots, automated agricultural harvesters, custom cobot grippers.',
      abroad: 'Germany, Japan, Switzerland, and South Korea lead global robotics R&D.'
    },
    privateTrack: {
      roles: 'Controls Engineer, Robotics Software/Hardware Integration Engineer',
      skills: 'ROS 2, C++/Python, Embedded STM32/Arduino, SolidWorks CAD, Control Theory (PID/Kalman Filters).',
      proof: 'Video + GitHub repo of a physical self-balancing bot or ROS2 SLAM navigation prototype.'
    },
    govtTrack: {
      exams: 'GATE (ME/EC/IN) for DRDO (CAIR), ISRO Robotics, BARC.',
      syllabus: 'Control Systems, Kinematics & Dynamics, Sensors & Instrumentation, Microcontrollers.',
      deadlines: 'GATE: Feb | BARC OCES: Jan–Feb.'
    },
    quotes: [
      { text: 'Mechatronics bridges the gap where pure coders struggle with hardware physics and pure mechanical engineers struggle with firmware.' }
    ]
  },
  'Aqua Industry': {
    subfields: ['Recirculating Aquaculture Systems (RAS)', 'Shrimp & Finfish Hatchery Management', 'Aquafeed Nutrition & Health', 'Seafood Cold-Chain & Export'],
    paths: {
      jobs: 'Aquaculture Production Manager, Hatchery Technologist, Export Quality Auditor, Feed Formulation Specialist.',
      startup: 'IoT dissolved-oxygen & water-quality monitoring sensors for shrimp farms, sustainable RAS urban farming.',
      abroad: 'Norway (Salmon tech), Vietnam, Thailand, Ecuador, and Australia.'
    },
    privateTrack: {
      roles: 'Farm Operations Lead, Aquatic Health Specialist, Cold-Chain Export Manager',
      skills: 'Water chemistry, disease diagnostics, biosecurity protocols, supply chain compliance (HACCP/BAP).',
      proof: 'Field internship log at a coastal hatchery or water-parameter optimization case study.'
    },
    govtTrack: {
      exams: 'ICAR AIEEA (PG/PhD in Fisheries), State Fisheries Development Officer (FDO), MPEDA roles.',
      syllabus: 'Aquatic Environment Management, Fish Nutrition, Aquaculture Engineering, Pathology.',
      deadlines: 'ICAR Exam: June–July | State PSC FDO: Periodic state notifications.'
    },
    quotes: [
      { text: 'Almost nobody in urban schools hears about aquaculture, yet it is a multi-billion dollar export engine desperate for modern tech and biology talent.' }
    ]
  },
  'Investing': {
    subfields: ['Equity & Fundamental Research', 'Mutual Funds & Index Portfolio Construction', 'Real Estate & REITs Valuation', 'Angel Investing & Private Markets', 'Fixed Income & Sovereign Bonds'],
    paths: {
      jobs: 'Equity Research Analyst, Portfolio Manager, Buy-Side Investment Analyst, Fund Manager at AMCs, Family Offices, and Institutional Funds.',
      startup: 'SEBI-registered RIA/PMS boutique, thematic micro-investing app, or alternative credit & fractional REIT platform.',
      abroad: 'Global asset management hubs in New York, London, Singapore, Hong Kong, and Zurich.'
    },
    privateTrack: {
      roles: 'Buy-Side Analyst, Investment Associate, Wealth Advisor',
      skills: 'Financial Statement Modeling, DCF & Relative Valuation, Macroeconomic Analysis, Forensic Accounting, Capital Allocation.',
      proof: 'Published 15-page equity research initiation report with a transparent valuation model and audited track record.'
    },
    govtTrack: {
      exams: 'SEBI Grade A (Research/General), NISM Series XV (Research Analyst) & Series X-A/B (Investment Adviser), CFA Charter.',
      syllabus: 'Corporate Finance, Financial Reporting & Analysis, Securities Markets Regulations, Economics & Portfolio Theory.',
      deadlines: 'NISM Certifications: Rolling monthly windows | CFA Exams: Feb, May, Aug, Nov | SEBI Grade A: Annual notification.'
    },
    quotes: [
      { text: 'Great investing is 80% reading annual reports, understanding unit economics, and having the temperament to sit still while the market overreacts.' }
    ]
  },
  'Stock Trading': {
    subfields: ['Price Action & Chart Patterns', 'Swing & Positional Equity Trading', 'Intraday Trading & Market Microstructure', 'Risk Management & Position Sizing', 'Trading Psychology & Trade Journaling'],
    paths: {
      jobs: 'Equity Dealer at brokerages, Proprietary Trader at prop desks, Trading Associate at NBFCs and wealth firms, and Authorised Person roles with SEBI-registered brokers.',
      startup: 'Retail trading analytics and backtesting tools, trading education platforms, or a SEBI-registered research or advisory boutique after the required registration.',
      abroad: 'Trading desks in New York (NYSE and Nasdaq), London (LSE), Singapore (SGX), Hong Kong (HKEX), and Dubai (DIFC).'
    },
    privateTrack: {
      roles: 'Equity Dealer, Proprietary Cash & Futures Trader, Trading Associate, Order Execution Desk Analyst',
      skills: 'Market structure and order types, technical analysis, Python or Excel backtesting, position sizing, and NSE/BSE trading rules.',
      proof: 'Broker-verified trade log covering at least six months, or a backtested strategy reporting maximum drawdown, win rate and expectancy.'
    },
    govtTrack: {
      exams: 'NISM Series VII (Securities Operations & Risk Management) for dealer and sub-broker roles, and NISM Series VIII (Equity Derivatives) for F&O desk roles.',
      syllabus: 'Securities market structure, exchange and clearing mechanics, SEBI (Stock Brokers) Regulations, margin and risk rules, and derivatives pricing basics.',
      deadlines: 'NISM certification exams run on a rolling basis at test centres; check the NISM calendar for current windows.'
    },
    quotes: [
      { text: 'New traders chase returns; professionals first ask how much they can lose and whether the setup repeats often enough to matter.' }
    ]
  },
  'Crypto Trading': {
    subfields: ['Spot Trading & Market Structure', 'Crypto Derivatives & Perpetuals Risk', 'On-Chain Analytics & Tokenomics', 'Custody, Wallet Security & Fraud Prevention', 'Tax, AML & Compliance Basics'],
    paths: {
      jobs: 'Trader at exchanges and market-making firms, On-Chain Analyst at digital-asset funds, and AML/KYC analyst roles at FIU-IND registered VDA service providers.',
      startup: 'Portfolio-tracking and analytics tools, trading education, or liquidity and market-making services for a registered platform, subject to applicable law.',
      abroad: 'Digital-asset hubs in Dubai (VARA-regulated), Singapore (MAS-regulated), Hong Kong (SFC-licensed platforms), and Zug, Switzerland.'
    },
    privateTrack: {
      roles: 'Market Maker, Crypto Research Analyst, Digital-Asset Desk Trader, On-Chain Data Analyst',
      skills: 'Order-book and liquidity analysis, funding-rate and basis dynamics, on-chain metrics, self-custody security practice, and volatility-adjusted position sizing.',
      proof: 'Risk-managed trade journal or public on-chain research with reproducible data, a clear methodology and disclosed limitations.'
    },
    govtTrack: {
      exams: 'No dedicated trading licence exists in India yet. Relevant credentials are FIU-IND AML/KYC compliance training, crypto tax practice through a Chartered Accountant route, and recognised blockchain certifications.',
      syllabus: 'Virtual Digital Asset tax rules under the Income-tax Act, 2025 (30% tax on gains, 1% TDS), PMLA and FIU-IND obligations for VDA service providers, and fraud-awareness fundamentals.',
      deadlines: 'Policy is still evolving. Track FIU-IND notices, RBI statements and Income Tax Department updates before committing to a path.'
    },
    quotes: [
      { text: 'Crypto rewards discipline and punishes leverage. Most losses come from position size and custody mistakes, not from the chart.' }
    ]
  },
  'Forex Trading': {
    subfields: ['Currency Pairs & Macro Drivers', 'Price Action & Technical Analysis', 'Currency Derivatives on NSE/BSE (INR Pairs)', 'Hedging with Forwards & Options', 'Central Bank Policy & Economic Calendars'],
    paths: {
      jobs: 'Treasury Dealer at RBI-authorised Authorised Dealer banks, FX Sales Trader at banks and brokerages, and Currency Derivatives Trader on Indian exchanges.',
      startup: 'FX analytics and research tools, risk-analytics software for importers and exporters, or an advisory service that operates within RBI and SEBI rules.',
      abroad: 'London (the largest FX market), New York, Singapore, Zurich, and Tokyo.'
    },
    privateTrack: {
      roles: 'Treasury Dealer, FX Sales Trader, Currency Derivatives Trader, Corporate Hedging Advisor',
      skills: 'Interest-rate differentials and macro drivers, spot, forward and futures market structure, hedging with forwards and options, leverage discipline, and FEMA rules on offshore FX trading for Indian residents.',
      proof: 'Verified trading record on a regulated platform, or a documented hedging case study for an import or export business.'
    },
    govtTrack: {
      exams: 'NISM Series I (Currency Derivatives) for trading and brokerage roles, NISM Series VIII (Equity Derivatives) for overlapping derivatives roles, and RBI Authorised Dealer requirements for banking roles.',
      syllabus: 'Currency derivatives contracts on NSE and BSE, FEMA and RBI foreign-exchange regulations, margin and settlement rules, and hedging basics.',
      deadlines: 'NISM Series I exams run on a rolling basis at test centres; RBI and bank hiring follow their own notifications.'
    },
    quotes: [
      { text: 'Currency markets move on policy expectations. Traders who study central bank language and hedge their exposure last longer than those who chase every move.' }
    ]
  }
};

/* ==========================================================================
   2. 20-QUESTION ADAPTIVE BANK
   ========================================================================== */
export const QUESTION_BANK: AssessmentQuestion[] = [
  { id: 'Q1', key: 'math_rigor', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'A real-world problem to solve over a weekend. Which approach feels least draining?', options: [
    { text: 'Statistical model with calculus and probability proofs', weights: { A: 3, C: 2, D: 2, E: 2 } },
    { text: 'Basic algebra, spreadsheets and ratios', weights: { E: 3, B: 2, G: 2, H: 1 } },
    { text: 'No equations: visual design, writing or people skills', weights: { F: 3, H: 2, G: 2, E: 1 } }
  ]},
  { id: 'Q2', key: 'coding_intensity', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'Your day needs writing, debugging and reading code for 5+ hours. How do you react?', options: [
    { text: 'Energised: I enjoy logical troubleshooting', weights: { A: 4, E: 1 } },
    { text: 'Okay with light scripting, not my whole job', weights: { B: 3, C: 2, D: 1 } },
    { text: 'Drained: I want minimal or zero coding', weights: { F: 3, G: 3, H: 3, D: 2 } }
  ]},
  { id: 'Q3', key: 'hardware_vs_software', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'Two broken systems: a buggy web app and a faulty drone motor. Which do you fix?', options: [
    { text: 'The web app: digital logic, data and software', weights: { A: 3, E: 2 } },
    { text: 'Both: code that controls sensors, circuits or machines', weights: { B: 4, A: 1 } },
    { text: 'The drone motor: physical tools and hardware', weights: { B: 3, D: 2, G: 1 } }
  ]},
  { id: 'Q4', key: 'theory_vs_applied', block: 'Block 1 • Cognitive & Technical Tolerance', q: 'What keeps you hooked when learning something new?', options: [
    { text: 'Understanding why a phenomenon works, even with no product for years', weights: { C: 3, A: 2, D: 1 } },
    { text: 'Enough theory to build and ship something this month', weights: { A: 3, B: 2, E: 2 } },
    { text: 'Hands-on trial and error from the start', weights: { F: 3, G: 3, B: 2 } }
  ]},
  { id: 'Q5', key: 'ambiguity_tolerance', block: 'Block 2 • Tolerance & Environment', q: 'Your manager gives a vague goal and no steps. How do you feel?', options: [
    { text: 'Excited: I will structure it and experiment', weights: { E: 3, F: 2, A: 2 } },
    { text: 'Comfortable with a few benchmarks or past examples', weights: { B: 2, C: 2, D: 2 } },
    { text: 'Frustrated: I need checklists and defined rules', weights: { H: 3, E: 1, D: 1 } }
  ]},
  { id: 'Q6', key: 'work_setting', block: 'Block 2 • Tolerance & Environment', q: 'Which workspace could you tolerate for 40+ hours a week over 5 years?', options: [
    { text: 'Air-conditioned urban office or home desk', weights: { A: 3, E: 3, H: 1 }, tag: 'urban_desk' },
    { text: 'Lab, cleanroom, hospital or studio', weights: { C: 3, B: 2, F: 2 }, tag: 'lab_studio' },
    { text: 'Factory plant, workshop or industrial floor', weights: { D: 3, B: 3 }, tag: 'plant_floor' },
    { text: 'Remote outdoor sites (mines, rigs, highways, farms) or months at sea', weights: { G: 3, C: 2, B: 2 }, tag: 'remote_outdoor' }
  ]},
  { id: 'Q7', key: 'geographic_lock', block: 'Block 2 • Tolerance & Environment', q: 'Your dream role needs moving to a small industrial town or changing cities every 2–3 years. Reaction?', options: [
    { text: 'Dealbreaker: I want to stay in a major metro near family', weights: { A: 2, E: 2, F: 2 }, tag: 'metro_only' },
    { text: 'Fine for a few early years if pay and learning justify it', weights: { B: 2, C: 1, H: 1 } },
    { text: 'No problem: happy to relocate anywhere, including abroad', weights: { D: 2, G: 2, B: 2, H: 2 } }
  ]},
  { id: 'Q8', key: 'schedule_predictability', block: 'Block 2 • Tolerance & Environment', q: 'How important is a predictable routine (fixed hours, weekends off)?', options: [
    { text: 'Non-negotiable: clear work-life boundaries', weights: { H: 3, A: 1, D: 1 } },
    { text: 'Flexible: occasional crunch is fine if well paid', weights: { A: 2, B: 2, E: 2 } },
    { text: 'Does not matter: rotating shifts and on-call are fine', weights: { C: 2, F: 2, G: 2 } }
  ]},
  { id: 'Q9', key: 'physical_safety_comfort', block: 'Block 3 • Environment & Economics', q: 'How comfortable are you around heavy machinery, high voltage, biological samples or chemicals?', options: [
    { text: 'Completely comfortable with strict safety protocols', weights: { D: 3, B: 2, C: 2 }, tag: 'hazard_ok' },
    { text: 'Mildly comfortable, in a clean lab rather than heavy industry', weights: { C: 2, B: 2 }, tag: 'lab_only' },
    { text: 'Uncomfortable: I want a purely safe desk or studio', weights: { A: 2, E: 2, F: 2, H: 2 }, tag: 'desk_only' }
  ]},
  { id: 'Q10', key: 'remote_work_priority', block: 'Block 3 • Environment & Economics', q: 'If a career needs 100% on-site work (zero WFH), how does that affect your interest?', options: [
    { text: 'I would drop it: remote or hybrid is a top priority', weights: { A: 3, E: 2, F: 1 } },
    { text: 'Neutral: on-site is fine for the right role', weights: { B: 2, C: 2, H: 2 } },
    { text: 'Prefer on-site: I dislike staring at a screen alone at home', weights: { G: 3, D: 2, F: 2, C: 2 } }
  ]},
  { id: 'Q11', key: 'time_to_first_income', block: 'Block 3 • Environment & Economics', q: 'How long can you study or train before you need a steady paycheque?', options: [
    { text: '1–2 years (diploma, undergrad completion, fast skill entry)', weights: { F: 2, G: 2, A: 1, E: 1 } },
    { text: '3–4 years (bachelor degree plus immediate placement)', weights: { A: 2, B: 2, D: 2, E: 2 } },
    { text: '6+ years (Master, PhD, MBBS/MD or multi-year prep)', weights: { C: 3, H: 3 } }
  ]},
  { id: 'Q12', key: 'exam_appetite', block: 'Block 3 • Environment & Economics', q: 'Willing to spend 1–2 intense years on national exams where under 2% clear (GATE, UPSC, CAT, NEET-PG)?', options: [
    { text: 'Yes: I thrive in high-stakes exam competition', weights: { H: 4, C: 2, B: 1 }, tag: 'exam_yes' },
    { text: 'Maybe, if there is a strong backup option', weights: { B: 2, D: 2, E: 2 } },
    { text: 'No: I would rather prove myself through projects or skills', weights: { A: 3, F: 3, G: 2 }, tag: 'exam_no' }
  ]},
  { id: 'Q13', key: 'pay_model_preference', block: 'Block 4 • Domain Curiosity & Style', q: 'Which compensation path appeals more to you at 26?', options: [
    { text: 'Lower start, but rock-solid security, pension and perks (PSU / Govt)', weights: { H: 4, B: 1, C: 1 } },
    { text: 'Market-rate corporate salary with performance-based raises', weights: { A: 2, B: 2, D: 2, E: 2 } },
    { text: 'No guaranteed base early, but uncapped upside if my work or business hits big', weights: { E: 3, F: 3, G: 2 } }
  ]},
  { id: 'Q14', key: 'credential_vs_portfolio', block: 'Block 4 • Domain Curiosity & Style', q: 'How do you prefer to be hired or recognised?', options: [
    { text: 'Prestigious degrees, ranks and official certifications', weights: { H: 3, C: 2, E: 1 } },
    { text: 'A mix of a solid degree and practical internships', weights: { B: 2, D: 2, G: 2 } },
    { text: 'A public portfolio of what I have built, designed or sold', weights: { F: 3, A: 3, E: 2 } }
  ]},
  { id: 'Q15', key: 'capital_constraint', block: 'Block 4 • Domain Curiosity & Style', q: 'Can you afford high tuition, specialised equipment, or 6–12 months of unpaid apprenticeship?', options: [
    { text: 'No: I need low-cost education and paid entry soon', weights: { A: 2, E: 2, H: 2 } },
    { text: 'Moderate: standard fees or an education loan with decent ROI', weights: { B: 2, D: 2, G: 2 } },
    { text: 'Yes: financial runway for niche degrees or abroad study', weights: { C: 2, F: 2, A: 1 } }
  ]},
  { id: 'Q16', key: 'people_vs_systems', block: 'Block 4 • Domain Curiosity & Style', q: 'Which workday leaves you feeling more accomplished?', options: [
    { text: 'Persuading clients, leading a team, teaching or negotiating', weights: { E: 3, H: 2, G: 2, F: 1 } },
    { text: 'Collaborating with a small technical team to ship a product', weights: { A: 2, B: 3, D: 1 } },
    { text: 'Working quietly to optimise a complex system or dataset', weights: { A: 3, C: 2, D: 2 } }
  ]},
  { id: 'Q17', key: 'creative_vs_analytical', block: 'Block 4 • Domain Curiosity & Style', q: 'When you judge a great piece of work, what impresses you first?', options: [
    { text: 'Visual beauty, storytelling, emotional impact or originality', weights: { F: 4 } },
    { text: 'How cleanly form meets function (ergonomics, intuitive UX)', weights: { B: 2, F: 2, A: 1 } },
    { text: 'Mathematical precision, efficiency, speed or profit margin', weights: { A: 2, E: 3, D: 2 } }
  ]},
  { id: 'Q18', key: 'impact_visibility', block: 'Block 4 • Domain Curiosity & Style', q: 'What kind of end result gives you the deepest pride?', options: [
    { text: 'Something physical I helped build (bridge, vehicle, medical device)', weights: { B: 3, D: 2, G: 1 } },
    { text: 'Software or financial strategies scaling to thousands of users', weights: { A: 3, E: 3 } },
    { text: 'Directly improving a person’s health, skill or daily life', weights: { C: 3, H: 3, G: 2 } }
  ]},
  { id: 'Q19', key: 'regulatory_patience', block: 'Block 4 • Domain Curiosity & Style', q: 'Some industries move slowly because of licensing, audits or safety approvals. Your reaction?', options: [
    { text: 'Reassured: I respect high-compliance, zero-error environments', weights: { C: 3, H: 2, D: 2, B: 1 } },
    { text: 'Tolerable if it is part of a stable, respected profession', weights: { E: 2, G: 2 } },
    { text: 'I would hate the bureaucracy: I want fast-moving industries', weights: { A: 3, F: 3 } }
  ]},
  { id: 'Q20', key: 'current_stage_anchor', block: 'Block 4 • Domain Curiosity & Style', q: 'Where are you in your academic or career journey right now?', options: [
    { text: 'High school (Grades 9–10): choosing my stream', weights: { A: 1, B: 1, C: 1, E: 1 } },
    { text: 'High school (Grades 11–12): choosing entrance exams & degrees', weights: { A: 1, B: 1, C: 1, H: 1 } },
    { text: 'Undergraduate / polytechnic: specialising or pivoting', weights: { A: 1, B: 1, D: 1, E: 1 } },
    { text: 'Working professional: switching sectors or upskilling', weights: { E: 1, F: 1, G: 1, A: 1 } }
  ]}
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: 1,
    title: 'Explore free',
    sub: 'Broad view of all 8 clusters & 160 sectors. Zero login required.',
    badge: 'STAGE 01 • ZERO SIGN-UP',
    previewTitle: 'Full 8-Cluster Map Open Immediately',
    previewBody: 'Browse mainstream fields alongside hidden-in-plain-sight options like Mechatronics, Medical Electronics, Quantum Computing, and Aqua Industry without creating an account.',
    ctaText: 'Browse 8 Clusters Below ↓',
    ctaFn: "document.getElementById('directory-anchor').scrollIntoView({behavior:'smooth'})"
  },
  {
    num: 2,
    title: 'Unlock your pass',
    sub: 'One-time purchase (₹499), valid 6 months. No recurring subscription.',
    badge: 'STAGE 02 • PERSONALISED PASS',
    previewTitle: 'One-Time Pass • Valid 6 Months',
    previewBody: 'Login is required only when unlocking your Personalised Pass—never at the start. Includes the adaptive 20-question fit engine, conflict checks, and grounded AI solver.',
    ctaText: 'Toggle Demo Pass Now',
    ctaFn: "togglePassDemo()"
  },
  {
    num: 3,
    title: 'Answer 10–15 adaptive questions',
    sub: 'Tailored by your previous answers across 4 psychometric & lifestyle blocks.',
    badge: 'STAGE 03 • ADAPTIVE ENGINE',
    previewTitle: 'Weighted Fit + Lifestyle Conflict Checks',
    previewBody: 'Evaluates math rigor, coding tolerance, lab vs. field setting, relocation flexibility, and exam appetite—never flattering a bad fit.',
    ctaText: 'Launch 20-Q Fit Check →',
    ctaFn: "switchView('assessment')"
  },
  {
    num: 4,
    title: 'See your map & drill down',
    sub: 'Suggested, Not-Suggested, and Yet-to-Explore sectors with syllabi & deadlines.',
    badge: 'STAGE 04 • ACTION BLUEPRINT',
    previewTitle: 'Private vs. Government Tracks',
    previewBody: 'Compare portfolio-based private careers against GATE/UPSC/ICAR government routes, with typical application windows.',
    ctaText: 'Inspect ECE → VLSI Example',
    ctaFn: "openSectorDrawer('VLSI & Semiconductor Design')"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  { q: 'Do I need to create an account or log in to browse the 8 clusters?', a: 'No. Exploring all 8 clusters, 23 sub-categories, and 160 core and niche sector introductions is 100% free with zero login wall. An account is only created if you choose to unlock the 6-month Personalised Pass.' },
  { q: 'How is CompassMap different from asking a general AI chatbot?', a: 'General chatbots tend to agree with whatever idea you bring first, hallucinate exam dates or salaries, and lack lifestyle conflict checks. CompassMap queries a structured 160-sector database with explicit conflict flags.' },
  { q: 'Why are there no paid 1:1 career mentors on the platform?', a: 'Every individual mentor carries personal bias toward their own industry. Instead of one person’s opinion, CompassMap gives you structured data, conflict checks, and side-by-side trade-offs so you decide with your own judgement.' },
  { q: 'What are "Hidden-in-Plain-Sight" or "Yet-to-Explore" sectors?', a: 'Most students only hear about Doctor, Software Engineer, CA, or UPSC. CompassMap deliberately surfaces high-fit specialized verticals—such as VLSI Design, Mechatronics, Medical Electronics, Actuarial Science, and Aqua Industry—whenever your profile aligns.' },
  { q: 'How does the 20-Question Adaptive Fit Check work?', a: 'Questions span four weighted blocks: Cognitive & Technical Tolerance, Tolerance & Environment, Environment & Economics, and Domain Curiosity & Style. Your answers generate three clear lists: Suggested, Not Suggested (with conflict reasons), and Yet to Explore.' }
];

export const DETAIL_PILLARS: DetailPillar[] = [
  {
    num: '01',
    title: 'Full 8-Cluster Map',
    desc: 'All 160 core and niche disciplines organized into 8 clean clusters—no hidden options.',
    badge: 'PILLAR 01 • COMPLETE TAXONOMY',
    headline: '160 Sectors Mapped Across 8 Primary Clusters',
    detail: 'Instead of fragmented career blogs, explore every discipline from Quantum Computing and VLSI to Mechatronics, Actuarial Science, Gemology, and Aqua Industry in one structured directory.',
    ctaLabel: 'Browse 8 Clusters ↓',
    ctaAction: "document.getElementById('directory-anchor').scrollIntoView({behavior:'smooth'})"
  },
  {
    num: '02',
    title: 'Adaptive 20-Q Engine',
    desc: 'Weighted diagnostic across cognitive rigor, coding tolerance, and workspace setting.',
    badge: 'PILLAR 02 • PSYCHOMETRIC & LIFESTYLE FIT',
    headline: '20 Weighted Questions That Adapt to Your Signals',
    detail: 'Evaluates mathematical depth, hands-on hardware vs. software preference, schedule predictability, and risk appetite—ranking your top two clusters transparently.',
    ctaLabel: 'Launch 20-Q Fit Check →',
    ctaAction: "switchView('assessment')"
  },
  {
    num: '03',
    title: 'Conflict & Lifestyle Filter',
    desc: 'Explicitly flags Not-Suggested careers when a role clashes with your life constraints.',
    badge: 'PILLAR 03 • HONEST CONFLICT CHECKS',
    headline: 'Know Why a Career Does Not Fit Before You Commit',
    detail: 'If you require metro-city living or dislike multi-year <2% pass-rate exams, CompassMap flags Mining, Marine, or Civil Services conflicts upfront instead of flattering every choice.',
    ctaLabel: 'Test Conflict Engine →',
    ctaAction: "switchView('assessment')"
  },
  {
    num: '04',
    title: 'Tracks & Exam Timelines',
    desc: 'Private vs. Government syllabi and typical exam timelines.',
    badge: 'PILLAR 04 • PLANNING DATA',
    headline: 'Syllabi & Typical Exam Windows',
    detail: 'Compare portfolio-driven private tracks against GATE, UPSC, RBI, and ICAR public-sector exams with no 1:1 upsells. Confirm dates on official sites.',
    ctaLabel: 'Inspect VLSI Deep-Dive',
    ctaAction: "openSectorDrawer('VLSI & Semiconductor Design')"
  }
];

export const ALL_SECTORS: FlatSector[] = [];
CLUSTERS.forEach((c) => {
  c.subcategories.forEach((sc) => {
    sc.sectors.forEach((s) => {
      ALL_SECTORS.push({
        ...s,
        clusterId: c.id,
        clusterName: c.name,
        clusterColor: c.color,
        subcategory: sc.name,
      });
    });
  });
});
