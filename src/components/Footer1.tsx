import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin, Music, Ticket } from 'lucide-react';

export default function Footer1() {
  const currentYear = new Date().getFullYear();
  const companyName = "Deerwalk Hackathon";
  const eventName = "Deerwalk Sifal School";

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
         
          <div className="space-y-6 order-2 md:order-1">
              <div className="flex space-x-4">
            <a href="https://www.instagram.com/deerwalk_sifal_school/">
                <img
                src="/assets/logo.png"
                alt="Image 1"
                className="w-20 h-20 object-cover rounded-lg hover:scale-105 transition-transform"
            />
            </a>
             <a href="https://www.instagram.com/dss_stem_club/">
                <img
                    src="/assets/logo2.png"
                    alt="Image 2"
                    className="w-20 h-20 object-cover rounded-lg hover:scale-105 transition-transform"
            />
            </a>
  </div>

            <div className="space-y-4">
              <h3 className="text-white font-semibold text-xl">{companyName}</h3>
              <p className="text-base leading-relaxed">
                Deerwalk Hackathon 2025 is a 8 hour hackathon for the students of high schools (grade 9 to 12).  This is a team event where each team consists of 2 to 4 members. Deerwalk Hackathon 2025 provides a great platform to showcase your talent and network with like minded individuals.
              </p>
            </div>


            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/dss_stem_club/" className="hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          
          <div className="space-y-8 order-1 md:order-2">
            <h3 className="text-white font-semibold text-xl">Event Details</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-base font-medium text-white">Location</p>
                  <p className="text-base">
                    Deerwalk Complex<br />
                    Sifal, Kathmandu<br />
                   
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-base font-medium text-white">Contact</p>
                  <p className="text-base">923894423</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-base font-medium text-white">Email</p>
                  <p className="text-base">
                    <a
                      href="mailto:info@eventflow.com"
                      className="hover:text-white transition-colors"
                    >
                      abhinav.siluwal@sifal.deerwalk.edu.np
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm">
              © {currentYear} {companyName}. {eventName}. All rights reserved.
            </p>
            <div className="flex space-x-6 text-xs">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
