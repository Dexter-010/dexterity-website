import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dex-gray-900 border-t border-dex-cyan-900/30">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold gradient-text mb-4">DEXTERITY</h3>
            <p className="text-gray-400 text-sm">
              Premium IT solutions, consulting, and professional training.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/services/cloud-architecture" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Cloud Architecture
                </Link>
              </li>
              <li>
                <Link href="/services/ai-integration" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  AI Integration
                </Link>
              </li>
              <li>
                <Link href="/services/devops" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  DevOps
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning */}
          <div>
            <h4 className="font-semibold text-white mb-4">Learning</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/courses" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-dex-cyan-400 text-sm transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-dex-cyan-900/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Dexterity. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-dex-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-dex-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:contact@dexterity.it"
              className="text-gray-400 hover:text-dex-cyan-400 transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
