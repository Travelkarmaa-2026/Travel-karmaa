import React from 'react';
import { Card } from './ui/card';
import { 
  Building2, 
  Users, 
  Calendar, 
  Briefcase, 
  Hotel, 
  Clock, 
  MapPin, 
  Route,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import corporateCarImage from 'figma:asset/59a306f7883139a5fb299a4e940e8d68d91f495b.png';
import employeeTransportImage from 'figma:asset/0cedf06abe3914188e07fce59da12811ca83f8e9.png';
import eventTransportImage from 'figma:asset/eb86393a272ee4ba1c38620cc80dd894b81252ca.png';
import leisureCarImage from 'figma:asset/1faad76d562fccb32119c9610a368b007cb1dfed.png';
import pointToPointImage from 'figma:asset/e3fb09bbebea2e3bf868541b46a1bac3fe1c827b.png';

export function Services({ setActiveSection }: { setActiveSection?: (section: string) => void }) {
  const services = [
    {
      icon: Building2,
      title: "Corporate Car Hire",
      description: "Professional transportation solutions for your business needs with reliable, well-maintained vehicles and experienced drivers.",
      features: ["24/7 Availability", "Professional Drivers", "Corporate Billing"],
      image: corporateCarImage,
      iconBg: "bg-blue-600",
      route: "service-corporate",
    },
    {
      icon: Users,
      title: "Employee Transportation",
      description: "Safe and comfortable daily commute solutions for your employees with flexible scheduling and route optimization.",
      features: ["Route Optimization", "Regular Schedules", "Employee Safety"],
      image: employeeTransportImage,
      iconBg: "bg-green-600",
      route: "service-employee",
    },
    {
      icon: Calendar,
      title: "Event Transportation",
      description: "Seamless transportation management for corporate events, conferences, and special occasions.",
      features: ["Event Coordination", "Multiple Vehicles", "Timely Service"],
      image: eventTransportImage,
      iconBg: "bg-purple-600",
      route: "service-event",
    },
    {
      icon: Briefcase,
      title: "Conferences & Delegations",
      description: "Premium transportation services for high-profile delegations, conferences, and executive travel.",
      features: ["VIP Treatment", "Protocol Management", "Luxury Fleet"],
      image: "https://images.unsplash.com/photo-1552561018-5fea54c08479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBjYXJ8ZW58MXx8fHwxNzY0MTY0NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      iconBg: "bg-indigo-600",
      route: "service-conference",
    },
    {
      icon: Hotel,
      title: "Hotel Travel Desk",
      description: "Partnering with hotels to provide seamless guest transportation services with premium comfort.",
      features: ["Hotel Partnerships", "Guest Services", "Concierge Support"],
      image: "https://images.unsplash.com/photo-1759038085950-1234ca8f5fed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGNvbmNpZXJnZSUyMHNlcnZpY2V8ZW58MXx8fHwxNzY0MTM1MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      iconBg: "bg-pink-600",
      route: "service-hotel",
    },
    {
      icon: Clock,
      title: "Long Term Lease & Rental",
      description: "Cost-effective long-term vehicle leasing solutions for businesses with ongoing transportation needs.",
      features: ["Flexible Terms", "Maintenance Included", "Cost Effective"],
      image: "https://images.unsplash.com/photo-1719619672156-7487dac38357?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByZW50YWwlMjBsZWFzZXxlbnwxfHx8fDE3NjQxNjQ1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      iconBg: "bg-orange-600",
      route: "service-lease",
    },
    {
      icon: MapPin,
      title: "Leisure Car Hire",
      description: "Leisure travel solutions for individual travelers and group tours with customized itineraries.",
      features: ["Tourist Packages", "Flexible Itineraries", "Local Expertise"],
      image: leisureCarImage,
      iconBg: "bg-red-600",
      route: "service-leisure",
    },
    {
      icon: Route,
      title: "Point to Point Rental",
      description: "Direct transportation services between specific locations with transparent pricing and reliable timing.",
      features: ["Direct Routes", "Transparent Pricing", "Time Efficient"],
      image: pointToPointImage,
      iconBg: "bg-teal-600",
      route: "service-point",
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-[#0f1419] via-[#1a1f2e] to-[#0f1419]">
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
        {/* Header */}
        <div className="text-center mb-1">
          <div className="inline-flex items-center gap-2 bg-[#16A5A5]/20 px-4 py-2 rounded-full mb-3">
            <Sparkles className="w-4 h-4 text-[#16A5A5]" />
            <span className="text-sm text-gray-300">What We Offer</span>
          </div>
          <h2 className="text-3xl md:text-4xl mb-3 text-white">
            Our Premium <span className="bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-medium">Services</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We provide comprehensive transportation solutions tailored to meet your specific needs. 
            From corporate travel to leisure trips, our services ensure comfort, reliability, and value.
          </p>
        </div>

        {/* Services Grid - First 4 Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {services.slice(0, 4).map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                onClick={() => setActiveSection && setActiveSection(service.route)}
                className="group relative overflow-hidden rounded-xl transition-all duration-500 hover:shadow-2xl hover:shadow-[#16A5A5]/20 cursor-pointer bg-[#1e2433] border border-gray-700/50 hover:border-[#16A5A5]/50"
              >
                {/* Image Container with Overlay Text */}
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay - stronger dark gradient from bottom to top */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                  
                  {/* Text Overlay on Image */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Title - slides up on hover */}
                    <h3 className="text-white text-base mb-2 transition-all duration-500 group-hover:-translate-y-2">
                      {service.title}
                    </h3>
                    
                    {/* Features - hidden by default, fades in on hover */}
                    <ul className="text-gray-300 text-xs mb-2 space-y-1 opacity-0 max-h-0 overflow-hidden transition-all duration-500 group-hover:opacity-100 group-hover:max-h-32">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#16A5A5] mt-0.5">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Learn More Button */}
                    <button className="bg-[#16A5A5] hover:bg-[#138888] text-white px-3 py-1.5 rounded-lg text-xs transition-all duration-300 inline-flex items-center gap-1.5 group-hover:gap-2">
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Services Grid - Last 4 Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.slice(4, 8).map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                onClick={() => setActiveSection && setActiveSection(service.route)}
                className="group relative overflow-hidden rounded-xl transition-all duration-500 hover:shadow-2xl hover:shadow-[#16A5A5]/20 cursor-pointer bg-[#1e2433] border border-gray-700/50 hover:border-[#16A5A5]/50"
              >
                {/* Image Container with Overlay Text */}
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay - stronger dark gradient from bottom to top */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                  
                  {/* Text Overlay on Image */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Title - slides up on hover */}
                    <h3 className="text-white text-base mb-2 transition-all duration-500 group-hover:-translate-y-2">
                      {service.title}
                    </h3>
                    
                    {/* Features - hidden by default, fades in on hover */}
                    <ul className="text-gray-300 text-xs mb-2 space-y-1 opacity-0 max-h-0 overflow-hidden transition-all duration-500 group-hover:opacity-100 group-hover:max-h-32">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#16A5A5] mt-0.5">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Learn More Button */}
                    <button className="bg-[#16A5A5] hover:bg-[#138888] text-white px-3 py-1.5 rounded-lg text-xs transition-all duration-300 inline-flex items-center gap-1.5 group-hover:gap-2">
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Services Button */}
        <div className="mt-8 text-center">
          <button 
            onClick={() => setActiveSection && setActiveSection('all-services')}
            className="bg-gradient-to-r from-[#dc2427] to-[#a01d1f] text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#dc2427]/30 hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2 group"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}