/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { blogPostsData } from '../data/blog';

interface BlogProps {
  onNavigate: (path: string) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'SEO',
    'Local SEO',
    'Google Business Profile',
    'Website Design',
    'Lead Generation',
    'Digital Marketing'
  ];

  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter posts based on search query and category selection
  const filteredPosts = blogPostsData.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="blog-page-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4 text-center md:text-left">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Digital Marketing Insights
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight leading-tight">
          The M Sarmad Local Marketing Blog
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
          Free guides, step-by-step checklists, and industry insights on how to rank on Google Maps, build fast sites, and grow your Lahore business.
        </p>
      </div>

      {/* Search & Category Filter Section */}
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between bg-[#1e293b] border border-slate-800 p-5 rounded-2xl shadow-md">
        
        {/* Search Bar */}
        <div className="relative w-full lg:w-96">
          <input
            id="blog-search-input"
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#131d31] border border-slate-800 text-slate-200 px-4 py-3 pl-11 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600 transition-colors"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#e07a5f] text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-750'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Articles Grid list */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              id={`blog-card-${post.slug}`}
              className="bg-[#1e293b] border border-slate-800 hover:border-slate-750 rounded-2xl overflow-hidden flex flex-col justify-between shadow-md hover:shadow-xl transition-all group"
            >
              <div className="p-6 space-y-4">
                {/* Meta details */}
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="text-[#e07a5f] font-bold uppercase tracking-wider bg-[#e07a5f]/10 px-2 py-0.5 rounded">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="font-sans font-bold text-xl text-[#f4f1de] group-hover:text-[#e07a5f] transition-colors leading-snug">
                  <a
                    id={`post-title-link-${post.slug}`}
                    href={`/blog/${post.slug}`}
                    onClick={(e) => handleLinkClick(`/blog/${post.slug}`, e)}
                  >
                    {post.title}
                  </a>
                </h2>

                <p className="text-xs md:text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Footer metadata */}
              <div className="p-6 border-t border-slate-850 bg-slate-900/40 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5 font-medium">
                  <User className="w-3.5 h-3.5 text-[#e07a5f]" />
                  <span>By {post.author}</span>
                </div>
                
                <a
                  id={`read-article-${post.slug}`}
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleLinkClick(`/blog/${post.slug}`, e)}
                  className="inline-flex items-center gap-1 font-bold text-[#e07a5f] uppercase tracking-wider group-hover:translate-x-1 transition-transform"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#1e293b]/30 border border-dashed border-slate-800 rounded-3xl space-y-4">
          <p className="text-slate-400 text-sm">No articles matched your search filters currently.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="text-xs font-bold text-[#e07a5f] underline hover:text-[#d0694e]"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </div>
  );
}
