export interface Project {
  id: number;
  title: string;
  category: 'Residencial' | 'Comercial' | 'Interiores' | 'Público' | 'Institucional';
  location: string;
  imageUrl: string;
  featured?: boolean;
  size?: 'tall' | 'wide' | 'normal';
  // Novos campos para o Modal
  description?: string;
  year?: string;
  area?: string;
  client?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string; // Material symbol name
  // Novos campos para o Modal
  details?: string[];
  fullDescription?: string;
}

export interface NavItem {
  label: string;
  path: string;
}