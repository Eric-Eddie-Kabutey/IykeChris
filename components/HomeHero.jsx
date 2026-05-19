import React from 'react';
import Button from './Button';
import Header from './Header';

const HomeHero = () => {
  return (
    <section className="relative max-h-auto flex flex-col justify-between overflow-hidden bg-blue-950 m-2 rounded-3xl">
      <Header />

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* <div className="absolute inset-0 bg-navy"></div> */}
      </div>

      {/* Circuit Pattern Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="/images/grid.svg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-[95vw] mx-auto px-4 md:px-6 relative z-10 w-full py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">

          {/* Left Content 1280 */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-light-blue/10 border border-white/10 text-light-blue text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>Trusted Technology Partner in Nigeria</span>
            </div>

            <h1 className="max-w-4xl text-4xl md:text-5xl lg:text-6xl font-normal text-white font-serif">
              Smart IoT, Reliable <br />
              <span className="text-light-blue">Hardware</span> & Scalable <br />
              <span className="text-light-blue">Software</span> Solutions
            </h1>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button href="/products" className="px-8 py-3.5 text-md shadow-[0_0_8px_rgba(37,99,235,0.8)]">
                Explore Products <span className="ml-2">→</span>
              </Button>
              <Button href="/contact" variant="outline" className="px-8 py-3.5 text-md text-white hover:text-white bg-white/0 border-[0.5px] border-white/20 hover:bg-white/5">
                Get a Quote
              </Button>
            </div>

            <p className="text-white/70 text-xl md:text-2xl font-light max-w-3xl leading-relaxed">
              From intelligent IoT deployments and enterprise hardware to custom digital platforms — IYKE Chris Computers delivers end-to-end technology solutions that power your business forward.
            </p>
          </div>

          {/* Right Content - Floating Card */}
          <div className="hidden lg:flex lg:col-span-5 justify-end lg:justify-end">
            <div className="w-full max-w-[319px] bg-white rounded-2xl overflow-hidden transform lg:translate-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="relative aspect-video">
                <img src="/images/Server.png" alt="Rack Server" className="w-full h-full object-cover rounded-t-xl" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-blue text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Hardware</span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-navy">Rack Server 2U</h3>
                <p className="text-muted text-sm leading-relaxed">
                  Xeon processor, 64GB ECC RAM, RAID. For SME data centers.
                </p>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-semibold text-navy">₦1.2M</span>

                  <button className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center hover:bg-primary-blue transition-colors">
                    <span className="text-xl">+</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar Carousel */}
      <div className="w-full bg-navy/80 backdrop-blur-md py-5 rounded-xl overflow-hidden">
        <div className="flex animate-infinite-scroll whitespace-nowrap w-fit will-change-transform">
          {[
            'IOT Devices',
            'CCTV Systems',
            'Biometric Attendance',
            'Enterprise Hardware',
            'Cloud Solutions',
            'Network Infrastructure'
          ].concat([
            'IOT Devices',
            'CCTV Systems',
            'Biometric Attendance',
            'Enterprise Hardware',
            'Cloud Solutions',
            'Network Infrastructure'
          ]).map((item, index) => (
            <div key={index} className="flex items-center space-x-3 px-12 text-xs font-normal text-gray-500 uppercase tracking-[0.2em]">
              <span className="hover:text-light-blue cursor-pointer transition-colors">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-blue shadow-[0_0_8px_rgba(37,99,235,0.8)]"></span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HomeHero;
