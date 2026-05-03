import {
  Hammer,
  Facebook,
  Twitter,
  Instagram,
  Music2,
  Mail,
  MapPin,
  Phone,
  Music,
} from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
             <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <img 
              src="/src/models/logo.png" 
              alt="Pathibhara Builder Logo" 
              className="h-14 w-14 rounded-xl object-cover shadow-md ring-2 ring-white/20"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg uppercase tracking-tighter text-white leading-none">
                Pathibhara Builder<span className="text-brand-accent"> Ltd</span>
              </span>
            </div>
          </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pathibhara Builder Ltd leads the industry in premium UK
              residential and commercial construction. We turn architectural
              visions into enduring realities with unmatched precision.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-white transition-colors"
                >
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/offers"
                  className="hover:text-white transition-colors"
                >
                  Special Offers
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Residential Construction</li>
              <li>Commercial Renovation</li>
              <li>Infrastructure Planning</li>
              <li>Interior Design & Build</li>
              <li>Smart Home Integration</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg mb-6">Office Info</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <a
                  href="https://maps.app.goo.gl/UFGrLZZP24PnwGSd7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-brand-accent transition-colors"
                >
                  <MapPin className="h-5 w-5 text-brand-accent shrink-0" />
                  <span>
                    SE182SJ 16 Alabama Street, Central London, United Kingdom
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-accent shrink-0" />
                <span>+44 (0) 7741587017</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand-accent shrink-0" />
                <span>info@pathibharabuilder.co.uk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>AMIN || ©2026 Pathibhara Builder Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/admin" className="hover:text-white">
              Admin Login
            </Link>
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
