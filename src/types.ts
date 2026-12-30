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

export interface Sponsor {
  id: string;
  name: string;
  tier: 'Principal' | 'Technical' | 'Official Partner' | 'Supporter';
  logoText: string;
  category: string;
  website?: string;
  isPlaceholder?: boolean;
}
