'use client';
import React, { useState } from 'react';
import { siteData } from '@/constants/data';
import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import { ProductCard } from '@/components/Cards';
import CTASection from '@/components/CTASection';

export default function Products() {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(siteData.products.map(p => p.category))];
  
  const filteredProducts = filter === 'All' 
    ? siteData.products 
    : siteData.products.filter(p => p.category === filter);

  return (
    <div>
      <HeroSection 
        title={siteData.hero.products.title}
        subtitle={siteData.hero.products.subtitle}
        image={siteData.hero.products.image}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <SectionTitle 
              subtitle="Our Collection"
              title="Explore Our Technology Portfolio"
              centered={false}
            />
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                    filter === cat 
                      ? 'bg-primary-blue text-white border-primary-blue shadow-lg' 
                      : 'bg-white text-navy border-gray-200 hover:border-primary-blue'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted text-xl">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
