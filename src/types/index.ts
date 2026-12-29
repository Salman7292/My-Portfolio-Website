export type PublicationStatus = "Published" | "Accepted" | "Software Publication";

export type PublicationCategory = "published" | "accepted" | "software";

export interface Publication {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  venueType: "Journal" | "Conference" | "Workshop" | "Software Journal";
  publisher?: string;
  year: number;
  status: PublicationStatus;
  category: PublicationCategory;
  doi?: string;
  url?: string;
  googleScholarUrl?: string;
  volume?: string;
  articleNumber?: string;
  pages?: string;
  topics: string[];
  abstract?: string;
  note?: string;
  bibtex: string;
}

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  category: string;
  technologies: string[];
  keyFeatures: string[];
  researchContribution?: string;
  screenshots: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  status: "Completed" | "Active Research" | "Maintained";
  featured: boolean;
  source: "existing" | "cv" | "both";
}

export interface ResearchArea {
  id: string;
  title: string;
  iconName: string;
  description: string;
  modalities?: string[];
  directions: string[];
}

export interface MethodologyCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  current?: boolean;
  supervisor?: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  distinction?: string;
  major?: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  program?: string;
  date: string;
  grade?: string;
}

export interface CollaboratorItem {
  name: string;
  designation: string;
  institutionName: string;
  institutionShort: string;
  logoPath: string;
  affiliation: string;
  email: string;
  relationship: "Academic Reference & Research Collaborator" | "Academic Reference";
  researchAlignment: string[];
}

export interface InstitutionItem {
  name: string;
  shortName: string;
  role: string;
  location: string;
  logoPath: string;
}

export interface SkillGroupItem {
  category: string;
  skills: string[];
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  featured?: boolean;
}
