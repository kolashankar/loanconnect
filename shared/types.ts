export interface LoanService {
  id: string;
  title: string;
  description: string;
  features: string[];
  interestRate: string;
  maxAmount: string;
  term: string;
  eligibility: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
  author: string;
  slug: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  loanType: string;
  amount: string;
  message: string;
}

export interface CarouselSlide {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}
