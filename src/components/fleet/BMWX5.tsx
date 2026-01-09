import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Crown } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/a9761ba76aced37a4b0c2ad9df320a52c4a43d85.png';
import exteriorImage from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import interiorImage from 'figma:asset/f8f0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import rightImage1 from 'figma:asset/a8e0d8f8c7b8a0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import rightImage2 from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';

export function BMWX5({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'BMW X5' },
    { src: exteriorImage, alt: 'X5 Exterior' },
    { src: interiorImage, alt: 'X5 Interior' },
    { src: rightImage1, alt: 'X5 Dashboard' },
    { src: rightImage2, alt: 'X5 Third Row' }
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
      title: "Ultimate Performance",
      description: "3.0L TwinPower Turbo inline-6 engine delivering 340 HP with BMW's legendary xDrive intelligent AWD"
    },
    {
      icon: Shield,
      title: "Advanced Safety Suite",
      description: "6 airbags, Active Protection, Driving Assistant Professional, and comprehensive BMW safety technology"
    },
    {
      icon: Users,
      title: "Premium 7-Seater",
      description: "Luxurious 7-seater configuration with Vernasca leather upholstery and exceptional comfort"
    },
    {
      icon: Award,
      title: "iDrive 7.0 Technology",
      description: "12.3-inch digital cluster, 12.3-inch touchscreen, Harman Kardon sound, and BMW Live Cockpit Professional"
    }
  ];

  const benefits = [
    "3.0L TwinPower Turbo Inline-6 Engine (340 HP)",
    "8-Speed Steptronic Sport Automatic",
    "xDrive Intelligent All-Wheel Drive",
    "BMW iDrive 7.0 with Touchscreen",
    "12.3-inch Digital Instrument Cluster",
    "12.3-inch Control Display",
    "Premium Vernasca Leather Upholstery",
    "Panoramic Sky Lounge LED Roof",
    "Harman Kardon Surround Sound System",
    "6 Airbags with Active Protection",
    "Adaptive LED Headlights with Matrix",
    "4-Zone Automatic Climate Control",
    "Electric Gesture Tailgate",
    "Ambient Air Package with Ionization",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage",
    "24/7 Roadside Assistance"
  ];

  const similarVehicles = [
    { name: 'Mercedes-Benz GLE', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400' },
    { name: 'Audi Q7', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400' },
    { name: 'Volvo XC90', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400' },
    { name: 'Land Rover Discovery', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400' },
    { name: 'BMW X3', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400' },
    { name: 'Mercedes-Benz GLC', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400' }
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
            alt="BMW X5" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => openGallery(0)}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(1)}>
            <ImageWithFallback 
              src={exteriorImage} 
              alt="X5 Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(2)}>
            <ImageWithFallback 
              src={interiorImage} 
              alt="X5 Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(3)}>
            <ImageWithFallback 
              src={rightImage1} 
              alt="X5 Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(4)}>
            <ImageWithFallback 
              src={rightImage2} 
              alt="X5 Third Row" 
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
            <span className="text-sm">Mid-Range Luxury SUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            BMW X5
          </h1>
          <p className="text-lg text-gray-600">
            Premium German luxury SUV combining BMW's Ultimate Driving Machine philosophy with 3.0L TwinPower Turbo performance, intelligent xDrive AWD, and sophisticated iDrive 7.0 technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About BMW X5</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The BMW X5 represents the pinnacle of the Sports Activity Vehicle (SAV) segment, delivering BMW's 
                legendary "Ultimate Driving Machine" performance in a luxurious 7-seater package. Powered by a 
                refined 3.0L TwinPower Turbo inline-6 engine producing 340 horsepower, paired with the smooth 
                8-speed Steptronic Sport automatic transmission, the X5 delivers exhilarating performance with 
                supreme refinement. The premium 7-seater cabin showcases BMW's meticulous German craftsmanship 
                with Vernasca leather upholstery, real wood trim, and ambient lighting that creates an atmosphere 
                of contemporary luxury and spaciousness.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our BMW X5 fleet features the advanced iDrive 7.0 operating system with BMW Live Cockpit Professional, 
                dual 12.3-inch displays (digital instrument cluster and control display), and intuitive gesture control. 
                The intelligent xDrive all-wheel drive system with Dynamic Performance Control ensures superior handling, 
                traction, and driving dynamics in all conditions. Premium features include the Panoramic Sky Lounge LED 
                roof, Harman Kardon surround sound system, 4-zone automatic climate control, electric gesture tailgate, 
                and comprehensive safety systems including 6 airbags, Active Protection, and Driving Assistant Professional 
                with lane keeping and adaptive cruise control. Perfect for executive travel, family journeys, corporate 
                events, VIP transfers, and luxury experiences where BMW's sporting elegance and refined performance matter. 
                Our professional chauffeurs are trained in BMW's dynamic driving philosophy and premium service standards.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose BMW X5?</h2>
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
            <VehicleBookingForm vehicleName="BMW X5" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose X5?</h3>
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
                    <div className="text-2xl">340 HP</div>
                    <div className="text-sm text-white/80">TwinPower Turbo</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">xDrive</div>
                    <div className="text-sm text-white/80">Intelligent AWD</div>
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