import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import hiaceVehicle from 'figma:asset/b587a9281fb503043bb466b423d4a28cc00120db.png';
import hiaceInterior from 'figma:asset/c8bfe78f969e8dc4e6daeb8568476a9864886514.png';
import hiaceOutdoor from 'figma:asset/c31620d5732117a7498212a32fac8b5c02d6bbf0.png';
import hiaceSeating from 'figma:asset/f9a0ea632fc375501e74457a6237fac2fa13e1fc.png';
import hiaceLuxuryInterior from 'figma:asset/396bd3bb377bc7e28aa1fffc22b3998af8303522.png';

export function ToyotaHiAce({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const features = [
    {
      icon: Users,
      title: "10-14 Seater Capacity",
      description: "Premium passenger van ideal for VIP groups, corporate delegations, and luxury tours with spacious seating"
    },
    {
      icon: Shield,
      title: "Toyota Legendary Quality",
      description: "World-renowned Toyota reliability and safety standards with proven durability and performance"
    },
    {
      icon: Gauge,
      title: "Efficient Performance",
      description: "Powerful diesel engine delivering smooth performance with excellent fuel economy for long journeys"
    },
    {
      icon: Crown,
      title: "Luxury Comfort",
      description: "Premium leather seats, dual AC system, and modern amenities for ultimate passenger comfort"
    }
  ];

  const benefits = [
    "Powerful Diesel Engine",
    "Manual/Automatic Transmission",
    "10-14 Seater Configuration",
    "Premium Leather Seats",
    "Dual AC System",
    "Luxury Interior Trim",
    "Advanced Audio System",
    "Reclining Seats with Extra Legroom",
    "Privacy Glass Windows",
    "LED Interior Lighting",
    "USB Charging Ports",
    "Spacious Luggage Area",
    "ABS & Airbags",
    "Vehicle Stability Control",
    "Superior Suspension System",
    "Wide Sliding Doors",
    "Easy Entry & Exit",
    "VIP Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance",
    "Perfect for Corporate & VIP Groups"
  ];

  const similarVehicles = [
    { name: 'Toyota Commuter', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { name: 'Mercedes-Benz Sprinter', image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400' },
    { name: 'Volkswagen Crafter', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1562519819-016a942f7a15?w=400' },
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
            src={hiaceVehicle} 
            alt="Toyota HiAce Premium Luxury Van" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={hiaceInterior} 
              alt="Toyota HiAce Premium Interior Dashboard with Touchscreen Navigation and Modern Controls" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={hiaceOutdoor} 
              alt="Toyota HiAce White Van Outdoor Showroom View with Premium Styling" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={hiaceSeating} 
              alt="Toyota HiAce Premium Grey Leather Interior Seating with Spacious Configuration" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={hiaceLuxuryInterior} 
              alt="Toyota HiAce Ultra-Luxury Beige Captain Seats Interior with LED Ambient Lighting" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Title Section */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pt-32 md:pt-40 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3">
            <h1 className="text-gray-900">Toyota HiAce</h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Experience premium group travel with the Toyota HiAce luxury van. Perfect for VIP groups, corporate delegations, luxury tours, and airport transfers with superior comfort and style. Combining legendary Toyota reliability with luxurious amenities, this 10-14 seater van delivers exceptional performance and comfort for every journey.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#16A5A5]" />
                <span className="text-gray-700">10-14 Seats</span>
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
          <h2 className="text-center mb-10 text-gray-900">Why Choose Toyota HiAce</h2>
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
            <h2 className="mb-4 text-gray-900">Book Your Toyota HiAce</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready to experience premium luxury van travel? Fill out the form below and our team will get back to you with the best rates for your Toyota HiAce rental.
            </p>
          </div>
          <VehicleBookingForm 
            vehicleName="Toyota HiAce"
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
          <h2 className="mb-4 text-white">Ready to Book Your Toyota HiAce?</h2>
          <p className="text-white/90 mb-8 text-lg">
            Experience legendary Toyota quality with our premium HiAce luxury van rental service.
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