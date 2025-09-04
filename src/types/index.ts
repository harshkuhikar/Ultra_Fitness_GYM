export interface Trainer {
  id: number;
  name: string;
  role: string;
  specialization: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface MembershipPlan {
  id: number;
  name: string;
  price: string;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  content: string;
  image?: string;
}

export interface Highlight {
  icon: string;
  title: string;
  description: string;
}