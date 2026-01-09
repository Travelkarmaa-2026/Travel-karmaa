import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import travellerVehicle from 'figma:asset/d212bca84fc6a996d9219b5cf7db3ae21a85a510.png';
import travellerOutdoor from 'figma:asset/f9b2d9fa0e228810ce012fbe20ca3d9ad0cf2f88.png';
import travellerInterior from 'figma:asset/7576fefd8eb25488b6bfec7954234b0bc9bc4b12.png';
import travellerSeats from 'figma:asset/13c8c527a56ea184d9a9172b38e796d73a9d1de6.png';
import travellerCabin from 'figma:asset/5d5eb0636b9b471919b59363110dd1c63c67b2e7.png';

export function ForceTravellerCommuter({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Spacious 12-17 Seater",
      description: "Premium commuter van with flexible seating configurations from 12 to 17 passengers"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "Dual airbags, ABS with EBD, and comprehensive safety features for secure travel"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "2.6L Common Rail diesel engine delivering reliable performance on all terrains"
    },
    {
      icon: Crown,
      title: "Premium Comfort",
      description: "Push-back reclining seats, powerful AC system, and superior cabin comfort"
    }
  ];

  const benefits = [
    "2.6L Common Rail Diesel Engine",
    "5-Speed Manual Transmission",
    "12-17 Seater Flexible Configuration",
    "Premium Push-Back Seats",
    "Powerful Dual AC System",
    "Individual Reading Lights",
    "Audio Entertainment System",
    "Spacious Cabin with Ample Legroom",
    "LED Lighting Throughout",
    "Charging Sockets for Devices",
    "Window Curtains for Privacy",
    "Ample Luggage Storage (12-15 Bags)",
    "Comfortable Suspension System",
    "Dual Airbags for Driver & Co-Driver",
    "ABS with EBD",
    "Central Locking System",
    "Power Windows All Around",
    "Experienced Professional Chauffeur",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Modern Exterior Design"
  ];

  const similarVehicles = [
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota Hiace', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Mercedes-Benz Sprinter', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Tata Winger', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Mahindra Supro', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Maruti Eeco', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' }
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
          <img 
            src={travellerVehicle} 
            alt="Force Traveller Commuter" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={travellerOutdoor} 
              alt="Force Traveller Outdoor Front View with Natural Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={travellerInterior} 
              alt="Force Traveller Interior Dashboard and Driver Cabin" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={travellerSeats} 
              alt="Force Traveller Premium Push-Back Seats with Blue Carpet and TV Monitor" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={travellerCabin} 
              alt="Force Traveller Spacious Cabin with Quilted Grey Seats" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Force Traveller Commuter</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Premium Commuter Van</span>
              </div>
              <p className="text-gray-600">Reliable Comfort for Group Travel - 12-17 Seater Commuter Van</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(4.7)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">12-17</div>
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
              <h2 className="text-2xl text-gray-900 mb-6">Premium Features</h2>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Force Traveller Commuter</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Force Traveller Commuter is India's most trusted and reliable commuter van, designed specifically for group travel with uncompromising comfort and safety. With seating capacity ranging from 12 to 17 passengers, this premium van is perfect for corporate transportation, family trips, weddings, religious tours, and group events. Its modern design and robust build quality make it the preferred choice for both city commutes and long-distance journeys.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a proven 2.6L Common Rail diesel engine with a smooth 5-speed manual transmission, the Force Traveller delivers reliable performance and excellent fuel efficiency. The powerful dual AC system ensures all passengers stay comfortable regardless of weather conditions, while the spacious cabin with ample legroom provides a fatigue-free journey even on extended trips.
                </p>
                <p className="text-gray-700">
                  Inside, passengers enjoy premium push-back seats with extra cushioning, individual reading lights, and charging sockets to keep devices powered. The audio entertainment system keeps everyone engaged during the journey, while window curtains provide privacy when needed. Advanced safety features including dual airbags, ABS with EBD, and central locking ensure peace of mind for every trip. The vehicle also offers generous luggage storage capacity for 12-15 bags, making it ideal for group travel with baggage.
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
                vehicleName="Force Traveller Commuter"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}