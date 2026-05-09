import React from 'react';
import { siteData } from '@/constants/data';
import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import { TeamCard, TestimonialCard } from '@/components/Cards';
import CTASection from '@/components/CTASection';

export default function About() {
  return (
    <div>
      <HeroSection 
        title={siteData.hero.about.title}
        subtitle={siteData.hero.about.subtitle}
        image={siteData.hero.about.image}
      />

      {/* Stats Section */}
      <section className="py-20 bg-white relative z-10 -mt-10 max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white shadow-2xl rounded-3xl p-10 border border-gray-100">
          {siteData.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-navy mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-muted uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <SectionTitle 
              subtitle="Our Journey"
              title="Founded in Gambia, built for South Africa"
              centered={false}
            />
            <p className="text-muted text-lg leading-relaxed">
              What started as a small computer repair shop in Akure has evolved into a regional technology powerhouse. We recognized early on that West African businesses needed more than just hardware — they needed partners who understood the local infrastructure challenges and could provide scalable, reliable solutions.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Today, we serve hundreds of clients across various sectors, from government agencies to small startups, helping them leverage the power of IoT, cloud computing, and advanced security systems.
            </p>
          </div>
          <div className="relative">
            <img src="/images/hero.png" alt="Office" className="rounded-3xl shadow-xl" />
            <div className="absolute -bottom-6 -right-6 bg-primary-blue text-white p-8 rounded-2xl shadow-2xl hidden md:block">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm opacity-80">Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle 
            subtitle="Core Values"
            title="What drives everything we do"
            centered={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.values.map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:border-primary-blue transition-colors group">
                <div className="w-12 h-12 bg-blue-50 text-primary-blue rounded-lg flex items-center justify-center mb-6 text-2xl group-hover:bg-primary-blue group-hover:text-white transition-colors">
                  {/* Icon placeholder */}
                  <div className="w-6 h-6 bg-current opacity-20 rounded"></div>
                </div>
                <h3 className="text-xl font-bold text-navy mb-4">{value.title}</h3>
                <p className="text-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle 
            subtitle="Our Leaders"
            title="The experts behind every deployment"
            centered={true}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {siteData.team.map((member, i) => (
              <TeamCard key={i} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-navy-gradient text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <img src="/images/grid.svg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <SectionTitle 
            subtitle="Success Stories"
            title="What Our Clients Say About Us"
            light={true}
            centered={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
