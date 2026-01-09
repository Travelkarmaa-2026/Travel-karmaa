import React from 'react';
import { Card, CardContent } from './ui/card';
import { Target, Eye, Trophy, Users, Calendar, MapPin, Linkedin } from 'lucide-react';
import ourStoryImage from 'figma:asset/fe8374572a85ee3f135835ad3b69bbe0e9b4e11a.png';
import raneeshImage from 'figma:asset/3b433606b81dc97e6ecddd270ea3e4049e470ea5.png';
import anchalImage from 'figma:asset/b0682d66507241915c886ca98138423550255eb4.png';
import pavneeshImage from 'figma:asset/44f37e2cf7f46ca2d59321ce795b48c607adf2b9.png';
import aboutBanner from 'figma:asset/6e415e01698aa390798c0c99865793613a8e40fb.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const stats = [
    { icon: Calendar, label: "Years of Experience", value: "10+", color: "bg-[#5B9BD5]", textColor: "text-[#5B9BD5]" },
    { icon: Users, label: "Happy Customers", value: "5000+", color: "bg-[#17A2B8]", textColor: "text-[#17A2B8]" },
    { icon: MapPin, label: "Cities Covered", value: "150+", color: "bg-[#F39C12]", textColor: "text-[#F39C12]" },
    { icon: Trophy, label: "Fleet Size", value: "10,000+", color: "bg-[#dc2427]", textColor: "text-[#dc2427]" }
  ];

  const values = [
    {
      icon: Target,
      title: "Service Quality",
      description: "We are committed to delivering outstanding service quality that exceeds customer expectations every time.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: Trophy,
      title: "Value for Money",
      description: "Reliable service at competitive prices, ensuring maximum benefits through our experience and purchasing skills.",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: Users,
      title: "Personalized Attention",
      description: "The warmth of personalized attention and consistency of service keeps our customers coming back to us.",
      color: "from-cyan-500 to-teal-600"
    }
  ];

  return (
    <section>
      {/* Hero Section - Similar to Contact Page */}
      <div className="relative bg-gradient-to-r from-gray-800 to-gray-700 text-white py-24">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBanner})` }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10 pt-16">
          <h1 className="text-4xl mb-6">About Travel Karmaa</h1>
          <p className="text-base font-extralight max-w-3xl">
            Formed in 2016 by a team of young entrepreneurs who have served customers for<br />
            more than 1 decade in the car rental industry.
          </p>
          <p className="text-base font-extralight max-w-3xl mt-2">
            Witnessed the ground level evolution and reengineering of the entire industry.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`mx-auto mb-4 w-20 h-20 ${stat.color} rounded-full flex items-center justify-center shadow-lg`}>
                    <IconComponent className="h-10 w-10 text-white" />
                  </div>
                  <div className={`text-3xl ${stat.textColor} mb-2`}>{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Company Story */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6 text-gray-800">Our Story</h2>
              <div className="space-y-6 text-gray-600">
                <p>
                  We are committed to service quality and aim to offer outstanding value for money. 
                  To us, value for money means a reliable service at a low price. We achieve this by 
                  simplifying the product we offer, using our experience and purchasing skills to pass 
                  the maximum benefits to corporate clients in the form of lower prices.
                </p>
                <p>
                  Well maintained vehicles, the warmth of personalized attention and consistency of 
                  service will keep you coming back to us. In our cars you will find everything you 
                  need for a comfortable and safe ride.
                </p>
                <p>
                  We believe it's our responsibility to live what we promote, ensuring that every 
                  journey with Travel Karmaa is not just a ride, but an experience that exceeds expectations.
                </p>
              </div>
            </div>
            <div className="lg:pl-8">
              <img
                src={ourStoryImage}
                alt="Travel Karmaa car rental service across India"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="py-20 bg-gradient-to-b from-[#0f1419] via-[#1a1f2e] to-[#0f1419]">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Vision */}
            <Card className="h-full bg-[#1e2433] border-gray-700/50">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl text-white">Our Vision</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Our vision is to be recognized as premier company of choice in offering efficient 
                  car hire service across pan India and also keep enhancing leadership stature, our 
                  differentiate us from our competitors and bolster the cause of keeping the passenger 
                  vehicle economically viable and socially acceptable.
                </p>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="h-full bg-[#1e2433] border-gray-700/50">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl text-white">Our Mission</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Our mission is to revolutionalize car rental business and become a leading name in 
                  this business. We strive to provide exceptional transportation services that combine 
                  reliability, comfort, and affordability while maintaining the highest standards of 
                  customer service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-6 text-gray-800">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and help us deliver exceptional service to our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className={`mx-auto mb-6 w-16 h-16 bg-gradient-to-br ${value.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl mb-4 text-gray-800">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Meet our Leaders */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-6 text-gray-800">Meet our Leaders</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our achievements are powered by the expertise, commitment, and passion of our exceptional team. 
              Meet the visionaries who lead from the front, working relentlessly to provide outstanding mobility 
              solutions. United by a commitment to excellence, innovation, and client satisfaction, our leadership 
              team drives us to surpass expectations and create meaningful impact in every community we touch.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Raneesh Pradhan */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <ImageWithFallback
                    src={raneeshImage}
                    alt="Raneesh Pradhan - Founder and Director"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-white text-2xl mb-1">Raneesh Pradhan</h3>
                    <p className="text-[#16A5A5] text-sm">Founder and Director</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Visionary leader with over 15 years of experience in the car rental industry. 
                    Raneesh's strategic direction has transformed Travel Karmaa into a premier mobility solution provider.
                  </p>
                  <button className="text-[#16A5A5] hover:text-[#0F7A7A] transition-colors flex items-center gap-2">
                    <Linkedin className="h-5 w-5" />
                    <span>Connect</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Anchal Narula */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <ImageWithFallback
                    src={anchalImage}
                    alt="Anchal Narula - Managing Director and Accounts"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-white text-2xl mb-1">Anchal Narula</h3>
                    <p className="text-[#16A5A5] text-sm">Managing Director and Accounts</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Expert in financial management and strategic planning. Anchal ensures operational excellence 
                    and fiscal responsibility while driving sustainable growth for the organization.
                  </p>
                  <button className="text-[#16A5A5] hover:text-[#0F7A7A] transition-colors flex items-center gap-2">
                    <Linkedin className="h-5 w-5" />
                    <span>Connect</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Pavneesh Pradhan */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <ImageWithFallback
                    src={pavneeshImage}
                    alt="Pavneesh Pradhan - Head Operations"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-white text-2xl mb-1">Pavneesh Pradhan</h3>
                    <p className="text-[#16A5A5] text-sm">Head Operations</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Operations maestro with deep expertise in fleet management and service delivery. 
                    Pavneesh's hands-on approach ensures seamless execution and superior customer experiences.
                  </p>
                  <button className="text-[#16A5A5] hover:text-[#0F7A7A] transition-colors flex items-center gap-2">
                    <Linkedin className="h-5 w-5" />
                    <span>Connect</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-[#16A5A5] to-[#0F7A7A] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl mb-4">Ready to Experience the Travel Karmaa Difference?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their transportation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-[#dc2427] to-[#a01d1f] text-white px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-[#dc2427]/30 hover:scale-105 transition-all duration-300">
              Book Your Ride
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-[#16A5A5] transition-colors">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}