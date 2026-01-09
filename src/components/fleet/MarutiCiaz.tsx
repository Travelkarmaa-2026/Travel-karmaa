import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/981b7618a706d71963d085cef0e166c465fbb052.png';
import exteriorImage from 'figma:asset/c2106f5e8029e2a7e11e39897bdde369fea014f8.png';
import interiorImage from 'figma:asset/011e6a6b0f984e495219a5bb17b7de77aee100f1.png';
import rightImage1 from 'figma:asset/5f7e64416ae140f0af8e5e3f38e311d367f77d0f.png';
import rightImage2 from 'figma:asset/e48a45322ea22f7bd2fe09df7981b11dfcaa3815.png';

export function MarutiCiaz({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Maruti Ciaz' },
    { src: exteriorImage, alt: 'Ciaz Exterior' },
    { src: interiorImage, alt: 'Ciaz Interior' },
    { src: rightImage1, alt: 'Ciaz Front Seats' },
    { src: rightImage2, alt: 'Ciaz Full Interior' }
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
      title: "Spacious Cabin",
      description: "Best-in-class rear legroom and generous interior space"
    },
    {
      icon: Shield,
      title: "Maruti Reliability",
      description: "Dual airbags, ABS with EBD for safety"
    },
    {
      icon: Fuel,
      title: "Exceptional Mileage",
      description: "Class-leading fuel efficiency with SHVS technology"
    },
    {
      icon: Settings,
      title: "Premium Comfort",
      description: "Automatic climate control and refined interiors"
    }
  ];

  const benefits = [
    "Automatic Climate Control",
    "Smart Hybrid (SHVS) Technology",
    "Leather-Wrapped Steering Wheel",
    "Touchscreen Infotainment System",
    "Apple CarPlay & Android Auto",
    "Premium Fabric Upholstery",
    "LED Projector Headlamps",
    "Rear Parking Sensors & Camera",
    "Dual Airbags with ABS",
    "Cruise Control",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage"
  ];

  const similarVehicles = [
    { name: 'Honda City', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400' },
    { name: 'Hyundai Verna', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400' },
    { name: 'Toyota Yaris', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400' },
    { name: 'Skoda Rapid', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400' },
    { name: 'Volkswagen Vento', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Toyota Corolla Altis', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400' }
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
            alt="Maruti Ciaz" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Ciaz Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="Ciaz Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Ciaz Front Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Ciaz Full Interior" 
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
            Maruti Suzuki Ciaz
          </h1>
          <p className="text-lg text-gray-600">
            Elegant executive sedan with spacious interiors and premium comfort features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Maruti Suzuki Ciaz</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Maruti Suzuki Ciaz is a premium mid-size sedan renowned for its spacious cabin, exceptional fuel 
                efficiency, and refined ride quality. With best-in-class rear legroom, smart hybrid technology (SHVS), 
                and elegant design, the Ciaz offers outstanding value for both business and leisure travelers. Its 
                combination of comfort, economy, and Maruti's trusted reliability makes it a popular choice for 
                executive transportation.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our premium Ciaz fleet features automatic climate control, advanced infotainment with smartphone 
                connectivity, and comprehensive safety systems. Whether you need comfortable airport transfers, 
                corporate travel, family outings, or long-distance journeys, the Maruti Ciaz delivers exceptional 
                comfort and economy with our professional chauffeur service.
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
            <VehicleBookingForm vehicleName="Maruti Suzuki Ciaz" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Ciaz?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 4.7/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">21+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Most Spacious</div>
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