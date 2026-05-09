'use client';
import React from 'react';
import { siteData } from '@/constants/data';

const Testimonials = () => {
  return (
    <section className="py-40 bg-navy relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-blue/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 bg-white/3 backdrop-blur-xl rounded-2xl mb-24 overflow-hidden">
          {siteData.testimonialStats.map((stat, index) => (
            <div key={index} className={`p-6 text-center ${index !== siteData.testimonialStats.length - 1 ? 'md:border-r border-navy' : ''}`}>
              <div className="text-2xl md:text-4xl font-bold text-white mb-2">
                {stat.value}<span className="text-primary-blue">{stat.sub}</span>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-8 h-px bg-primary-blue"></div>
            <span className="text-primary-blue text-xs font-bold uppercase tracking-[0.2em]">Client Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white">
            What Our Clients <br />
            <span className="text-primary-blue">Say About Us</span>
          </h2>
          <p className="text-white font-thin text-lg md:text-2xl max-w-[590px] leading-relaxed pt-4">
            Don't take our word for it — hear directly from the businesses we've helped transform with technology.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {siteData.testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/3 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-2xl flex flex-col hover:bg-white/5 transition-all duration-500 group">
              {/* Quote Icon */}
              <div className="mb-4">
                <svg className="w-8 h-8 text-primary-blue opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 15.1046 21.017 14V9C21.017 7.89543 20.1216 7 19.017 7H16.017C14.9124 7 14.017 7.89543 14.017 9V13M5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 15.1046 12.017 14V9C12.017 7.89543 11.1216 7 10.017 7H7.017C5.91243 7 5.017 7.89543 5.017 9V13" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-500' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 leading-relaxed mb-6 font-light ">
                "{testimonial.text}"
              </p>

              {/* Footer */}
              <div className="mt-auto flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary-blue font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs">{testimonial.role}, {testimonial.company}</p>
                  <span className="inline-block mt-2 px-3 py-1 rounded-full bg-primary-blue/10 text-primary-blue text-[10px] font-bold uppercase tracking-wider">
                    {testimonial.industry}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="mt-10 flex items-center justify-between">
          <div className="flex space-x-2">
            <div className="w-8 h-1 bg-primary-blue rounded-full"></div>
            <div className="w-2 h-1 bg-white/20 rounded-full"></div>
          </div>
          <div className="flex space-x-4">
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary-blue hover:border-primary-blue transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary-blue hover:border-primary-blue transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
