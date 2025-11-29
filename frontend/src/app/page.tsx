import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { FeaturedServices } from '@/components/home/FeaturedServices';
import { FeaturedCourses } from '@/components/home/FeaturedCourses';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedServices />
        <FeaturedCourses />

        {/* CTA Section */}
        <section className="section-padding bg-gradient-to-b from-dex-black to-dex-gray-900">
          <div className="container-custom text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Transform</span> Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your goals with cutting-edge technology solutions.
            </p>
            <Link href="/contact" className="btn-primary inline-block">
              Get In Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
