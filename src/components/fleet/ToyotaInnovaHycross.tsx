import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown, Zap } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/bdf39fca374c528bd370f653bc028b991bfd2746.png';
import exteriorImage from 'figma:asset/f8e0d8c8b7a8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import interiorImage from 'figma:asset/a8e0f8d8c7b8a0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import rightImage1 from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import rightImage2 from 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';

export function ToyotaInnovaHycross({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Toyota Innova Hycross' },
    { src: exteriorImage, alt: 'Innova Hycross Exterior' },
    { src: interiorImage, alt: 'Innova Hycross Interior' },
    { src: rightImage1, alt: 'Innova Hycross Captain Seats' },
    { src: rightImage2, alt: 'Innova Hycross Third Row' }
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
      title: "Hybrid Technology",
      description: "Advanced petrol-hybrid powertrain with exceptional fuel efficiency"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "6 Airbags, Toyota Safety Sense, and stability control systems"
    },
    {
      icon: Settings,
      title: "Premium Features",
      description: "Panoramic sunroof, ottomans, and ventilated seats"
    },
    {
      icon: Zap,
      title: "Smooth Performance",
      description: "CVT automatic transmission with refined driving experience"
    }
  ];

  const benefits = [
    "Ottomans (Middle Row)",
    "Panoramic Sunroof",
    "Premium Leather Upholstery",
    "JBL Premium Audio",
    "Digital Instrument Cluster",
    "Wireless Charging",
    "Ambient Lighting",
    "Ventilated Front Seats",
    "Electric Parking Brake",
    "360° Camera",
    "Professional Chauffeurs",
    "Comprehensive Insurance"
  ];

  const similarVehicles = [
    { name: 'Toyota Innova Crysta', image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?w=400' },
    { name: 'Maruti Invicto', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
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
            alt="Toyota Innova Hycross" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={openGallery}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Innova Hycross Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="Innova Hycross Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Innova Hycross Captain Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Innova Hycross Third Row Seats" 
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
            Toyota Innova Hycross
          </h1>
          <p className="text-lg text-gray-600">
            Experience next-generation luxury with hybrid efficiency, premium comfort, and advanced technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Toyota Innova Hycross</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Toyota Innova Hycross represents the next evolution in premium MPV design, combining cutting-edge 
                hybrid technology with luxurious comfort and sophisticated styling. This modern interpretation of the 
                legendary Innova nameplate features a powerful petrol-hybrid powertrain, panoramic sunroof, ottoman 
                seats in the middle row, and a host of premium features that elevate the family travel experience.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our Innova Hycross fleet showcases the latest in automotive innovation with features including JBL 
                premium audio system, digital instrument cluster, wireless charging, ambient lighting, ventilated 
                front seats, 360° camera, and the advanced CVT automatic transmission. Whether for family vacations, 
                corporate group transfers, VIP airport services, wedding events, or luxury outstation journeys, the 
                Innova Hycross delivers an exceptional blend of efficiency, comfort, and technology with our 
                professional chauffeur service ensuring a memorable travel experience.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Innova Hycross?</h2>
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
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Premium Features & Amenities</h2>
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
            <VehicleBookingForm vehicleName="Toyota Innova Hycross" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Hybrid Excellence</h3>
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
                    <Fuel className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">21+ km/l</div>
                    <div className="text-sm text-white/80">Hybrid Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Next-Gen</div>
                    <div className="text-sm text-white/80">Hybrid MPV</div>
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
        images={galleryImages}
        isOpen={galleryOpen}
        currentIndex={currentImageIndex}
        onClose={closeGallery}
        onNext={nextImage}
        onPrev={prevImage}
        onSelectImage={setCurrentImageIndex}
      />
    </div>
  );
}