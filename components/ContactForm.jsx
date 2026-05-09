'use client';
import React from 'react';
import Button from './Button';

const ContactForm = () => {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-navy">First Name *</label>
          <input type="text" required placeholder="John" className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-navy">Last Name *</label>
          <input type="text" required placeholder="Doe" className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue" />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-bold text-navy">Email Address *</label>
        <input type="email" required placeholder="john@company.com" className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-navy">Phone Number</label>
        <input type="tel" placeholder="+234 000 000 0000" className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-navy">Subject</label>
        <select className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue appearance-none">
          <option>Inquiry about products</option>
          <option>Technical support</option>
          <option>Partnership opportunities</option>
          <option>Other</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-navy">Message *</label>
        <textarea required rows="5" placeholder="Tell us about your project or question..." className="w-full bg-light-bg border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue resize-none"></textarea>
      </div>

      <Button type="submit" className="w-full py-4 text-lg">Send Message →</Button>
    </form>
  );
};

export default ContactForm;
