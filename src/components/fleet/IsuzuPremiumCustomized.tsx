import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/8e4fe63a1a4ea831015d65c4829af8b427ec9d40.png';
import leftImage1 from 'figma:asset/0cc72681fb97b3b68e75de8198ea116449a5de89.png';
import leftImage2 from 'figma:asset/78b6e2fcf528f4c748409a26f3c920f5637fe294.png';
import rightImage1 from 'figma:asset/c597a509bba346a03bb569617d9c879892d495ca.png';
import rightImage2 from 'figma:asset/50b53f2317393714ebb1b99bb861270074076a84.png';

export function IsuzuPremiumCustomized({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Customized 20-35 Seater",
      description: "Premium customized coach with flexible seating configurations from 20-35 passengers tailored to luxury specifications"
    },
    {
      icon: Shield,
      title: "Isuzu Safety & Reliability",
      description: "Comprehensive Isuzu safety with ABS, EBD, reinforced structure, proven reliability, and premium security systems"
    },
    {
      icon: Gauge,
      title: "Proven Performance",
      description: "Premium BS6 compliant Isuzu diesel engine delivering legendary reliability, proven performance, and superior fuel efficiency"
    },
    {
      icon: Crown,
      title: "Premium Luxury Comfort",
      description: "Fully customized premium interior with luxury reclining seats, premium upholstery, entertainment systems, and amenities"
    }
  ];

  const benefits = [
    "BS6 Compliant Isuzu Diesel Engine",
    "Manual/Automated Manual Transmission",
    "20-35 Seater Premium Customized Configuration",
    "Premium Reclining Seats with Comfort",
    "Premium Leather & Custom Upholstery",
    "Multi-Zone Climate Control System",
    "Spacious Cabin with High Ceiling",
    "Large Panoramic Tinted Windows",
    "Ample Customized Luggage Compartments",
    "Advanced Suspension System",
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
    "Hill Start Assist Control",
    "Multiple Emergency Exits & Fire Safety",
    "Professional VIP Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for VIP Tours & Executive Travel",
    "Perfect for Corporate Delegations",
    "Legendary Isuzu Reliability",
    "Global Isuzu Service Network",
    "Customizable Exterior Branding",
    "Low Maintenance & Operating Costs",
    "Excellent Fuel Efficiency",
    "Superior Build Quality",
    "Proven Track Record Worldwide",
    "Strong After-Sales Support"
  ];

  const similarVehicles = [
    { name: 'Toyota Coaster VIP', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Force Urbania Luxury', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Tata Star Bus', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Ashok Leyland Lynx', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Eicher Skyline Pro', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Swaraj Mazda Samrat', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' }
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
            alt="Isuzu Premium Customized Coaches" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Isuzu Premium Customized Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Isuzu Premium Customized Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Isuzu Premium Customized Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Isuzu Premium Customized Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Isuzu Premium Customized Coaches</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Ultra-Luxury Customized</span>
              </div>
              <p className="text-gray-600">Japanese Engineering Excellence & Premium Luxury Customization</p>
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
              <div className="text-2xl text-gray-900">20-35</div>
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
              <div className="text-2xl text-gray-900">Manual</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Isuzu Premium Customized Coaches</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Isuzu Premium Customized Coaches represent the perfect fusion of Isuzu's legendary Japanese engineering excellence with bespoke premium luxury customization, designed for discerning clients who demand proven reliability, superior quality, and exceptional comfort. With fully customized seating configurations ranging from 20-35 passengers, the Isuzu Premium Customized Coaches are meticulously crafted to premium specifications, offering unparalleled luxury and prestige for VIP tours, corporate executive travel, diplomatic delegations, high-end leisure travel, and special occasions where legendary Japanese engineering meets premium luxury standards. Built on Isuzu's proven commercial vehicle platform with decades of global reliability, quality manufacturing, safety innovation, and customer satisfaction across diverse markets worldwide, these premium customized coaches combine superior build quality, bespoke luxury amenities, supreme comfort, and efficiency to deliver an extraordinary travel experience that showcases Isuzu's commitment to excellence and sets the standard for mid-size premium luxury coaches globally.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable BS6 compliant Isuzu diesel engine paired with manual or automated manual transmission, the Isuzu Premium Customized Coach delivers proven performance and superior fuel efficiency optimized for premium travel. The spacious fully customized cabin features premium reclining seats with comfort, premium leather and custom upholstery tailored to luxury specifications, large panoramic tinted windows for natural light and privacy, and a powerful multi-zone climate control system ensuring all passengers remain comfortable throughout the journey. The modern digital dashboard with integrated infotainment system provides comprehensive vehicle and entertainment management, while the bespoke premium interior includes reading tables and cup holders for convenience, luxury refreshment area for hospitality, LED smart TV and entertainment system, premium sound system, LED ambient lighting system, privacy curtains, air purification system, and premium flooring with carpeting that creates an upscale premium travel environment reflecting Isuzu's dedication to quality and passenger satisfaction.
                </p>
                <p className="text-gray-700">
                  The Isuzu Premium Customized Coach features superior build quality with comprehensive Isuzu safety systems including ABS with EBD, hill start assist control, reinforced structure meeting international safety standards, premium security cameras and monitoring system, and strategically placed multiple emergency exits with fire safety for passenger protection. VIP entry with electric doors creates an impressive arrival experience, while ample customized luggage compartments accommodate travel needs. The vehicle's advanced suspension system ensures smooth ride quality, while excellent ground clearance provides confidence on all road conditions. With legendary Isuzu reliability, global Isuzu service network, low maintenance and operating costs, excellent fuel efficiency, superior build quality, proven track record worldwide, strong after-sales support, onboard WiFi connectivity, individual USB charging ports, premium onboard restroom, refrigerator and beverage storage, GPS tracking and fleet management, customizable exterior branding, all supported by professional VIP chauffeur service, comprehensive insurance coverage, and 24/7 roadside assistance, the Isuzu Premium Customized Coach is an excellent choice for premium mid-size transportation for corporate events, VIP tours, diplomatic delegations, executive travel, and special occasions where legendary Japanese engineering, premium luxury customization, and proven quality are essential.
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
                vehicleName="Isuzu Premium Customized Coaches"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}