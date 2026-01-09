import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Car,
  Clock,
  Users,
  Shield
} from 'lucide-react';
import logoImage from 'figma:asset/69ac8a8068e8f8f2b62840f184d1710c10811b57.png';

interface FooterProps {
  setActiveSection?: (section: string) => void;
}

export function Footer({ setActiveSection }: FooterProps) {
  const services = [
    "Corporate Car Hire Services",
    "Employee Transportation Services", 
    "Event Transportation",
    "Conferences and Delegations",
    "Hotel Travel Desk",
    "Long Term Lease and Rental",
    "Car Hire for Leisure – FIT & GI",
    "Point to Point Car Rental"
  ];

  const fleetCategories = [
    "Base Category",
    "Standard",
    "Premium", 
    "Luxury",
    "Premium Vans",
    "Luxury Vans"
  ];

  const quickLinks = [
    "About Us",
    "FAQ",
    "Career",
    "Our Fleet",
    "Pricing"
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img 
                src={logoImage} 
                alt="Travel Karmaa Logo" 
                className="h-14 w-auto mb-[13px] mt-[0px] mr-[0px] ml-[0px]"
              />
              <p className="text-gray-300 text-sm leading-relaxed">
                Premier car rental services across India with over a decade of experience. 
                We provide reliable, comfortable, and professional transportation solutions.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-300">
                <Phone className="h-4 w-4 mr-3 text-[#16A5A5]" />
                <span>+91 9115992500</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Mail className="h-4 w-4 mr-3 text-[#16A5A5]" />
                <span>info@travelkarmaa.com</span>
              </div>
              <div className="flex items-start text-sm text-gray-300">
                <MapPin className="h-4 w-4 mr-3 mt-0.5 text-[#16A5A5]" />
                <span>SCO-9, 2nd Floor, JLPL Industrial Area,<br />Sector 82, Mohali, India, Punjab 160055</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-white mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/travelkarmaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#16A5A5] transition-colors duration-300"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://twitter.com/travel_karmaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#16A5A5] transition-colors duration-300"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com/travel_karmaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#16A5A5] transition-colors duration-300"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/travelkarmaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#16A5A5] transition-colors duration-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[rgb(27,247,255)] text-lg mb-6">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <button className="text-gray-300 text-sm hover:text-[#16A5A5] transition-colors duration-300 text-left">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet & Quick Links */}
          <div>
            <h4 className="text-[rgb(22,165,165)] text-lg mb-6">Fleet Categories</h4>
            <ul className="space-y-2 mb-8">
              {fleetCategories.map((category, index) => (
                <li key={index}>
                  <button className="text-gray-300 text-sm hover:text-[#16A5A5] transition-colors duration-300">
                    {category}
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="text-white text-lg mb-6">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => {
                      if (link === 'About Us' && setActiveSection) {
                        setActiveSection('about');
                      } else if (link === 'FAQ' && setActiveSection) {
                        setActiveSection('blog');
                      } else if (link === 'Career' && setActiveSection) {
                        setActiveSection('career');
                      }
                    }}
                    className="text-gray-300 text-sm hover:text-[#16A5A5] transition-colors duration-300"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Why Choose Us */}
          <div>
            <h4 className="text-white text-lg mb-6">Why Choose Us</h4>
            <div className="space-y-4">
              {[
                {
                  icon: Clock,
                  title: "24/7 Service",
                  description: "Round-the-clock availability"
                },
                {
                  icon: Shield,
                  title: "Safe & Reliable",
                  description: "Well-maintained vehicles"
                },
                {
                  icon: Users,
                  title: "Professional Drivers",
                  description: "Experienced chauffeurs"
                },
                {
                  icon: Car,
                  title: "Diverse Fleet",
                  description: "Cars for every need"
                }
              ].map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-[#16A5A5]/20 rounded-full flex items-center justify-center mr-3 mt-1">
                      <IconComponent className="h-4 w-4 text-[#16A5A5]" />
                    </div>
                    <div>
                      <h5 className="text-white text-sm mb-1">{feature.title}</h5>
                      <p className="text-gray-400 text-xs">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Emergency Contact */}
            <div className="mt-8 p-4 bg-red-900/20 rounded-lg border border-red-800/30">
              <h5 className="text-red-400 mb-2">Emergency Support</h5>
              <div className="flex items-center text-sm text-red-300">
                <Phone className="h-4 w-4 mr-2" />
                <span>+91 9115992500</span>
              </div>
              <p className="text-xs text-red-400 mt-1">Available 24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Travel Karmaa. All rights reserved. | Everywhere With You
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <button 
                onClick={() => setActiveSection?.('privacy-policy')}
                className="hover:text-[#16A5A5] transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setActiveSection?.('terms-of-service')}
                className="hover:text-[#16A5A5] transition-colors"
              >
                Terms of Service
              </button>
              <button className="hover:text-[#16A5A5] transition-colors">Cancellation Policy</button>
              <button 
                onClick={() => setActiveSection?.('sitemap')}
                className="hover:text-[#16A5A5] transition-colors"
              >
                Sitemap
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}