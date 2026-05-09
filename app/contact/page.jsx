import React from 'react';
import { siteData } from '@/constants/data';
import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import Button from '@/components/Button';

export default function Contact() {
  return (
    <div>
      <HeroSection 
        title={siteData.hero.contact.title}
        subtitle={siteData.hero.contact.subtitle}
        image={siteData.hero.contact.image}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Form Side */}
            <div>
              <SectionTitle 
                subtitle="Send a message"
                title="We'd Love to Hear From You"
                centered={false}
              />
              <p className="text-muted text-lg mb-10">
                Fill in the form and one of our consultants will be in touch within one business day.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info Side */}
            <div className="space-y-12">
              <div className="bg-navy rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                
                <h3 className="text-2xl font-bold mb-10 relative z-10">Get in Touch Directly</h3>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">📍</div>
                    <div>
                      <h4 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-1">Address</h4>
                      <p className="text-lg">{siteData.company.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">📞</div>
                    <div>
                      <h4 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-1">Phone</h4>
                      <p className="text-lg">{siteData.company.phone}</p>
                      <p className="text-gray-400">{siteData.company.salesPhone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">✉️</div>
                    <div>
                      <h4 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-1">Email</h4>
                      <p className="text-lg">{siteData.company.email}</p>
                      <p className="text-gray-400">{siteData.company.supportEmail}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">⏰</div>
                    <div>
                      <h4 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-1">Business Hours</h4>
                      <p className="text-lg">{siteData.company.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                   <img src="/images/Server.png" alt="Office View" className="rounded-xl opacity-60 grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button href="tel:+2348030000000" variant="secondary" className="w-full">Call Us Now</Button>
                <Button href="mailto:hello@iykechriscomputers.com" variant="ghost" className="w-full border-2 border-gray-100">Send Email</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
