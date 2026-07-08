/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WebsiteSettings {
  companyName: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string; // Hex color code
  fontStyle: 'sans' | 'display' | 'mono';
  aboutTitle: string;
  aboutSubtitle: string;
}

export interface SEOSettings {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
}

export interface ProductSolution {
  id: string;
  title: string;
  description: string;
  icon: string; // Name of Lucide icon
  features: string[];
}

export interface NoticePost {
  id: string;
  title: string;
  content: string;
  date: string;
  isPinned: boolean;
  author: string;
}

export interface InquiryPost {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  status: 'pending' | 'answered';
  answer?: string;
  isPrivate: boolean;
  email?: string;
}

export interface Comment {
  id: string;
  author: string;
  authorId?: string;
  content: string;
  date: string;
}

export interface GeneralPost {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  authorId?: string;
  comments?: Comment[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  createdAt: string;
}
