export type PortfolioItem = {
  id: string;
  title: string;
  category: 'AI & ML' | 'Web Development' | 'Automation' | 'Data Science' | 'Academic';
  description: string;
  technologies: string[];
  status: 'In progress' | 'Completed' | 'Learning';
  github?: string;
  demo?: string;
  documentation?: string;
  featured?: boolean;
};

// Add or edit portfolio entries here. Only add URLs after the repository/demo is published.
export const projects: PortfolioItem[] = [
  {
    id: 'jnas-local-ai',
    title: 'JNAS Local AI',
    category: 'AI & ML',
    description: 'A local document-intelligence and retrieval assistant using local language models, embeddings and a vector database.',
    technologies: ['Python', 'Ollama', 'LangGraph', 'ChromaDB', 'Qwen Embeddings'],
    status: 'In progress',
    featured: true,
  },
  {
    id: 'jnas-ai-platform',
    title: 'JNAS AI Platform',
    category: 'AI & ML',
    description: 'An agent-oriented platform exploring orchestration, planning, tool execution, memory and automation workflows.',
    technologies: ['Python', 'AI Agents', 'LLMs', 'Automation'],
    status: 'In progress',
    featured: true,
  },
  {
    id: 'lms-automation',
    title: 'Learning Platform Automation',
    category: 'Automation',
    description: 'A browser automation project for navigating learning modules, collecting session information and organizing course resources.',
    technologies: ['Python', 'Playwright', 'Excel', 'Automation'],
    status: 'In progress',
  },
  {
    id: 'notebook-app',
    title: 'JNAS Notebook',
    category: 'Web Development',
    description: 'A personal notebook application concept with rich-text notes, autosave, image paste and cloud backup integration.',
    technologies: ['React', 'TypeScript', 'Supabase', 'Tiptap'],
    status: 'In progress',
  },
  {
    id: 'ai-review-dashboard',
    title: 'AI Review Intelligence Dashboard',
    category: 'Data Science',
    description: 'A workflow for analyzing customer reviews with language models, structured JSON outputs and an analytics dashboard.',
    technologies: ['Python', 'Pandas', 'LLMs', 'JSON', 'Streamlit'],
    status: 'Learning',
    featured: true,
  },
  {
    id: 'retina-cnn',
    title: 'Retinal Image Classification',
    category: 'AI & ML',
    description: 'A computer-vision learning project exploring CNN training and transfer learning with MobileNetV2.',
    technologies: ['Python', 'TensorFlow', 'CNN', 'MobileNetV2', 'Google Colab'],
    status: 'Completed',
  },
  {
    id: 'hr-portal',
    title: 'HR Portal',
    category: 'Web Development',
    description: 'A web application project exploring employee-facing workflows and portal functionality.',
    technologies: ['React', 'JavaScript', 'Web Development'],
    status: 'Learning',
  },
  {
    id: 'moving-company',
    title: 'Moving Company Capstone',
    category: 'Web Development',
    description: 'A full-stack capstone project for a moving-services business workflow.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    status: 'Learning',
  },
];

export const academicWork = [
  {
    title: 'Structure Unstructured Restaurant Data with an LLM',
    type: 'Practical lab',
    description: 'LLM-assisted extraction and validation of structured restaurant JSON data.',
    technologies: ['LLMs', 'Python', 'JSON'],
    status: 'Coursework',
  },
  {
    title: 'Multimodal Similarity Fusion and Retrieval Ranking',
    type: 'Practical lab',
    description: 'A hands-on exercise focused on multimodal similarity and retrieval ranking.',
    technologies: ['Multimodal AI', 'Retrieval'],
    status: 'Coursework',
  },
  {
    title: 'Train and Deploy a CNN Model',
    type: 'Academic project',
    description: 'A notebook-based deep-learning exercise using TensorFlow and image data.',
    technologies: ['TensorFlow', 'CNN', 'Google Colab'],
    status: 'Coursework',
  },
];

export const skills = {
  'Generative AI & Agentic AI': [
    'Generative AI',
    'Agentic AI',
    'Large Language Models (LLMs)',
    'Retrieval-Augmented Generation (RAG)',
    'AI Agents',
    'LangChain',
    'LangGraph',
    'Prompt Engineering',
    'MCP'
  ],

  'Machine Learning & Deep Learning': [
    'Python',
    'Machine Learning',
    'Deep Learning',
    'TensorFlow',
    'PyTorch',
    'Scikit-learn',
    'CNN',
    'Transfer Learning',
    'Model Evaluation'
  ],

  'Data Science & Analytics': [
    'Python',
    'Pandas',
    'NumPy',
    'SQL',
    'Power BI',
    'Data Visualization',
    'Exploratory Data Analysis',
    'Statistical Analysis'
  ],

  'Software Development & Automation': [
    'React',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'REST APIs',
    'Git',
    'GitHub',
    'Playwright',
    'Workflow Automation'
  ],

  'Mechanical & Packaging Engineering': [
    'Mechanical Engineering',
    'Packaging Design & Development',
    'Returnable Packaging',
    'Automotive Packaging',
    'CKD / SKD Packaging',
    'Material Handling',
    'Dunnage Design',
    '3D CAD Modeling',
    'Space Optimization',
    'Creo',
    'SolidWorks',
    'CATIA',
    'AutoCAD'
  ],

  'Tools & Infrastructure': [
    'Ollama',
    'ChromaDB',
    'FAISS',
    'Docker',
    'Linux',
    'Cloudflare',
    'MLOps',
    'VS Code'
  ]
};

export const profile = {
  name: 'Jilanee Shaikh',
  headline: 'Engineering, AI & Data Projects',

  intro: 'I am an Engineering and AI professional with 9+ years of experience in mechanical engineering, packaging design and development, and industrial problem-solving. I combine my engineering background with Artificial Intelligence, Machine Learning, Generative AI, Agentic AI, Data Analytics and Software Development to build practical, data-driven solutions. My portfolio showcases hands-on projects, technical experiments, automation solutions and professional engineering work.',

  email: 'jilanee@yahoo.com',
  github: 'https://github.com/Jilaneeshaikh',
  linkedin: 'https://www.linkedin.com/in/jilanee-shaikh-56907117b',
};
