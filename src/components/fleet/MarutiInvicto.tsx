import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/9585c5491874984553f763ef5237a354eea3b934.png';
import exteriorImage from 'figma:asset/9e24a3d01bc2e892ac5d7fbda9dd17eb77ebd23d.png';
import interiorImage from 'figma:asset/0ad96c857a2e66f1db91d83becb49eb4f1c6e8be.png';
import rightImage1 from 'figma:asset/bb8a6f93f8e8a8cb45c0a7b0cedb8d3f1ecbe8a0.png';
import rightImage2 from 'figma:asset/d5e0be8b9e7e8c76feca3e49f66c8e5ccb8e43f0.png';

export function MarutiInvicto({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Maruti Invicto' },
    { src: exteriorImage, alt: 'Invicto Exterior' },
    { src: interiorImage, alt: 'Invicto Interior' },
    { src: rightImage1, alt: 'Invicto Captain Seats' },
    { src: rightImage2, alt: 'Invicto Third Row' }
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
      title: "Eco-Friendly Hybrid",
      description: "Efficient petrol-hybrid system delivering excellent fuel economy"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "7 Airbags, ESP, and comprehensive safety features"
    },
    {
      icon: Settings,
      title: "Executive Comfort",
      description: "Ottoman seats, panoramic sunroof, and ventilated seats"
    },
    {
      icon: Crown,
      title: "Smooth Performance",
      description: "Automatic e-CVT transmission for refined driving"
    }
  ];

  const benefits = [
    "Ottoman Seats (Middle Row)",
    "Panoramic Sunroof",
    "Premium Leather Interior",
    "Premium Sound System",
    "Digital Cockpit",
    "Wireless Phone Charger",
    "Ambient Lighting",
    "Powered Tailgate",
    "Ventilated Front Seats",
    "Rear Sunshades",
    "Professional Chauffeurs",
    "Comprehensive Insurance"
  ];

  const similarVehicles = [
    { name: 'Toyota Innova Hycross', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'Toyota Innova Crysta', image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?w=400' },
    { name: 'Mercedes V-Class', image: 'https://images.unsplash.com/photo-1565340380388-6ecb7426fc63?w=400' },
    { name: 'Force Urbania', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Force Tempo Traveller', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Toyota HiAce', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' }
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
        
        {/* Vehicle Image Overlay - Half inside, half outside */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={vehicleImage} 
            alt="Maruti Suzuki Invicto" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Invicto Side View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="Invicto Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Invicto Captain Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Invicto Interior View" 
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
            <span className="text-sm">Premium MUV/MPV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Maruti Suzuki Invicto
          </h1>
          <p className="text-lg text-gray-600">
            Experience premium hospitality with hybrid efficiency, luxurious comfort, and advanced features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Maruti Suzuki Invicto</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Maruti Suzuki Invicto represents a new era of premium mobility from India's most trusted 
                automotive brand. This sophisticated MPV combines hybrid efficiency, executive-level comfort, and 
                contemporary styling to deliver an exceptional travel experience. With its spacious 7-8 seater 
                configuration, ottoman seats in the middle row, and panoramic sunroof, the Invicto caters to both 
                business executives and families seeking premium transportation.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our Invicto fleet features cutting-edge amenities including a premium sound system, digital cockpit 
                display, wireless phone charging, ambient lighting throughout the cabin, powered tailgate, ventilated 
                front seats, and rear sunshades for enhanced privacy. The automatic e-CVT transmission ensures smooth 
                performance while the hybrid powertrain delivers impressive fuel economy. Whether for corporate travel, 
                airport transfers, wedding ceremonies, or family vacations, the Maruti Suzuki Invicto provides an 
                elegant and comfortable journey with our professional chauffeur service.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Invicto?</h2>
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
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Executive Features & Amenities</h2>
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

          {/* Right Column - Booking Form */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm vehicleName="Maruti Suzuki Invicto" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Premium Excellence</h3>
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
                    <Fuel className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">23+ km/l</div>
                    <div className="text-sm text-white/80">Hybrid Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Executive</div>
                    <div className="text-sm text-white/80">Class MPV</div>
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