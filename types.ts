
export interface Masterpiece {
  id: string;
  title: string;
  artist: string;
  year: string;
  description: string;
  imageUrl: string;
}

export interface Museum {
  id: string;
  name: string;
  location: string;
  description: string;
  coverImage: string;
  masterpieces: Masterpiece[];
}

export type Language = 'en' | 'zh';

export interface Translation {
  title: string;
  subtitle: string;
  museums: string;
  masterpieces: string;
  explore: string;
  details: string;
  editWithAI: string;
  aiPromptPlaceholder: string;
  generate: string;
  back: string;
  designBy: string;
  author: string;
}
