import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import dostVehicle from 'figma:asset/e7fa2ea6bef277c65ae316c9438b7dc58c6d8a4f.png';
import dostRearView from 'figma:asset/42201934229ab24a94ff160739eb57d6a3b7c831.png';
import dostInterior from 'figma:asset/893504cfc71a303d5b760941951de772017c66db.png';
import dostBenchSeating from 'figma:asset/0a630b8799e08cd14bf58abb1dfd8b3a25c0e158.png';
import dostDashboardSeats from 'figma:asset/f47b6019b31f4eb21d854c7de063ef78e4737d6b.png';

export function AshokLeylandDost({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Compact 7-8 Seater",
      description: "Perfect mini passenger van for small groups with comfortable seating for 7-8 passengers"
    },
    {
      icon: Shield,
      title: "Reliable Safety",
      description: "Robust build quality with safety features designed for both city and highway travel"
    },
    {
      icon: Gauge,
      title: "Efficient Performance",
      description: "1.5L diesel engine delivering excellent fuel efficiency and reliable performance"
    },
    {
      icon: Crown,
      title: "Practical Comfort",
      description: "Well-designed cabin with comfortable seating and good ventilation system"
    }
  ];

  const benefits = [
    "1.5L BS6 Diesel Engine",
    "5-Speed Manual Transmission",
    "7-8 Seater Configuration",
    "Comfortable Bench Seating",
    "Efficient AC System",
    "Spacious Cabin Interior",
    "Large Windows for Natural Light",
    "Ample Luggage Space",
    "Robust Suspension System",
    "Easy Access Sliding Doors",
    "Practical Dashboard Layout",
    "Good Ground Clearance",
    "Fuel Efficient Performance",
    "Low Maintenance Costs",
    "Durable Build Quality",
    "Compact Exterior Design",
    "Easy Maneuverability",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Short Distance Travel"
  ];

  const similarVehicles = [
    { name: 'Maruti Eeco', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Mahindra Supro', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Tata Winger', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Force Traveller', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota Hiace', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' }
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
            src={dostVehicle} 
            alt="Ashok Leyland Dost Passenger Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={dostRearView} 
              alt="Ashok Leyland Dost Rear View in Showroom" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={dostInterior} 
              alt="Ashok Leyland Dost Interior Dashboard and Cabin View" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={dostBenchSeating} 
              alt="Ashok Leyland Dost Bench Seating Interior with Ashok Leyland Branding" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={dostDashboardSeats} 
              alt="Ashok Leyland Dost Dashboard and Rear Bench Seats Configuration" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Ashok Leyland Dost Passenger Van</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Compact Mini Van</span>
              </div>
              <p className="text-gray-600">Practical & Efficient for Small Group Travel - 7-8 Seater Mini Van</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(4.5)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">7-8</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">5-6</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Ashok Leyland Dost Passenger Van</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Ashok Leyland Dost Passenger Van is a practical and efficient mini van designed for small group transportation needs. With comfortable seating for 7-8 passengers, this compact vehicle is perfect for airport transfers, family outings, local tours, and short-distance group travel. Its compact size makes it ideal for navigating through busy city streets while still providing adequate comfort for all passengers.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable 1.5L BS6 compliant diesel engine paired with a 5-speed manual transmission, the Dost delivers excellent fuel efficiency and dependable performance. The well-designed cabin features comfortable bench seating with good legroom, large windows for natural light and ventilation, and a practical dashboard layout that makes it easy for the driver to operate. The efficient AC system ensures passenger comfort during warm weather.
                </p>
                <p className="text-gray-700">
                  The Ashok Leyland Dost features a robust build quality that can handle both city and highway conditions with ease. Easy access sliding doors make passenger entry and exit convenient, while ample luggage space accommodates 5-6 bags for your travel needs. The vehicle's good ground clearance and durable suspension system ensure a smooth ride on various road conditions. With low maintenance costs and proven reliability, the Dost is an economical choice for small group transportation, backed by professional chauffeur service and 24/7 roadside assistance.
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
                vehicleName="Ashok Leyland Dost Passenger Van"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}