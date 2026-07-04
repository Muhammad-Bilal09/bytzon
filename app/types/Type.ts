export type PortfolioItem ={
  id: number;
  name: string;
  description: string;
  tech: string;
  color: string;
  category: string;
  rating: number;
  image: any;
  features: string[];
  fullDescription: string;
  deliverables: string[];
}

export type PortfolioComponentProps ={
  items: PortfolioItem[];
  showStats?: boolean;
  showHeader?: boolean;
  headerTitle?: string;
  headerDescription?: string;
  portfolioSectionTitle?: string;
  statsData?: Array<{ number: string; label: string }>;
  loading?: boolean;
}

export type Project ={
  id: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  imageUrl: string;
  liveUrl?: string;
  tags: string[];
  featured: boolean;
  createdAt: string;
}