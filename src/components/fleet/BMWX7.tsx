import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/00a42b5ad4f8183c2678dbe4ee2db4558ced4b91.png';
import exteriorImage from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';
import interiorImage from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage1 from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage2 from 'figma:asset/a8e0d8f8c7b8a0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';

export function BMWX7({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'BMW X7' },
    { src: exteriorImage, alt: 'X7 Exterior' },
    { src: interiorImage, alt: 'X7 Interior' },
    { src: rightImage1, alt: 'X7 Dashboard' },
    { src: rightImage2, alt: 'X7 Third Row' }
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
      title: "Powerful Performance",
      description: "3.0L inline-6 turbocharged engine delivering 340 HP with BMW's legendary xDrive all-wheel drive technology"
    },
    {
      icon: Shield,
      title: "Ultimate Safety",
      description: "6 airbags, Active Protection, Driving Assistant Professional, and comprehensive BMW safety systems"
    },
    {
      icon: Users,
      title: "Premium 7-Seater",
      description: "Luxurious 7-seater configuration with Vernasca leather upholstery and exceptional space and comfort"
    },
    {
      icon: Settings,
      title: "iDrive 7.0 System",
      description: "12.3-inch digital cluster, 12.3-inch touchscreen, gesture control, and advanced BMW Live Cockpit"
    }
  ];

  const benefits = [
    "3.0L Inline-6 Turbocharged Petrol Engine",
    "340 HP Power, 450 Nm Torque",
    "8-Speed Steptronic Sport Automatic Transmission",
    "xDrive Intelligent All-Wheel Drive",
    "BMW Live Cockpit Professional",
    "12.3-inch Digital Instrument Cluster",
    "12.3-inch Control Display with Touch",
    "Harman Kardon Surround Sound System",
    "Premium Vernasca Leather Upholstery",
    "Heated & Ventilated Front Seats",
    "Panoramic Sky Lounge LED Roof",
    "6 Airbags with Active Protection",
    "Adaptive LED Headlights with Matrix Beam",
    "4-Zone Automatic Climate Control",
    "Adaptive Air Suspension with Damper Control",
    "Electric Tailgate with Automatic Operation",
    "Ambient Lighting with 6 Pre-designed Themes",
    "Wireless Apple CarPlay & Android Auto",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance"
  ];

  const similarVehicles = [
    { name: 'Mercedes-Benz GLS', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400' },
    { name: 'Audi Q7', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Range Rover Vogue', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'BMW X5', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400' },
    { name: 'Lexus LX', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Volvo XC90', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' }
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
        
        {/* Vehicle Image Overlay */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-[80%] md:w-[60%] lg:w-[50%] max-w-[600px] z-10">
          <img 
            src={vehicleImage} 
            alt="BMW X7" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => openGallery(0)}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(1)}>
            <ImageWithFallback 
              src={exteriorImage} 
              alt="X7 Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(2)}>
            <ImageWithFallback 
              src={interiorImage} 
              alt="X7 Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(3)}>
            <ImageWithFallback 
              src={rightImage1} 
              alt="X7 Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(4)}>
            <ImageWithFallback 
              src={rightImage2} 
              alt="X7 Third Row" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Title & Quick Info */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pt-32 md:pt-36 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl text-gray-900">BMW X7</h1>
                <span className="bg-gradient-to-r from-[#1c69d4] to-[#0f4c9e] text-white px-3 py-1 rounded-full text-sm">Ultra-Luxury SAV</span>
              </div>
              <p className="text-gray-600">The Ultimate Sports Activity Vehicle</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-600 ml-2">(5.0)</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Users className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">7</div>
              <div className="text-sm text-gray-600">Passengers</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Luggage className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">3</div>
              <div className="text-sm text-gray-600">Luggage</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Fuel className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">Petrol</div>
              <div className="text-sm text-gray-600">Fuel Type</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Settings className="w-6 h-6 text-gray-600 mb-2" />
              <div className="text-2xl text-gray-900">Auto</div>
              <div className="text-sm text-gray-600">Transmission</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-6 lg:px-24 xl:px-32 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Features */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">Premium Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#1c69d4] to-[#0f4c9e] flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* What's Included */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* About Vehicle */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-4">About BMW X7</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The BMW X7 represents the pinnacle of BMW's Sports Activity Vehicle (SAV) lineup, combining commanding presence with unmatched luxury and performance. As BMW's flagship SUV, the X7 delivers a first-class experience for all seven occupants with its spacious cabin, cutting-edge technology, and superior build quality that defines the BMW brand.
                </p>
                <p className="text-gray-700 mb-4">
                  Powered by a refined 3.0L inline-6 turbocharged petrol engine, the X7 delivers 340 HP and 450 Nm of torque through BMW's smooth 8-speed Steptronic Sport automatic transmission and the intelligent xDrive all-wheel drive system. The adaptive air suspension ensures a supremely comfortable and dynamic ride on any terrain.
                </p>
                <p className="text-gray-700">
                  Inside, the BMW Live Cockpit Professional features dual 12.3-inch displays, gesture control, and seamless smartphone integration. Premium Vernasca leather upholstery, heated and ventilated seats, the panoramic Sky Lounge LED roof, and the Harman Kardon surround sound system create an environment of ultimate luxury and technological sophistication.
                </p>
              </div>
            </Card>

            {/* Similar Vehicles */}
            <Card className="p-6">
              <h2 className="text-2xl text-gray-900 mb-6">Similar Vehicles</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {similarVehicles.map((vehicle, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="aspect-video rounded-lg overflow-hidden mb-2">
                      <ImageWithFallback 
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-sm text-gray-900 text-center">{vehicle.name}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <VehicleBookingForm 
                vehicleName="BMW X7"
                onBookNow={onBookNow}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Image Gallery */}
      <VehicleImageGallery
        open={galleryOpen}
        currentImageIndex={currentImageIndex}
        images={galleryImages}
        onClose={closeGallery}
        onNext={nextImage}
        onPrev={prevImage}
        setCurrentImageIndex={setCurrentImageIndex}
      />
    </div>
  );
}