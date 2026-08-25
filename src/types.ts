export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  service: string;
  neighborhood: string;
  message?: string;
}
