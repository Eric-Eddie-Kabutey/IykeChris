import React from 'react';
import Button from './Button';

export const ProductCard = ({ product }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
    <div className="relative aspect-square overflow-hidden bg-gray-50">
      <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute top-4 left-4 bg-primary-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        {product.category}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-navy mb-2">{product.name}</h3>
      <p className="text-muted text-sm mb-4 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        <span className="text-primary-blue font-bold text-lg">{product.price}</span>
        <Button href="/contact" className="text-xs px-4 py-2">Get Quote</Button>
      </div>
    </div>
  </div>
);

export const SolutionCard = ({ solution }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-all duration-300">
    <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-primary-blue text-3xl">
      {/* Icon placeholder */}
      <div className="w-8 h-8 bg-current opacity-20 rounded-lg"></div>
    </div>
    <h3 className="text-2xl font-bold text-navy mb-4">{solution.title}</h3>
    <p className="text-muted leading-relaxed mb-6">{solution.description}</p>
    <a href="/solutions" className="text-primary-blue font-bold inline-flex items-center hover:translate-x-2 transition-transform">
      Learn More <span className="ml-2">→</span>
    </a>
  </div>
);

export const ArticleCard = ({ article }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
    <div className="relative aspect-video overflow-hidden">
      <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <div className="flex items-center gap-4 mb-4 text-xs font-bold text-muted uppercase">
        <span className="text-primary-blue">{article.category}</span>
        <span>•</span>
        <span>{article.date}</span>
      </div>
      <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-primary-blue transition-colors">{article.title}</h3>
      <p className="text-muted text-sm mb-6 line-clamp-3">{article.excerpt}</p>
      <a href={`/insights/${article.id}`} className="mt-auto text-navy font-bold flex items-center group-hover:text-primary-blue">
        Read Article <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
      </a>
    </div>
  </div>
);

export const TeamCard = ({ member }) => (
  <div className="text-center group">
    <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 shadow-lg border border-gray-100">
      <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
    </div>
    <h3 className="text-xl font-bold text-navy">{member.name}</h3>
    <p className="text-primary-blue font-medium">{member.role}</p>
  </div>
);

export const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
    <div className="text-primary-blue text-4xl font-serif absolute top-6 right-8 opacity-20">""</div>
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
      ))}
    </div>
    <p className="text-navy text-lg mb-8 italic">"{testimonial.text}"</p>
    <div>
      <h4 className="font-bold text-navy">{testimonial.name}</h4>
      <p className="text-sm text-muted">{testimonial.company}</p>
    </div>
  </div>
);
