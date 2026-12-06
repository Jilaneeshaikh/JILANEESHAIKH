
export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  description?: string;
};

export const certifications: Certification[] = [
  // ARTIFICIAL INTELLIGENCE & GENERATIVE AI
  {
    name: 'IBM RAG and Agentic AI',
    issuer: 'IBM Skills Network – Coursera',
    date: 'Nov 2026',
    description:
      'Professional certificate covering advanced Retrieval-Augmented Generation (RAG), Agentic AI, LangChain, LangGraph, CrewAI, AutoGen, MCP, multimodal AI and autonomous multi-agent systems.'
  },
  {
    name: 'IBM AI Engineering',
    issuer: 'IBM Skills Network – Coursera',
    date: 'Nov 2026',
    description:
      'Professional certificate covering Machine Learning, Deep Learning, neural networks, PyTorch, TensorFlow, NLP, Transformers, Large Language Models and RAG applications.'
  },
  {
    name: 'Professional Certificate Program in Generative AI and Machine Learning',
    issuer: 'IIT Guwahati – Simplilearn',
    date: '2026',
    description:
      'Completed postgraduate-level professional training in Machine Learning, Deep Learning, Generative AI, Large Language Models (LLMs) and practical AI applications.'
  },
  {
    name: 'Microsoft Applied Agentic AI: Systems Design & Impact',
    issuer: 'Microsoft– Simplilearn',
    description:
      'Applied learning in Agentic AI, intelligent agent architectures, system design, AI workflows and the practical business impact of AI-powered systems.'
  },
  {
    name: 'MERN Full Stack Web Development',
    issuer: 'Microsoft– Simplilearn',
    description:
      'Professional training in full stack web development, covering front-end technologies such as HTML, CSS, JavaScript and React, back-end development, REST APIs, database management, server-side programming, Git and GitHub, and application deployment. Focused on building responsive, scalable and user-friendly web applications.'
  },
  {
    name: 'Microsoft AI Engineer Program',
    issuer: 'Microsoft / Simplilearn',
    description:
      'Professional learning focused on AI engineering, machine learning concepts, AI tools and practical intelligent application development.'
  },

  // MACHINE LEARNING & MLOPS
  {
    name: 'MLOps | Machine Learning Operations',
    issuer: 'Duke University – Coursera',
    date: 'Nov 2026',
    description:
      'Specialization covering Python, MLOps principles, ML pipelines, AWS SageMaker, Azure ML, MLflow, Hugging Face, model deployment and production machine learning operations.'
  },

  // CLOUD & TECHNOLOGY
  {
    name: 'Cloud Architect Masters Program',
    issuer: 'Simplilearn',
    description:
      'Professional training in cloud architecture, cloud computing concepts, infrastructure, cloud services and enterprise cloud solutions.'
  },

  // DATA SCIENCE & BUSINESS ANALYTICS
  {
    name: 'Data Science',
    issuer: 'Simplilearn',
    description:
      'Training in Data Science, Python programming, data analysis, machine learning, statistics and data-driven problem-solving.'
  },
  {
    name: 'Business Analyst',
    issuer: 'Simplilearn',
    description:
      'Professional training in business analysis, requirements gathering, analytical techniques, business processes and data-driven decision-making.'
  },

  // PROJECT & BUSINESS MANAGEMENT
  {
    name: 'Digital Project Manager',
    issuer: 'Simplilearn',
    description:
      'Professional training in project planning, execution, stakeholder management, project coordination, risk management and digital project delivery.'
  },

  // QUALITY & PROCESS EXCELLENCE
  {
    name: 'Lean Six Sigma Expert',
    issuer: 'Simplilearn',
    description:
      'Professional learning in Lean Six Sigma methodologies, process improvement, quality management, root cause analysis, waste reduction and operational excellence.'
  }
];
