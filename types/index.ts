export interface NewsArticle {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  body: string;
  cover: boolean;
  pinned: boolean;
}

export interface Album {
  id: number;
  title: string;
  en: string;
  year: string;
  runtime: string;
  tracks: number;
  accent: boolean;
  highlight: string;
}

export interface Show {
  id: number;
  date: string;
  weekday: string;
  city: string;
  venue: string;
  status: 'available' | 'few' | 'sold';
  ticketUrl?: string;
}

export interface Member {
  id: number;
  name: string;
  role: string;
  since: string;
  bio: string;
  favorite: string;
  gear: string;
}

export interface Theme {
  accent: string;
  intensity: 'raw' | 'moody';
}

export interface FooterData {
  tagline: string;
  mailingCopy: string;
  socials: string[];
}

export interface SiteData {
  hero: {
    eyebrow: string;
    title: string;
    accentLetter: number;
    sub: string;
  };
  news: NewsArticle[];
  albums: Album[];
  shows: Show[];
  members: Member[];
  about: {
    established: string;
    city: string;
    paragraphs: string[];
  };
  theme: Theme;
  footer: FooterData;
}
