import Link from 'next/link';
import { Cloud, Brain, GitBranch, Shield, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Cloud,
    title: 'Cloud Architecture',
    description: 'Design and implement scalable, secure cloud infrastructure on Azure, AWS, and GCP',
    href: '/services/cloud-architecture',
  },
  {
    icon: Brain,
    title: 'AI Integration',
    description: 'Leverage Azure OpenAI and cutting-edge AI to transform your business processes',
    href: '/services/ai-integration',
  },
  {
    icon: GitBranch,
    title: 'DevOps & Automation',
    description: 'Streamline your development pipeline with modern DevOps practices and tools',
    href: '/services/devops',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Implement zero-trust architecture and ensure regulatory compliance',
    href: '/services/security',
  },
];

export function FeaturedServices() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Premium <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Expert consulting and implementation services to drive your digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={index}
                href={service.href}
                className="glass-effect p-8 rounded-xl card-hover group"
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-dex-cyan-600/20 to-dex-blue-600/20 group-hover:shadow-glow-sm transition-all">
                    <Icon size={32} className="text-dex-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-3 group-hover:gradient-text transition-all">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{service.description}</p>
                    <span className="text-dex-cyan-400 font-medium inline-flex items-center gap-2">
                      Learn More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
