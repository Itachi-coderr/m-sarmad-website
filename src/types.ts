/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  whoItIsFor: string[];
  problemsSolved: string[];
  deliverables: string[];
  benefits: string[];
  processSteps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  iconName: string; // Used to select Lucide icons dynamically
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or HTML structure for rich content
  category: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  author: string;
  faqs?: { question: string; answer: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  serviceType: string;
  challenge: string;
  workCompleted: string[];
  outcome: string;
  date: string;
  screenshotLabel: string;
  permissionStatus: string;
}
