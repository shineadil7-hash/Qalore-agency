
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  detailedDescription?: string;
  features?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string;
  workType: string;
  url: string;
  imageUrl?: string;
  metric1Value?: string;
  metric1Label?: string;
  metric2Value?: string;
  metric2Label?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  plan: string;
  status: 'new' | 'contacted' | 'junk';
  date: string;
}

export interface SiteSettings {
  logoUrl: string;
  logoSize: number;
}

export enum AppView {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  ADMIN = 'ADMIN',
  PROJECT_DETAIL = 'PROJECT_DETAIL',
  SERVICE_DETAIL = 'SERVICE_DETAIL',
  CONTACT = 'CONTACT'
}
