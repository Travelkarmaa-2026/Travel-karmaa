import React from 'react';
import { Card } from '../ui/card';
import { Navigation, Clock, DollarSign, Zap, CheckCircle, Star, Award, TrendingUp } from 'lucide-react';
import { VehicleBookingForm } from '../VehicleBookingForm';
import heroImage from 'figma:asset/239196f267247393f53ed82aa0b79374bf56fa53.png';

export function PointToPointRental({ setActiveSection, onBookNow }: { setActiveSection?: (section: string) => void, onBookNow?: () => void }) {
  const features = [
    { icon: Navigation, title: "Direct Routes", description: "Fastest route from pickup to drop-off" },
    { icon: Clock, title: "Time Efficient", description: "Perfect for quick trips and urgent transfers" },
    { icon: DollarSign, title: "Cost Effective", description: "Pay only for the distance traveled" },
    { icon: Zap, title: "Instant Booking", description: "Quick booking with immediate confirmation" }
  ];

  const benefits = [
    "Fixed rates with no surge pricing",
    "Professional and courteous drivers",
    "Clean and well-maintained vehicles",
    "Real-time tracking available",
    "Multiple payment options",
    "No waiting charges for short stops",
    "Luggage assistance provided",
    "Available 24/7 across all major cities"
  ];

  const servicePackages = [
    { type: 'Airport Transfer (One Way)', rate: '₹1,200 - ₹3,500', duration: 'Per Trip', color: 'cyan' },
    { type: 'Railway Station Transfer', rate: '₹600 - ₹2,000', duration: 'Per Trip', color: 'red' },
    { type: 'Business Meeting Transfer', rate: '₹800 - ₹2,500', duration: 'Per Trip', color: 'yellow' },
    { type: 'Hotel to Venue Transfer', rate: '₹500 - ₹1,500', duration: 'Per Trip', color: 'purple' },
    { type: 'Intercity Point to Point', rate: '₹12 - ₹18/km', duration: 'Per KM', color: 'cyan' },
    { type: 'Medical Emergency Transfer', rate: '₹1,000 - ₹3,000', duration: 'Per Trip', color: 'red' }
  ];

  const popularVehicles = [
    { name: 'Sedan for Business Travel', image: 'figma:asset/5d084e7bff68bffe916b99cf99e78c8baa9a211d.png' },
    { name: 'Honda City Executive', image: 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png' },
    { name: 'Toyota Innova Premium', image: 'figma:asset/f8e0d8c8a7b8f0e8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'Mercedes E-Class', image: 'figma:asset/e8e0f8c8b7a8e0f8d8c8a8b7e0f8d8c8a8b8e0f8.png' },
    { name: 'Maruti Ciaz', image: 'figma:asset/981b7618a706d71963d085cef0e166c465fbb052.png' },
    { name: 'BMW 5 Series Luxury', image: 'figma:asset/c8e0f8d8b7a8c0e8f8d8c8a7b8e0f8d8c8a8b7e0.png' }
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
            <div className="inline-flex items-center gap-2 bg-[#16A5A5] text-white px-4 py-2 rounded-full mb-4">
              <Navigation className="w-5 h-5" />
              <span className="text-sm">Point to Point Service</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Point to Point Rental Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
              Quick, reliable, and affordable point-to-point transfers for all your travel needs.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">About Point to Point Rental</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
                Travel Karmaa's point-to-point rental service is perfect for quick transfers and direct trips. Whether you need 
                an airport transfer, a ride to a business meeting, or a quick trip across the city, our service provides the 
                most efficient and cost-effective solution. Pay only for the distance traveled with transparent, fixed pricing.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Our professional drivers take the fastest routes to ensure you reach your destination on time. With clean, 
                well-maintained vehicles and 24/7 availability, we're ready to serve you whenever you need us. No hourly 
                minimum charges, no waiting fees for short stops - just straightforward, reliable point-to-point transportation.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Service Rates</h2>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#16A5A5] to-[#16A5A5]/80">
                      <th className="text-left py-4 px-4 text-sm text-white">Service Type</th>
                      <th className="text-left py-4 px-4 text-sm text-white">Starting Rate</th>
                      <th className="text-left py-4 px-4 text-sm text-white">Billing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servicePackages.map((pkg, index) => (
                      <tr key={index} className={`${getRowBg(pkg.color, index)} hover:shadow-md transition-all duration-200 border-b border-gray-100`}>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-gray-800">{pkg.type}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`font-semibold ${getTextColor(pkg.color)}`}>{pkg.rate}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-gray-700">{pkg.duration}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-l-4 border-green-600">
                <p className="text-sm text-gray-700">
                  <strong className="text-green-700">💡 Note:</strong> Rates include driver charges, fuel, and basic tolls. 
                  No surge pricing, no hidden charges. For intercity trips, toll charges may apply as per actuals.
                </p>
              </div>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Why Choose Point to Point?</h2>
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

          <div className="space-y-6">
            <VehicleBookingForm />

            <Card className="p-6 bg-gradient-to-br from-[#16A5A5] to-[#138888] text-white">
              <h3 className="text-lg mb-4">Service Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">50K+</div>
                    <div className="text-sm text-white/80">Monthly Trips</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">99%</div>
                    <div className="text-sm text-white/80">On-Time Arrival</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl">4.8/5</div>
                    <div className="text-sm text-white/80">Customer Rating</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Popular Vehicles - Full Width at Bottom */}
        <Card className="p-6 md:p-8 mt-8">
          <h3 className="text-2xl md:text-3xl mb-6 text-[#16A5A5] font-semibold">Popular Transfer Vehicles</h3>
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