import React from 'react';

const SectionTitle = ({ title, subtitle, light = false, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <span className={`text-sm font-bold uppercase tracking-widest ${light ? 'text-light-blue' : 'text-primary-blue'} mb-4 block`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
