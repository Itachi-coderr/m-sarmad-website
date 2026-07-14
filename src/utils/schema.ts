/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost } from '../types';
import { SITE_URL } from '../config/site';

export const BUSINESS_INFO = {
  name: 'M Sarmad',
  telephone: '+923009691432',
  whatsapp: '+923009691432',
  address: {
    street: 'House No. 588, Block J2, Phase 2, Johar Town',
    city: 'Lahore',
    province: 'Punjab',
    postalCode: '54782',
    country: 'Pakistan'
  },
  openingHours: 'Open 24 Hours',
  areaServed: 'Lahore, Pakistan'
};

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'name': BUSINESS_INFO.name,
    'image': `${SITE_URL}/logo.png`,
    'telephony': BUSINESS_INFO.telephone,
    'telephone': BUSINESS_INFO.telephone,
    'url': SITE_URL,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': BUSINESS_INFO.address.street,
      'addressLocality': BUSINESS_INFO.address.city,
      'addressRegion': BUSINESS_INFO.address.province,
      'postalCode': BUSINESS_INFO.address.postalCode,
      'addressCountry': 'PK'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '31.4697', // Approx coordinates for J2 Johar Town Lahore
      'longitude': '74.2728'
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '00:00',
      'closes': '23:59'
    },
    'areaServed': {
      '@type': 'AdministrativeArea',
      'name': BUSINESS_INFO.areaServed
    },
    'priceRange': '$$'
  };
}

export function getServiceSchema(serviceTitle: string, serviceDescription: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': serviceTitle,
    'description': serviceDescription,
    'provider': {
      '@type': 'ProfessionalService',
      'name': BUSINESS_INFO.name,
      'telephone': BUSINESS_INFO.telephone,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BUSINESS_INFO.address.street,
        'addressLocality': BUSINESS_INFO.address.city,
        'addressRegion': BUSINESS_INFO.address.province,
        'postalCode': BUSINESS_INFO.address.postalCode,
        'addressCountry': 'PK'
      }
    },
    'areaServed': {
      '@type': 'AdministrativeArea',
      'name': BUSINESS_INFO.areaServed
    }
  };
}

export function getBreadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'name': crumb.name,
      'item': `${SITE_URL}${crumb.url}`
    }))
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
}

export function getBlogArticleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'author': {
      '@type': 'Person',
      'name': post.author
    },
    'publisher': {
      '@type': 'Organization',
      'name': BUSINESS_INFO.name,
      'logo': {
        '@type': 'ImageObject',
        'url': `${SITE_URL}/logo.png`
      }
    },
    'datePublished': post.publishedDate,
    'dateModified': post.updatedDate,
    'mainEntityOfPage': `${SITE_URL}/blog/${post.slug}`
  };
}
