export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  videoEmbed?: string;
}

export interface Service {
  title: string;
  description: string;
  tags: string[];
}