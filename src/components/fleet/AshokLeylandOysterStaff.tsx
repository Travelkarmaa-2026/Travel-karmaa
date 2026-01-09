import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Briefcase } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import centerImage from 'figma:asset/9be0b0a101d53db22eb0b7890b9040a878ca281c.png';
import leftImage1 from 'figma:asset/ebdf1a64e86cb52ca98e57be663ed0e8bef1cd5e.png';
import leftImage2 from 'figma:asset/de8ed524e53240b13117365ba18caba689456f1a.png';
import rightImage1 from 'figma:asset/a969b51d39e8621c165cdf5642f2de3d2215653c.png';
import rightImage2 from 'figma:asset/8cb743076339878234a692f08f41ef2568393df7.png';

export function AshokLeylandOysterStaff({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "Efficient 22-30 Seater",
      description: "Practical staff shuttle bus with comfortable seating for 22-30 passengers, optimized for daily employee transportation"
    },
    {
      icon: Shield,
      title: "Ashok Leyland Safety & Reliability",
      description: "Comprehensive safety with ABS, EBD, reinforced structure, proven reliability, and passenger protection systems"
    },
    {
      icon: Gauge,
      title: "Economical Performance",
      description: "BS6 compliant Ashok Leyland diesel engine delivering reliable power, proven reliability, and excellent fuel economy"
    },
    {
      icon: Briefcase,
      title: "Staff-Oriented Comfort",
      description: "Comfortable cabin with standard seating, climate control, and practical amenities designed for daily employee commutes"
    }
  ];

  const benefits = [
    "BS6 Compliant Ashok Leyland Diesel Engine",
    "Manual Transmission",
    "22-30 Seater Staff Configuration",
    "Comfortable Standard Seating",
    "Durable Upholstery & Materials",
    "Climate Control System",
    "Spacious Cabin with Standing Height",
    "Large Windows for Natural Light",
    "Adequate Luggage & Bag Storage",
    "Reliable Suspension System",
    "Wide Entry Doors for Easy Boarding",
    "Simple Digital Dashboard",
    "GPS Tracking for Fleet Management",
    "ABS with EBD Safety System",
    "Emergency Exits & Fire Safety",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Ideal for Employee Transportation",
    "Perfect for Corporate Shuttles",
    "Suitable for Factory & Office Commutes",
    "Great for Shift Transportation",
    "Excellent for Campus Shuttles",
    "Legendary Ashok Leyland Reliability",
    "Low Maintenance Costs",
    "Excellent Fuel Efficiency",
    "Superior Build Quality",
    "Strong After-Sales Service Network",
    "Easy Spare Parts Availability",
    "Cost-Effective Operation",
    "High Uptime & Availability",
    "Proven Track Record in India",
    "Robust Chassis & Body",
    "Easy Driver Training",
    "Simple Service & Maintenance",
    "Competitive Operating Costs",
    "Wide Service Network Across India"
  ];

  const similarVehicles = [
    { name: 'Tata Star Bus Staff', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Eicher Skyline Staff', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'SML Isuzu Staff Coach', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Ashok Leyland Lynx', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
    { name: 'Force Traveller', image: 'https://images.unsplash.com/photo-1677092179950-f6b7b2917b89?w=400' },
    { name: 'Tata Winger', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' }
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
            alt="Ashok Leyland Oyster Staff Bus" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage1} 
              alt="Ashok Leyland Oyster Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={leftImage2} 
              alt="Ashok Leyland Oyster Driver Cabin Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Ashok Leyland Oyster Interior Blue Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Ashok Leyland Oyster Interior Grey Seats" 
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
                <h1 className="text-3xl md:text-4xl text-gray-900">Ashok Leyland Oyster Staff Bus</h1>
                <span className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-3 py-1 rounded-full text-sm">Staff Shuttle Coach</span>
              </div>
              <p className="text-gray-600">Reliable & Economical Employee Transportation Solution</p>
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
              <div className="text-2xl text-gray-900">22-30</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">15-20</div>
              <div className="text-sm text-gray-600">Bags</div>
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
              <h2 className="text-2xl text-gray-900 mb-4">About Ashok Leyland Oyster Staff Bus</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Ashok Leyland Oyster Staff Bus represents the ideal employee transportation solution, combining Ashok Leyland's legendary reliability with practical design and economical operation for daily workforce commutes. With comfortable seating for 22-30 passengers, the Ashok Leyland Oyster Staff Bus is specifically configured for employee transportation needs across corporate offices, manufacturing facilities, IT parks, industrial estates, educational campuses, and commercial establishments where reliable, cost-effective, and comfortable staff transportation is essential. Built on Ashok Leyland's proven commercial vehicle platform with over seven decades of manufacturing excellence and deep understanding of Indian transportation requirements, the Oyster Staff Bus combines robust build quality, practical staff-oriented features, economical operation, and legendary Ashok Leyland reliability to deliver consistent daily performance that keeps businesses running smoothly by ensuring employees reach work on time, every time.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a reliable BS6 compliant Ashok Leyland diesel engine paired with a manual transmission, the Ashok Leyland Oyster Staff Bus delivers dependable performance and excellent fuel economy optimized for repetitive daily routes and frequent stop-start urban operations. The spacious cabin features comfortable standard seating with durable upholstery and materials designed to withstand daily use, large windows for natural light and ventilation, and a climate control system that keeps passengers comfortable during commutes. The simple digital dashboard provides the driver with essential vehicle information for safe operation, while the practical interior includes adequate luggage and bag storage for employee belongings, wide entry doors for easy and efficient boarding, and standing height for passenger convenience, creating a practical and comfortable daily commute environment that demonstrates Ashok Leyland's understanding of employee transportation requirements.
                </p>
                <p className="text-gray-700">
                  The Ashok Leyland Oyster Staff Bus features robust build quality with comprehensive safety systems including ABS with EBD, reinforced structure meeting safety standards, strategically placed emergency exits with fire safety, and reliable suspension system for passenger comfort. The vehicle's practical design ensures cost-effective operation with low maintenance costs backed by Ashok Leyland's extensive service network across India, easy spare parts availability ensuring minimal downtime, excellent fuel efficiency reducing operating expenses, and high uptime and availability crucial for daily employee transportation schedules. With legendary Ashok Leyland reliability proven across millions of kilometers, superior build quality designed for intensive daily use, strong after-sales service network providing peace of mind, wide service network across India, competitive operating costs maximizing value, easy driver training and operation, simple service and maintenance requirements, GPS tracking for fleet management, comprehensive insurance coverage, 24/7 roadside assistance, and professional chauffeur service, the Ashok Leyland Oyster Staff Bus is the perfect choice for employee transportation, corporate shuttles, factory and office commutes, shift transportation, campus shuttles, and daily workforce mobility where reliability, economy, and proven performance are essential for business continuity and employee satisfaction.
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
                vehicleName="Ashok Leyland Oyster Staff Bus"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}