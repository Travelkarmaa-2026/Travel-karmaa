import React from 'react';
import { Card } from '../ui/card';
import { Palmtree, MapPin, Camera, Users, CheckCircle, Star, Award, Heart } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import heroImage from 'figma:asset/34a62b8575a944ea6e1e18e1141990f4fb1cfc7f.png';

export function LeisureCarHire({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    { icon: Palmtree, title: "Holiday Packages", description: "Customized packages for family vacations" },
    { icon: MapPin, title: "Outstation Trips", description: "Hill stations, beaches, and tourist destinations" },
    { icon: Camera, title: "Sightseeing Tours", description: "Guided tours with local expertise" },
    { icon: Users, title: "Family Friendly", description: "Spacious vehicles perfect for family trips" }
  ];

  const benefits = [
    "Well-maintained, clean vehicles for comfortable journeys",
    "Experienced drivers familiar with tourist routes",
    "Flexible itineraries and customizable packages",
    "All-inclusive rates (driver, fuel, toll)",
    "Airport/railway station pickups included",
    "Multiple vehicle options for group travel",
    "No hidden charges or kilometer limits (within package)",
    "24/7 customer support during your trip"
  ];

  const servicePackages = [
    { type: 'Day Trip (8 Hours / 80 KM)', rate: '₹2,500 - ₹5,000', duration: 'Per Day', color: 'cyan' },
    { type: 'Weekend Getaway (2 Days)', rate: '₹8,000 - ₹15,000', duration: 'Per Package', color: 'red' },
    { type: 'Hill Station Package (3-4 Days)', rate: '₹15,000 - ₹30,000', duration: 'Per Package', color: 'yellow' },
    { type: 'Beach Vacation (5-7 Days)', rate: '₹25,000 - ₹50,000', duration: 'Per Package', color: 'purple' },
    { type: 'City Sightseeing (Half Day)', rate: '₹1,500 - ₹3,000', duration: 'Per Tour', color: 'cyan' },
    { type: 'Custom Outstation Package', rate: '₹12/km onwards', duration: 'Per KM', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Toyota Innova for Family', image: 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'Maruti Ertiga', image: 'figma:asset/3b5f3a9e929a0e4b28cea33be11c3f0e4eba0a14.png' },
    { name: 'Honda City Sedan', image: 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png' },
    { name: 'Tempo Traveller Group', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota Camry Premium', image: 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' },
    { name: 'Force Urbania Luxury', image: 'figma:asset/85647f38224e1f44c6ce5f8817d3ee898e5aae85.png' }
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
          style={{ backgroundImage: `url('${heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#fbbf24] text-white px-4 py-2 rounded-full mb-4">
              <Palmtree className="w-5 h-5" />
              <span className="text-sm">Leisure & Vacation</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Leisure Car Hire Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Explore destinations at your own pace with our comfortable and reliable leisure car rental services.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Leisure Car Hire</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa's leisure car hire services are designed to make your vacations and weekend getaways 
                memorable. Whether you're planning a family trip to a hill station, a beach vacation, or exploring 
                historical sites, we provide comfortable vehicles and experienced drivers to ensure a pleasant journey.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our packages include everything you need - vehicle, driver, fuel, tolls, and parking. You just need 
                to enjoy your trip while we take care of the transportation. With flexible itineraries and customizable 
                routes, you have the freedom to explore at your own pace without worrying about driving in unfamiliar territory.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Leisure Services?</h2>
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

          <div className="space-y-6">
            <VehicleBookingForm />

            <Card className="p-6 bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] text-white">
              <h3 className="text-lg mb-4">Happy Travelers</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">10K+</div>
                    <div className="text-sm text-white/80">Happy Families</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">4.9/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">250+</div>
                    <div className="text-sm text-white/80">Destinations Covered</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#fbbf24] font-semibold">Popular Leisure Vehicles</h3>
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