import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/ddb60cda8d1c41007c63838577c2d012c9fc0bd0.png';
import leftImage1 from 'figma:asset/15cedd86efbfb10f25e7e35bfa6468b5df165018.png';
import leftImage2 from 'figma:asset/abd555b369093cfe0185cc4324ce816f02cd0aba.png';
import rightImage1 from 'figma:asset/8ccd8043989d0de8b9672f85e3bb860e7f75dd3c.png';
import rightImage2 from 'figma:asset/9f1149557cc554d0f5dd87e8b832b1ee77a7e8e7.png';

export function ToyotaCoasterVIP({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Customized 20-30 Seater",
      description: "Premium VIP coach with fully customized seating configurations from 20-30 passengers tailored to luxury specifications"
    },
    {
      icon: Shield,
      title: "Toyota Safety & Reliability",
      description: "Comprehensive Toyota safety with ABS, EBD, VSC, hill start assist, reinforced structure, and premium security systems"
    },
    {
      icon: Gauge,
      title: "Proven Performance",
      description: "Premium BS6 compliant Toyota diesel engine delivering legendary reliability, proven performance, and superior fuel efficiency"
    },
    {
      icon: Crown,
      title: "VIP Luxury Comfort",
      description: "Fully customized VIP interior with premium reclining seats, luxury upholstery, entertainment systems, and premium amenities"
    }
  ];

  const benefits = [
    "BS6 Compliant Toyota Diesel Engine",
    "Automatic/Manual Transmission",
    "20-30 Seater VIP Customized Configuration",
    "VIP Reclining Seats with Premium Comfort",
    "Premium Leather & Custom Upholstery",
    "Multi-Zone Climate Control System",
    "Spacious Cabin with High Ceiling",
    "Large Tinted Windows",
    "Ample Customized Luggage Compartments",
    "Premium Suspension System",
    "VIP Entry with Electric Doors",
    "Modern Digital Dashboard & Infotainment",
    "Onboard WiFi Connectivity",
    "LED Smart TV & Entertainment System",
    "Premium Sound System",
    "Reading Tables & Cup Holders",
    "Luxury Refreshment Area",
    "Premium Onboard Restroom",
    "LED Ambient Lighting System",
    "Individual USB Charging Ports",
    "Privacy Curtains",
    "Air Purification System",
    "Reading Lights with Controls",
    "Premium Flooring & Carpeting",
    "Refrigerator & Beverage Storage",
    "Security Cameras & Monitoring",
    "GPS Tracking & Fleet Management",
    "ABS with EBD Safety System",
    "Vehicle Stability Control (VSC)",
    "Hill Start Assist Control",
    "Multiple Emergency Exits & Fire Safety",
    "Professional VIP Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for VIP Tours & Executive Travel",
    "Perfect for Corporate Delegations",
    "Legendary Toyota Reliability",
    "Global Toyota Service Network",
    "Customizable Exterior Branding",
    "Low Maintenance & Operating Costs",
    "Excellent Fuel Efficiency",
    "Superior Build Quality",
    "Proven Track Record Worldwide"
  ];

  const similarVehicles = [
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Mercedes-Benz Executive Lounge', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota Commuter', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Tata Star Bus', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Ashok Leyland Lynx', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Eicher Skyline Pro', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' }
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
            alt="Toyota Coaster VIP Edition" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Toyota Coaster VIP Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Toyota Coaster VIP Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Toyota Coaster VIP Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Toyota Coaster VIP Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Toyota Coaster VIP Edition</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Ultra-Luxury Customized</span>
              </div>
              <p className="text-gray-600">Legendary Japanese Reliability & VIP Luxury Customization</p>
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
              <div className="text-2xl text-gray-900">20-30</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Toyota Coaster VIP Edition</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Toyota Coaster VIP Edition represents the perfect fusion of Toyota's legendary reliability with bespoke VIP luxury customization, designed for discerning clients who demand premium quality, proven performance, and exceptional comfort. With fully customized seating configurations ranging from 20-30 passengers, the Toyota Coaster VIP Edition is meticulously crafted to VIP specifications, offering unparalleled luxury and prestige for VIP tours, corporate executive travel, diplomatic delegations, high-end leisure travel, and special occasions where legendary Japanese engineering meets premium luxury standards. Built on Toyota's proven commercial vehicle platform with decades of global reliability, quality manufacturing, safety innovation, and customer satisfaction, the Coaster VIP Edition combines superior build quality, bespoke VIP amenities, supreme comfort, and efficiency to deliver an extraordinary travel experience that showcases Toyota's commitment to excellence and sets the standard for mid-size VIP luxury coaches worldwide.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable BS6 compliant Toyota diesel engine paired with automatic or manual transmission, the Toyota Coaster VIP Edition delivers proven performance and superior fuel efficiency optimized for VIP travel. The spacious fully customized cabin features VIP reclining seats with premium comfort, premium leather and custom upholstery tailored to luxury specifications, large tinted windows for natural light and privacy, and a powerful multi-zone climate control system ensuring all passengers remain comfortable throughout the journey. The modern digital dashboard with integrated infotainment system provides comprehensive vehicle and entertainment management, while the bespoke VIP interior includes reading tables and cup holders for convenience, luxury refreshment area for hospitality, LED smart TV and entertainment system, premium sound system, LED ambient lighting system, privacy curtains, air purification system, and premium flooring with carpeting that creates an upscale VIP travel environment reflecting Toyota's dedication to quality and passenger satisfaction.
                </p>
                <p className="text-gray-700">
                  The Toyota Coaster VIP Edition features superior build quality with comprehensive Toyota safety systems including ABS with EBD, Vehicle Stability Control (VSC), hill start assist control, reinforced structure meeting international safety standards, premium security cameras and monitoring system, and strategically placed multiple emergency exits with fire safety for passenger protection. VIP entry with electric doors creates an impressive arrival experience, while ample customized luggage compartments accommodate travel needs. The vehicle's premium suspension system ensures smooth ride quality, while excellent ground clearance provides confidence on all road conditions. With legendary Toyota reliability, global Toyota service network, low maintenance and operating costs, excellent fuel efficiency, superior build quality, proven track record worldwide, onboard WiFi connectivity, individual USB charging ports, premium onboard restroom, refrigerator and beverage storage, GPS tracking and fleet management, customizable exterior branding, all supported by professional VIP chauffeur service, comprehensive insurance coverage, and 24/7 roadside assistance, the Toyota Coaster VIP Edition is an excellent choice for mid-size VIP transportation for corporate events, VIP tours, diplomatic delegations, executive travel, and special occasions where legendary Japanese reliability, VIP luxury customization, and proven quality are essential.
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
                vehicleName="Toyota Coaster VIP Edition"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}