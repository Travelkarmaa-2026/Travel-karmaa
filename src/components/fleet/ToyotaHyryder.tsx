import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp, Zap, Gauge, Leaf } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';

// Using working Unsplash images
const heroBanner = 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920';
const vehicleImage = 'https://images.unsplash.com/photo-1615836442383-6e787668bc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3lvdGElMjBoeWJyaWQlMjBzdXZ8ZW58MXx8fHwxNzY2NzQ5MzAwfDA&ixlib=rb-4.1.0&q=80&w=1080';
const exteriorImage = 'https://images.unsplash.com/photo-1758228674135-ccb8865f1b02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXYlMjBleHRlcmlvciUyMHNpZGV8ZW58MXx8fHwxNzY2NzQ5MzAxfDA&ixlib=rb-4.1.0&q=80&w=1080';
const interiorImage = 'https://images.unsplash.com/photo-1760713170685-b67abc3be5ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdXYlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjY3NDkzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080';
const rightImage1 = 'https://images.unsplash.com/photo-1758411898032-623df9366b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkYXNoYm9hcmQlMjB0b3VjaHNjcmVlbnxlbnwxfHx8fDE3NjY3NDkzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080';
const rightImage2 = 'https://images.unsplash.com/photo-1589725971583-8fa4d89e5e33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXYlMjBjYXJnbyUyMHNwYWNlfGVufDF8fHx8MTc2Njc0OTMwMnww&ixlib=rb-4.1.0&q=80&w=1080';

export function ToyotaHyryder({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Toyota Hyryder' },
    { src: exteriorImage, alt: 'Hyryder Exterior' },
    { src: interiorImage, alt: 'Hyryder Interior' },
    { src: rightImage1, alt: 'Hyryder Dashboard' },
    { src: rightImage2, alt: 'Hyryder Cargo Space' }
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
      icon: Zap,
      title: "Strong Hybrid",
      description: "Self-charging hybrid technology for exceptional fuel efficiency"
    },
    {
      icon: Shield,
      title: "Toyota Safety",
      description: "6 airbags, ABS with EBD, hill hold assist, and Toyota's reliability"
    },
    {
      icon: Fuel,
      title: "High Efficiency",
      description: "28+ km/l fuel economy with hybrid electric powertrain"
    },
    {
      icon: TrendingUp,
      title: "Premium Comfort",
      description: "Spacious cabin with panoramic sunroof and ventilated seats"
    }
  ];

  const benefits = [
    "Self-Charging Hybrid Technology",
    "28+ km/l Fuel Efficiency",
    "9-inch Touchscreen Infotainment",
    "Panoramic Sunroof",
    "Ventilated Front Seats",
    "Wireless Phone Charger",
    "360-Degree Camera",
    "Head-Up Display",
    "6 Airbags with Hill Hold Assist",
    "LED Headlamps with DRLs",
    "Professional Chauffeur Service",
    "Comprehensive Insurance"
  ];

  const similarVehicles = [
    { name: 'Hyundai Creta', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400' },
    { name: 'Kia Seltos', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400' },
    { name: 'Maruti Brezza', image: 'https://images.unsplash.com/photo-1642345810417-eecf7dda339b?w=400' },
    { name: 'MG Astor', image: 'https://images.unsplash.com/photo-1682218983648-21b17c6c1f48?w=400' },
    { name: 'Hyundai Venue', image: 'https://images.unsplash.com/photo-1676442177410-3631be9aca3c?w=400' },
    { name: 'Kia Sonet', image: 'https://images.unsplash.com/photo-1748214547184-d994bfe53322?w=400' }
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
            alt="Toyota Hyryder" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Hyryder Rear View with Premium Design" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="Hyryder Hybrid Dashboard Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage1} 
              alt="Hyryder Spacious Interior with Panoramic Sunroof" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={rightImage2} 
              alt="Hyryder Versatile Boot Space and Rear Seating" 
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
            <Gauge className="w-5 h-5" />
            <span className="text-sm">Mid-Size SUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Toyota Urban Cruiser Hyryder
          </h1>
          <p className="text-lg text-gray-600">
            India's most fuel-efficient SUV with self-charging strong hybrid technology and Toyota's legendary reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Toyota Hyryder</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Toyota Urban Cruiser Hyryder represents a new era of eco-friendly mobility in India's SUV segment. 
                Featuring Toyota's proven strong hybrid technology, the Hyryder offers an exceptional fuel efficiency of 
                over 28 km/l, making it the most economical SUV in its class. The self-charging hybrid system seamlessly 
                switches between electric and petrol power, providing a smooth, refined, and environmentally conscious 
                driving experience without the need for external charging.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our premium Hyryder fleet features a panoramic sunroof, 9-inch touchscreen infotainment with wireless 
                connectivity, ventilated front seats, head-up display, and 360-degree camera. The spacious cabin offers 
                excellent comfort for 5 passengers with premium upholstery and ambient lighting. Perfect for 
                eco-conscious travelers, corporate executives, airport transfers, and long-distance journeys, backed by 
                Toyota's renowned reliability and extensive service network across India.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Hyryder?</h2>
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
            <VehicleBookingForm vehicleName="Toyota Urban Cruiser Hyryder" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Hyryder?</h3>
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
                    <Leaf className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">28+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Hybrid Tech</div>
                    <div className="text-sm text-white/80">Self-Charging</div>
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