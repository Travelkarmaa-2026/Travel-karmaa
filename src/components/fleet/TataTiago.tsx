import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/66c10e84844c10ffa4f130290674878ee84e42f3.png';
import exteriorImage from 'figma:asset/1b34a99b68195ceb63ebacd49c28f0e3f48bcef4.png';
import interiorImage from 'figma:asset/5f95f2c97f21119aa23fd7c1bba6bea4b2a4e1dc.png';
import rightImage1 from 'figma:asset/ea68d28efea6db14bcad1b99fd1dba6d1c31f7bd.png';
import rightImage2 from 'figma:asset/fa37e56b4f50c53c7a055ce8ad5f7cc28b36f21c.png';

export function TataTiago({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Tata Tiago' },
    { src: exteriorImage, alt: 'Tiago Exterior' },
    { src: interiorImage, alt: 'Tiago Interior' },
    { src: rightImage1, alt: 'Tiago Front Seats' },
    { src: rightImage2, alt: 'Tiago Full Interior' }
  ];

  const {
    galleryOpen,
    currentImageIndex,
    openGallery,
    closeGallery,
    nextImage,
    prevImage,
    setCurrentImageIndex
  } = useVehicleGallery(galleryImages);

  const features = [
    {
      icon: Fuel,
      title: "Excellent Mileage",
      description: "Outstanding fuel efficiency with 23+ km/l for economical travel"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Dual airbags, ABS with EBD for secure journeys"
    },
    {
      icon: Settings,
      title: "Modern Features",
      description: "Touchscreen display with Bluetooth connectivity"
    },
    {
      icon: Users,
      title: "Compact & Comfortable",
      description: "Perfect city car with comfortable 5-seater capacity"
    }
  ];

  const benefits = [
    "Air Conditioning System",
    "Power Steering",
    "Power Windows (Front)",
    "Central Locking",
    "Touchscreen Infotainment",
    "Bluetooth Connectivity",
    "Compact & Nimble Design",
    "City Friendly Dimensions",
    "Exceptional Fuel Efficiency",
    "Low Running & Maintenance Cost",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage"
  ];

  const similarVehicles = [
    { name: 'Maruti Dzire', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Hyundai Aura', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400' },
    { name: 'Honda Amaze', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400' },
    { name: 'Hyundai Accent', image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400' },
    { name: 'Ford Aspire', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400' },
    { name: 'Volkswagen Ameo', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        {/* Vehicle Image Overlay */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={vehicleImage} 
            alt="Tata Tiago" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={openGallery}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div 
            className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => { setCurrentImageIndex(1); openGallery(); }}
          >
            <img 
              src={exteriorImage} 
              alt="Tiago Exterior View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div 
            className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => { setCurrentImageIndex(2); openGallery(); }}
          >
            <img 
              src={interiorImage} 
              alt="Tiago Interior Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div 
            className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => { setCurrentImageIndex(3); openGallery(); }}
          >
            <img 
              src={rightImage1} 
              alt="Tiago Front Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div 
            className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => { setCurrentImageIndex(4); openGallery(); }}
          >
            <img 
              src={rightImage2} 
              alt="Tiago Full Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        {/* Vehicle Title Section */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full mb-4">
            <Settings className="w-5 h-5" />
            <span className="text-sm">Standard Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Tata Tiago
          </h1>
          <p className="text-lg text-gray-600">
            Compact and economical hatchback with excellent fuel efficiency and modern features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Tata Tiago</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Tata Tiago is a stylish and economical hatchback that offers exceptional value for budget-conscious 
                travelers. With its compact dimensions perfect for city driving, outstanding fuel efficiency of 23+ km/l, 
                and modern features including touchscreen infotainment, the Tiago is ideal for daily commutes, airport 
                transfers, and local city travel at very competitive rates.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our well-maintained Tiago fleet features air conditioning, power steering, and modern connectivity options. 
                Whether you need affordable airport pickups, daily office commutes, or economical local travel, the Tata 
                Tiago delivers reliable performance with our professional chauffeur service at the best rates in its segment.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-gray-50 to-gray-50 rounded-lg hover:shadow-md transition-shadow border border-gray-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg mb-1 text-gray-800">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Benefits Section */}
            <Card className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Key Features & Amenities</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form & Why Choose */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm vehicleName="Tata Tiago" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Tiago?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 4.5/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">23+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Most Economical</div>
                    <div className="text-sm text-white/80">Best Value</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Similar Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Similar Vehicles</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {similarVehicles.map((vehicle, index) => (
              <div key={index} className="relative h-32 rounded-lg overflow-hidden group cursor-pointer">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url('${vehicle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-sm">{vehicle.name}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Vehicle Image Gallery Modal */}
      <VehicleImageGallery 
        images={galleryImages}
        isOpen={galleryOpen}
        currentIndex={currentImageIndex}
        onClose={closeGallery}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
}