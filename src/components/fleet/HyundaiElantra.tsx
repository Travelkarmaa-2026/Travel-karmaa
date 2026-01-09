import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/bb78bb4c38c86a82bf4dce8e2de6afd3bb96d0f1.png';
import exteriorImage from 'figma:asset/ba7fca7f3764a1c5ed64ec21784982dbfd382b1a.png';
import interiorImage from 'figma:asset/7b4c6e33e3ddd11654ad5f98963aac68e3fd3d21.png';
import rightImage1 from 'figma:asset/d14f7fd26a4c3d6a5fabe5cd31dc5b10fdff3ccd.png';
import rightImage2 from 'figma:asset/f2bc55fef5b99a43d17eba15d3ef72ad99ade8b4.png';

export function HyundaiElantra({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Hyundai Elantra' },
    { src: exteriorImage, alt: 'Elantra Exterior' },
    { src: interiorImage, alt: 'Elantra Interior' },
    { src: rightImage1, alt: 'Elantra Front Seats' },
    { src: rightImage2, alt: 'Elantra Full Interior' }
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
      description: "6 airbags, SmartSense safety suite for comprehensive protection"
    },
    {
      icon: Settings,
      title: "Smartstream Engine",
      description: "Efficient powertrain with smooth performance and reliability"
    },
    {
      icon: Fuel,
      title: "Premium Comfort",
      description: "Sophisticated interiors with modern amenities"
    },
    {
      icon: Users,
      title: "Modern Design",
      description: "Sleek styling with cutting-edge technology"
    }
  ];

  const benefits = [
    "Dual-Zone Climate Control",
    "Premium Upholstery",
    "Electric Sunroof",
    "Wireless Phone Charging",
    "Bose Premium Sound System",
    "Digital Instrument Cluster",
    "Lane Keeping Assist",
    "Smart Cruise Control",
    "Rear Parking Camera",
    "Power Driver Seat",
    "Professional Chauffeurs",
    "Comprehensive Insurance"
  ];

  const similarVehicles = [
    { name: 'Honda Civic', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400' },
    { name: 'Toyota Corolla', image: 'https://images.unsplash.com/photo-1623869675781-80aa31bfa4c9?w=400' },
    { name: 'Skoda Octavia', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400' },
    { name: 'Volkswagen Jetta', image: 'https://images.unsplash.com/photo-1622353219448-46a009f0d44f?w=400' },
    { name: 'Maruti Ciaz', image: 'https://images.unsplash.com/photo-1552519507-bc4c5f4d3c8e?w=400' },
    { name: 'Honda City', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1661277801555-51388fbbe9fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwaGlnaHdheSUyMG5pZ2h0fGVufDF8fHx8MTc2NTc4NjI0NXww&ixlib=rb-4.1.0&q=80&w=1080')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        {/* Vehicle Image Overlay */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={vehicleImage} 
            alt="Hyundai Elantra" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-white/90 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={exteriorImage} 
              alt="Hyundai Elantra Exterior" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-gray-100/95 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={interiorImage} 
              alt="Hyundai Elantra Interior" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-gray-100/95 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={rightImage1} 
              alt="Hyundai Elantra Front Seats" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] bg-white/90 rounded-lg shadow-2xl border border-white overflow-hidden">
            <img 
              src={rightImage2} 
              alt="Hyundai Elantra Full Interior" 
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
            <span className="text-sm">Premium Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Hyundai Elantra
          </h1>
          <p className="text-lg text-gray-600">
            Premium sedan with advanced technology, modern design, and exceptional comfort for discerning travelers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Hyundai Elantra</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Hyundai Elantra is a premium sedan that combines sophisticated design with cutting-edge technology. 
                Featuring the efficient Smartstream engine, comprehensive SmartSense safety suite with 6 airbags, premium 
                upholstery, and modern amenities like wireless charging and Bose premium sound system, the Elantra delivers 
                exceptional value and comfort for both business and leisure travel.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our well-maintained Elantra fleet offers dual-zone climate control, electric sunroof, digital instrument 
                cluster, and advanced driver assistance systems. Perfect for corporate transfers, airport pickups, city 
                tours, and outstation journeys, the Hyundai Elantra provides a refined travel experience with our 
                professional chauffeur service.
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
            <VehicleBookingForm vehicleName="Hyundai Elantra" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Elantra?</h3>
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
                    <div className="text-2xl">18+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Premium</div>
                    <div className="text-sm text-white/80">Modern Elegance</div>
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