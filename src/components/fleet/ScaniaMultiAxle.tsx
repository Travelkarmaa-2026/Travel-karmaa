import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/afaa5fd525427f405944e78710e0f937484d8190.png';
import leftImage1 from 'figma:asset/ef24804a173c97e0f1ce230e5b3025efee12d9cc.png';
import leftImage2 from 'figma:asset/434a96d79dda9787a07479c7beb343811b71fd57.png';
import rightImage1 from 'figma:asset/b93d8b0eb72772b8d46571358dfcfe41f0956efe.png';
import rightImage2 from 'figma:asset/38ae8182e4c95c9a3dc34019d6a65b505ead337e.png';

export function ScaniaMultiAxle({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Ultra-Spacious 49-57 Seater",
      description: "Premium multi-axle luxury coach perfect for large group transportation with flexible seating configurations for 49-57 passengers"
    },
    {
      icon: Shield,
      title: "Advanced Safety Systems",
      description: "Comprehensive Scania multi-axle safety including ABS, EBD, ESP, retarder, multi-axle stability control, and reinforced chassis"
    },
    {
      icon: Gauge,
      title: "Exceptional Performance",
      description: "Premium BS6 compliant Scania diesel engine delivering exceptional power, reliability, and fuel efficiency for long-distance travel"
    },
    {
      icon: Crown,
      title: "Ultimate Luxury Comfort",
      description: "Ultra-spacious multi-axle cabin with luxury reclining seats, multi-zone climate control, and advanced air suspension"
    }
  ];

  const benefits = [
    "BS6 Compliant Scania Diesel Engine",
    "Automatic/Automated Manual Transmission (Opticruise)",
    "49-57 Seater Premium Multi-Axle Configuration",
    "Luxury Reclining Push-Back Seats",
    "Multi-Zone Climate Control System",
    "Ultra-Spacious Cabin with High Ceiling",
    "Large Tinted Panoramic Windows",
    "Massive Luggage Storage Compartment",
    "Advanced Multi-Axle Air Suspension",
    "Easy Access Wide Pneumatic Doors",
    "Modern Digital Dashboard & Infotainment",
    "Excellent Ground Clearance",
    "Superior Fuel Efficiency",
    "Low Maintenance with Scania Reliability",
    "Robust Multi-Axle Chassis & Build Quality",
    "Optimized for Long-Distance Highway Travel",
    "ABS with EBD, ESP & Multi-Axle Stability",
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
    "Multi-Axle Stability for Superior Handling",
    "Enhanced Weight Distribution & Comfort",
    "Swedish Engineering Excellence"
  ];

  const similarVehicles = [
    { name: 'Volvo 9400 Multi-Axle', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Mercedes-Benz Multi-Axle', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Scania Metrolink', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Volvo 9400 Series', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Eicher Skyline', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Tata LPO Series', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' }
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
            alt="Scania Multi-Axle Luxury Coach" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Scania Multi-Axle Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Scania Multi-Axle Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Scania Multi-Axle Passenger Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Scania Multi-Axle Luxury Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Scania Multi-Axle Luxury Coaches</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Premium Luxury Coach</span>
              </div>
              <p className="text-gray-600">Swedish Excellence & Multi-Axle Performance for Premium Travel</p>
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
              <div className="text-2xl text-gray-900">49-57</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Scania Multi-Axle Luxury Coaches</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Scania Multi-Axle Luxury Coaches represent the absolute pinnacle of Swedish engineering and premium luxury coach transportation, designed for premium large group travel with uncompromising comfort, safety, and prestige. Featuring advanced multi-axle configuration with versatile seating ranging from 49-57 passengers, the Scania Multi-Axle Coaches are the ultimate choice for corporate tours, VIP delegations, intercity luxury travel, and long-distance journeys where only the finest will suffice. Built on Scania's world-renowned multi-axle commercial vehicle platform with decades of engineering excellence and innovation from Sweden, the Multi-Axle Luxury Coaches combine exceptional durability, supreme comfort, enhanced stability, and efficiency to deliver an unparalleled premium travel experience that defines European excellence in luxury transportation.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a premium BS6 compliant Scania diesel engine paired with Scania's smooth automatic or automated manual transmission featuring Opticruise technology, the Scania Multi-Axle delivers exceptional performance and superior fuel efficiency optimized for long-distance highway travel. The ultra-spacious multi-axle cabin features luxury reclining push-back seats with generous legroom and adjustable headrests, large tinted panoramic windows for natural light and privacy, and a powerful multi-zone climate control system that ensures all passengers remain comfortable throughout extended journeys. The modern digital dashboard with integrated infotainment system provides the driver with comprehensive vehicle information and navigation support, while the ergonomic design ensures fatigue-free driving even on the longest routes. The multi-axle configuration provides superior weight distribution, enhanced stability, unmatched ride quality, and increased passenger capacity that sets Scania apart from conventional coaches.
                </p>
                <p className="text-gray-700">
                  The Scania Multi-Axle features world-class build quality with advanced Scania safety systems including ABS with EBD, Electronic Stability Program (ESP), multi-axle stability control for superior handling, retarder for safe downhill braking, reinforced chassis construction meeting the highest international safety standards, and strategically placed multiple emergency exits for maximum passenger protection. Easy access wide pneumatic doors make passenger boarding convenient even at full capacity, while the massive luggage storage compartment accommodates 50+ bags for extended travel needs. The vehicle's advanced multi-axle air suspension system ensures superior and most comfortable ride quality on both highways and varying road conditions, while excellent ground clearance provides confidence on challenging terrain. With low maintenance costs backed by Scania's global service network, legendary Swedish reliability worldwide, GPS tracking and fleet management system, premium sound system and entertainment, reading lights, USB charging ports, onboard restrooms as standard, WiFi connectivity on select models, multi-axle stability for superior handling, enhanced weight distribution and comfort, Swedish engineering excellence, all supported by professional experienced chauffeur service and 24/7 roadside assistance, the Scania Multi-Axle Luxury Coach is the ultimate choice for premium large group transportation for corporate events, VIP tours, multi-city journeys, and special occasions where European quality, ultimate comfort, and uncompromising safety are essential.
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
                vehicleName="Scania Multi-Axle Luxury Coaches"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}