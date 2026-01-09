import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import exteriorImage from 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import interiorImage from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import rightImage1 from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage2 from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';

export function ToyotaCamry({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Toyota Camry' },
    { src: exteriorImage, alt: 'Camry Exterior' },
    { src: interiorImage, alt: 'Camry Interior' },
    { src: rightImage1, alt: 'Camry Dashboard' },
    { src: rightImage2, alt: 'Camry Rear Seats' }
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
      title: "Advanced Safety",
      description: "9 airbags, Toyota Safety Sense for maximum protection"
    },
    {
      icon: Settings,
      title: "Hybrid Technology",
      description: "Powerful hybrid powertrain with exceptional efficiency"
    },
    {
      icon: Fuel,
      title: "Luxury Comfort",
      description: "Premium leather seats with executive amenities"
    },
    {
      icon: Users,
      title: "Refined Experience",
      description: "World-class build quality and sophisticated design"
    }
  ];

  const benefits = [
    "Dual-Zone Climate Control",
    "Premium Leather Seats",
    "Electric Sunroof",
    "Wireless Charging",
    "JBL Premium Audio",
    "Heads-Up Display",
    "Adaptive Cruise Control",
    "Lane Keeping Assist",
    "360° Camera",
    "Power Adjustable Seats",
    "Executive Chauffeurs",
    "Premium Insurance"
  ];

  const similarVehicles = [
    { name: 'Mercedes E-Class', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400' },
    { name: 'BMW 5 Series', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400' },
    { name: 'Audi A6', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Mercedes C-Class', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400' },
    { name: 'BMW 3 Series', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Audi A4', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400' }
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
            alt="Toyota Camry" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-white/90 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={exteriorImage} 
              alt="Toyota Camry Exterior" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-gray-100/95 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={interiorImage} 
              alt="Toyota Camry Interior" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-gray-100/95 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={rightImage1} 
              alt="Toyota Camry Dashboard" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-white/90 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={rightImage2} 
              alt="Toyota Camry Rear Seats" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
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
            <span className="text-sm">Luxury Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Toyota Camry
          </h1>
          <p className="text-lg text-gray-600">
            Executive luxury sedan with hybrid technology, premium comfort, and world-class elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Toyota Camry</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Toyota Camry is a flagship executive sedan that represents the pinnacle of luxury, technology, and 
                refinement. With its powerful hybrid powertrain, premium leather interiors, advanced safety features 
                including 9 airbags and Toyota Safety Sense, and world-class build quality, the Camry is the preferred 
                choice for executives and VIPs who demand the absolute best in comfort and sophistication.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our premium Camry fleet features the latest models with dual-zone climate control, JBL premium audio, 
                heads-up display, and comprehensive safety systems. Whether you need executive airport transfers, corporate 
                events, VIP transportation, or luxury outstation travel, the Toyota Camry delivers unmatched refinement 
                with our professional chauffeur service.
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
            <VehicleBookingForm vehicleName="Toyota Camry" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Camry?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 4.9/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">23+ km/l</div>
                    <div className="text-sm text-white/80">Hybrid Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Crown className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Flagship</div>
                    <div className="text-sm text-white/80">Executive Luxury</div>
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