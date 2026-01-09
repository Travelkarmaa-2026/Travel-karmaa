import React from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { CheckCircle, ArrowLeft, Users, Luggage, Fuel, Settings, Shield, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { VehicleBookingForm } from '../VehicleBookingForm';

export function ForceTempoTraveller({ 
  setActiveSection, 
  onBookNow 
}: { 
  setActiveSection: (section: string) => void; 
  onBookNow?: () => void;
}) {
  const carImages = {
    exterior: 'https://images.unsplash.com/photo-1537835670851-cda15e446777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW1wbyUyMHRyYXZlbGxlciUyMHZhbnxlbnwxfHx8fDE3NjIxNTQ0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    interior: 'https://images.unsplash.com/photo-1661220715153-95724e5f3500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2YW4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjIxNTQ0OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    onRoad: 'https://images.unsplash.com/photo-1542362567-b07e54358753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWRhbiUyMGNhciUyMGRyaXZpbmclMjBjaXR5fGVufDF8fHx8MTczMDQ5MDAwMHww&ixlib=rb-4.1.0&q=80&w=1080'
  };

  const specifications = [
    { icon: Users, label: 'Seating', value: '12-17 Passengers' },
    { icon: Luggage, label: 'Luggage', value: '10-12 Bags' },
    { icon: Fuel, label: 'Fuel', value: 'Diesel' },
    { icon: Settings, label: 'Transmission', value: 'Manual' },
    { icon: Shield, label: 'Safety', value: 'ABS, Airbags' },
    { icon: Clock, label: 'Available', value: '24/7' }
  ];

  const features = [
    'Push Back Seats',
    'Air Conditioning',
    'Spacious Interior',
    'Music System',
    'Ample Legroom',
    'Luggage Carrier',
    'First Aid Kit',
    'Reading Lights',
    'Curtains for Privacy',
    'Mobile Charging Points',
    'Experienced Drivers',
    'Comprehensive Insurance'
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <button
            onClick={() => setActiveSection('fleet')}
            className="flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Fleet
          </button>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
            <span 
              className="cursor-pointer hover:text-primary"
              onClick={() => setActiveSection('home')}
            >
              Home
            </span>
            <span>/</span>
            <span 
              className="cursor-pointer hover:text-primary"
              onClick={() => setActiveSection('fleet')}
            >
              Fleet
            </span>
            <span>/</span>
            <span className="text-gray-800">Force Tempo Traveller Rental</span>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Vehicle Details */}
          <div className="lg:col-span-2">
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl mb-3 text-gray-800">
                Force Tempo Traveller <span className="text-red-600">Premium Van Rental</span>
              </h1>
              <p className="text-gray-600">
                Perfect for group travel with the Force Tempo Traveller. Spacious, comfortable, 
                and reliable for large groups, corporate outings, family trips, and pilgrimages.
              </p>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Main Image - Exterior */}
              <div className="md:col-span-2">
                <Card className="overflow-hidden">
                  <div className="relative h-[300px] md:h-[400px]">
                    <ImageWithFallback
                      src={carImages.exterior}
                      alt="Force Tempo Traveller Exterior View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white">Force Tempo Traveller - Exterior View</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Interior Image */}
              <div>
                <Card className="overflow-hidden h-full">
                  <div className="relative h-[200px]">
                    <ImageWithFallback
                      src={carImages.interior}
                      alt="Force Tempo Traveller Interior View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="text-white text-sm">Spacious Interior</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* On Road Image */}
              <div>
                <Card className="overflow-hidden h-full">
                  <div className="relative h-[200px]">
                    <ImageWithFallback
                      src={carImages.onRoad}
                      alt="Force Tempo Traveller on Road"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="text-white text-sm">On the Road</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Compact Specifications Section */}
            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-gray-800">
                Vehicle <span className="text-primary">Specifications</span>
              </h2>
              <Card className="p-5">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {specifications.map((spec, index) => {
                    const Icon = spec.icon;
                    return (
                      <div key={index} className="flex items-center gap-3">
                        <div className="bg-primary/10 rounded-full p-2 flex-shrink-0">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{spec.label}</p>
                          <p className="text-sm text-gray-800">{spec.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Compact Features Section */}
            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-gray-800">
                Key <span className="text-primary">Features</span>
              </h2>
              <Card className="p-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Why Choose Section */}
            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-gray-800">
                Why Choose <span className="text-primary">Force Tempo Traveller</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-5 text-center">
                  <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl">👥</span>
                  </div>
                  <h3 className="mb-2 text-gray-800">Large Groups</h3>
                  <p className="text-sm text-gray-600">
                    Accommodates 12-17 passengers
                  </p>
                </Card>

                <Card className="p-5 text-center">
                  <div className="bg-yellow-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl">🛋️</span>
                  </div>
                  <h3 className="mb-2 text-gray-800">Push Back Seats</h3>
                  <p className="text-sm text-gray-600">
                    Comfortable reclining seats
                  </p>
                </Card>

                <Card className="p-5 text-center">
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl">🗺️</span>
                  </div>
                  <h3 className="mb-2 text-gray-800">Long Distance</h3>
                  <p className="text-sm text-gray-600">
                    Ideal for outstation trips
                  </p>
                </Card>
              </div>
            </div>

            {/* Mobile CTA - Only visible on mobile */}
            <div className="lg:hidden bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl mb-3 text-gray-800">Ready to Book?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Fill out the booking form or contact us directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={onBookNow}
                  className="bg-primary hover:bg-primary/90 text-white flex-1"
                >
                  Book Now
                </Button>
                <Button 
                  onClick={() => setActiveSection('contact')}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary/10 flex-1"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form (Sticky on desktop) */}
          <div className="lg:col-span-1">
            <VehicleBookingForm vehicleName="Force Tempo Traveller" />
          </div>
        </div>

        {/* Bottom Contact Section */}
        <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl md:text-3xl mb-3 text-gray-800">
            Need Help Booking?
          </h2>
          <p className="text-gray-600 mb-4">
            Our team is available 24/7 to assist you with your booking
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:+919115992500" className="text-primary hover:underline flex items-center gap-2">
              <span className="text-lg">📞</span>
              +91 9115992500
            </a>
            <span className="hidden sm:inline text-gray-400">|</span>
            <a href="mailto:info@travelkarmaa.com" className="text-primary hover:underline flex items-center gap-2">
              <span className="text-lg">✉️</span>
              info@travelkarmaa.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
