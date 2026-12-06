
import { profile } from '../../data/portfolio';

export const profileData = {
  name: profile.name,
  headline: profile.headline,
  summary: profile.intro,

  focus: [
    'Generative AI',
    'Agentic AI',
    'Applied AI',
    'Machine Learning',
    'Data Analytics',
    'Workflow Automation',
    'Packaging Engineering'
  ],

  biography: [
    "My professional journey began with a Bachelor's degree in Mechanical Engineering. I started my career in the automotive industry, gaining practical experience in manufacturing, quality engineering, packaging design and development.",

    "Over 8+ years, I have developed expertise in automotive and industrial packaging solutions, including returnable packaging, component protection, material handling, dunnage design and space optimization. I have worked on engineering projects involving OEM requirements, cross-functional collaboration and practical problem-solving.",

    "As my career progressed, I developed a strong interest in digital technologies, data and intelligent automation. This motivated me to expand my technical capabilities beyond traditional engineering into Python programming, Data Analytics, Machine Learning, Deep Learning and Artificial Intelligence.",

    "To strengthen my knowledge in emerging technologies, I completed the Professional Certificate Program in Generative AI and Machine Learning from IIT Guwahati and Microsoft Applied Agentic AI training. I continue to develop practical skills through hands-on projects involving Generative AI, LLMs, RAG, AI Agents, automation and software development.",

    "Currently, I am focused on bringing together my engineering experience and AI capabilities to build practical intelligent applications, automate workflows, develop data-driven solutions and address real-world business challenges."
  ] as string[],
};
