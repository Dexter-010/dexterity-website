import Link from 'next/link';
import { ArrowRight, Code2, Cloud, Cpu } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-32 pb-20 section-padding bg-gradient-to-b from-dex-black via-dex-gray-900 to-dex-black">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon Grid */}
          <div className="flex justify-center gap-8 mb-8 opacity-60">
            <Code2 size={32} className="text-dex-cyan-400" />
            <Cloud size={32} className="text-dex-blue-400" />
            <Cpu size={32} className="text-dex-purple-400" />
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Enterprise-Grade{' '}
            <span className="gradient-text">IT Solutions</span>
            <br />
            for Modern Business
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Transform your infrastructure with cutting-edge cloud architecture,
            AI integration, and expert DevOps consulting
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="btn-primary">
              Explore Services <ArrowRight className="inline ml-2" size={20} />
            </Link>
            <Link href="/courses" className="btn-secondary">
              View Courses
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-dex-cyan-900/30">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">10+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">100+</div>
              <div className="text-gray-400 text-sm">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-gray-400 text-sm">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
