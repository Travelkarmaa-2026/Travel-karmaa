import React from 'react';
import { Card } from '../ui/card';
import { Users, Globe, Shield, Briefcase, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import conferenceBanner from 'figma:asset/557c908f3b5cfafe745f0ccaf1c34433d3ee971d.png';
import mercedesSClassImg from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import bmw7SeriesImg from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import audiA8Img from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import mercedesVClassImg from 'figma:asset/9a277f87b508bccb6d129746691f949b46ddeea2.png';
import toyotaCamryImg from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import forceUrbaniaImg from 'figma:asset/85647f38224e1f44c6ce5f8817d3ee898e5aae85.png';

export function ConferencesDelegations({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    {
      icon: Users,
      title: "Delegation Management",
      description: "Coordinated transport for international and domestic delegations"
    },
    {
      icon: Globe,
      title: "Multi-City Coverage",
      description: "Seamless service across all major conference destinations"
    },
    {
      icon: Shield,
      title: "Protocol Expertise",
      description: "Professional service adhering to diplomatic protocols"
    },
    {
      icon: Briefcase,
      title: "Conference Support",
      description: "Dedicated coordinators for large-scale conferences"
    }
  ];

  const benefits = [
    "Luxury fleet for VIP delegates and executives",
    "Multi-lingual chauffeurs available",
    "Airport meet & greet services",
    "24/7 coordination and support team",
    "Flexible scheduling for conference timings",
    "Real-time tracking and monitoring",
    "Hotel to venue transfers",
    "Customized signage for delegate identification"
  ];

  const servicePackages = [
    { type: 'Delegation Package (5-10 Vehicles)', rate: '₹1,50,000 - ₹3,00,000', duration: 'Per Day', color: 'cyan' },
    { type: 'Conference Shuttle Service', rate: '₹50,000 - ₹1,20,000', duration: 'Per Day', color: 'red' },
    { type: 'VIP Executive Transfer', rate: '₹10,000 - ₹25,000', duration: 'Per Vehicle/Day', color: 'yellow' },
    { type: 'Airport Protocol Service', rate: '₹5,000 - ₹15,000', duration: 'Per Transfer', color: 'cyan' },
    { type: 'Multi-Day Conference Package', rate: '₹3,00,000 - ₹8,00,000', duration: '3-5 Days', color: 'cyan' },
    { type: 'City Tour for Delegates', rate: '₹8,000 - ₹20,000', duration: 'Per Vehicle', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Mercedes S-Class Premium', image: mercedesSClassImg },
    { name: 'BMW 7 Series Executive', image: bmw7SeriesImg },
    { name: 'Audi A8L Luxury', image: audiA8Img },
    { name: 'Mercedes V-Class Van', image: mercedesVClassImg },
    { name: 'Toyota Camry Hybrid', image: toyotaCamryImg },
    { name: 'Luxury Tempo Traveller', image: forceUrbaniaImg }
  ];

  const getRowBg = (color: string, index: number) => {
    const isEven = index % 2 === 0;
    switch (color) {
      case 'cyan': return isEven ? 'bg-cyan-50' : 'bg-white';
      case 'red': return isEven ? 'bg-red-50' : 'bg-white';
      case 'yellow': return isEven ? 'bg-yellow-50' : 'bg-white';
      default: return isEven ? 'bg-gray-50' : 'bg-white';
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-[#16A5A5]';
      case 'red': return 'text-[#dc2626]';
      case 'yellow': return 'text-[#fbbf24]';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${conferenceBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#16A5A5] text-white px-4 py-2 rounded-full mb-4">
              <Users className="w-5 h-5" />
              <span className="text-sm">Conference & Delegation Services</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Conferences & Delegations Transport
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Professional transportation solutions for conferences, delegations, and high-profile business events.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Conference & Delegation Services</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa offers specialized transportation services for conferences, international delegations, and 
                high-profile business events. With extensive experience in protocol management and multi-vehicle coordination, 
                we ensure seamless transportation for delegates, VIPs, and conference attendees.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our services include airport meet & greet, hotel transfers, conference shuttle services, and city tours. 
                We understand the importance of punctuality, professionalism, and discretion when handling delegations 
                and provide dedicated coordinators to ensure flawless execution.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Services?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg hover:shadow-md transition-shadow border border-cyan-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#16A5A5] rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg mb-1 text-gray-800">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white">
              <h2 className="text-2xl md:text-3xl mb-6">Service Benefits</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#16A5A5] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <VehicleBookingForm />
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#16A5A5] font-semibold">Premium Delegation Vehicles</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularVehicles.map((vehicle, index) => (
              <div key={index} className="relative h-32 rounded-lg overflow-hidden group cursor-pointer">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url('${vehicle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-sm">{vehicle.name}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}