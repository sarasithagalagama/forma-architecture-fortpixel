export type ProjectCategory = 'Residential' | 'Interiors' | 'Commercial' | 'Hospitality';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface ProjectMaterial {
  name: string;
  description: string;
  swatch: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  typology: string;
  designFocus: string;
  spatialConcept: string;
  status: 'Concept Study';
  summary: string;
  statement: string;
  narrative: {
    concept: string;
    environment: string;
    planning: string;
    materials: string;
    light: string;
  };
  coverImage: string;
  coverAlt: string;
  coverAspect: 'portrait' | 'landscape';
  heroImage: string;
  gallery: ProjectImage[];
  materials: ProjectMaterial[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  relatedProjectSlugs: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  date: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  pullQuote: string;
  content: string[];
}
