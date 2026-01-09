import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/b518e6338a59e4b164c585bcba2290bb12ae5f66.png';
import leftImage1 from 'figma:asset/cbc144c32c7ee24572fd2db175765586dd750769.png';
import leftImage2 from 'figma:asset/8b603d0e3c13fd17a2168bd182084b9b58e9ef26.png';
import rightImage1 from 'figma:asset/b227934190666b64974af1c4cca5b57963fe6d5b.png';
import rightImage2 from 'figma:asset/31e98c9c6e07b0646ddc4c0e9c4f42e8084dff23.png';

export function MercedesBenzExecutiveLounge({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Fully Customized 35-49 Seater",
      description: "Ultra-luxury executive coach with bespoke seating configurations from 35-49 passengers tailored to the highest specifications"
    },
    {
      icon: Shield,
      title: "Mercedes-Benz Safety Excellence",
      description: "Comprehensive Mercedes safety with Active Brake Assist, ESP, lane keeping, collision prevention, reinforced structure, and premium security"
    },
    {
      icon: Gauge,
      title: "Supreme Performance",
      description: "Premium BS6 compliant Mercedes-Benz OM 470/471 diesel engine delivering exceptional power, legendary reliability, and efficiency"
    },
    {
      icon: Crown,
      title: "Executive Lounge Luxury",
      description: "Fully bespoke interior with executive lounge seating, premium leather, entertainment systems, bar facilities, and luxury amenities"
    }
  ];

  const benefits = [
    "BS6 Compliant Mercedes-Benz OM 470/471 Engine",
    "Automatic Transmission with PowerShift",
    "35-49 Seater Fully Customized Configuration",
    "Executive Lounge Reclining Seats with Massage",
    "Premium Nappa Leather & Custom Upholstery",
    "Multi-Zone Climate Control with Individual Controls",
    "Ultra-Spacious Cabin with Extended Ceiling Height",
    "Panoramic Tinted Smart Windows",
    "Massive Customized Luggage Compartments",
    "Mercedes-Benz Air Suspension with Adaptive Damping",
    "VIP Entry with Electric Doors & Ambient Lighting",
    "Premium Digital Dashboard & MBUX Infotainment",
    "Onboard WiFi & 4G/5G Connectivity",
    "Multiple LED Smart TVs & Entertainment Systems",
    "Burmester Premium Sound System with Surround Sound",
    "Conference Tables & Executive Workstations",
    "Luxury Onboard Bar & Refreshment Area",
    "Premium Onboard Restroom with Luxury Fixtures",
    "LED Ambient Mood Lighting System",
    "Individual USB & Wireless Charging Stations",
    "Privacy Curtains & Electric Partitions",
    "Air Purification & Advanced Filtration System",
    "Reading Lights with Dimmer Controls",
    "Premium Wood Flooring & Custom Carpeting",
    "Refrigerator & Beverage Storage",
    "Espresso Machine & Hospitality Equipment",
    "Security Cameras & Monitoring System",
    "GPS Tracking & Fleet Management",
    "Active Brake Assist & Collision Prevention",
    "ESP with Electronic Stability Control",
    "Lane Keeping Assist & Attention Assist",
    "Hill Hold & Advanced Driver Assistance Package",
    "Multiple Emergency Exits & Fire Suppression",
    "Professional VIP Chauffeur Service",
    "Comprehensive Premium Insurance Coverage",
    "24/7 Dedicated Concierge & Roadside Assistance",
    "Ideal for VIP Tours & Executive Travel",
    "Perfect for Celebrity & Diplomatic Delegations",
    "Legendary Mercedes-Benz Quality & Reliability",
    "Global Mercedes-Benz Service Network",
    "Customizable Exterior Branding & Livery",
    "Premium Interior Lighting & Ambience",
    "Electrically Operated Curtains & Blinds",
    "Advanced HVAC with Air Quality Monitoring"
  ];

  const similarVehicles = [
    { name: 'Volvo Luxury Customized', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Scania Customized Luxury', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Toyota Coaster VIP', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Mercedes-Benz Multi-Axle', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Volvo 9400 Multi-Axle', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Scania Multi-Axle', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        {/* Vehicle Image Overlay - Half inside, half outside */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={centerImage} 
            alt="Mercedes-Benz Executive Lounge Coach" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Mercedes-Benz Executive Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Mercedes-Benz Executive Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Mercedes-Benz Executive Lounge Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Mercedes-Benz Executive Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Title & Quick Info */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pt-32 md:pt-36 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl text-gray-900">Mercedes-Benz Executive Lounge</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Ultra-Luxury Customized</span>
              </div>
              <p className="text-gray-600">German Engineering Excellence & Ultimate Executive Luxury</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(5.0)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">35-49</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">Custom</div>
              <div className="text-sm text-gray-600">Luggage</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Fuel className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">Diesel</div>
              <div className="text-sm text-gray-600">Fuel Type</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Settings className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">Auto</div>
              <div className="text-sm text-gray-600">Transmission</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Features */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gray-700 to-gray-900 flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* What's Included */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* About Vehicle */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-4">About Mercedes-Benz Executive Lounge</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Mercedes-Benz Executive Lounge represents the absolute pinnacle of German engineering excellence and bespoke luxury transportation, designed for the most discerning clients who demand nothing less than perfection in every detail. With fully customized seating configurations ranging from 35-49 passengers, each Mercedes-Benz Executive Lounge is meticulously crafted to the highest specifications, offering unparalleled luxury, comfort, and prestige for VIP tours, celebrity delegations, diplomatic missions, high-net-worth individual travel, and corporate executive transportation where only the finest Mercedes-Benz quality will suffice. Built on Mercedes-Benz's legendary commercial vehicle platform with over a century of German engineering excellence, precision manufacturing, safety innovation, and reliability, these ultra-luxury executive coaches combine world-class build quality, bespoke luxury amenities, supreme comfort, and efficiency to deliver an extraordinary travel experience that redefines luxury coach transportation and sets the global standard for German excellence.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a premium BS6 compliant Mercedes-Benz OM 470 or OM 471 diesel engine paired with Mercedes-Benz's advanced automatic transmission featuring PowerShift technology, the Mercedes-Benz Executive Lounge delivers exceptional performance and superior fuel efficiency. The ultra-spacious fully customized cabin features executive lounge reclining seats with integrated massage functions, premium Nappa leather and custom upholstery tailored to your preferences, panoramic tinted smart windows, and a powerful multi-zone climate control system with individual passenger controls ensuring perfect comfort throughout the journey. The premium digital dashboard with integrated MBUX infotainment system provides comprehensive vehicle and entertainment management, while the bespoke interior includes conference tables and executive workstations for business productivity, luxury onboard bar and refreshment area for hospitality, multiple LED smart TVs and entertainment systems, Burmester premium sound system with surround sound, LED ambient mood lighting system customizable to any preference, privacy curtains and electric partitions, air purification and advanced filtration system, and premium wood flooring with custom carpeting that creates an unmatched ultra-luxury travel environment reflecting Mercedes-Benz's legendary commitment to excellence.
                </p>
                <p className="text-gray-700">
                  The Mercedes-Benz Executive Lounge features world-class build quality with comprehensive Mercedes-Benz safety systems including Active Brake Assist, Electronic Stability Program (ESP), lane keeping assist, attention assist, collision prevention system, hill hold, reinforced structure meeting the highest international safety standards, premium security cameras and monitoring system, and strategically placed multiple emergency exits with fire suppression for maximum passenger protection. VIP entry with electric doors and ambient lighting creates an impressive arrival experience, while massive customized luggage compartments accommodate all travel needs. The vehicle's Mercedes-Benz air suspension with adaptive damping ensures the smoothest possible ride quality, while excellent ground clearance provides confidence on all terrains. With legendary Mercedes-Benz quality and reliability, global Mercedes-Benz service network, onboard WiFi and 4G/5G connectivity, individual USB and wireless charging stations, premium onboard restroom with luxury fixtures, refrigerator and beverage storage, espresso machine and hospitality equipment, GPS tracking and fleet management, customizable exterior branding and livery, premium interior lighting and ambience, electrically operated curtains and blinds, advanced HVAC with air quality monitoring, all supported by professional VIP chauffeur service, comprehensive premium insurance coverage, and 24/7 dedicated concierge and roadside assistance, the Mercedes-Benz Executive Lounge is the ultimate choice for ultra-luxury large group transportation for VIP tours, celebrity and diplomatic delegations, high-net-worth individual travel, executive corporate events, and special occasions where German engineering excellence, ultimate executive luxury, and uncompromising Mercedes-Benz quality are absolutely essential.
                </p>
              </div>
            </Card>

            {/* Similar Vehicles */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">Similar Vehicles</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {similarVehicles.map((vehicle, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="aspect-video rounded-lg overflow-hidden mb-2">
                      <ImageWithFallback 
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-sm text-gray-900 text-center">{vehicle.name}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <VehicleBookingForm 
                vehicleName="Mercedes-Benz Executive Lounge"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}