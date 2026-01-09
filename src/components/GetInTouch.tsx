import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

interface GetInTouchProps {
  onBookNow?: () => void;
}

export function GetInTouch({ onBookNow }: GetInTouchProps) {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 98765 43210',
      description: 'Available 24/7'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'manpreet.singh@karbizz.com',
      description: 'Quick response guaranteed'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'New Delhi, India',
      description: 'Pan-India presence'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      content: '24/7 Available',
      description: 'Round-the-clock service'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#16A5A5]/10 px-4 py-2 rounded-full mb-6">
              <span className="text-sm text-[#16A5A5]">Contact Us</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
              Get in <span className="bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-medium">Touch</span>
            </h2>
            
            <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
              Ready to experience premium car rental services? Our team is here to assist you with all your 
              transportation needs. Reach out to us today and let's make your journey comfortable and memorable.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#16A5A5] to-[#138888] rounded-lg flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-800 mb-1">{info.title}</h3>
                      <p className="text-gray-900">{info.content}</p>
                      <p className="text-xs text-gray-500 mt-1">{info.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onBookNow}
                className="bg-gradient-to-r from-[#dc2427] to-[#a01d1f] hover:shadow-lg hover:shadow-[#dc2427]/30 hover:scale-105 transition-all duration-300 text-white px-8 py-6 text-lg"
              >
                Book Now
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-[#16A5A5] text-[#16A5A5] hover:bg-[#16A5A5] hover:text-white px-8 py-6 text-lg transition-all duration-300"
                onClick={() => window.open('tel:+919876543210')}
              >
                Call Now
              </Button>
            </div>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="space-y-4">
            <Card className="p-4 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-gray-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">✓</span>
                </div>
                <div>
                  <h3 className="text-base mb-1 text-gray-800">Instant Confirmation</h3>
                  <p className="text-xs text-gray-600">
                    Get immediate booking confirmation and vehicle details via email and SMS.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-blue-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🚗</span>
                </div>
                <div>
                  <h3 className="text-base mb-1 text-gray-800">Wide Fleet Selection</h3>
                  <p className="text-xs text-gray-600">
                    Choose from 90+ vehicles across sedan, SUV, MUV, van, and coach segments.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-yellow-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">⭐</span>
                </div>
                <div>
                  <h3 className="text-base mb-1 text-gray-800">Professional Service</h3>
                  <p className="text-xs text-gray-600">
                    Experienced drivers, well-maintained vehicles, and 24/7 customer support.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-purple-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
                <div>
                  <h3 className="text-base mb-1 text-gray-800">Transparent Pricing</h3>
                  <p className="text-xs text-gray-600">
                    No hidden charges, clear pricing structure, and flexible payment options.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}