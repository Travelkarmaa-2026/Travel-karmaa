import React from 'react';
import { Card } from '../ui/card';
import { Hotel, Clock, Shield, Headphones, CheckCircle, Star, Award, Users } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import hotelBannerImage from 'figma:asset/42182c405ca24fa4f81f130d05bfb132d9ff0cf6.png';

export function HotelTravelDesk({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    { icon: Hotel, title: "Hotel Integration", description: "Seamless booking through hotel concierge" },
    { icon: Clock, title: "24/7 Availability", description: "Round-the-clock service for hotel guests" },
    { icon: Shield, title: "Verified Drivers", description: "Background-checked, professional chauffeurs" },
    { icon: Headphones, title: "Dedicated Support", description: "Direct hotline for hotel travel desk" }
  ];

  const benefits = [
    "Preferential rates for hotel partners",
    "Instant booking confirmation",
    "Professional meet & greet at hotel lobby",
    "Flexible payment options (guest billing/hotel billing)",
    "Premium fleet for hotel guests",
    "Multi-lingual driver support",
    "Airport and railway transfers",
    "City tours and sightseeing packages"
  ];

  const servicePackages = [
    { type: 'Airport Transfer (One Way)', rate: '₹1,500 - ₹4,000', duration: 'Per Trip', color: 'cyan' },
    { type: 'Half Day City Tour (4 Hours)', rate: '₹2,500 - ₹5,000', duration: 'Per Tour', color: 'red' },
    { type: 'Full Day Sightseeing (8 Hours)', rate: '₹4,000 - ₹8,000', duration: 'Per Day', color: 'yellow' },
    { type: 'Point to Point Transfer', rate: '₹800 - ₹2,000', duration: 'Per Transfer', color: 'purple' },
    { type: 'Hourly Rental', rate: '₹500 - ₹1,200', duration: 'Per Hour', color: 'cyan' },
    { type: 'Outstation Package', rate: '₹10/km onwards', duration: 'Per KM', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Honda City Executive', image: 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png' },
    { name: 'Toyota Camry Premium', image: 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' },
    { name: 'Mercedes E-Class', image: 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'Toyota Innova Crysta', image: 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'BMW 5 Series', image: 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' },
    { name: 'Luxury Van', image: 'figma:asset/9a277f87b508bccb6d129746691f949b46ddeea2.png' }
  ];

  const getRowBg = (color: string, index: number) => {
    const isEven = index % 2 === 0;
    const backgrounds: Record<string, string> = {
      cyan: isEven ? 'bg-cyan-50' : 'bg-white',
      red: isEven ? 'bg-red-50' : 'bg-white',
      yellow: isEven ? 'bg-yellow-50' : 'bg-white',
      purple: isEven ? 'bg-purple-50' : 'bg-white'
    };
    return backgrounds[color] || (isEven ? 'bg-gray-50' : 'bg-white');
  };

  const getTextColor = (color: string) => {
    const colors: Record<string, string> = {
      cyan: 'text-[#16A5A5]',
      red: 'text-[#dc2626]',
      yellow: 'text-[#fbbf24]',
      purple: 'text-purple-600'
    };
    return colors[color] || 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${hotelBannerImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#16A5A5] text-white px-4 py-2 rounded-full mb-4">
              <Hotel className="w-5 h-5" />
              <span className="text-sm">Hotel Services</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Hotel Travel Desk Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Comprehensive hotel guest transportation and travel desk management.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Hotel Travel Desk Services</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa partners with premium hotels to provide integrated transportation services for hotel guests. 
                Our hotel travel desk solution offers seamless booking through the hotel concierge, ensuring guests have 
                reliable, comfortable, and professional transportation at their fingertips.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                From airport pickups to city tours, business meetings to leisure outings, we provide comprehensive 
                transportation solutions tailored to hotel guests' needs. Our partnership model ensures preferential 
                rates, instant confirmations, and dedicated support for hotel travel desks.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Partner With Us?</h2>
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

            <Card className="p-6 bg-gradient-to-br from-[#16A5A5] to-[#138888] text-white">
              <h3 className="text-lg mb-4">Hotel Partnerships</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">150+</div>
                    <div className="text-sm text-white/80">Hotel Partners</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">4.8/5</div>
                    <div className="text-sm text-white/80">Guest Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">100K+</div>
                    <div className="text-sm text-white/80">Guests Served</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#16A5A5] font-semibold">Guest-Preferred Vehicles</h3>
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