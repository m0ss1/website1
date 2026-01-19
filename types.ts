
export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  badge?: 'PRO' | 'HOT' | 'NEW';
  specs: {
    label: string;
    icon: string;
  }[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
