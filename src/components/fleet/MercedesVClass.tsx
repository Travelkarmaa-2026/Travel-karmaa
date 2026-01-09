import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vClassMain from 'figma:asset/9a277f87b508bccb6d129746691f949b46ddeea2.png';
import vClassInterior from 'figma:asset/48e43d43063fc680397fc5c5b325cbb4ce58fecb.png';
import vClassDashboard from 'figma:asset/77994bc8656efbc90a90bcefe8c9a4f5ccbbb7e0.png';
import vClassTable from 'figma:asset/ecb89784a04c1eb288084d4b6f52eda09f75ec4b.png';
import vClassSeats from 'figma:asset/c5a80548a69ca60078c902f97059385d642ce79b.png';

export function MercedesVClass({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Crown,
      title: "First-Class Seating",
      description: "Individual luxury seats with premium Nappa leather upholstery"
    },
    {
      icon: Shield,
      title: "Ultimate Safety",
      description: "8 Airbags and comprehensive Mercedes safety systems"
    },
    {
      icon: Settings,
      title: "MBUX Technology",
      description: "Advanced infotainment with rear tablets and voice control"
    },
    {
      icon: Star,
      title: "Burmester Audio",
      description: "Premium surround sound system with exceptional acoustics"
    }
  ];

  const benefits = [
    "First-Class Individual Seats",
    "Four-Zone Climate Control",
    "Burmester Surround Sound",
    "MBUX Rear Tablet",
    "Electric Sliding Doors",
    "Ambient Lighting 64 Colors",
    "Nappa Leather Interior",
    "Panoramic Sunroof",
    "Wireless Charging",
    "Refrigerator",
    "VIP Chauffeur Service",
    "Premium Insurance"
  ];

  const similarVehicles = [
    { name: 'Toyota Innova Hycross', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'Maruti Invicto', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Toyota Innova Crysta', image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Mercedes Sprinter', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota HiAce', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        {/* Vehicle Image Overlay - Half inside, half outside */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={vClassMain} 
            alt="Mercedes-Benz V-Class" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={vClassInterior} 
              alt="V-Class Interior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={vClassDashboard} 
              alt="V-Class Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={vClassTable} 
              alt="V-Class Interior with Table" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={vClassSeats} 
              alt="V-Class Luxury Seats" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        {/* Vehicle Title Section */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full mb-4">
            <Settings className="w-5 h-5" />
            <span className="text-sm">Luxury MUV/MPV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Mercedes-Benz V-Class
          </h1>
          <p className="text-lg text-gray-600">
            Experience first-class luxury for VIP executives, premium family travel, and exclusive group transfers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Mercedes-Benz V-Class</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Mercedes-Benz V-Class represents the pinnacle of luxury MPV design, combining the prestige of the 
                three-pointed star with first-class comfort and cutting-edge technology. This premium people mover 
                features individual luxury seats upholstered in premium Nappa leather, four-zone climate control, 
                Burmester surround sound system, and the advanced MBUX infotainment system with rear tablets. The 
                V-Class is the ultimate choice for VIP executives, diplomats, and discerning travelers who demand 
                nothing less than perfection.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our V-Class fleet showcases Mercedes-Benz's legendary engineering excellence with features including 
                electric sliding doors, panoramic sunroof, 64-color ambient lighting system, wireless charging, 
                onboard refrigerator, and the smooth 9G-Tronic automatic transmission. With seating for 6-8 passengers 
                in supreme comfort and 8 airbags providing comprehensive protection, the V-Class delivers an 
                unparalleled luxury experience. Whether for VIP airport transfers, corporate roadshows, luxury 
                weddings, premium family vacations, or exclusive events, our professional VIP chauffeur service 
                ensures every journey is exceptional.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose V-Class?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-gray-50 to-gray-50 rounded-lg hover:shadow-md transition-shadow border border-gray-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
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

            {/* Benefits Section */}
            <Card className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">First-Class Features & Amenities</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm vehicleName="Mercedes-Benz V-Class" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Luxury Excellence</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Crown className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 5.0/5</div>
                    <div className="text-sm text-white/80">VIP Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">8 Airbags</div>
                    <div className="text-sm text-white/80">Ultimate Safety</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">First-Class</div>
                    <div className="text-sm text-white/80">Luxury MPV</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Similar Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Similar Vehicles</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {similarVehicles.map((vehicle, index) => (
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