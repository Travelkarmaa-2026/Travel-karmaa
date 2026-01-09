import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Shield, Star, Users, MapPin } from 'lucide-react';

export function TrustedService() {
  const trustFeatures = [
    {
      icon: Shield,
      title: "10+ Years",
      subtitle: "Trusted Service",
      description: "Reliable transportation since 2016"
    },
    {
      icon: Star,
      title: "Premium",
      subtitle: "Fleet Quality",
      description: "Well-maintained luxury vehicles"
    },
    {
      icon: Users,
      title: "Professional",
      subtitle: "Chauffeurs",
      description: "Experienced and courteous drivers"
    },
    {
      icon: MapPin,
      title: "Pan India",
      subtitle: "Coverage",
      description: "Services across major cities"
    }
  ];

  return (
    <section className="py-8 md:py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
        <div className="grid lg:grid-cols-[60%_40%] gap-8 md:gap-12 items-center">
          {/* Left Side - Video */}
          <div className="relative">
            <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/51pAwYg2fNQ"
                title="Travel Karmaa - Your Trusted Car Rental Service"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <div className="mb-8">
              <Badge className="bg-red-600 text-white mb-4">
                Trusted Service Provider
              </Badge>
              <h2 className="text-2xl md:text-4xl mb-4">
                <span className="bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-bold">10+ Years</span> of Trusted Service
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                Since 2016, Travel Karmaa has been delivering exceptional car rental services 
                across India. Our commitment to quality, reliability, and customer satisfaction 
                has made us a trusted partner for corporate and leisure travelers.
              </p>
            </div>

            {/* Trust Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {trustFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg text-gray-800">{feature.title}</div>
                      <div className="text-sm text-primary mb-1">{feature.subtitle}</div>
                      <div className="text-xs text-gray-500">{feature.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}