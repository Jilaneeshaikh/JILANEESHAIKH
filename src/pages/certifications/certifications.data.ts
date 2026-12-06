
export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  description?: string;
};

export const certifications: Certification[] = [
  {
    name: 'Professional Certificate Program in Generative AI and Machine Learning',
    issuer: 'IIT Guwahati',
    description:
      'Professional program covering Generative AI, Machine Learning and practical applications of modern AI technologies.'
  },
  {
    name: 'Microsoft Applied Agentic AI',
    issuer: 'Microsoft',
    description:
      'Applied learning in Agentic AI, intelligent systems, AI agents and AI-driven workflows.'
  },
  {
    name: 'Microsoft AI Engineer Program',
    issuer: 'Microsoft',
    description:
      'Professional learning focused on AI engineering concepts, tools and practical AI applications.'
  },
  {
    name: 'Data Science',
    issuer: 'Simplilearn',
    description:
      'Learning in data science, Python programming, data analysis, machine learning and statistical techniques.'
  },
  {
    name: 'Business Analyst',
    issuer: 'Simplilearn',
    description:
      'Training in business analysis, requirements gathering, analytical techniques and data-driven decision-making.'
  },
  {
    name: 'Lean Six Sigma Expert',
    issuer: 'Simplilearn',
    description:
      'Professional learning in process improvement, quality management, problem-solving and operational excellence.'
  }
];
