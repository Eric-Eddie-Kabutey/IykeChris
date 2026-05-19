import { siteData } from '@/constants/data';
import HomeHero from '@/components/HomeHero';
import StorySection from '@/components/StorySection';
import UseCaseSection from '@/components/UseCaseSection';
import AboutVideo from '@/components/AboutVideo';
import SectionTitle from '@/components/SectionTitle';
import { SolutionCard, ProductCard, ArticleCard } from '@/components/Cards';
import CTASection from '@/components/CTASection';
import Testimonials from '@/components/Testimonials';
import Button from '@/components/Button';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <HomeHero />

      {/* Story Section */}
      <StorySection />

      {/* Use Case Section */}
      <UseCaseSection />

      {/* Story Section */}
      <StorySection />

      {/* About Video and Stats Grid Section */}
      <AboutVideo />


      {/* Solutions Highlights */}
      {/* <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle
            subtitle="What we do"
            title="Three pillars of technology excellence"
            centered={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.solutions.map((solution, index) => (
              <SolutionCard key={index} solution={solution} />
            ))}
          </div>
        </div>
      </section> */}

      {/* Top Selling Products */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <SectionTitle
              subtitle="Popular choice"
              title="Top selling products"
              centered={false}
            />
            <Button href="/products" variant="ghost" className="mb-12">View All Products →</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brief Company Intro / Video Placeholder */}
      {/* <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <img src="/images/Server.png" alt="Company Intro" className="relative z-10 rounded-2xl shadow-2xl border border-gray-100" />
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-20 h-20 bg-primary-blue text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                <span className="text-3xl ml-1">▶</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <SectionTitle
              subtitle="About Iyke Chris"
              title="We Don't Just Sell Technology — We Engineer Outcomes"
              centered={false}
            />
            <p className="text-muted text-lg leading-relaxed">
              Founded in 2012, Iyke Chris Computers has grown from a local hardware supplier to a comprehensive technology solutions provider. We specialize in bringing the latest IoT and enterprise systems to businesses across West Africa.
            </p>
            <ul className="space-y-4">
              {['Certified Installation Engineers', '24/7 Priority Technical Support', 'Scalable Solutions for Any Budget', 'Genuine Hardware with Warranty'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-navy font-semibold">
                  <span className="w-6 h-6 bg-blue-100 text-primary-blue rounded-full flex items-center justify-center text-xs">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button href="/about" className="mt-8">Read Our Story</Button>
          </div>
        </div>
      </section> */}

      {/* Insights / Case Studies */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle
            subtitle="Latest News"
            title="Real projects, measurable impact"
            centered={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section Image */}
      <CTASection bgImage="/images/hero.png" />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
