import React from 'react';
import Link from 'next/link';
import { siteData } from '@/constants/data';

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          
          {/* Company Column - 4 cols */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/">
              <img src={siteData.company.logo} alt="Logo" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-4 text-gray-400 text-md leading-relaxed max-w-sm font-light">
              Your trusted end-to-end technology partner. We deliver intelligent IoT systems, enterprise-grade hardware, and scalable digital solutions across Nigeria.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-4 text-gray-400">
                <svg className="w-5 h-5 text-white opacity-60 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm font-light leading-relaxed">{siteData.company.address}</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-400">
                <svg className="w-5 h-5 text-white opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm font-light">{siteData.company.phone}</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-400">
                <svg className="w-5 h-5 text-white opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 012-2V7a2 2 0 01-2-2H5a2 2 0 01-2 2v10a2 2 0 012 2z" />
                </svg>
                <span className="text-sm font-light">{siteData.company.email}</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-400">
                <svg className="w-5 h-5 text-white opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-light">{siteData.company.hours.split(',')[0]}</span>
              </div>
            </div>

          </div>

          {/* Solutions Column - 2.5 cols */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-white">Solutions</h4>
            <ul className="space-y-4">
              {siteData.footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column - 2.5 cols */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-white">Company</h4>
            <ul className="space-y-4">
              {siteData.footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column - 3 cols */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-white">Resources</h4>
            <ul className="space-y-4">
              {siteData.footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 pb-40 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-sm font-light">
            &copy; {new Date().getFullYear()} IYKE Chris Computers. All rights reserved. Designed with precision.
          </p>
          
          <div className="flex space-x-3">
            {[
              { name: 'LinkedIn', icon: 'in' },
              { name: 'X', icon: '𝕏' },
              { name: 'Facebook', icon: 'f' },
              { name: 'YouTube', icon: '▶' }
            ].map((social) => (
              <a 
                key={social.name} 
                href="#" 
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary-blue hover:border-primary-blue transition-all duration-300 text-gray-400 hover:text-white"
              >
                <span className="text-sm font-bold">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};


export default Footer;
