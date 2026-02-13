
import { Project, Service, BlogPost, Testimonial, ServiceDetail } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Glowora Skincare',
    category: 'E-commerce Design',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=1200',
    size: 'large',
  },
  {
    id: '2',
    title: 'Aura App',
    category: 'Mobile UX',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    size: 'small',
  },
  {
    id: '3',
    title: 'Minimalist Chair',
    category: 'Product Strategy',
    imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800',
    size: 'small',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'branding',
    title: 'Branding',
    description: 'Developing cohesive visual identities that communicate confidence and strategic positioning through refined aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'social-media',
    title: 'Social Media Design',
    description: 'Strategic and visually compelling social media assets designed to engage and grow your audience across digital platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'print-pdf',
    title: 'Brochures and PDFs',
    description: 'High-end editorial layout design for digital and print documents, ensuring a professional and polished brand image.',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'User-centered design focused on conversion and intuitive navigation, blending high-end aesthetics with seamless functionality.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
  },
];

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  'branding': {
    ...SERVICES[0],
    fullDescription: "A brand is more than just a logo—it's a story, an emotion, and a promise. My branding process involves deep research into your market position and target audience to craft a visual identity that feels both premium and authentic.",
    gallery: [
      { id: 'b1', title: 'Luxe Aesthetics', category: 'Brand Identity', imageUrl: 'https://images.unsplash.com/photo-1600508774444-455b4ad94e55?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'b2', title: 'Urban Roots', category: 'Typography Design', imageUrl: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'b3', title: 'Ethos Organic', category: 'Packaging', imageUrl: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'b4', title: 'Monolith Architecture', category: 'Identity', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', size: 'small' },
    ]
  },
  'social-media': {
    ...SERVICES[1],
    fullDescription: "In a world of endless scrolling, standing out requires a strategic blend of visual impact and clear communication. I design social media grids and stories that turn casual browsers into brand advocates.",
    gallery: [
      { id: 's1', title: 'Daily Dose Grid', category: 'Instagram Strategy', imageUrl: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 's2', title: 'Tech Pulse', category: 'LinkedIn Content', imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 's3', title: 'Fashion Forward', category: 'Story Ads', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 's4', title: 'Momentum App', category: 'Viral Graphics', imageUrl: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800', size: 'small' },
    ]
  },
  'print-pdf': {
    ...SERVICES[2],
    fullDescription: "Editorial design is about the rhythm of content and the balance of negative space. Whether it's a digital annual report or a physical coffee table book, I ensure every page turn is a delightful experience.",
    gallery: [
      { id: 'p1', title: 'Annual Report 2024', category: 'Digital Publication', imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'p2', title: 'Concept Magazine', category: 'Editorial Layout', imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'p3', title: 'Brand Guidelines', category: 'PDF Design', imageUrl: 'https://images.unsplash.com/photo-1586717799252-bd134ad00e26?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'p4', title: 'Minimalist Menu', category: 'Print Design', imageUrl: 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&q=80&w=800', size: 'small' },
    ]
  },
  'uiux': {
    ...SERVICES[3],
    fullDescription: "Design is not just how it looks, but how it works. I specialize in creating intuitive interfaces that guide users naturally toward their goals while maintaining a high-end, polished aesthetic.",
    gallery: [
      { id: 'u1', title: 'Nova Dashboard', category: 'SaaS UI', imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'u2', title: 'Zenith Wallet', category: 'Fintech UX', imageUrl: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'u3', title: 'Vantage Travel', category: 'Mobile App', imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800', size: 'small' },
      { id: 'u4', title: 'Aether OS', category: 'Interface Design', imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800', size: 'small' },
    ]
  }
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Minimal Design',
    excerpt: 'Exploring why less is more in the age of digital saturation.',
    imageUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=600',
    date: 'Dec 12, 2024',
  },
  {
    id: '2',
    title: 'Designing for Conversion',
    excerpt: 'A deep dive into UX patterns that drive business impact.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=600',
    date: 'Jan 05, 2025',
  },
  {
    id: '3',
    title: 'The Bold Red Palette',
    excerpt: 'Why vibrant and confident tones are taking over premium branding.',
    imageUrl: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=600',
    date: 'Feb 14, 2025',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: "The team at Janice Commerce researched our brand, planned the content and provided weekly feedback to improve the performance.",
    author: "Dietmar Beijder",
    role: "Founder, FinTech",
    avatarUrl: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: '2',
    text: "Working with Janice was a game changer for our digital presence. Strategic, creative, and highly professional.",
    author: "Sarah Jenkins",
    role: "Marketing Director, Aura",
    avatarUrl: "https://i.pravatar.cc/150?u=2",
  },
];
