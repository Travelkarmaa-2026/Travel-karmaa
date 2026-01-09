import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Building2, 
  Users, 
  Calendar, 
  Briefcase, 
  Hotel, 
  Clock, 
  MapPin, 
  Route,
  ArrowLeft
} from 'lucide-react';

export function AllServices({ setActiveSection }: { setActiveSection?: (section: string) => void }) {
  const services = [
    {
      icon: Building2,
      title: "Corporate Car Hire",
      description: "Professional transportation solutions for your business needs with reliable, well-maintained vehicles and experienced drivers.",
      features: ["24/7 Availability", "Professional Drivers", "Corporate Billing"],
      gradient: "from-[#16A5A5] to-[#0d7a7a]",
      iconColor: "text-white",
      route: 'corporate-car-hire'
    },
    {
      icon: Users,
      title: "Employee Transportation",
      description: "Safe and comfortable daily commute solutions for your employees with flexible scheduling and route optimization.",
      features: ["Route Optimization", "Regular Schedules", "Employee Safety"],
      gradient: "from-[#dc2626] to-[#b91c1c]",
      iconColor: "text-white",
      route: 'employee-transportation'
    },
    {
      icon: Calendar,
      title: "Event Transportation",
      description: "Seamless transportation management for corporate events, conferences, and special occasions.",
      features: ["Event Coordination", "Multiple Vehicles", "Timely Service"],
      gradient: "from-[#16A5A5] to-[#0d7a7a]",
      iconColor: "text-white",
      route: 'event-transportation'
    },
    {
      icon: Briefcase,
      title: "Conferences and Delegations",
      description: "Premium transportation services for high-profile delegations, conferences, and executive travel.",
      features: ["VIP Treatment", "Protocol Management", "Luxury Fleet"],
      gradient: "from-[#fbbf24] to-[#f59e0b]",
      iconColor: "text-gray-900",
      route: 'conferences-delegations'
    },
    {
      icon: Hotel,
      title: "Hotel Travel Desk",
      description: "Partnering with hotels to provide seamless guest transportation services with premium comfort.",
      features: ["Hotel Partnerships", "Guest Services", "Concierge Support"],
      gradient: "from-[#dc2626] to-[#b91c1c]",
      iconColor: "text-white",
      route: 'hotel-travel-desk'
    },
    {
      icon: Clock,
      title: "Long Term Lease and Rental",
      description: "Cost-effective long-term vehicle leasing solutions for businesses with ongoing transportation needs.",
      features: ["Flexible Terms", "Maintenance Included", "Cost Effective"],
      gradient: "from-[#16A5A5] to-[#0d7a7a]",
      iconColor: "text-white",
      route: 'long-term-lease'
    },
    {
      icon: MapPin,
      title: "Car Hire for Leisure – FIT & GI",
      description: "Leisure travel solutions for individual travelers and group tours with customized itineraries.",
      features: ["Tourist Packages", "Flexible Itineraries", "Local Expertise"],
      gradient: "from-[#dc2626] to-[#b91c1c]",
      iconColor: "text-white",
      route: 'leisure-car-hire'
    },
    {
      icon: Route,
      title: "Point to Point Car Rental",
      description: "Direct transportation services between specific locations with transparent pricing and reliable timing.",
      features: ["Direct Routes", "Transparent Pricing", "Time Efficient"],
      gradient: "from-[#fbbf24] to-[#f59e0b]",
      iconColor: "text-gray-900",
      route: 'point-to-point-rental'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header with Back Button */}
        <div className="mb-8">
          <button 
            onClick={() => setActiveSection && setActiveSection('home')}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl mb-6 text-gray-800">All Our Services</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
              Comprehensive transportation solutions tailored to meet your specific needs. 
              From corporate travel to leisure trips, our complete range of services ensures comfort, reliability, and value for every journey.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-2 hover:border-gray-200">
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto mb-4 w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className={`h-8 w-8 ${service.iconColor}`} />
                  </div>
                  <CardTitle className="text-lg text-gray-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
            <h3 className="text-2xl mb-4 text-gray-800">Need a Custom Transportation Solution?</h3>
            <p className="text-gray-600 mb-6">
              Our team can create tailored transportation packages to meet your specific requirements. 
              Contact us to discuss your needs and get a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveSection && setActiveSection('contact')}
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Get Custom Quote
              </button>
              <button 
                onClick={() => setActiveSection && setActiveSection('contact')}
                className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}