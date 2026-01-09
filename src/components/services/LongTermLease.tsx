import React from 'react';
import { Card } from '../ui/card';
import { Calendar, TrendingDown, Shield, Wrench, CheckCircle, Star, Award, DollarSign } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import heroImage from 'figma:asset/b114ad7ff7a98e02583925ca5028b083f836751c.png';

export function LongTermLease({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    { icon: Calendar, title: "Flexible Tenure", description: "Monthly, quarterly, and yearly lease options" },
    { icon: TrendingDown, title: "Cost Effective", description: "Significant savings on long-term rentals" },
    { icon: Shield, title: "Full Insurance", description: "Comprehensive insurance coverage included" },
    { icon: Wrench, title: "Maintenance Free", description: "All servicing and maintenance handled by us" }
  ];

  const benefits = [
    "Fixed monthly rental with no hidden costs",
    "Replacement vehicle during maintenance",
    "24/7 roadside assistance",
    "Comprehensive insurance coverage",
    "Regular vehicle maintenance and servicing",
    "Driver arrangement available on request",
    "Flexible upgrade/downgrade options",
    "Tax benefits for businesses"
  ];

  const servicePackages = [
    { type: 'Sedan - Monthly Lease', rate: '₹35,000 - ₹55,000', duration: 'Per Month', color: 'cyan' },
    { type: 'SUV - Monthly Lease', rate: '₹45,000 - ₹75,000', duration: 'Per Month', color: 'red' },
    { type: 'Luxury Sedan - Monthly', rate: '₹80,000 - ₹1,50,000', duration: 'Per Month', color: 'yellow' },
    { type: 'Quarterly Package (3 Months)', rate: '₹90,000 - ₹1,50,000', duration: 'Per Quarter', color: 'purple' },
    { type: 'Yearly Lease (Best Value)', rate: '₹3,50,000 - ₹6,00,000', duration: 'Per Year', color: 'cyan' },
    { type: 'Premium Van - Monthly', rate: '₹55,000 - ₹85,000', duration: 'Per Month', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Honda City Monthly Lease', image: 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png' },
    { name: 'Toyota Innova Crysta', image: 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'Mercedes E-Class', image: 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'BMW 5 Series', image: 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' },
    { name: 'Toyota Camry', image: 'figma:asset/b8f0e8d8c7a8b0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' },
    { name: 'Maruti Ciaz', image: 'figma:asset/981b7618a706d71963d085cef0e166c465fbb052.png' }
  ];

  const getRowBg = (color: string, index: number) => {
    const isEven = index % 2 === 0;
    const backgrounds: Record<string, string> = {
      cyan: isEven ? 'bg-cyan-50' : 'bg-white',
      red: isEven ? 'bg-red-50' : 'bg-white',
      yellow: isEven ? 'bg-yellow-50' : 'bg-white',
      purple: isEven ? 'bg-purple-50' : 'bg-white'
    };
    return backgrounds[color] || (isEven ? 'bg-gray-50' : 'bg-white');
  };

  const getTextColor = (color: string) => {
    const colors: Record<string, string> = {
      cyan: 'text-[#16A5A5]',
      red: 'text-[#dc2626]',
      yellow: 'text-[#fbbf24]',
      purple: 'text-purple-600'
    };
    return colors[color] || 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-16">
          <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 w-full">
            <div className="inline-flex items-center gap-2 bg-[#dc2626] text-white px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Long Term Solutions</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Long Term Lease & Rental
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Cost-effective long-term vehicle rental and leasing solutions for individuals and businesses.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Long Term Lease</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa's long-term lease program offers a smart alternative to vehicle ownership. Whether you need 
                a car for personal use, business operations, or corporate fleet requirements, our flexible leasing options 
                provide the perfect solution without the hassles of ownership, maintenance, and depreciation.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Enjoy fixed monthly costs, comprehensive insurance, regular maintenance, and the flexibility to upgrade 
                or extend your lease. Our packages are designed to offer maximum value with transparent pricing and 
                no hidden charges. Ideal for businesses seeking to optimize fleet costs and individuals wanting 
                premium cars without ownership commitments.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Our Lease Program?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-lg hover:shadow-md transition-shadow border border-red-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#dc2626] rounded-lg flex items-center justify-center">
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

            <Card className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white">
              <h2 className="text-2xl md:text-3xl mb-6">Lease Benefits</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#dc2626] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <VehicleBookingForm />

            <Card className="p-6 bg-gradient-to-br from-[#dc2626] to-[#b91c1c] text-white">
              <h3 className="text-lg mb-4">Lease Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">1000+</div>
                    <div className="text-sm text-white/80">Active Leases</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">30%</div>
                    <div className="text-sm text-white/80">Cost Savings</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">98%</div>
                    <div className="text-sm text-white/80">Renewal Rate</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#dc2626] font-semibold">Popular Lease Vehicles</h3>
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