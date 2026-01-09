import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import wingerVehicle from 'figma:asset/825528eae30a7ea1004ebc911c89d35aeddd2adf.png';
import wingerOutdoor from 'figma:asset/5356c5c4b254c80d84d8ec4fd0e71d6fd22d7bf4.png';
import wingerInterior from 'figma:asset/e2b17a4c9f689309541cff25af07f2100f4a607c.png';
import wingerDoorOpen from 'figma:asset/750320ef701034ad2d0078ced9f4a7f5d384c18a.png';
import wingerSeating from 'figma:asset/9d1de68fdbc950e33bfb38214d6c21c141602b21.png';

export function TataWinger({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Spacious 9-13 Seater",
      description: "Versatile passenger van with comfortable seating configurations from 9 to 13 passengers"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "Equipped with ABS, airbags, and robust safety features for passenger protection"
    },
    {
      icon: Gauge,
      title: "Powerful Performance",
      description: "2.0L diesel engine delivering reliable power and excellent fuel efficiency"
    },
    {
      icon: Crown,
      title: "Premium Comfort",
      description: "Well-appointed interiors with plush seating, AC, and ample legroom"
    }
  ];

  const benefits = [
    "2.0L BS6 Diesel Engine",
    "5-Speed Manual Transmission",
    "9-13 Seater Configurations",
    "Comfortable Push-Back Seats",
    "Efficient Climate Control AC",
    "Spacious Cabin with High Roof",
    "Large Panoramic Windows",
    "Generous Luggage Compartment",
    "Advanced Suspension System",
    "Wide Sliding Passenger Doors",
    "Modern Dashboard with Digital Display",
    "Power Steering for Easy Handling",
    "ABS with EBD Safety Features",
    "Driver & Passenger Airbags",
    "Rear Parking Sensors",
    "Music System with Connectivity",
    "Individual Reading Lights",
    "Roof-Mounted AC Vents",
    "Low Operating Costs",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Group Travel & Tours"
  ];

  const similarVehicles = [
    { name: 'Force Traveller', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota Hiace', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Mercedes Sprinter', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Ashok Leyland Dost', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Mahindra Supro', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' }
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
            src={wingerVehicle} 
            alt="Tata Winger Platinum Luxury Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={wingerOutdoor} 
              alt="Tata Winger Outdoor View with Modern Building Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={wingerInterior} 
              alt="Tata Winger Premium Interior Dashboard and Cabin with Dual-Tone Seats" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={wingerDoorOpen} 
              alt="Tata Winger with Open Sliding Door Showing Comfortable Beige Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={wingerSeating} 
              alt="Tata Winger Spacious Interior with Multiple Rows of Premium Beige Seats" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Tata Winger Platinum / Luxury</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Executive Van</span>
              </div>
              <p className="text-gray-600">Premium Comfort & Reliability for Group Transportation - 9-13 Seater</p>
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
              <div className="text-2xl text-gray-900">9-13</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">8-10</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Tata Winger Platinum / Luxury</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Tata Winger Platinum / Luxury is a premium passenger van designed to deliver exceptional comfort and reliability for group transportation. With flexible seating configurations ranging from 9 to 13 passengers, the Winger is the perfect choice for corporate travel, hotel transfers, airport pickups, family outings, and group tours. Its spacious high-roof cabin ensures a comfortable journey with ample headroom and legroom for all passengers.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a robust 2.0L BS6 compliant diesel engine paired with a smooth 5-speed manual transmission, the Tata Winger delivers reliable performance with excellent fuel efficiency. The well-designed interior features comfortable push-back seats with premium upholstery, efficient climate control AC with roof-mounted vents, large panoramic windows for natural light and scenic views, and a modern dashboard with digital display. The cabin is thoughtfully equipped with individual reading lights, music system with connectivity options, and convenient storage compartments.
                </p>
                <p className="text-gray-700">
                  Safety is paramount in the Tata Winger, featuring advanced ABS with EBD, driver and passenger airbags, rear parking sensors, and a robust body structure designed for maximum passenger protection. The vehicle's wide sliding passenger doors ensure easy entry and exit, while the generous luggage compartment can accommodate 8-10 bags. Power steering makes the Winger easy to maneuver despite its size, and the advanced suspension system ensures a smooth ride on various road conditions. With low operating costs, professional chauffeur service, comprehensive insurance coverage, and 24/7 roadside assistance, the Tata Winger Platinum / Luxury is the ideal choice for premium group transportation needs.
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
                vehicleName="Tata Winger Platinum / Luxury"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}