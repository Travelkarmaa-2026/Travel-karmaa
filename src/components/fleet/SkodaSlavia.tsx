import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, Gauge } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';

// Using working hero banner from Hero component
const heroBanner = 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200';
const vehicleImage = 'https://images.unsplash.com/photo-1627496917210-cc37a9779c43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza29kYSUyMHNsYXZpYSUyMHdoaXRlJTIwc2VkYW58ZW58MXx8fHwxNzY2NzQ2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080';
const exteriorImage = 'https://images.unsplash.com/photo-1763705859664-d761a5256863?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzZWRhbiUyMGV4dGVyaW9yfGVufDF8fHx8MTc2Njc0Njk2NXww&ixlib=rb-4.1.0&q=80&w=1080';
const interiorImage = 'https://images.unsplash.com/photo-1599912027667-755b68b4dd3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjY3MTQ5MTV8MA&ixlib=rb-4.1.0&q=80&w=1080';
const rightImage1 = 'https://images.unsplash.com/photo-1687617210575-fb5174cc4af0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBmcm9udCUyMHNlYXRzfGVufDF8fHx8MTc2Njc0Njk2Nnww&ixlib=rb-4.1.0&q=80&w=1080';
const rightImage2 = 'https://images.unsplash.com/photo-1547731269-e4073e054f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc2VkYW4lMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzY2NzQ2OTY3fDA&ixlib=rb-4.1.0&q=80&w=1080';

// Similar vehicle images - using Unsplash fallbacks
const hondaCityImg = 'https://images.unsplash.com/photo-1619976215249-0b68cef5a751?w=400';
const hyundaiVernaImg = 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400';
const marutiCiazImg = 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400';
const volkswagenVirtusImg = 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400';
const toyotaYarisImg = 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400';
const hondaAmazeImg = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400';

export function SkodaSlavia({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Skoda Slavia' },
    { src: exteriorImage, alt: 'Slavia Exterior' },
    { src: interiorImage, alt: 'Slavia Interior' },
    { src: rightImage1, alt: 'Slavia Front Seats' },
    { src: rightImage2, alt: 'Slavia Full Interior' }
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
      title: "Superior Performance",
      description: "Powerful TSI engine with exceptional fuel economy"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "6 airbags, ESC, and ADAS features for maximum protection"
    },
    {
      icon: Settings,
      title: "Premium Technology",
      description: "10-inch touchscreen with connected car features"
    },
    {
      icon: Users,
      title: "Class-Leading Space",
      description: "Best-in-class boot space and rear legroom"
    }
  ];

  const benefits = [
    "Three-Zone Automatic Climate Control",
    "Ventilated Front Seats",
    "Wireless Charging",
    "10-inch Touchscreen Infotainment",
    "Connected Car Technology",
    "Premium Leatherette Upholstery",
    "LED Headlamps with DRLs",
    "Cruise Control",
    "6 Airbags with ESC",
    "Multi-Collision Braking",
    "Professional Chauffeur Service",
    "Comprehensive Insurance Coverage"
  ];

  const similarVehicles = [
    { name: 'Honda City', image: hondaCityImg },
    { name: 'Hyundai Verna', image: hyundaiVernaImg },
    { name: 'Maruti Ciaz', image: marutiCiazImg },
    { name: 'Volkswagen Virtus', image: volkswagenVirtusImg },
    { name: 'Toyota Yaris', image: toyotaYarisImg },
    { name: 'Honda Amaze', image: hondaAmazeImg }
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
            alt="Skoda Slavia" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
            onClick={() => openGallery(0)}
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (centered in left space) */}
        <div className="absolute left-[15%] md:left-[25%] lg:left-[30%] bottom-0 translate-y-[20%] -translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(1)}>
            <ImageWithFallback 
              src={exteriorImage} 
              alt="Slavia Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(2)}>
            <ImageWithFallback 
              src={interiorImage} 
              alt="Slavia Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Floating Rectangle Shapes - Right Side (centered in right space) */}
        <div className="absolute right-[15%] md:right-[25%] lg:right-[30%] bottom-0 translate-y-[20%] translate-x-full flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(3)}>
            <ImageWithFallback 
              src={rightImage1} 
              alt="Slavia Front Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer" onClick={() => openGallery(4)}>
            <ImageWithFallback 
              src={rightImage2} 
              alt="Slavia Full Interior" 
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
            Skoda Slavia
          </h1>
          <p className="text-lg text-gray-600">
            European elegance meets Indian excellence with cutting-edge technology and superior comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Skoda Slavia</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Skoda Slavia brings European design, engineering excellence, and superior build quality to the Indian 
                sedan segment. With its sophisticated styling, powerful TSI engines, and class-leading interior space, 
                the Slavia offers a premium driving experience that stands out in its category. The car features advanced 
                safety technology including 6 airbags, ESC, and ADAS features for comprehensive protection.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our meticulously maintained Slavia fleet delivers premium comfort with ventilated seats, three-zone climate 
                control, and connected car technology. Perfect for corporate travel, executive transfers, business meetings, 
                or special occasions, the Slavia combines elegance with practicality. Experience the perfect blend of 
                European sophistication and reliable service with our professional chauffeurs.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose Skoda Slavia?</h2>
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
            <VehicleBookingForm vehicleName="Skoda Slavia" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Why Choose Slavia?</h3>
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
                    <div className="text-sm text-white/80">European Quality</div>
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