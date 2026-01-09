import React from 'react';
import { Card } from '../ui/card';
import { Building2, Clock, Shield, Users, CheckCircle, Star, Award, Briefcase } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import corporateBanner from 'figma:asset/f21423aaaa38d512b00b35482a82ae267f37798f.png';
import hondaCityImg from 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png';
import toyotaCamryImg from 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import mercedesEClassImg from 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import toyotaInnovaImg from 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import bmw5SeriesImg from 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png';
import audiA6Img from 'figma:asset/d8f0e8c8b7a8d0e8f8c8d8a7b8e0f8d8c8a8b7e0.png';

export function CorporateCarHire({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock service for your business needs"
    },
    {
      icon: Shield,
      title: "Professional Drivers",
      description: "Experienced, verified, and professionally trained chauffeurs"
    },
    {
      icon: Building2,
      title: "Corporate Billing",
      description: "Flexible invoicing and payment solutions"
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Account managers for seamless coordination"
    }
  ];

  const benefits = [
    "Well-maintained fleet of luxury and executive vehicles",
    "Transparent and competitive pricing",
    "Advanced booking and real-time tracking",
    "Customized travel solutions for your business",
    "Professional and punctual service",
    "Flexible rental periods (hourly, daily, monthly)",
    "Multiple payment options and corporate billing",
    "Pan-India presence across 95+ cities"
  ];

  const servicePackages = [
    { type: 'Airport Transfers', rate: '₹2,500 - ₹5,000', duration: 'Per Trip', color: 'cyan' },
    { type: 'Half Day (4 Hours / 40 KM)', rate: '₹2,000 - ₹4,000', duration: 'Base Package', color: 'red' },
    { type: 'Full Day (8 Hours / 80 KM)', rate: '₹3,500 - ₹7,000', duration: 'Base Package', color: 'yellow' },
    { type: 'Monthly Rentals', rate: '₹45,000 - ₹90,000', duration: 'Per Month', color: 'purple' },
    { type: 'Executive Sedan', rate: '₹3,000 - ₹6,000', duration: 'Per Day', color: 'cyan' },
    { type: 'Luxury Vehicles', rate: '₹8,000 - ₹15,000', duration: 'Per Day', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Honda City / Ciaz', image: hondaCityImg },
    { name: 'Toyota Camry', image: toyotaCamryImg },
    { name: 'Mercedes E-Class', image: mercedesEClassImg },
    { name: 'Toyota Innova Crysta', image: toyotaInnovaImg },
    { name: 'BMW 5 Series', image: bmw5SeriesImg },
    { name: 'Audi A6', image: audiA6Img }
  ];

  const getRowBg = (color: string, index: number) => {
    const isEven = index % 2 === 0;
    switch (color) {
      case 'cyan':
        return isEven ? 'bg-cyan-50' : 'bg-white';
      case 'red':
        return isEven ? 'bg-red-50' : 'bg-white';
      case 'yellow':
        return isEven ? 'bg-yellow-50' : 'bg-white';
      case 'purple':
        return isEven ? 'bg-purple-50' : 'bg-white';
      default:
        return isEven ? 'bg-gray-50' : 'bg-white';
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-[#16A5A5]';
      case 'red': return 'text-[#dc2626]';
      case 'yellow': return 'text-[#fbbf24]';
      case 'purple': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${corporateBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#16A5A5] text-white px-4 py-2 rounded-full mb-4">
              <Building2 className="w-5 h-5" />
              <span className="text-sm">Corporate Solutions</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Corporate Car Hire Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Premium car hire solutions for businesses and corporate professionals.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Corporate Car Hire</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa offers comprehensive corporate car hire services tailored to meet the unique needs of businesses. 
                With over 10+ years of experience in the industry, we understand the importance of reliable, professional, and 
                efficient transportation for corporate operations. Our services ensure that your executives, clients, and employees 
                travel in comfort and style, allowing you to focus on what matters most - your business.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                From daily office commutes to important business meetings, airport transfers to outstation conferences, our 
                fleet of well-maintained vehicles and professional drivers are at your service 24/7 across 95+ cities in India.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Corporate Car Hire?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg hover:shadow-md transition-shadow border border-cyan-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#16A5A5] rounded-lg flex items-center justify-center">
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
              <h2 className="text-2xl md:text-3xl mb-6">Service Benefits</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#16A5A5] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div className="space-y-6">
            {/* Booking Form */}
            <VehicleBookingForm />
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#16A5A5] font-semibold">Popular Corporate Vehicles</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularVehicles.map((vehicle, index) => (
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