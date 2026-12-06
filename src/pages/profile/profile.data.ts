import { profile } from '../../data/portfolio';
export const profileData = {
  name: profile.name,
  headline: profile.headline,
  summary: profile.intro,
  focus: ['Gen AI','Applied AI', 'Machine Learning', 'Data Analytics', 'Workflow Automation','Packaging Engineer'],
  // Add biography paragraphs here when ready. Keep factual details in your own words.
  biography: [] as string[],
};
