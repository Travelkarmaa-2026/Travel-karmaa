import React from 'react';
import { Card } from '../ui/card';
import { Users, Luggage, Fuel, Settings, Shield, Clock, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleImageGallery } from '../VehicleImageGallery';
import { useVehicleGallery } from '../hooks/useVehicleGallery';
import heroBanner from 'figma:asset/439dde6d8bc396e8e5a7c73db017eb5c45965296.png';
import vehicleImage from 'figma:asset/a18a454852a9eca1a535db0a3499e307a1bce61b.png';
import exteriorImage from 'figma:asset/b2e5d3a4b8ecab0f8e2f9c7ea8c9a8e0fb5a1e7e.png';
import interiorImage from 'figma:asset/f8e3a9e0a8d3c8f0b8f1e8a0c8e7d3b8e0a1f7e8.png';
import rightImage1 from 'figma:asset/c8e0b8a8f0d8e8c7a8b0e8f8d8c0a8e8b7f0d8e8.png';
import rightImage2 from 'figma:asset/e8f0d8c8a8b7e8f0d8c8a8b8e0f8d8c8a7b8e0f8.png';

export function MarutiXL6({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const galleryImages = [
    { src: vehicleImage, alt: 'Maruti XL6' },
    { src: exteriorImage, alt: 'XL6 Exterior' },
    { src: interiorImage, alt: 'XL6 Interior' },
    { src: rightImage1, alt: 'XL6 Captain Seats' },
    { src: rightImage2, alt: 'XL6 Third Row' }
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
      title: "Premium 6-Seater",
      description: "Captain seats in 2nd row for enhanced comfort and luxury"
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "6 airbags, ESP, hill-hold assist, and ISOFIX child anchors"
    },
    {
      icon: Settings,
      title: "Smart Features",
      description: "7-inch SmartPlay infotainment with connected car technology"
    },
    {
      icon: TrendingUp,
      title: "Efficient Performance",
      description: "1.5L K-Series petrol engine with smart hybrid technology"
    }
  ];

  const benefits = [
    "Premium 6-Seater Configuration",
    "Captain Seats in Second Row",
    "Automatic Climate Control",
    "Cruise Control",
    "7-inch SmartPlay Touchscreen",
    "Apple CarPlay & Android Auto",
    "Suzuki Connect Telematics",
    "360L Boot Space",
    "LED Projector Headlamps with DRLs",
    "16-inch Alloy Wheels",
    "Rear Parking Camera & Sensors",
    "Smart Hybrid Technology",
    "Professional Chauffeur Service",
    "Comprehensive Insurance"
  ];

  const similarVehicles = [
    { name: 'Maruti Suzuki Ertiga', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Toyota Rumion', image: 'https://images.unsplash.com/photo-1689182441262-64e78e223584?w=400' },
    { name: 'Toyota Innova Crysta', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400' },
    { name: 'Kia Carens', image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?w=400' },
    { name: 'Maruti Invicto', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' },
    { name: 'Renault Triber', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400' }
  ];

  const captainSeatsImage = 'https://images.unsplash.com/photo-1656379819570-09513bb34007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
  const thirdRowImage = 'https://images.unsplash.com/photo-1680479610863-13c6224a78d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';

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
            alt="Maruti Suzuki XL6" 
            className="w-full h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
          />
        </div>

        {/* Floating Rectangle Shapes - Left Side (2 images) */}
        <div className="absolute left-[5%] md:left-[10%] lg:left-[12%] bottom-0 translate-y-[20%] flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={exteriorImage} 
              alt="XL6 Front View" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={interiorImage} 
              alt="XL6 Dashboard" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Floating Rectangle Shapes - Right Side (2 images) */}
        <div className="absolute right-[5%] md:right-[10%] lg:right-[12%] bottom-0 translate-y-[20%] flex items-center gap-3 md:gap-4 z-0">
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={captainSeatsImage} 
              alt="XL6 Captain Seats" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[120px] h-[89px] md:w-[162px] md:h-[120px] rounded-lg shadow-2xl overflow-hidden border-2 border-white transition-transform duration-500 hover:scale-110 cursor-pointer">
            <ImageWithFallback 
              src={thirdRowImage} 
              alt="XL6 Third Row" 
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
            <span className="text-sm">Premium MUV Category</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-3">
            Maruti Suzuki XL6
          </h1>
          <p className="text-lg text-gray-600">
            Experience premium comfort with captain seats, advanced features, and Maruti's legendary reliability in a stylish 6-seater MPV.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4 text-cyan-600 font-semibold">About Maruti Suzuki XL6</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                The Maruti Suzuki XL6 redefines premium family travel with its sophisticated 6-seater configuration 
                featuring captain seats in the second row. This premium MPV combines Maruti's trusted reliability with 
                upscale styling, advanced features, and enhanced comfort. The XL6's bold design with LED projector 
                headlamps and 16-inch alloy wheels makes a strong statement, while the spacious cabin with premium 
                upholstery ensures every journey is comfortable. The captain seats in the middle row offer excellent 
                legroom and individual comfort, making it ideal for executive travel and family outings.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our Maruti Suzuki XL6 fleet features the latest SmartPlay infotainment system with connected car 
                technology, allowing you to stay connected on the go. The smart hybrid system enhances fuel efficiency 
                without compromising performance. With comprehensive safety features including 6 airbags, ESP, and 
                hill-hold assist, the XL6 prioritizes passenger safety. Whether you need corporate transportation, 
                airport transfers, or outstation trips, our XL6 fleet with professional chauffeurs delivers a premium 
                travel experience with Maruti's renowned reliability and low running costs.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6 text-cyan-600 font-semibold">Why Choose XL6?</h2>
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
            <VehicleBookingForm vehicleName="Maruti Suzuki XL6" />

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 text-white">
              <h3 className="text-lg mb-4">Premium Features</h3>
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
                    <div className="text-2xl">19+ km/l</div>
                    <div className="text-sm text-white/80">Fuel Efficiency</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">Captain Seats</div>
                    <div className="text-sm text-white/80">Premium Comfort</div>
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