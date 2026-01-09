import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import commuterVehicle from 'figma:asset/b41476f75b8df8ea2715478c4cc072df149e84d9.png';
import commuterRoadView from 'figma:asset/cdad8c3c6a933373a0fbc9049eeb5a69cadc74cc.png';
import commuterInterior from 'figma:asset/e80434c8c4f61094c1474c6fae6a6cbdf69c1038.png';
import commuterSeatingLayout from 'figma:asset/fee0facc3534c9a819935560db36ba676b9617d4.png';
import commuterPassengerSeats from 'figma:asset/3cd7ac8091166d8384a6e660849bd5198ef131d2.png';

export function ToyotaCommuter({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "12-14 Seater Capacity",
      description: "Spacious passenger van ideal for group transportation with comfortable seating for 12-14 passengers"
    },
    {
      icon: Shield,
      title: "Toyota Reliability",
      description: "World-renowned Toyota quality and safety standards with robust construction and proven durability"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "2.8L diesel engine delivering excellent power and torque for smooth highway and city driving"
    },
    {
      icon: Crown,
      title: "Premium Comfort",
      description: "Well-appointed cabin with comfortable seating, effective climate control, and modern amenities"
    }
  ];

  const benefits = [
    "2.8L Diesel Engine",
    "6-Speed Manual Transmission",
    "12-14 Seater Configuration",
    "Comfortable Individual Seats",
    "Powerful AC System",
    "Spacious High-Roof Cabin",
    "Large Windows with Natural Light",
    "Generous Luggage Capacity",
    "Advanced Suspension System",
    "Wide Sliding Doors",
    "Modern Dashboard Design",
    "Excellent Ground Clearance",
    "Superior Fuel Efficiency",
    "Low Operating Costs",
    "Toyota Build Quality",
    "Professional Appearance",
    "Easy Entry & Exit",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Corporate & Tourist Groups"
  ];

  const similarVehicles = [
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Force Traveller', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Tata Winger', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Toyota HiAce', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Mercedes-Benz V-Class', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'Kia Carnival', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' }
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
            src={commuterVehicle} 
            alt="Toyota Commuter Luxury Passenger Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={commuterRoadView} 
              alt="Toyota Commuter on City Road with Modern Buildings" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={commuterInterior} 
              alt="Toyota Commuter Premium Interior Dashboard and Cabin with Black Seats" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={commuterSeatingLayout} 
              alt="Toyota Commuter Spacious Interior Seating Layout with Multiple Rows" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={commuterPassengerSeats} 
              alt="Toyota Commuter Premium Passenger Seats with Grey and Black Dual-Tone Design" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Title Section */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pt-32 md:pt-40 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3">
            <h1 className="text-gray-900">Toyota Commuter</h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Experience premium group transportation with the Toyota Commuter. Combining legendary Toyota reliability with spacious luxury, this 12-14 seater passenger van is perfect for corporate events, airport transfers, and tourist groups. With its powerful 2.8L diesel engine, comfortable seating, and modern amenities, the Toyota Commuter delivers exceptional comfort and dependability for every journey.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">12-14 Seats</span>
              </div>
              <div className="flex items-center gap-2">
                <Fuel className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">Diesel</span>
              </div>
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">Manual</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-10 text-gray-900">Why Choose Toyota Commuter</h2>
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
            <h2 className="mb-4 text-gray-900">Book Your Toyota Commuter</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready to experience premium group transportation? Fill out the form below and our team will get back to you with the best rates for your Toyota Commuter rental.
            </p>
          </div>
          <VehicleBookingForm 
            vehicleName="Toyota Commuter"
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
          <h2 className="mb-4 text-white">Ready to Book Your Toyota Commuter?</h2>
          <p className="text-white/90 mb-8 text-lg">
            Experience the perfect combination of reliability, comfort, and style with our premium Toyota Commuter rental service.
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