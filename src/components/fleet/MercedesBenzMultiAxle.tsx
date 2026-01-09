import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/b518e6338a59e4b164c585bcba2290bb12ae5f66.png';
import leftImage1 from 'figma:asset/7169a2477cedcc90d582227069099e63550695e5.png';
import leftImage2 from 'figma:asset/7426a52a4e02244e8c0ca4b8dfc9008158dbb0fe.png';
import rightImage1 from 'figma:asset/25002e70158a224bbfa6ad90d1c151c3d71503c5.png';
import rightImage2 from 'figma:asset/0aa21417ddc9bf2a8b9cb337526ef5f2dec5f3f5.png';

export function MercedesBenzMultiAxle({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Spacious 45-57 Seater",
      description: "Premium multi-axle luxury coach perfect for large group transportation with flexible seating configurations for 45-57 passengers"
    },
    {
      icon: Shield,
      title: "Advanced Mercedes Safety",
      description: "Comprehensive Mercedes-Benz safety systems including ABS, ESP, ASR, retarder, multi-axle stability, and reinforced structure"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "Premium BS6 compliant Mercedes-Benz diesel engine delivering exceptional power, reliability, and fuel efficiency for long journeys"
    },
    {
      icon: Crown,
      title: "Ultimate Luxury Comfort",
      description: "Ultra-spacious cabin with premium reclining seats, multi-zone climate control, and advanced air suspension for unmatched rides"
    }
  ];

  const benefits = [
    "BS6 Compliant Mercedes-Benz Diesel Engine",
    "Automatic Transmission with PowerShift",
    "45-57 Seater Premium Multi-Axle Configuration",
    "Luxury Reclining Push-Back Seats",
    "Multi-Zone Climate Control System",
    "Ultra-Spacious Cabin with High Ceiling",
    "Large Tinted Panoramic Windows",
    "Massive Luggage Storage Compartment",
    "Advanced Air Suspension System",
    "Easy Access Wide Pneumatic Doors",
    "Modern Digital Dashboard & Infotainment",
    "Excellent Ground Clearance",
    "Superior Fuel Efficiency",
    "Low Maintenance with Mercedes Reliability",
    "Robust Multi-Axle Chassis & Build Quality",
    "Optimized for Long-Distance Highway Travel",
    "ABS with EBD, ESP & ASR Safety System",
    "Retarder for Safe Downhill Braking",
    "Multiple Emergency Exits & Fire Suppression",
    "Professional Experienced Chauffeur Service",
    "GPS Tracking & Fleet Management System",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance Network",
    "Ideal for Corporate & VIP Tours",
    "Perfect for Intercity & Multi-City Travel",
    "Premium Sound System & Entertainment",
    "Reading Lights & USB Charging Ports",
    "Onboard Restroom (Standard)",
    "WiFi Connectivity (Select Models)",
    "Multi-Axle Stability for Superior Handling"
  ];

  const similarVehicles = [
    { name: 'Volvo 9400 Series', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Scania Metrolink', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Eicher Skyline', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Ashok Leyland Viking', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Tata LPO Series', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Swaraj Mazda Samrat', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' }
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
            alt="Mercedes-Benz Multi-Axle Full-Size Luxury Coach" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Mercedes-Benz Multi-Axle Luggage Compartment" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Mercedes-Benz Multi-Axle Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Mercedes-Benz Multi-Axle Passenger Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Mercedes-Benz Multi-Axle Luxury Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Mercedes-Benz Multi-Axle Coaches</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Ultra-Luxury Coach</span>
              </div>
              <p className="text-gray-600">German Engineering & Ultimate Luxury for Premium Group Travel</p>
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
              <div className="text-2xl text-gray-900">45-57</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">50+</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Mercedes-Benz Multi-Axle Coaches</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Mercedes-Benz Multi-Axle Coaches represent the absolute pinnacle of German engineering and ultra-luxury coach transportation, designed for premium large group travel with uncompromising comfort, safety, and prestige. With versatile multi-axle seating configurations ranging from 45-57 passengers, the Mercedes-Benz Multi-Axle Coaches are the ultimate choice for corporate tours, VIP delegations, intercity luxury travel, and long-distance journeys where only the finest will suffice. Built on Mercedes-Benz's world-renowned commercial vehicle platform with over a century of automotive excellence and innovation from Germany, the Multi-Axle Coaches combine exceptional durability, supreme comfort, and efficiency to deliver an unparalleled premium travel experience that defines luxury transportation.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a premium BS6 compliant Mercedes-Benz diesel engine paired with a smooth automatic transmission featuring PowerShift technology, the Mercedes-Benz Multi-Axle Coach delivers exceptional performance and superior fuel efficiency optimized for long-distance highway travel. The ultra-spacious cabin features luxury reclining push-back seats with generous legroom and adjustable headrests, large tinted panoramic windows for natural light and privacy, and a powerful multi-zone climate control system that ensures all passengers remain comfortable throughout extended journeys. The modern digital dashboard with integrated infotainment system provides the driver with comprehensive vehicle information and navigation support, while the ergonomic design ensures fatigue-free driving even on the longest routes. The multi-axle configuration provides superior weight distribution, enhanced stability, and unmatched ride quality that sets Mercedes-Benz apart from conventional coaches.
                </p>
                <p className="text-gray-700">
                  The Mercedes-Benz Multi-Axle Coach features world-class build quality with advanced Mercedes-Benz safety systems including ABS with EBD, Electronic Stability Program (ESP), Anti-Slip Regulation (ASR), retarder for safe downhill braking, multi-axle stability control for superior handling, reinforced chassis construction meeting the highest international safety standards, and strategically placed multiple emergency exits for maximum passenger protection. Easy access wide pneumatic doors make passenger boarding convenient even at full capacity, while the massive luggage storage compartment accommodates 50+ bags for extended travel needs. The vehicle's advanced air suspension system ensures the smoothest and most comfortable ride quality on both highways and varying road conditions, while excellent ground clearance provides confidence on challenging terrain. With low maintenance costs backed by Mercedes-Benz's global service network, legendary reliability worldwide, GPS tracking and fleet management system, premium sound system and entertainment, reading lights, USB charging ports, onboard restrooms as standard, WiFi connectivity on select models, and multi-axle stability for superior handling, all supported by professional experienced chauffeur service and 24/7 roadside assistance, the Mercedes-Benz Multi-Axle Coach is the ultimate choice for ultra-premium large group transportation for corporate events, VIP tours, multi-city journeys, and special occasions where German engineering, ultimate comfort, and uncompromising safety are essential.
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
                vehicleName="Mercedes-Benz Multi-Axle Coaches"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}