import { profile } from '../../data/portfolio';
export const profileData = {
  name: profile.name,
  headline: profile.headline,
  summary: profile.intro,
  focus: ['Applied AI', 'Machine Learning', 'Data Analytics', 'Full-stack Development', 'Workflow Automation'],
  // Add biography paragraphs here when ready. Keep factual details in your own words.
  biography: [] as string[],
};
