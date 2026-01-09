import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/a3f2ea10d12296e48c99e125de7d772e32c09bcf.png';
import leftImage1 from 'figma:asset/257d6ee6adf178adab1ab10d2ed9ef5d0dc17a71.png';
import leftImage2 from 'figma:asset/ad36454b833ddd6f02ff65a3b2212f8bdde5f1e6.png';
import rightImage1 from 'figma:asset/510a470befcf35513da0976186ab6456afd5e468.png';
import rightImage2 from 'figma:asset/85e8ae64109329185261abef7e776a4794f015f5.png';

export function EicherSkyline3540({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Comfortable 35-40 Seater",
      description: "Full-size coach perfect for medium to large group transportation with flexible seating configurations for 35-40 passengers"
    },
    {
      icon: Shield,
      title: "Advanced Safety Features",
      description: "Comprehensive Eicher safety systems including ABS with EBD, hill hold assist, reinforced body structure, and multiple emergency exits"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "Premium BS6 compliant Eicher diesel engine delivering reliable power, excellent fuel efficiency for long-distance travel"
    },
    {
      icon: Crown,
      title: "Premium Comfort",
      description: "Spacious cabin with comfortable reclining seats, effective climate control, and air suspension for smooth rides"
    }
  ];

  const benefits = [
    "BS6 Compliant Eicher Diesel Engine",
    "Manual/Automated Manual Transmission",
    "35-40 Seater Premium Configuration",
    "Comfortable Reclining Push-Back Seats",
    "Effective Climate Control System",
    "Spacious Cabin with High Ceiling",
    "Large Tinted Panoramic Windows",
    "Ample Luggage Storage Compartment",
    "Air Suspension System",
    "Easy Access Wide Pneumatic Doors",
    "Modern Dashboard & Instrumentation",
    "Good Ground Clearance",
    "Excellent Fuel Efficiency",
    "Low Maintenance Costs",
    "Robust Chassis & Build Quality",
    "Optimized for Long-Distance Highway Travel",
    "ABS with EBD Safety System",
    "Hill Hold Assist Feature",
    "Multiple Emergency Exits & Fire Safety",
    "Professional Experienced Chauffeur Service",
    "GPS Tracking & Fleet Management System",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance Network",
    "Ideal for Corporate & Group Tours",
    "Perfect for Intercity & Multi-City Travel",
    "Audio System & Entertainment",
    "Reading Lights & Charging Points",
    "Reliable Performance on Indian Roads"
  ];

  const similarVehicles = [
    { name: 'Ashok Leyland Viking', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Tata LPO Series', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Volvo 9400 Series', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Scania Metrolink', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Swaraj Mazda Samrat', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Ashok Leyland Lynx', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' }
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
            alt="Eicher Skyline 35-40 Seater Full-Size Coach" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Eicher Skyline Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Eicher Skyline Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Eicher Skyline Passenger Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Eicher Skyline Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Eicher Skyline (35-40 Seater)</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Full-Size Coach</span>
              </div>
              <p className="text-gray-600">Reliable Performance & Comfort for Premium Group Travel</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(4.8)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">35-40</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">35-38</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Eicher Skyline (35-40 Seater)</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Eicher Skyline (35-40 Seater) represents a perfect balance of reliability, comfort, and value in the full-size coach segment, designed for premium medium to large group travel with dependable performance. With versatile seating configurations ranging from 35-40 passengers, the Eicher Skyline is an excellent choice for corporate tours, group outings, intercity travel, and long-distance journeys where reliability and cost-effectiveness are priorities. Built on Eicher's proven commercial vehicle platform with decades of experience serving Indian road conditions, the Skyline combines solid build quality, comfort, and efficiency to deliver a consistently reliable travel experience.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable BS6 compliant Eicher diesel engine paired with a manual or automated manual transmission, the Eicher Skyline delivers dependable performance and excellent fuel efficiency optimized for long-distance highway travel and varied road conditions. The spacious cabin features comfortable reclining push-back seats with adequate legroom, large tinted panoramic windows for natural light and privacy, and an effective climate control system that ensures passenger comfort throughout journeys. The modern dashboard with instrumentation provides the driver with essential vehicle information, while the ergonomic design and good visibility ensure confident driving across diverse terrains.
                </p>
                <p className="text-gray-700">
                  The Eicher Skyline features solid build quality with advanced safety systems including ABS with EBD, hill hold assist for challenging terrain, reinforced body structure meeting safety standards, and strategically placed multiple emergency exits for passenger protection. Easy access wide pneumatic doors make passenger boarding convenient, while the ample luggage storage compartment accommodates 35-38 bags for extended travel needs. The vehicle's air suspension system ensures smooth ride quality on both highways and varying road conditions, while good ground clearance provides confidence on Indian roads. With low maintenance costs backed by Eicher's extensive service network across India, proven reliability on diverse terrains, GPS tracking and fleet management system, audio system and entertainment, reading lights, charging points, all supported by professional experienced chauffeur service and 24/7 roadside assistance, the Eicher Skyline (35-40 Seater) is an excellent choice for reliable large group transportation for corporate events, group tours, multi-city journeys, and occasions where dependable performance and value are essential.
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
                vehicleName="Eicher Skyline (35-40 Seater)"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}