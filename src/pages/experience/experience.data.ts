
export type ExperienceEntry = {
  role: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type EducationEntry = {
  qualification: string;
  institution: string;
  startDate: string;
  endDate: string;
  details?: string;
};

// PROFESSIONAL EXPERIENCE & INTERNSHIPS
export const experienceEntries: ExperienceEntry[] = [
  {
    role: 'Senior Design Engineer – Material Handling',
    organization: 'Cyient',
    location: 'Pune, India',
    startDate: 'Jan 2026',
    endDate: 'Present',
    description:
      'Working on material handling and engineering design solutions for John Deere projects. Responsibilities include 3D modeling, assemblies, engineering detailing, design validation and developing solutions aligned with customer requirements, safety and quality standards. Using PTC Creo, Power BI and Python automation to support engineering activities.'
  },
  {
    role: 'Data Science Intern',
    organization: 'InLighnX Global Pvt. Ltd. (InLighn Tech)',
    location: 'Pune, Maharashtra, India · Remote',
    startDate: 'May 2025',
    endDate: 'Nov 2025',
    description:
      'Completed a 7-month Data Science internship focused on practical data science concepts, Python programming, data analysis and working with data-driven problem-solving approaches. Gained exposure to Python and Microsoft Power BI.'
  },
  {
    role: 'Data Analyst Intern',
    organization: 'Elevate Labs',
    location: 'Pune, Maharashtra, India · Remote',
    startDate: 'Jun 2025',
    endDate: 'Jul 2025',
    description:
      'Completed a Data Analytics internship focused on data analysis, analytical problem-solving and developing practical skills in working with data. Strengthened understanding of data-driven insights and analytical workflows.'
  },
  {
    role: 'Senior Packaging Design & Development Engineer',
    organization: 'IPSCOM Returnable',
    location: 'Pune, India',
    startDate: 'Apr 2024',
    endDate: 'Jan 2026',
    description:
      'Led automotive and industrial returnable packaging design and development projects. Worked on packaging optimization, component protection, material handling solutions, customer coordination and mentoring design team members.'
  },
  {
    role: 'Packaging Design Engineer',
    organization: 'IPSCOM Returnable',
    location: 'Pune, India',
    startDate: 'May 2022',
    endDate: 'Mar 2024',
    description:
      'Designed and developed returnable and disposable packaging solutions for automotive OEMs and industrial customers. Worked on packaging concepts, 3D CAD modeling, dunnage design, technical documentation and engineering project execution.'
  },
  {
    role: 'Packaging Design & Production Engineer',
    organization: 'CKDPack',
    location: 'India',
    startDate: 'Aug 2018',
    endDate: 'May 2022',
    description:
      'Gained hands-on experience in automotive component packaging, production operations and packaging design. Worked on GMI body shop dunnage, component packaging solutions, production coordination and packaging development.'
  },
  {
    role: 'Quality Engineer',
    organization: 'Magna',
    location: 'India',
    startDate: 'Mar 2018',
    endDate: 'Apr 2018',
    description:
      'Performed quality inspection activities for automotive components, including CCB, subframes, chassis, brackets and floor assemblies. Supported component quality verification and inspection processes.'
  }
];

// EDUCATION
export const educationEntries: EducationEntry[] = [
  {
    qualification: 'Master of Business Administration (MBA)',
    institution: 'Symbiosis School for Online and Digital Learning (SSODL)',
    startDate: '2026',
    endDate: 'Pursuing',
    details:
      'Currently pursuing an MBA, developing knowledge in business strategy, finance, marketing, operations and management. Focusing on strategic decision-making, leadership, business acumen and connecting technology with business objectives.'
  },
  {
    qualification: 'Post Graduate Program in Generative AI and Machine Learning',
    institution: 'Simplilearn in collaboration with IIT Guwahati',
    startDate: '2025',
    endDate: '2026',
    details:
      'Completed advanced training in Machine Learning, Deep Learning, Generative AI, Large Language Models (LLMs) and practical AI applications, with a focus on developing intelligent, real-world solutions.'
  },
  {
    qualification: 'Bachelor of Engineering – Mechanical Engineering',
    institution: 'Savitribai Phule Pune University (SPPU)',
    startDate: '2014',
    endDate: '2018',
    details:
      'Completed a Bachelor of Engineering in Mechanical Engineering, building a strong foundation in mechanical design, manufacturing, engineering principles and problem-solving.'
  }
];
