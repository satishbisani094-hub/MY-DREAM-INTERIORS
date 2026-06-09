export interface Service {
  id: string;
  title: string;
  image: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Living Room' | 'Modular Kitchen' | 'Bedroom' | 'Wardrobe' | 'False Ceiling' | 'Luxury Interiors';
  image: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
}

export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  date: string;
}
