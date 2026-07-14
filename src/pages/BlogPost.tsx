/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, Calendar, Clock, User, HelpCircle, ChevronDown, ArrowRight, Share2, Phone, MessageSquare } from 'lucide-react';
import { blogPostsData } from '../data/blog';

interface BlogPostProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function BlogPost({ currentPath, onNavigate }: BlogPostProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Derive slug from URL path, e.g. "/blog/how-local-seo-helps-lahore-businesses-get-found" -> "how-local-seo-helps-lahore-businesses-get-found"
  const slug = currentPath.split('/blog/')[1] || '';
  const post = blogPostsData.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-2xl font-bold text-[#f4f1de]">Article Not Found</h1>
        <p className="text-slate-400">The requested blog article does not exist or has been moved.</p>
        <button
          onClick={() => onNavigate('/blog')}
          className="bg-[#e07a5f] text-slate-950 font-bold px-4 py-2 rounded-lg text-sm"
        >
          Back to Blog List
        </button>
      </div>
    );
  }

  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Derive related articles
  const relatedPosts = blogPostsData
    .filter(p => p.slug !== post.slug)
    .slice(0, 2);

  const whatsappMessage = encodeURIComponent(`Hi M Sarmad, I read your article "${post.title}" and would like to consult on digital services.`);
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id={`blog-post-${post.slug}`} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      
      {/* Back button */}
      <button
        id="blog-back-btn"
        onClick={() => onNavigate('/blog')}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e07a5f] hover:text-[#d0694e] focus:outline-none"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Blog List
      </button>

      {/* Main post layout */}
      <article className="space-y-8">
        
        {/* Title, Category and Meta */}
        <div className="space-y-4 border-b border-slate-800 pb-8">
          <span className="text-xs font-bold text-[#e07a5f] uppercase tracking-wider bg-[#e07a5f]/10 px-3 py-1 rounded-full">
            {post.category}
          </span>
          
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl lg:text-5xl text-[#f4f1de] tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 font-medium pt-2">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#e07a5f]" />
              <span>By {post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Published: {post.publishedDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readingTime}</span>
            </div>
          </div>
        </div>

        {/* Featured Graphic Placeholder (High-contrast and elegant, no raw file dependencies) */}
        <div className="bg-gradient-to-br from-[#1e293b] to-[#131d31] border border-slate-800 rounded-3xl p-8 md:p-12 text-center space-y-4 shadow-inner relative overflow-hidden">
          <div className="absolute inset-0 bg-[#e07a5f]/5 rounded-3xl filter blur-3xl"></div>
          <div className="relative space-y-2">
            <span className="text-xs text-[#e07a5f] font-bold tracking-wider block uppercase font-mono">
              Educational Article Asset Placement
            </span>
            <span className="font-sans font-bold text-xl md:text-2xl text-[#f4f1de] block max-w-lg mx-auto">
              {post.title}
            </span>
            <span className="text-[11px] text-slate-500 block italic pt-2">
              *Article featured illustration can be uploaded here. Descriptive alt text is configured.
            </span>
          </div>
        </div>

        {/* Table of Contents Box */}
        <div className="bg-[#1e293b]/70 border border-slate-800 p-5 rounded-2xl max-w-md">
          <h4 className="font-sans font-bold text-sm text-[#f4f1de] tracking-tight mb-3">
            Table of Contents
          </h4>
          <ul className="space-y-2 text-xs font-semibold text-[#e07a5f]">
            <li>
              <span className="hover:underline cursor-pointer block">1. Executive Overview & Lahore Market Context</span>
            </li>
            <li>
              <span className="hover:underline cursor-pointer block">2. Core Principles & Actionable Advice</span>
            </li>
            <li>
              <span className="hover:underline cursor-pointer block">3. Summary Checklists & Key Deliverables</span>
            </li>
          </ul>
        </div>

        {/* Post Rich Content Body */}
        <div
          id="post-content-body"
          className="prose prose-invert prose-slate max-w-none text-slate-350 text-sm md:text-base leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        ></div>

      </article>

      {/* Article FAQs Accordion */}
      {post.faqs && post.faqs.length > 0 && (
        <div className="border-t border-slate-800 pt-8 space-y-6">
          <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
            Article Specific Questions & Answers
          </h3>
          
          <div className="space-y-3" id="post-faqs">
            {post.faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden"
              >
                <button
                  id={`post-faq-btn-${index}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left font-sans font-semibold text-[#f4f1de] text-xs md:text-sm hover:text-[#e07a5f] focus:outline-none"
                >
                  <span className="flex items-start gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>

                {activeFaq === index && (
                  <div className="p-4 bg-[#1a2333]/40 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Campaign Consultation Card */}
      <div className="bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h4 className="font-sans font-bold text-lg text-[#f4f1de]">Need clarification on these marketing tips?</h4>
          <p className="text-xs text-slate-400">Ask M Sarmad to guide you on how this applies to your commercial business niche.</p>
        </div>
        <div className="flex gap-4">
          <a
            id="post-cta-call"
            href="tel:+923009691432"
            className="bg-slate-800 hover:bg-slate-750 text-[#f4f1de] px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-700"
          >
            Call
          </a>
          <a
            id="post-cta-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 px-4 py-2.5 rounded-lg text-xs font-bold shadow-md"
          >
            WhatsApp Message
          </a>
        </div>
      </div>

      {/* Related Posts (Internal Linking) */}
      <div className="border-t border-slate-800 pt-12 space-y-6">
        <h3 className="font-sans font-bold text-base text-slate-500 uppercase tracking-wider">
          Related Local Marketing Articles
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map((rel) => (
            <a
              key={rel.slug}
              id={`rel-post-link-${rel.slug}`}
              href={`/blog/${rel.slug}`}
              onClick={(e) => handleLinkClick(`/blog/${rel.slug}`, e)}
              className="bg-[#1e293b]/40 border border-slate-850 hover:border-slate-800 p-5 rounded-xl block group transition-colors"
            >
              <h4 className="font-sans font-bold text-sm text-[#f4f1de] group-hover:text-[#e07a5f] transition-colors flex items-center gap-1.5">
                {rel.title}
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h4>
              <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                {rel.excerpt}
              </p>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
