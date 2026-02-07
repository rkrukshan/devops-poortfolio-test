export interface HeroData {
  title: string;
  subtitle: string;
  badge: string;
}

export interface HistoryItem {
  org: string;
  role: string;
  year: string;
}

export interface BioData {
  title: string;
  subtitle: string;
  description: string;
  portrait: string;
  history: HistoryItem[];
}

export interface ProcessData {
  title: string;
  description: string;
  nodes: string[];
}

export interface CaseStudyData {
  id: string;
  number: string;
  badge: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  reverse?: boolean;
  dark?: boolean;
}

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  image: string;
  color: string;
  role: string;
  timeline: string;
  caseStudies: CaseStudyData[];
}

export interface ContactData {
  title: string;
  status: string;
  email: string;
  linkedin: string;
  socials: {
    label: string;
    url: string;
  }[];
}

export interface PortfolioData {
  hero: HeroData;
  bio: BioData;
  process: ProcessData;
  caseStudies: CaseStudyData[];
  projects: ProjectData[];
  contact: ContactData;
  aboutPhilosophy: {
    title: string;
    description: string;
    image: string;
  };
}
