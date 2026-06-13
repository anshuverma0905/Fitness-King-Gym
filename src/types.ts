export interface GymService {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide Icons
  benefits: string[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  period: string;
  tagline: string;
  isPopular: boolean;
  features: string[];
  ctaText: string;
  colorScheme: 'red' | 'gold' | 'dark';
}

export interface GymStat {
  label: string;
  value: number;
  suffix: string;
  duration: number; // For animation duration
  iconName: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  certifications: string[];
  specialty: string[];
  image: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  type: 'Transformation' | 'Weight Loss' | 'General Fitness';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Equipment' | 'Workout' | 'Transformation' | 'Community';
  image: string;
  description?: string;
}

export interface GymInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  program: string;
  plan: string;
  message?: string;
  submittedAt: string;
  status: 'Pending' | 'Contacted' | 'Confirmed';
}
