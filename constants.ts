
import { Product, Category, Testimonial, FAQItem } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'office',
    title: 'Office',
    description: 'Silent productivity and mission-critical reliability for the modern workspace.',
    icon: 'business_center'
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Color precision and rendering muscle for visual artists and architects.',
    icon: 'palette'
  },
  {
    id: 'gaming',
    title: 'Gaming',
    description: 'Ultra-high frame rates and low-latency immersion for competitive elite.',
    icon: 'sports_esports'
  },
  {
    id: 'streaming',
    title: 'Streaming',
    description: 'Multi-core encoding efficiency and seamless broadcast performance.',
    icon: 'podcasts'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'gpu-1',
    name: 'Titan X-Gen GPU',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800',
    price: 1499,
    badge: 'PRO',
    specs: [
      { label: '24GB VRAM', icon: 'memory' },
      { label: '2.5 GHz', icon: 'speed' }
    ]
  },
  {
    id: 'chassis-1',
    name: 'Vortex Mesh Chassis',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800',
    price: 189,
    specs: [
      { label: 'ATX', icon: 'grid_view' },
      { label: 'Airflow+', icon: 'ac_unit' }
    ]
  },
  {
    id: 'keyboard-1',
    name: 'Apex Linear Keyboard',
    image: 'https://images.unsplash.com/photo-1618384881928-22d4f58e8093?auto=format&fit=crop&q=80&w=800',
    price: 220,
    specs: [
      { label: 'Mech', icon: 'keyboard' },
      { label: 'Wireless', icon: 'wifi' }
    ]
  },
  {
    id: 'monitor-1',
    name: 'Vision Pro 4K IPS',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
    price: 699,
    badge: 'HOT',
    specs: [
      { label: '32" Panel', icon: 'tv' },
      { label: '144Hz sRGB', icon: 'colors' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "The build quality of our studio workstations is unmatched. Zero downtime in 12 months of high-intensity 4K rendering. Simply phenomenal service.",
    author: 'Julian Domanski',
    role: 'Creative Director, Apex Studios',
    avatar: 'JD',
    rating: 5
  },
  {
    id: '2',
    quote: "As an enterprise partner, the dedicated support and volume pricing have allowed us to scale our dev team's infrastructure seamlessly. Highly recommended.",
    author: 'Marcus Reed',
    role: 'CTO, DataStream Global',
    avatar: 'MR',
    rating: 5
  },
  {
    id: '3',
    quote: "The aesthetic matches the performance. It's rare to find hardware that looks this professional while delivering top-tier benchmark results.",
    author: 'Sarah Hunt',
    role: 'Senior Architect, Zenith Design',
    avatar: 'SH',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'q1',
    question: 'What is included in the Professional Warranty?',
    answer: 'Our professional warranty includes 3-year parts coverage, 24/7 technical support, and next-business-day on-site service for enterprise workstations.'
  },
  {
    id: 'q2',
    question: 'How long does Global Expedited Shipping take?',
    answer: 'Expedited shipping typically takes 2-4 business days for North America and Europe, and 4-7 business days for the rest of the world.'
  },
  {
    id: 'q3',
    question: 'How do I apply for a Corporate Business Account?',
    answer: 'You can apply via our business portal. Requirements include a valid TAX ID and a projected annual spend of $10k+ to unlock volume discounts.'
  },
  {
    id: 'q4',
    question: 'Can I customize a pre-built workstation?',
    answer: 'Yes, every workstation can be customized with additional memory, storage, or specific cooling solutions prior to shipping.'
  }
];
