'use client';
import React from 'react';
import Link from 'next/link';

const StorySection = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-normal text-navy">
          We are an <span className="text-primary-blue">end-to-end technology solutions</span> provider — blending <br className="hidden md:block" />
          <span className="text-primary-blue">hardware precision, IoT intelligence, and digital craftsmanship</span> to <br className="hidden md:block" />
          help <span className="text-primary-blue">Gambia’s businesses</span> compete at the highest level.
        </h2>
        
        <div className="mt-12">
          <Link 
            href="/about" 
            className="inline-flex items-center space-x-3 bg-navy text-white px-8 py-4 rounded-full font-medium hover:bg-navy/90 transition-all group"
          >
            <span>Our Story</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
