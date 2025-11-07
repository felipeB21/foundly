// models/types.ts

export interface User {
  id: string;
  name: string;
  username: string;
  displayUsername?: string;
  email: string;
  publicEmail: string;
  image: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  twitter?: string;
  linkedin?: string;
  redirectTo?: string;

  // Relations
  startups?: Startup[];
}

export interface Startup {
  id: string;
  name: string;
  description: string;
  url: string;
  image?: string;
  twitter?: string;
  linkedin?: string;
  createdAt: string;
  updatedAt: string;
  popularityScore: number;
  userId: string;

  // Relations
  user?: User;
  stars?: Star[];
  _count?: {
    stars: number;
    views: number;
  };

  // Derived (computed) field
  starred?: boolean;
}

export interface Star {
  startupId: string;
  userId: string;
}
