export interface Course {
  id: string;
  title: string;
  target: string;
  description: string;
  goal: string;
  price: string;
  image?: string;
  level: string;
  duration: string;
  features: string[];
  curriculum?: string[];
  color: 'orange' | 'green' | 'blue';
}

export interface Pricing {
  id: string;
  plan: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  bio: string;
  specialization: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  grade: string;
  comment: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  grade: string;
  course: string;
  message: string;
}

export interface BookingFormData {
  firstChoice: string;
  secondChoice?: string;
  thirdChoice?: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
}