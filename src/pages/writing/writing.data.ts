export type WritingEntry = { title:string; platform:'Medium'|'Kaggle'|'Other'; url:string; description?:string; publishedAt?:string; kind?:'Article'|'Notebook'|'Dataset' };
export const writingEntries: WritingEntry[] = [];
