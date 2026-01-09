import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/2b94c4d9c01e74af5e48f50ebc24cd5e7ecc6ce8.png';
import exteriorImage from 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import interiorImage from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import rightImage1 from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage2 from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';

export function MercedesBenzGLC({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Mercedes-Benz GLC' },
    { src: exteriorImage, alt: 'GLC Exterior' },
    { src: interiorImage, alt: 'GLC Interior' },
    { src: rightImage1, alt: 'GLC Dashboard' },
    { src: rightImage2, alt: 'GLC Cargo Space' }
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
      icon: Crown,
      title: "German Luxury",
      description: "2.0L turbocharged engine with Mercedes-Benz legendary engineering and premium craftsmanship"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "7 airbags, Active Brake Assist, Attention Assist, and comprehensive Mercedes safety systems"
    },
    {
      icon: Users,
      title: "Premium 5-Seater",
      description: "Luxurious 5-seater configuration with Nappa leather upholstery and exceptional comfort"
    },
    {
      icon: Award,
      title: "Cutting-Edge Tech",
      description: "MBUX infotainment, 12.3-inch digital display, Burmester sound system, and advanced connectivity"
    }
  ];

  const benefits = [
    "2.0L Turbocharged Petrol Engine",
    "9G-TRONIC Automatic Transmission",
    "4MATIC All-Wheel Drive System",
    "MBUX Infotainment with AI",
    "12.3-inch Digital Instrument Cluster",
    "Premium Nappa Leather Upholstery",
    "Panoramic Sunroof",
    "Burmester Surround Sound System",
    "7 Airbags with Active Safety",
    "LED High Performance Headlamps",
    "Dual-Zone Climate Control",
    "Electric Tailgate with Kick Sensor",
    "64-Color Ambient Lighting",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance"
  ];

  const similarVehicles = [
    { name: 'BMW X3', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400' },
    { name: 'Audi Q5', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Volvo XC60', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' },
    { name: 'Toyota Fortuner', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'MG Gloster', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Skoda Kodiaq', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400' }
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
            alt="Mercedes-Benz GLC" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => openGallery(0)}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(1)}>
            <ImageWithFallback 
              src={exteriorImage} 
              alt="GLC Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(2)}>
            <ImageWithFallback 
              src={interiorImage} 
              alt="GLC Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(3)}>
            <ImageWithFallback 
              src={rightImage1} 
              alt="GLC Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(4)}>
            <ImageWithFallback 
              src={rightImage2} 
              alt="GLC Cargo Space" 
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
            <Crown className="w-5 h-5" />
            <span className="text-sm">Luxury SUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Mercedes-Benz GLC
          </h1>
          <p className="text-lg text-gray-600">
            Premium German luxury SUV combining Mercedes-Benz's legendary engineering excellence, advanced MBUX technology, and sophisticated comfort with iconic three-pointed star prestige.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Mercedes-Benz GLC</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Mercedes-Benz GLC represents the epitome of German luxury SUV engineering, combining Stuttgart's 
                legendary craftsmanship with cutting-edge technology. Powered by a refined 2.0L turbocharged petrol 
                engine paired with the smooth 9G-TRONIC automatic transmission, the GLC delivers exceptional performance 
                with supreme refinement. The premium 5-seater cabin showcases Mercedes-Benz's meticulous attention to 
                detail with Nappa leather upholstery, real wood trim, and 64-color ambient lighting that creates an 
                atmosphere of unparalleled luxury.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our Mercedes-Benz GLC fleet features the revolutionary MBUX (Mercedes-Benz User Experience) infotainment 
                system with artificial intelligence, "Hey Mercedes" voice control, and a stunning 12.3-inch digital 
                instrument cluster. The 4MATIC all-wheel drive system ensures superior handling in all conditions, while 
                the AIR BODY CONTROL suspension delivers both comfort and dynamic performance. Premium features include 
                the Burmester surround sound system, panoramic sunroof, electric tailgate with kick sensor, and 
                comprehensive safety systems including 7 airbags, Active Brake Assist, and Attention Assist. Perfect for 
                executive travel, corporate events, VIP transfers, and luxury experiences where the iconic Mercedes-Benz 
                three-pointed star makes a statement. Our professional chauffeurs are trained in Mercedes-Benz driving 
                dynamics and white-glove service standards.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Mercedes-Benz GLC?</h2>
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

          {/* Right Column - Booking Form & Similar Vehicles */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm vehicleName="Mercedes-Benz GLC" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose GLC?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 5.0/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Crown className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">4MATIC</div>
                    <div className="text-sm text-white/80">All-Wheel Drive</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">MBUX AI</div>
                    <div className="text-sm text-white/80">German Luxury</div>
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
      {galleryOpen && (
        <VehicleImageGallery
          images={galleryImages}
          currentImageIndex={currentImageIndex}
          openGallery={openGallery}
          closeGallery={closeGallery}
          nextImage={nextImage}
          prevImage={prevImage}
          setCurrentImageIndex={setCurrentImageIndex}
        />
      )}
    </div>
  );
}