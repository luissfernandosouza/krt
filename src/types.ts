export interface TeamValue {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface KartSpec {
  category: string;
  value: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'track' | 'paddock' | 'victory';
  categoryLabel: string;
  image: string;
  aspectRatio?: string;
  date: string;
  location: string;
  caption: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  summary: string;
  content: string[];
  image: string;
  readTime: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'Principal' | 'Technical' | 'Official Partner' | 'Supporter';
  logoText: string;
  category: string;
  website?: string;
  isPlaceholder?: boolean;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  inquiryType: 'general' | 'sponsorship' | 'press' | 'fan';
  message: string;
}
