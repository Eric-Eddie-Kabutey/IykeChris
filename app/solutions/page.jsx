import React from 'react';
import { siteData } from '@/constants/data';
import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import CTASection from '@/components/CTASection';
import { SolutionCard } from '@/components/Cards';

export default function Solutions() {
  return (
    <div>
      <HeroSection 
        title={siteData.hero.solutions.title}
        subtitle={siteData.hero.solutions.subtitle}
        image={siteData.hero.solutions.image}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle 
            subtitle="Our Expertise"
            title="Comprehensive Technology Ecosystem"
            centered={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
            {siteData.solutions.map((solution, i) => (
              <SolutionCard key={i} solution={solution} />
            ))}
          </div>

          {/* Detailed Solutions Sections */}
          <div className="space-y-32">
            {/* IoT Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="w-16 h-16 bg-blue-100 text-primary-blue rounded-2xl flex items-center justify-center mb-6 text-3xl font-bold">01</div>
                <h2 className="text-4xl font-bold text-navy mb-6">IoT & Smart Systems</h2>
                <p className="text-muted text-lg mb-8 leading-relaxed">
                  We specialize in the deployment of smart sensors, connected devices, and monitoring systems that provide real-time data for informed decision-making. Our solutions are designed to improve operational efficiency and provide actionable insights.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Industrial Sensors', 'Smart Metering', 'Remote Monitoring', 'Asset Tracking'].map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-navy font-medium">
                      <span className="text-primary-blue">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-light-bg rounded-3xl p-8 border border-gray-100">
                <img src="/images/Server.png" alt="IoT" className="rounded-2xl shadow-lg" />
              </div>
            </div>

            {/* Hardware Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
              <div className="lg:order-2">
                <div className="w-16 h-16 bg-blue-100 text-primary-blue rounded-2xl flex items-center justify-center mb-6 text-3xl font-bold">02</div>
                <h2 className="text-4xl font-bold text-navy mb-6">Enterprise Hardware</h2>
                <p className="text-muted text-lg mb-8 leading-relaxed">
                  From robust servers and workstations to high-performance networking equipment, we provide the physical foundation your business needs to operate at peak performance.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Data Center Racks', 'Network Switches', 'Workstations', 'Backup Power'].map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-navy font-medium">
                      <span className="text-primary-blue">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:order-1 bg-light-bg rounded-3xl p-8 border border-gray-100">
                <img src="/images/hero.png" alt="Hardware" className="rounded-2xl shadow-lg" />
              </div>
            </div>

            {/* Software Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="w-16 h-16 bg-blue-100 text-primary-blue rounded-2xl flex items-center justify-center mb-6 text-3xl font-bold">03</div>
                <h2 className="text-4xl font-bold text-navy mb-6">Software & Cloud</h2>
                <p className="text-muted text-lg mb-8 leading-relaxed">
                  Bridge the gap between physical and digital with our custom software solutions and scalable cloud infrastructure. We build tools that empower your team and streamline your workflows.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Cloud Integration', 'Custom Web Apps', 'Mobile Solutions', 'Cybersecurity'].map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-navy font-medium">
                      <span className="text-primary-blue">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-light-bg rounded-3xl p-8 border border-gray-100">
                <img src="/images/grid.svg" alt="Software" className="rounded-2xl shadow-lg w-full h-auto bg-navy/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
