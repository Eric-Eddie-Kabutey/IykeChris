export const siteData = {
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Products', href: '/products' },
    { name: 'Insights', href: '/insights' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '/contact' },
  ],
  company: {
    name: 'Iyke Chris Computers',
    logo: '/images/logo.png',
    email: 'hello@iykechriscomputers.com',
    supportEmail: 'support@iykechriscomputers.com',
    phone: '+234 803 000 0000',
    salesPhone: '+234 706 000 0000 (Sales)',
    address: 'No. 14 Tech Avenue, Akure, Ondo State, Nigeria',
    hours: 'Monday - Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 2:00 PM (WAT)',
    social: [
      { name: 'LinkedIn', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'Facebook', href: '#' },
      { name: 'Instagram', href: '#' },
    ],
  },
  hero: {
    home: {
      title: 'Smart IoT, Reliable Hardware & Scalable Software Solutions',
      subtitle: 'We empower businesses through innovative technology, providing end-to-end solutions that drive growth and efficiency.',
      image: '/images/hero.png',
      ctaPrimary: 'Explore More',
      ctaSecondary: 'Request a Quote',
    },
    about: {
      title: 'Engineering the future of West Africa — one system at a time.',
      subtitle: 'Iyke Chris Computers is a leading technology partner dedicated to delivering intelligent systems and scalable digital solutions.',
      image: '/images/hero.png',
    },
    solutions: {
      title: 'Innovative Solutions for Modern Challenges',
      subtitle: 'From enterprise hardware to cloud software, we provide the tools you need to succeed in a digital world.',
      image: '/images/hero.png',
    },
    products: {
      title: 'Our Full Product Catalog',
      subtitle: 'Browse our comprehensive range of devices, hardware, and digital solutions tailored for various industries.',
      image: '/images/hero.png',
    },
    insights: {
      title: 'Technology Perspectives & Guides',
      subtitle: 'Expert insights, industry news, and practical advice to help you navigate the ever-evolving tech landscape.',
      image: '/images/hero.png',
    },
    contact: {
      title: "Let's Talk Technology",
      subtitle: 'Have a project in mind or just want to explore how we can help? Our team responds within 24 hours — often sooner.',
      image: '/images/hero.png',
    }
  },
  stats: [
    { label: 'Founded in', value: '2012' },
    { label: 'Staff members', value: '80+' },
    { label: 'Awards Won', value: '18' },
    { label: 'Projects Completed', value: '500+' },
  ],
  values: [
    { title: 'Excellence', description: 'We strive for perfection in every deployment, ensuring the highest standards of quality.', icon: 'Star' },
    { title: 'Innovation', description: 'Staying ahead of the curve with the latest technology and creative problem-solving.', icon: 'Zap' },
    { title: 'Integrity', description: 'Building trust through transparency, honesty, and ethical business practices.', icon: 'Shield' },
  ],
  team: [
    { name: 'Obinna Eze', role: 'CEO & Founder', image: '/images/Server.png' },
    { name: 'Amaka Chima', role: 'Chief Technical Officer', image: '/images/Server.png' },
    { name: 'Babatunde Raji', role: 'Head of Operations', image: '/images/Server.png' },
    { name: 'Chidi Okeke', role: 'Lead Solutions Architect', image: '/images/Server.png' },
  ],
  testimonialStats: [
    { label: 'Average Client Rating', value: '4.9', sub: '★' },
    { label: 'Projects Completed', value: '500', sub: '+' },
    { label: 'Would Recommend Us', value: '98', sub: '%' },
  ],
  testimonials: [
    { 
      name: 'Chidi Okafor', 
      role: 'Head of Security', 
      company: 'AccessBank PLC', 
      industry: 'Financial Services',
      text: 'IYKE Chris Computers transformed our entire branch security infrastructure. The CCTV and biometric access system they deployed across all 12 branches now feeds into a single dashboard — it\'s been a game-changer for our security operations team.', 
      rating: 5 
    },
    { 
      name: 'Prof. Ngozi Eze', 
      role: 'Director of IT', 
      company: 'Federal University', 
      industry: 'Education',
      text: 'We needed a complete IT overhaul for our 15,000-student campus — new cabling, servers, and cloud integration. The IYKE Chris team delivered everything on schedule, with zero disruption to our academic calendar. Exceptional professionalism.', 
      rating: 5 
    },
    { 
      name: 'Babatunde Afolabi', 
      role: 'Operations Director', 
      company: 'Zenith Oil & Gas', 
      industry: 'Manufacturing',
      text: 'The IoT sensor network they built for our production floor reduced our unplanned downtime by 42% in the first six months. The real-time dashboard gives our plant managers instant visibility we never had before. Genuinely impressive work.', 
      rating: 5 
    },
  ],

  products: [
    { id: 1, name: '4K IP CCTV Camera', category: 'IoT Devices', price: '$120.00', description: 'High-definition security camera with night vision and cloud storage.', image: '/images/Server.png' },
    { id: 2, name: 'Biometric Attendance System', category: 'Security', price: '$250.00', description: 'Fingerprint and facial recognition for secure time tracking.', image: '/images/Server.png' },
    { id: 3, name: 'Enterprise Server Rack', category: 'Hardware', price: '$1,500.00', description: 'Standard 42U rack for data centers and server rooms.', image: '/images/Server.png' },
    { id: 4, name: 'Smart Home Hub', category: 'IoT', price: '$89.00', description: 'Centralized control for all your smart devices.', image: '/images/Server.png' },
    { id: 5, name: 'Cloud Storage Plan', category: 'Software', price: '$10/mo', description: 'Secure and scalable cloud storage for businesses.', image: '/images/Server.png' },
    { id: 6, name: 'Network Firewall', category: 'Security', price: '$400.00', description: 'Advanced protection for your corporate network.', image: '/images/Server.png' },
  ],
  solutions: [
    { title: 'IoT Devices', description: 'Smart sensors, connected devices, and monitoring systems for real-time data.', icon: 'Cpu' },
    { title: 'Enterprise Hardware', description: 'High-performance servers, workstations, and networking equipment.', icon: 'HardDrive' },
    { title: 'Software & Cloud', description: 'Custom software development and scalable cloud infrastructure.', icon: 'Cloud' },
  ],
  articles: [
    { id: 1, title: 'Why Every SME Needs a Smart Attendance System', date: 'Oct 12, 2023', excerpt: 'Discover how automated time tracking can save your business thousands of dollars annually.', image: '/images/Server.png', category: 'Business' },
    { id: 2, title: 'The Future of IoT in Manufacturing', date: 'Sep 28, 2023', excerpt: 'Exploring the impact of connected sensors on production efficiency and predictive maintenance.', image: '/images/Server.png', category: 'Technology' },
    { id: 3, title: 'Securing Your Enterprise Network', date: 'Aug 15, 2023', excerpt: 'Best practices for protecting your corporate data against evolving cyber threats.', image: '/images/Server.png', category: 'Security' },
  ],
  footerLinks: {
    solutions: [
      { name: 'IoT Devices', href: '/solutions' },
      { name: 'CCTV & Surveillance', href: '/solutions' },
      { name: 'Biometric Systems', href: '/solutions' },
      { name: 'IT Hardware', href: '/solutions' },
      { name: 'Server & Networking', href: '/solutions' },
      { name: 'UPS & Power', href: '/solutions' },
      { name: 'Digital Solutions', href: '/solutions' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Leadership Team', href: '/about' },
      { name: 'Certifications', href: '/about' },
      { name: 'Case Studies', href: '/insights' },
      { name: 'Careers', href: '#' },
      { name: 'Partners', href: '#' },
      { name: 'Contact', href: '/contact' },
    ],
    resources: [
      { name: 'Tech Insights Blog', href: '/insights' },
      { name: 'Product Catalog', href: '/products' },
      { name: 'Support Center', href: '#' },
      { name: 'Warranty Policy', href: '#' },
      { name: 'Request a Quote', href: '/contact' },
      { name: 'Procurement Guide', href: '#' },
    ]
  }

};
