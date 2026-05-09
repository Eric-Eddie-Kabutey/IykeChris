import React from 'react';
import { siteData } from '@/constants/data';
import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import { ArticleCard } from '@/components/Cards';
import CTASection from '@/components/CTASection';

export default function Insights() {
  const featuredArticle = siteData.articles[0];
  const otherArticles = siteData.articles.slice(1);

  return (
    <div>
      <HeroSection 
        title={siteData.hero.insights.title}
        subtitle={siteData.hero.insights.subtitle}
        image={siteData.hero.insights.image}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle 
            subtitle="Latest News"
            title="Browse All Articles"
            centered={true}
          />
          
          {/* Featured Article */}
          <div className="mb-20">
            <div className="bg-light-bg rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col lg:flex-row group">
              <div className="lg:w-1/2 aspect-video overflow-hidden">
                <img src={featuredArticle.image} alt={featuredArticle.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6 text-sm font-bold text-muted uppercase">
                  <span className="text-primary-blue">{featuredArticle.category}</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 group-hover:text-primary-blue transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-muted text-lg mb-8 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <a href={`/insights/${featuredArticle.id}`} className="text-navy font-bold flex items-center text-lg hover:text-primary-blue group">
                  Read Full Story <span className="ml-3 group-hover:translate-x-3 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
