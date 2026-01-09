import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import crafterVehicle from 'figma:asset/0c6e165bca7df936717779836f948a233e437eac.png';
import crafterOutdoor from 'figma:asset/11a36148e7809c8ac7f159fd33e0e0a7de461ec0.png';
import crafterInterior from 'figma:asset/7ab63c1f0e500ce2ec4573e39a1ba55211cf7b44.png';

export function VolkswagenCrafter({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "14-17 Seater Capacity",
      description: "Premium passenger van perfect for large group transportation with comfortable seating for 14-17 passengers"
    },
    {
      icon: Shield,
      title: "German Engineering",
      description: "Superior Volkswagen quality with advanced safety features and robust construction for peace of mind"
    },
    {
      icon: Gauge,
      title: "Powerful Engine",
      description: "2.0L TDI diesel engine delivering exceptional performance with impressive torque and fuel efficiency"
    },
    {
      icon: Crown,
      title: "Executive Comfort",
      description: "High-roof spacious cabin with premium amenities, modern infotainment, and superior climate control"
    }
  ];

  const benefits = [
    "2.0L TDI Diesel Engine",
    "6-Speed Manual/Automatic Transmission",
    "14-17 Seater Configuration",
    "Premium Individual Seats",
    "Advanced Climate Control",
    "High-Roof Spacious Cabin",
    "Panoramic Windows",
    "Exceptional Luggage Space",
    "Superior Suspension System",
    "Electric Sliding Doors",
    "Modern Digital Dashboard",
    "Excellent Visibility",
    "Outstanding Fuel Economy",
    "German Build Quality",
    "Professional Luxury Finish",
    "Easy Access Steps",
    "Advanced Safety Features",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Perfect for VIP Corporate & Tourist Groups"
  ];

  const similarVehicles = [
    { name: 'Mercedes-Benz Sprinter', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Toyota HiAce', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Toyota Commuter', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Mercedes-Benz V-Class', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'Toyota Vellfire', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' }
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
            src={crafterVehicle} 
            alt="Volkswagen Crafter Premium Passenger Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={crafterOutdoor} 
              alt="Volkswagen Crafter Outdoor View with Scenic Natural Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={crafterInterior} 
              alt="Volkswagen Crafter Premium Interior Dashboard with Digital Display and Modern Controls" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Title Section */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pt-32 md:pt-40 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3">
            <h1 className="text-gray-900">Volkswagen Crafter</h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Experience the pinnacle of German engineering with the Volkswagen Crafter. This premium 14-17 seater luxury passenger van combines exceptional comfort, advanced technology, and superior performance. With its powerful 2.0L TDI engine, high-roof spacious cabin, and premium amenities, the Volkswagen Crafter is the ultimate choice for VIP corporate events, airport transfers, and luxury tourist group transportation.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">14-17 Seats</span>
              </div>
              <div className="flex items-center gap-2">
                <Fuel className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">Diesel</span>
              </div>
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">Manual/Auto</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-10 text-gray-900">Why Choose Volkswagen Crafter</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-t-4 border-[#16A5A5] bg-white">
                <feature.icon className="h-12 w-12 text-[#16A5A5] mb-4" />
                <h3 className="mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-10 text-gray-900">Features & Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <CheckCircle className="h-5 w-5 text-[#16A5A5] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="mb-4 text-gray-900">Book Your Volkswagen Crafter</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready to experience German luxury and engineering excellence? Fill out the form below and our team will get back to you with the best rates for your Volkswagen Crafter rental.
            </p>
          </div>
          <VehicleBookingForm 
            vehicleName="Volkswagen Crafter"
            onBookNow={onBookNow}
          />
        </div>
      </div>

      {/* Similar Vehicles */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-10 text-gray-900">Explore Similar Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarVehicles.map((vehicle, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <div className="aspect-video overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-gray-900 group-hover:text-[#16A5A5] transition-colors duration-200">{vehicle.name}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-16 bg-gradient-to-r from-[#16A5A5] to-[#138888]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4 text-white">Ready to Book Your Volkswagen Crafter?</h2>
          <p className="text-white/90 mb-8 text-lg">
            Experience German engineering excellence with our premium Volkswagen Crafter luxury van rental service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onBookNow}
              className="px-8 py-3 bg-white text-[#16A5A5] rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              Book Now
            </button>
            <button
              onClick={() => setActiveSection('contact')}
              className="px-8 py-3 bg-transparent text-white border-2 border-white rounded-full hover:bg-white hover:text-[#16A5A5] transition-all duration-200"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
