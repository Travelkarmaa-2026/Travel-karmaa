import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/c0b6e13a74c6eaf8eb1bc630c595a4167ae3a59c.png';
import exteriorImage from 'figma:asset/3e4af9da1a8919cbd6ffcd567f3c1e48a89be5e0.png';
import interiorImage from 'figma:asset/e08fa4ee23fb62933b7fbad652df0414597e76ae.png';
import rightImage1 from 'figma:asset/6401f71c2d595e1a157aa819fa18549b6cbc28cb.png';
import rightImage2 from 'figma:asset/ba3756f277c89f7c74ee47ff2c534f4f213b015f.png';

export function HondaAmaze({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Honda Amaze' },
    { src: exteriorImage, alt: 'Amaze Exterior' },
    { src: interiorImage, alt: 'Amaze Interior' },
    { src: rightImage1, alt: 'Amaze Front Seats' },
    { src: rightImage2, alt: 'Amaze Full Interior' }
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
      title: "Spacious Interior",
      description: "Best-in-class rear legroom with comfortable seating"
    },
    {
      icon: Shield,
      title: "Honda Reliability",
      description: "Dual airbags, ABS with EBD for safety"
    },
    {
      icon: Settings,
      title: "Premium Features",
      description: "Auto climate control and advanced infotainment"
    },
    {
      icon: Fuel,
      title: "Efficient Engine",
      description: "Excellent fuel economy with smooth performance"
    }
  ];

  const benefits = [
    "Automatic Climate Control",
    "Power Steering & Windows",
    "Keyless Entry",
    "Touchscreen Infotainment",
    "Apple CarPlay & Android Auto",
    "Premium Fabric Upholstery",
    "LED DRLs & Headlamps",
    "Rear Parking Camera",
    "Dual Airbags with ABS",
    "Spacious Boot (420 Liters)",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage"
  ];

  const similarVehicles = [
    { name: 'Maruti Dzire', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Hyundai Aura', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400' },
    { name: 'Tata Tiago', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400' },
    { name: 'Ford Aspire', image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400' },
    { name: 'Hyundai Accent', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Volkswagen Ameo', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400' }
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
            alt="Honda Amaze" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => openGallery(0)}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(1)}>
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Amaze Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(2)}>
            <ImageWithFallback 
              src={interiorImage} 
              alt="Amaze Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(3)}>
            <ImageWithFallback 
              src={rightImage1} 
              alt="Amaze Front Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(4)}>
            <ImageWithFallback 
              src={rightImage2} 
              alt="Amaze Full Interior" 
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
            Honda Amaze
          </h1>
          <p className="text-lg text-gray-600">
            Reliable Honda quality with best-in-class space and advanced features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Honda Amaze</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Honda Amaze is a popular compact sedan that combines Honda's renowned reliability with excellent 
                fuel efficiency and spacious interiors. Known for its best-in-class rear legroom and generous boot space, 
                the Amaze offers exceptional comfort for both city commuting and long-distance travel, making it an ideal 
                choice for families and business travelers seeking value and quality.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our well-maintained Amaze fleet features automatic climate control, advanced infotainment with smartphone 
                connectivity, and comprehensive safety features. Whether you need airport pickups, daily office commutes, 
                weekend getaways, or outstation trips, the Honda Amaze delivers reliable performance with our professional 
                chauffeur service at competitive rates.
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
            <VehicleBookingForm vehicleName="Honda Amaze" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Amaze?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">⭐ 4.6/5</div>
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