
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  size: 'large' | 'small';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface ServiceDetail extends Service {
  fullDescription: string;
  gallery: Project[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  avatarUrl: string;
}
