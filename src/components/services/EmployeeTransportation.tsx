import React from 'react';
import { Card } from '../ui/card';
import { Users, Clock, Shield, MapPin, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import employeeBanner from 'figma:asset/fe08e214d950d3508ce670c6256174a807be6faa.png';
import toyotaInnovaImg from 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png';
import forceUrbaniaImg from 'figma:asset/85647f38224e1f44c6ce5f8817d3ee898e5aae85.png';
import tataStarBusImg from 'figma:asset/1c92463f563e0dbce49b47b95fe4ef42a776b87a.png';
import hondaCityImg from 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png';
import marutiErtigaImg from 'figma:asset/3b5f3a9e929a0e4b28cea33be11c3f0e4eba0a14.png';

export function EmployeeTransportation({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    {
      icon: Clock,
      title: "Timely Pickups",
      description: "Scheduled routes with guaranteed on-time arrivals"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "GPS tracking and verified drivers for employee safety"
    },
    {
      icon: MapPin,
      title: "Custom Routes",
      description: "Flexible routing based on employee locations"
    },
    {
      icon: Users,
      title: "Scalable Solutions",
      description: "From small teams to large workforces"
    }
  ];

  const benefits = [
    "Dedicated vehicles for employee shuttle services",
    "Real-time tracking and monitoring system",
    "Professional and courteous drivers",
    "Flexible scheduling for shift timings",
    "Cost-effective transportation solutions",
    "Monthly billing and transparent pricing",
    "Emergency backup vehicles available",
    "Compliance with all safety regulations"
  ];

  const servicePackages = [
    { type: 'Sedan - Single Employee', rate: '₹25,000 - ₹40,000', duration: 'Per Month', color: 'cyan' },
    { type: 'Innova - 4-6 Employees', rate: '₹45,000 - ₹65,000', duration: 'Per Month', color: 'red' },
    { type: 'Tempo Traveller - 12 Employees', rate: '₹65,000 - ₹85,000', duration: 'Per Month', color: 'yellow' },
    { type: 'Bus - 20-40 Employees', rate: '₹85,000 - ₹1,20,000', duration: 'Per Month', color: 'red' },
    { type: 'Shift-Based Transport', rate: '₹15 - ₹30/km', duration: 'Per KM', color: 'cyan' },
    { type: 'Emergency On-Call', rate: '₹2,500 - ₹5,000', duration: 'Per Trip', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Toyota Innova for Small Teams', image: toyotaInnovaImg },
    { name: 'Force Tempo Traveller', image: forceUrbaniaImg },
    { name: 'Executive Sedan', image: hondaCityImg },
    { name: 'Maruti Ertiga', image: marutiErtigaImg },
    { name: 'Force Urbania Premium', image: forceUrbaniaImg },
    { name: 'Employee Shuttle Bus', image: tataStarBusImg }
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
      default:
        return isEven ? 'bg-gray-50' : 'bg-white';
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-[#16A5A5]';
      case 'red': return 'text-[#dc2626]';
      case 'yellow': return 'text-[#fbbf24]';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${employeeBanner}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#dc2626] text-white px-4 py-2 rounded-full mb-4">
              <Users className="w-5 h-5" />
              <span className="text-sm">Employee Transportation Services</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Employee Transportation Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Reliable, safe, and efficient employee shuttle services for businesses of all sizes.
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
              <h2 className="text-2xl md:text-3xl mb-4">About Employee Transportation</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa provides comprehensive employee transportation solutions designed to ensure your workforce 
                arrives on time, every time. Our services are tailored to meet the unique needs of businesses, from 
                startups to large enterprises, offering reliable, comfortable, and safe commuting options.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                With real-time GPS tracking, verified professional drivers, and a diverse fleet ranging from sedans to 
                buses, we handle employee commutes efficiently. Our customizable routes and flexible scheduling 
                accommodate various shift timings, ensuring seamless daily operations for your business.
              </p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Employee Transport?</h2>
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
            <VehicleBookingForm />
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#16A5A5] font-semibold">Popular Transport Vehicles</h3>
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