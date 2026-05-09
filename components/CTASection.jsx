'use client';
import React from 'react';
import Button from './Button';

const CTASection = ({ bgImage }) => {
  return (
    <section className={`py-40 relative overflow-hidden ${bgImage ? 'bg-blue-950' : 'bg-gradient-to-br from-navy via-[#0A1A3A] to-navy bg-[length:200%_200%] animate-cinematic'}`}>
      {/* Background Image Option */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <img src={bgImage} alt="" className="w-full h-full object-cover opacity-30" />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/90 to-navy"></div> */}
        </div>
      )}

      {/* Background Decorative Glows */}
      {!bgImage && (
        <>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary-blue/10 rounded-full blur-[120px] -ml-64 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-light-blue/5 rounded-full blur-[150px] -mr-64 -mb-64 pointer-events-none"></div>
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-light-blue text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>Ready to Get Started?</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white">
                Transform Your <br />
                Business with <br />
                <span className="text-light-blue">Smart Technology</span>
              </h2>
              <p className="text-white font-thin text-lg md:text-2xl max-w-[590px] leading-relaxed pt-8">
                Whether you need IoT infrastructure, enterprise hardware, or a complete digital platform — our team architects the right solution for your budget and goals.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="/contact" className="px-8 py-3.5 text-md shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                Talk to an Expert <span className="ml-2">→</span>
              </Button>
              <Button href="/products" variant="outline" className="px-8 py-3.5 text-md text-white hover:text-white bg-white/0 border-[0.5px] border-white/20 hover:bg-white/5">
                Browse Catalog
              </Button>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 gap-y-4 gap-x-8 pt-4">
              {[
                'No obligation quote — free consultation',
                'Response within 24 business hours',
                'Certified technicians & engineers',
                'Nationwide deployment coverage'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm text-gray-400">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-light">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Quote Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary-blue/20 rounded-2xl blur-3xl group-hover:bg-primary-blue/30 transition-all duration-500"></div>
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
              <div className="space-y-2 mb-10">
                <h3 className="text-3xl font-bold text-white">Get a Fast Quote</h3>
                <p className="text-gray-400 text-md leading-relaxed">
                  Fill in your details and receive a detailed quote within 24 hours — no commitment required.
                </p>
              </div>

              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="First name" className="bg-white/10 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue w-full transition-all" />
                  <input type="text" placeholder="Last name" className="bg-white/10 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue w-full transition-all" />
                </div>
                <input type="email" placeholder="Work email address" className="bg-white/10 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue w-full transition-all" />
                <input type="need" placeholder="What do you need?" className="bg-white/10 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue w-full transition-all" />
                <div className="pt-2">
                  <button className="w-full bg-primary-blue text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-600 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all duration-300 flex items-center justify-center group">
                    Send My Quote Request
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                  <p className="text-center text-gray-500 text-xs mt-6">
                    Avg. response time: 3 hours during business hours
                  </p>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
