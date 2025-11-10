import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="footer-left">
            <h3 className="text-2xl font-bold text-white mb-4">
              Logo1<span className="text-blue-500">logo2</span>
            </h3>

            <nav className="flex flex-wrap gap-3 mb-6">
              <a href="#" className="hover:text-blue-500 transition-colors">
                Home
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-blue-500 transition-colors">
                Blog
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-blue-500 transition-colors">
                Pricing
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-blue-500 transition-colors">
                About
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-blue-500 transition-colors">
                FAQ
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-blue-500 transition-colors">
                Contact
              </a>
            </nav>

            <p className="text-sm text-gray-500">
              Deewalk Sifal School © {currentYear}
            </p>
          </div>

          <div className="footer-center space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
              <p className="text-sm">
                <span className="block font-semibold text-white"></span>
               Deerwalk Complex, Sifal, Kathmandu, Nepal
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <p className="text-sm">98329849</p>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <p className="text-sm">
                <a
                  href="mailto:support@company.com"
                  className="hover:text-blue-500 transition-colors"
                >
                  abhinav.siluwal@sifal.deerwalk.edu.np
                </a>
              </p>
            </div>
          </div>

          <div className="footer-right">
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-2">About the company</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod
                convallis velit, eu auctor lacus vehicula sit amet.
              </p>
            </div>

            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
