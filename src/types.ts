import { ReactNode } from 'react';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string | undefined;
  github: string;
}

export interface Skill {
  category: string;
  items: string[];
  icon: ReactNode;
}
