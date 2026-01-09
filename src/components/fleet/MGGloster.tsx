import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import exteriorImage from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import interiorImage from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage1 from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage2 from 'figma:asset/a8e0d8f8c7b8a0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';

export function MGGloster({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'MG Gloster' },
    { src: exteriorImage, alt: 'Gloster Exterior' },
    { src: interiorImage, alt: 'Gloster Interior' },
    { src: rightImage1, alt: 'Gloster Dashboard' },
    { src: rightImage2, alt: 'Gloster Third Row' }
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
      title: "Powerful Twin-Turbo Engine",
      description: "2.0L twin-turbo diesel engine with 218 PS power and 480 Nm torque for exceptional performance"
    },
    {
      icon: Shield,
      title: "Advanced Safety Suite",
      description: "6 airbags, Level 2 ADAS, 360-degree camera, and comprehensive active safety features"
    },
    {
      icon: Users,
      title: "Luxurious 7-Seater",
      description: "Premium 7-seater configuration with captain seats, ventilation, and massage functions"
    },
    {
      icon: Crown,
      title: "Premium Technology",
      description: "12.3-inch touchscreen, digital instrument cluster, panoramic sunroof, and premium sound system"
    }
  ];

  const benefits = [
    "2.0L Twin-Turbo Diesel Engine - 218 PS",
    "7-Seater Luxury Configuration",
    "4WD with Super Sport Mode",
    "12.3-inch Touchscreen Infotainment",
    "Level 2 ADAS Technology",
    "Ventilated & Massaging Front Seats",
    "Panoramic Sunroof",
    "360-Degree Camera System",
    "6 Airbags with ESP & TCS",
    "LED Headlamps with Auto Function",
    "Dual-Zone Climate Control",
    "Power Tailgate",
    "Premium Leather Upholstery",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance"
  ];

  const similarVehicles = [
    { name: 'Toyota Fortuner', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'Skoda Kodiaq', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Jeep Meridian', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' },
    { name: 'Hyundai Creta', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400' },
    { name: 'Kia Seltos', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Honda Elevate', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400' }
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
            src={glosterVehicle} 
            alt="MG Gloster Snowstorm Edition" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={glosterWhite} 
              alt="MG Gloster White Front View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={glosterInterior} 
              alt="MG Gloster Premium Dashboard with Brown Leather Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={glosterCaptainSeats} 
              alt="MG Gloster Luxury Captain Seats Second Row" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={glosterFullInterior} 
              alt="MG Gloster Full Interior with Panoramic Sunroof" 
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
            <Mountain className="w-5 h-5" />
            <span className="text-sm">Full-Size SUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            MG Gloster
          </h1>
          <p className="text-lg text-gray-600">
            India's most tech-loaded full-size SUV featuring twin-turbo diesel power, Level 2 ADAS, and luxurious 7-seater comfort with advanced 4WD capability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About MG Gloster</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The MG Gloster is India's most technologically advanced full-size SUV, offering an unmatched combination 
                of power, luxury, and cutting-edge safety features. Powered by a sophisticated 2.0-liter twin-turbo diesel 
                engine producing 218 PS and 480 Nm of torque, the Gloster delivers exhilarating performance with refined 
                efficiency. The premium 7-seater cabin features captain seats with ventilation and massage functions, 
                panoramic sunroof, and premium leather upholstery throughout.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our MG Gloster fleet comes equipped with India's first Level 2 ADAS (Advanced Driver Assistance Systems) 
                featuring adaptive cruise control, lane keep assist, and automatic emergency braking. Additional premium 
                features include a massive 12.3-inch touchscreen infotainment system, digital instrument cluster, 360-degree 
                camera, 4WD with Super Sport mode, dual-zone climate control, and a comprehensive 6-airbag safety package 
                with ESP and traction control. Ideal for VIP travel, corporate executives, luxury family trips, and 
                long-distance journeys where advanced technology, safety, and comfort are paramount. Our expert chauffeurs 
                are specially trained to maximize the Gloster's premium features.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose MG Gloster?</h2>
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
            <VehicleBookingForm vehicleName="MG Gloster" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Gloster?</h3>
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
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Level 2</div>
                    <div className="text-sm text-white/80">ADAS Technology</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">7-Seater</div>
                    <div className="text-sm text-white/80">Luxury Comfort</div>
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
    </div>
  );
}