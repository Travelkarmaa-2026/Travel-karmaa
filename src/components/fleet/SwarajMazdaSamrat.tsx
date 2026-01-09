import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/89bf42f2db43d2ca255770d2127c9f8425988845.png';
import leftImage1 from 'figma:asset/968612ac8919c8c3fc11eb3da1d31e0da3770bf4.png';
import leftImage2 from 'figma:asset/1a5c33f0509eb81db84d5debaa360da2b0035f09.png';
import rightImage1 from 'figma:asset/054af75a811cf0049ea491e13fd96bea9ea84ec8.png';
import rightImage2 from 'figma:asset/7883b67bec809705b582bbb33f4d3f68a9c2f826.png';

export function SwarajMazdaSamrat({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Spacious 25-32 Seater",
      description: "Versatile mid-size coach perfect for large group transportation with flexible seating for 25-32 passengers"
    },
    {
      icon: Shield,
      title: "Superior Safety",
      description: "Comprehensive safety features including ABS with EBD, reinforced body structure, and emergency exits for maximum passenger protection"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "Robust BS6 compliant Isuzu diesel engine delivering exceptional performance, reliability, and fuel efficiency for long journeys"
    },
    {
      icon: Crown,
      title: "Premium Comfort",
      description: "Spacious cabin with comfortable reclining push-back seats, efficient multi-zone AC, and advanced suspension for smooth rides"
    }
  ];

  const benefits = [
    "BS6 Compliant Isuzu Diesel Engine",
    "6-Speed Manual Transmission",
    "25-32 Seater Flexible Configuration",
    "Comfortable Reclining Push-Back Seats",
    "Powerful Multi-Zone AC System",
    "Spacious Cabin with High Ceiling",
    "Large Tinted Panoramic Windows",
    "Ample Luggage Storage Compartment",
    "Advanced Air Suspension System",
    "Easy Access Wide Front & Rear Doors",
    "Modern Dashboard with Digital Instrument Cluster",
    "Excellent Ground Clearance",
    "Superior Fuel Efficiency",
    "Low Maintenance Costs",
    "Robust Build Quality",
    "Optimized for Highway & City Travel",
    "ABS with EBD Safety System",
    "Multiple Safety Features & Emergency Exits",
    "Professional Chauffeur Service",
    "GPS Tracking System",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Corporate Tours & Events",
    "Perfect for Intercity & Outstation Travel"
  ];

  const similarVehicles = [
    { name: 'Tata Star Bus', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Ashok Leyland Lynx', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Eicher Skyline Pro', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Ashok Leyland 16-20 Seater', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Force Traveller', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' }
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
          <ImageWithFallback 
            src={centerImage} 
            alt="Swaraj Mazda Samrat / Isuzu 25-32 Seater" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Swaraj Mazda Samrat Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Swaraj Mazda Samrat Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Swaraj Mazda Samrat Passenger Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Swaraj Mazda Samrat Cabin Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Swaraj Mazda Samrat / Isuzu (25-32 Seater)</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Mid-Size Coach</span>
              </div>
              <p className="text-gray-600">Trusted Performance & Comfort for Large Group Travel</p>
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
              <div className="text-2xl text-gray-900">25-32</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">25-30</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Swaraj Mazda Samrat / Isuzu (25-32 Seater)</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Swaraj Mazda Samrat and Isuzu series represents a trusted mid-size coach solution designed for large group transportation needs. With versatile seating configurations ranging from 25-32 passengers, these robust vehicles are perfect for corporate tours, educational trips, wedding parties, pilgrimage groups, and intercity travel. Built on the renowned Isuzu commercial vehicle platform with decades of proven reliability worldwide, the Swaraj Mazda Samrat/Isuzu combines exceptional durability, comfort, and efficiency to provide outstanding value for group transportation.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a powerful BS6 compliant Isuzu diesel engine paired with a smooth 6-speed manual transmission, the Swaraj Mazda Samrat/Isuzu delivers exceptional performance and superior fuel efficiency for long-distance travel. The well-designed spacious cabin features comfortable reclining push-back seats with generous legroom, large tinted panoramic windows for natural light and privacy, and a powerful multi-zone AC system that ensures all passengers remain comfortable throughout the journey. The modern dashboard with digital instrument cluster provides the driver with all essential information at a glance, while the ergonomic design ensures fatigue-free driving even on extended routes.
                </p>
                <p className="text-gray-700">
                  The Swaraj Mazda Samrat/Isuzu features robust build quality with advanced safety features including ABS with EBD, reinforced body structure, and strategically placed emergency exits for maximum passenger protection. Easy access wide front and rear doors make passenger entry and exit convenient even at full capacity, while the ample luggage storage compartment in the rear accommodates 25-30 bags for your travel needs. The vehicle's advanced air suspension system and excellent ground clearance ensure a smooth, comfortable ride on both highways and challenging road conditions. With low maintenance costs thanks to Isuzu's reliable engineering, proven reliability across India, GPS tracking system, and backed by professional chauffeur service and 24/7 roadside assistance, the Swaraj Mazda Samrat/Isuzu is the ideal choice for large group transportation for corporate events, tours, pilgrimages, and special occasions.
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
                vehicleName="Swaraj Mazda Samrat / Isuzu (25-32 Seater)"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}