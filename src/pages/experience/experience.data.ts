// Add verified roles and education entries here. Empty arrays keep future sections unpublished.
export type ExperienceEntry = { role:string; organization:string; location?:string; startDate:string; endDate:string; description:string };
export type EducationEntry = { qualification:string; institution:string; startDate:string; endDate:string; details?:string };
export const experienceEntries: ExperienceEntry[] = [];
export const educationEntries: EducationEntry[] = [];
