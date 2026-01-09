import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/87e14b21d1ae025cc80f1abb8b7b9ddf1ce3ceff.png';
import exteriorImage from 'figma:asset/7af17c69e4bc0ef95207411e30c67e2b1f3a8e5f.png';
import interiorImage from 'figma:asset/6e69a22a62aa56dd07d3ade2afb38d4f9d2fce48.png';
import rightImage1 from 'figma:asset/68c8c1ee9b08b5b5e86a0be7f1d3a0f16f61d3b7.png';
import rightImage2 from 'figma:asset/aad05eb1e81d41e62b4ab481a0c85ef4e4b15c7f.png';

export function ToyotaYaris({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Toyota Yaris' },
    { src: exteriorImage, alt: 'Yaris Exterior' },
    { src: interiorImage, alt: 'Yaris Interior' },
    { src: rightImage1, alt: 'Yaris Front Seats' },
    { src: rightImage2, alt: 'Yaris Full Interior' }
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
      icon: Shield,
      title: "Toyota Safety Sense",
      description: "7 airbags, ABS, VSC for comprehensive protection"
    },
    {
      icon: Settings,
      title: "Premium Interiors",
      description: "Dual-tone dashboard with refined cabin quality"
    },
    {
      icon: Fuel,
      title: "Efficient Performance",
      description: "Smooth CVT transmission with excellent mileage"
    },
    {
      icon: Users,
      title: "Comfortable Ride",
      description: "Spacious cabin with superior ride quality"
    }
  ];

  const benefits = [
    "Automatic Climate Control",
    "CVT Automatic Transmission",
    "Power Steering & Windows",
    "7-inch Touchscreen Display",
    "Apple CarPlay & Android Auto",
    "Premium Fabric Upholstery",
    "LED Headlamps with DRLs",
    "Rear Parking Camera",
    "7 Airbags with VSC",
    "Cruise Control",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage"
  ];

  const similarVehicles = [
    { name: 'Honda City', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400' },
    { name: 'Maruti Ciaz', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Hyundai Verna', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400' },
    { name: 'Toyota Corolla Altis', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400' },
    { name: 'Skoda Rapid', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400' },
    { name: 'Volkswagen Vento', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' }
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
            alt="Toyota Yaris" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Yaris Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="Yaris Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Yaris Front Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Yaris Full Interior" 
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
            <span className="text-sm">Premium Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Toyota Yaris
          </h1>
          <p className="text-lg text-gray-600">
            Premium sedan with Toyota's legendary reliability, advanced safety, and refined comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Toyota Yaris</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Toyota Yaris is a premium mid-size sedan that exemplifies Toyota's commitment to quality, safety, and 
                refinement. With advanced safety features including 7 airbags and Toyota Safety Sense, premium interiors, 
                and smooth CVT automatic transmission, the Yaris offers exceptional value for discerning travelers who 
                prioritize comfort, safety, and reliability.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our well-maintained Yaris fleet features automatic climate control, advanced infotainment, and comprehensive 
                safety systems. Whether you need comfortable airport transfers, corporate travel, family outings, or 
                long-distance journeys, the Toyota Yaris delivers refined performance with our professional chauffeur service.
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
            <VehicleBookingForm vehicleName="Toyota Yaris" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Yaris?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 4.8/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Gauge className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">17+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Safest</div>
                    <div className="text-sm text-white/80">In Segment</div>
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

      {/* Vehicle Image Gallery */}
      <VehicleImageGallery
        open={galleryOpen}
        onClose={closeGallery}
        images={galleryImages}
        currentImageIndex={currentImageIndex}
        onPrev={prevImage}
        onNext={nextImage}
        setCurrentImageIndex={setCurrentImageIndex}
      />
    </div>
  );
}