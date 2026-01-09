import React from 'react';
import { Card } from '../ui/card';
import { Calendar, Users, Shield, Star, CheckCircle, Award, Heart, Gift } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import eventBanner from 'figma:asset/a5f8bfab2c59612642ffe79d2da959664dd227d0.png';
import mercedesEClassImg from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import bmw7SeriesImg from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import toyotaCamryImg from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import mercedesVClassImg from 'figma:asset/9a277f87b508bccb6d129746691f949b46ddeea2.png';
import audiA6Img from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import toyotaInnovaImg from 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';

export function EventTransportation({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    {
      icon: Calendar,
      title: "Event Planning Support",
      description: "Dedicated coordinators for seamless event logistics"
    },
    {
      icon: Users,
      title: "Guest Coordination",
      description: "Professional management of guest pickups and drops"
    },
    {
      icon: Shield,
      title: "Luxury Fleet",
      description: "Premium vehicles for VIP guests and attendees"
    },
    {
      icon: Star,
      title: "Customized Solutions",
      description: "Tailored packages for weddings, parties, and events"
    }
  ];

  const benefits = [
    "Luxury sedans, SUVs, and premium vans available",
    "Decorated vehicles for special occasions",
    "Professional chauffeurs in formal attire",
    "On-time pickups and drop-offs guaranteed",
    "Multiple vehicle coordination for large events",
    "Airport transfers for outstation guests",
    "24/7 event coordination support",
    "Flexible booking for multi-day events"
  ];

  const servicePackages = [
    { type: 'Wedding Transportation', rate: '₹5,000 - ₹15,000', duration: 'Per Day', color: 'cyan' },
    { type: 'VIP Guest Transfer', rate: '₹8,000 - ₹20,000', duration: 'Per Vehicle', color: 'red' },
    { type: 'Conference Shuttle', rate: '₹50,000 - ₹1,00,000', duration: 'Per Event', color: 'yellow' },
    { type: 'Social Events Package', rate: '₹10,000 - ₹25,000', duration: 'Per Day', color: 'purple' },
    { type: 'Multiple Vehicle Coordination', rate: '₹3,000 - ₹8,000', duration: 'Per Vehicle/Day', color: 'cyan' },
    { type: 'Luxury Car Rental', rate: '₹12,000 - ₹30,000', duration: 'Per Day', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Mercedes E-Class for VIPs', image: mercedesEClassImg },
    { name: 'BMW 7 Series Luxury', image: bmw7SeriesImg },
    { name: 'Toyota Camry Premium', image: toyotaCamryImg },
    { name: 'Mercedes V-Class Van', image: mercedesVClassImg },
    { name: 'Audi A6 Executive', image: audiA6Img },
    { name: 'Toyota Innova Crysta', image: toyotaInnovaImg }
  ];

  const getRowBg = (color: string, index: number) => {
    const isEven = index % 2 === 0;
    switch (color) {
      case 'cyan': return isEven ? 'bg-cyan-50' : 'bg-white';
      case 'red': return isEven ? 'bg-red-50' : 'bg-white';
      case 'yellow': return isEven ? 'bg-yellow-50' : 'bg-white';
      case 'purple': return isEven ? 'bg-purple-50' : 'bg-white';
      default: return isEven ? 'bg-gray-50' : 'bg-white';
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-[#16A5A5]';
      case 'red': return 'text-[#dc2626]';
      case 'yellow': return 'text-[#fbbf24]';
      case 'purple': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${eventBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#fbbf24] text-white px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Event Services</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Event Transportation Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Specialized transportation solutions for weddings, conferences, and special events.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Event Transportation</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa specializes in providing elegant and professional transportation services for all types of events. 
                Whether it's a wedding, corporate event, conference, or social gathering, we ensure your guests travel in comfort and style. 
                Our premium fleet and experienced chauffeurs make every journey memorable.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                From coordinating multiple vehicle pickups to providing luxury cars for VIP guests, we handle all transportation 
                logistics so you can focus on your event. Our decorated vehicles and professionally attired drivers add a touch 
                of elegance to any occasion.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Event Transport?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg hover:shadow-md transition-shadow border border-yellow-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#fbbf24] rounded-lg flex items-center justify-center">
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
                    <CheckCircle className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <VehicleBookingForm />

            <Card className="p-6 bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] text-white">
              <h3 className="text-lg mb-4">Event Success Stories</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">2000+</div>
                    <div className="text-sm text-white/80">Weddings Served</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Gift className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">5000+</div>
                    <div className="text-sm text-white/80">Events Managed</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">100%</div>
                    <div className="text-sm text-white/80">Client Satisfaction</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#fbbf24] font-semibold">Popular Event Vehicles</h3>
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