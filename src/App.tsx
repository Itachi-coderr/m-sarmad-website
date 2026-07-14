/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import MobileStickyBar from './components/MobileStickyBar';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import ServicesOverview from './pages/ServicesOverview';
import ServicePage from './pages/ServicePage';
import AreasWeServe from './pages/AreasWeServe';
import Results from './pages/Results';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Policies from './pages/Policies';
import NotFound from './pages/NotFound';

// Data & Schema
import { servicesData } from './data/services';
import { blogPostsData } from './data/blog';
import {
  getLocalBusinessSchema,
  getServiceSchema,
  getBlogArticleSchema,
  getBreadcrumbSchema
} from './utils/schema';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  // Monitor browser back/forward buttons (Popstate events)
  useEffect(() => {
    function handlePopState() {
      setPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Custom Navigation function
  const navigate = (newPath: string) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Identify Service Slugs
  const serviceSlugs = servicesData.map(s => s.slug);
  const isServicePage = serviceSlugs.includes(path.replace('/', ''));

  // 2. Identify Blog Post Slugs
  const isBlogPostPage = path.startsWith('/blog/') && path !== '/blog';

  // 3. Dynamic Page SEO Metadata Mapping
  let title = 'SEO & Digital Marketing Services Lahore | M Sarmad';
  let description = 'Grow your Lahore business with professional SEO, Local SEO, Google Ads management, social media marketing, lead generation, website design, and development.';
  let schema: any = getLocalBusinessSchema();

  if (path === '/about') {
    title = 'About M Sarmad | Digital Marketing Lahore';
    description = 'Learn how M Sarmad helps Lahore businesses improve visibility, generate relevant enquiries, and build a stronger online presence.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'About Us', url: '/about' }
    ]);
  } else if (path === '/services') {
    title = 'Digital Marketing Services in Lahore | M Sarmad';
    description = 'Explore SEO, Local SEO, Google Ads, social media marketing, lead generation, website design, and website development services in Lahore.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' }
    ]);
  } else if (path === '/areas-we-serve') {
    title = 'Digital Marketing Services Across Lahore | M Sarmad';
    description = 'M Sarmad serves businesses throughout all areas of Lahore, Punjab, Pakistan with verified local search results and Google Business Profile support.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Areas We Serve', url: '/areas-we-serve' }
    ]);
  } else if (path === '/results') {
    title = 'Digital Marketing Work and Results | M Sarmad';
    description = 'View verified case studies, campaign dashboards, and placeholder reports illustrating our search marketing and web design results.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Results', url: '/results' }
    ]);
  } else if (path === '/blog') {
    title = 'Local Marketing Guides & Blog | M Sarmad';
    description = 'Learn expert tips on Google Maps optimization, local keyword research, and mobile web design mistakes on the M Sarmad Lahore blog.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' }
    ]);
  } else if (path === '/contact') {
    title = 'Contact M Sarmad | Digital Marketing Lahore';
    description = 'Contact M Sarmad for SEO, Google Ads, Local SEO, website design, lead generation, and digital marketing services across Lahore.';
    schema = getBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Contact', url: '/contact' }
    ]);
  } else if (path === '/privacy-policy') {
    title = 'Privacy Policy | M Sarmad Lahore';
    description = 'Our commitment to data privacy, secure campaign management, and user data safety for Lahore digital marketing clients.';
    schema = null;
  } else if (path === '/terms-and-conditions') {
    title = 'Terms and Conditions | M Sarmad Lahore';
    description = 'Our simple and professional service parameters, ranking disclaimers, and terms for digital marketing services in Pakistan.';
    schema = null;
  } else if (isServicePage) {
    const slug = path.replace('/', '');
    const service = servicesData.find(s => s.slug === slug);
    if (service) {
      title = `${service.title} | M Sarmad`;
      description = service.shortDescription;
      schema = getServiceSchema(service.title, service.shortDescription);
    }
  } else if (isBlogPostPage) {
    const slug = path.split('/blog/')[1] || '';
    const post = blogPostsData.find(p => p.slug === slug);
    if (post) {
      title = `${post.title} | M Sarmad Blog`;
      description = post.excerpt;
      schema = getBlogArticleSchema(post);
    }
  } else if (path !== '/') {
    title = 'Page Not Found | M Sarmad Lahore';
    description = 'The requested page could not be located.';
    schema = null;
  }

  // 4. Render Pages Dynamically
  const renderPageContent = () => {
    if (path === '/') return <Home onNavigate={navigate} />;
    if (path === '/about') return <About onNavigate={navigate} />;
    if (path === '/services') return <ServicesOverview onNavigate={navigate} />;
    if (path === '/areas-we-serve') return <AreasWeServe onNavigate={navigate} />;
    if (path === '/results') return <Results onNavigate={navigate} />;
    if (path === '/blog') return <Blog onNavigate={navigate} />;
    if (path === '/contact') return <Contact />;
    if (path === '/privacy-policy' || path === '/terms-and-conditions') {
      return <Policies currentPath={path} />;
    }
    if (isServicePage) {
      return <ServicePage currentPath={path} onNavigate={navigate} />;
    }
    if (isBlogPostPage) {
      return <BlogPost currentPath={path} onNavigate={navigate} />;
    }
    return <NotFound onNavigate={navigate} />;
  };

  return (
    <div id="app-shell" className="min-h-screen bg-[#0f172a] text-[#f4f1de] flex flex-col justify-between">
      {/* Dynamic Header Metatags, Titles and Schema Markup Injector */}
      <SEOHead title={title} description={description} schema={schema} path={path} />

      {/* Main Header */}
      <Header currentPath={path} onNavigate={navigate} />

      {/* Main Dynamic View Area */}
      <main className="flex-grow pb-16 lg:pb-0">
        {renderPageContent()}
      </main>

      {/* Main Footer */}
      <Footer onNavigate={navigate} />

      {/* Mobile Sticky CTA Actions (Call & WhatsApp Buttons) */}
      <MobileStickyBar />
    </div>
  );
}
