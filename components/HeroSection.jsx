import React from 'react';
import Button from './Button';
import Header from './Header';

const HeroSection = ({ title, subtitle, image, ctaPrimary, ctaSecondary, dark = true, pattern = true }) => {
  return (
    <section className={`relative min-h-[70vh] overflow-hidden bg-navy text-white m-2 rounded-3xl`}>
      <Header />
      
      {/* Background Pattern */}
      {pattern && (
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img src="/images/grid.svg" alt="" className="w-full h-full object-cover" />
        </div>
      )}
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-blue/20 rounded-full blur-[120px] -mr-64 -mt-64 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-[1.1]">
            {title}
          </h1>
          <p className={`text-lg md:text-xl max-w-xl ${dark ? 'text-gray-400' : 'text-muted'}`}>
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            {ctaPrimary && <Button href="/products">{ctaPrimary}</Button>}
            {ctaSecondary && <Button href="/contact" variant="outline">{ctaSecondary}</Button>}
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-primary-blue/20 rounded-2xl blur-2xl group-hover:bg-primary-blue/30 transition-all duration-500"></div>
          <img 
            src={image} 
            alt="Hero Image" 
            className="relative z-10 w-full h-auto rounded-2xl shadow-2xl border border-white/10 object-cover transform transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
