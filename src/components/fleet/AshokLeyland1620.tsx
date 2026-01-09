import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/0f7768657cfa120de74a5c4ecdda247162638790.png';
import leftImage1 from 'figma:asset/de8ed524e53240b13117365ba18caba689456f1a.png';
import leftImage2 from 'figma:asset/fa9874c6ef2860c608e9f06a5c503cb535e904f4.png';

export function AshokLeyland1620({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Spacious 16-20 Seater",
      description: "Large passenger van perfect for group transportation with comfortable seating for 16-20 passengers"
    },
    {
      icon: Shield,
      title: "Enhanced Safety",
      description: "Robust build quality with comprehensive safety features designed for both city and highway travel"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "Strong diesel engine delivering excellent performance and reliability for group transportation"
    },
    {
      icon: Crown,
      title: "Superior Comfort",
      description: "Well-designed spacious cabin with comfortable seating and efficient climate control system"
    }
  ];

  const benefits = [
    "BS6 Compliant Diesel Engine",
    "5-Speed Manual Transmission",
    "16-20 Seater Configuration",
    "Comfortable Bench Seating",
    "Powerful AC System",
    "Spacious Cabin Interior",
    "Large Windows for Ventilation",
    "Ample Luggage Storage",
    "Robust Suspension System",
    "Easy Access Sliding Doors",
    "Driver-Friendly Dashboard",
    "Good Ground Clearance",
    "Fuel Efficient for Group Travel",
    "Low Maintenance Costs",
    "Durable Build Quality",
    "Optimized for Long Distance",
    "Easy Maneuverability",
    "Multiple Safety Features",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Corporate & Group Events"
  ];

  const similarVehicles = [
    { name: 'Force Traveller Commuter', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Tata Winger', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Toyota Commuter', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Toyota HiAce', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Ashok Leyland Dost', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        {/* Vehicle Image Overlay - Half inside, half outside */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <ImageWithFallback 
            src={centerImage} 
            alt="Ashok Leyland 16-20 Seater Passenger Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Ashok Leyland 16-20 Seater Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Ashok Leyland 16-20 Seater Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400" 
              alt="Ashok Leyland 16-20 Seater Passenger Seating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400" 
              alt="Ashok Leyland 16-20 Seater Cabin Interior" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Ashok Leyland 16-20 Seater Passenger Van</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Premium Group Van</span>
              </div>
              <p className="text-gray-600">Perfect for Large Group Transportation - 16-20 Seater Passenger Van</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(4.6)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">16-20</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">12-15</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Ashok Leyland 16-20 Seater Passenger Van</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Ashok Leyland 16-20 Seater Passenger Van is a premium large capacity vehicle designed specifically for group transportation needs. With spacious seating for 16-20 passengers, this robust van is perfect for corporate events, wedding parties, pilgrimage tours, educational trips, and large family gatherings. Its substantial size and comfortable interior ensure that everyone travels together in comfort and style.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable BS6 compliant diesel engine paired with a 5-speed manual transmission, this Ashok Leyland van delivers powerful performance and excellent fuel efficiency for group travel. The well-designed spacious cabin features comfortable bench seating with adequate legroom, large windows for natural light and ventilation, and a powerful AC system that ensures all passengers remain comfortable throughout the journey. The practical dashboard layout makes it easy for professional drivers to operate.
                </p>
                <p className="text-gray-700">
                  The Ashok Leyland 16-20 Seater features a robust build quality that can handle long-distance highway journeys and challenging road conditions with ease. Easy access sliding doors make passenger entry and exit convenient even with full capacity, while ample luggage storage accommodates 12-15 bags for your travel needs. The vehicle's good ground clearance and durable suspension system ensure a smooth ride for all passengers. With low maintenance costs, proven reliability, and backed by professional chauffeur service and 24/7 roadside assistance, this van is the ideal choice for large group transportation for corporate events, tours, and special occasions.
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
                vehicleName="Ashok Leyland 16-20 Seater Passenger Van"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}