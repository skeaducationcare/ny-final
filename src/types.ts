export interface NavItem {
  title: string;
  path: string;
  children?: NavItem[];
}

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  category: string;
}
