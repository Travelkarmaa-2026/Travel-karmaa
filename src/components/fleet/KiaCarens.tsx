import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/b6146978d21a42f584584d290c51e991180bb33a.png';
import exteriorImage from 'figma:asset/2c46db91e52b13fc6b41e6ded0d4cdcd20b8e93e.png';
import interiorImage from 'figma:asset/95b7d52280efe9f96ad6c0aacb3ccb7cb1d5f18e.png';
import rightImage1 from 'figma:asset/25fb21e3889af99cf064ec8de2871ad77fea7e3a.png';
import rightImage2 from 'figma:asset/f0b8df9ebe4264c1e59eb9fc4f9cc47d02f24472.png';

export function KiaCarens({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Kia Carens' },
    { src: exteriorImage, alt: 'Carens Exterior' },
    { src: interiorImage, alt: 'Carens Interior' },
    { src: rightImage1, alt: 'Carens Middle Row' },
    { src: rightImage2, alt: 'Carens Third Row' }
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
      icon: Users,
      title: "Versatile 6/7-Seater",
      description: "Flexible seating with captain seats or bench configuration"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "6 airbags, ESP, VSM, and comprehensive safety suite"
    },
    {
      icon: Settings,
      title: "Premium Features",
      description: "10.25-inch touchscreen, connected car tech, and premium sound"
    },
    {
      icon: TrendingUp,
      title: "Powerful Performance",
      description: "Multiple engine options with smooth automatic transmission"
    }
  ];

  const benefits = [
    "Versatile 6/7-Seater Configuration",
    "Captain Seats Available",
    "Dual-Zone Climate Control",
    "Ventilated Front Seats",
    "10.25-inch HD Touchscreen",
    "Apple CarPlay & Android Auto",
    "Kia Connect Telematics",
    "Premium Bose Sound System",
    "Panoramic Sunroof",
    "LED Projector Headlamps",
    "17-inch Diamond Cut Alloy Wheels",
    "360-Degree Camera",
    "Smart Pure Air Purifier",
    "Professional Chauffeur Service"
  ];

  const similarVehicles = [
    { name: 'Maruti Suzuki XL6', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Maruti Suzuki Ertiga', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Toyota Innova Crysta', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Toyota Rumion', image: 'https://images.unsplash.com/photo-1689182441262-64e78e223584?w=400' },
    { name: 'Maruti Invicto', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Renault Triber', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' }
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
          <ImageWithFallback 
            src={vehicleImage} 
            alt="Kia Carens" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - All on Left Side (4 images in 2 rows) */}
        <div className="absolute left-[5%] md:left-[10%] lg:left-[12%] bottom-0 translate-y-[20%] flex flex-col gap-3 md:gap-4 z-0">
          {/* Top row - 2 images */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
              <ImageWithFallback 
                src={exteriorImage} 
                alt="Carens Exterior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
              <ImageWithFallback 
                src={interiorImage} 
                alt="Carens Interior" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (2 images) */}
        <div className="absolute right-[5%] md:right-[10%] lg:right-[12%] bottom-0 translate-y-[20%] flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Carens Middle Row" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Carens Third Row" 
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
            <span className="text-sm">Mid-Range MUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Kia Carens
          </h1>
          <p className="text-lg text-gray-600">
            Experience versatile luxury with the Kia Carens - a premium 6/7-seater MPV combining style, comfort, and advanced technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Kia Carens</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Kia Carens is a sophisticated recreation vehicle (RV) that redefines family travel with its 
                premium design and versatile seating configurations. Available in both 6-seater and 7-seater variants, 
                the Carens offers the flexibility of captain seats in the second row for a more luxurious experience. 
                Its bold, modern exterior with distinctive LED headlamps and 17-inch diamond-cut alloy wheels makes a 
                strong statement, while the spacious cabin with premium upholstery ensures every journey is comfortable.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our Kia Carens fleet features the latest Kia Connect technology with a 10.25-inch HD touchscreen, 
                premium Bose sound system, and ventilated front seats for enhanced comfort. The panoramic sunroof 
                adds an airy feel to the cabin, while the dual-zone climate control ensures optimal comfort for all 
                passengers. With comprehensive safety features including 6 airbags, ESP, VSM, and a 360-degree camera, 
                the Carens prioritizes passenger safety. Whether you need corporate transportation, airport transfers, 
                or outstation trips, our Carens fleet with professional chauffeurs delivers a premium travel experience 
                with Kia's renowned build quality and modern features.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Kia Carens?</h2>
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

          {/* Right Column - Booking Form */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm vehicleName="Kia Carens" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Premium Features</h3>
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
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">18+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">6/7-Seater</div>
                    <div className="text-sm text-white/80">Flexible Seating</div>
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