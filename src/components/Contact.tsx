import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send,
  Car,
  Headphones,
  Loader2,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';
import contactBanner from 'figma:asset/fa3a9222d7b85ed8652e86d5b75dde87e6247d7c.png';

export function Contact() {
  const [isSubmittingContact, setIsSubmittingContact] = React.useState(false);
  const [isSubmittingQuote, setIsSubmittingQuote] = React.useState(false);
  
  const [contactFormData, setContactFormData] = React.useState({
    fullName: '',
    phone: '',
    email: '',
    serviceType: '',
    message: ''
  });

  const [quoteFormData, setQuoteFormData] = React.useState({
    pickupLocation: '',
    dropLocation: '',
    journeyDate: '',
    returnDate: '',
    carCategory: '',
    passengers: '',
    requirements: ''
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully!', {
        description: 'Thank you for contacting us. We will get back to you soon.',
        duration: 5000,
        icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      });

      setContactFormData({
        fullName: '',
        phone: '',
        email: '',
        serviceType: '',
        message: ''
      });

      setIsSubmittingContact(false);
    }, 1000);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingQuote(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Quote request sent!', {
        description: 'We will send you a detailed quote shortly.',
        duration: 5000,
        icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      });

      setQuoteFormData({
        pickupLocation: '',
        dropLocation: '',
        journeyDate: '',
        returnDate: '',
        carCategory: '',
        passengers: '',
        requirements: ''
      });

      setIsSubmittingQuote(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 9115992500"],
      description: "24/7 Customer Support"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@travelkarmaa.com", "bookings@travelkarmaa.com"],
      description: "Quick Response Guaranteed"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["SCO-9, 2nd Floor, JLPL Industrial Area", "Sector 82, Mohali, India, Punjab 160055"],
      description: "Monday - Saturday: 9AM - 7PM"
    },
    {
      icon: Clock,
      title: "Emergency Support",
      details: ["+91 9115992500"],
      description: "24/7 Emergency Assistance"
    }
  ];

  const offices = [
    {
      city: "Mohali (Head Office)",
      address: "SCO-9, 2nd Floor, JLPL Industrial Area, Sector 82, Mohali, India, Punjab 160055",
      phone: "+91 9115992500",
      manager: "Rajesh Kumar"
    },
    {
      city: "Mumbai",
      address: "456 Corporate Tower, Bandra East, Mumbai 400051",
      phone: "+91 9115992500",
      manager: "Priya Sharma"
    },
    {
      city: "Bangalore",
      address: "789 Tech Park, Electronic City, Bangalore 560100",
      phone: "+91 9115992500",
      manager: "Arjun Patel"
    },
    {
      city: "Chennai",
      address: "321 Business Centre, Anna Salai, Chennai 600002",
      phone: "+91 9115992500",
      manager: "Lakshmi Iyer"
    }
  ];

  return (
    <section>
      {/* Hero Section */}
      <div 
        className="relative text-white py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${contactBanner})` }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10 pt-16">
          <h1 className="text-4xl mb-6">Contact Us</h1>
          <p className="text-base font-light max-w-3xl">
            Get in touch with us for any queries, bookings, or custom transportation solutions.
          </p>
          <p className="text-base font-light max-w-3xl mt-2">
            Our team is here to help you 24/7.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              const iconColors = [
                { bg: 'bg-green-500/10', icon: 'text-green-600' }, // Call Us
                { bg: 'bg-blue-500/10', icon: 'text-blue-600' },   // Email Us
                { bg: 'bg-orange-500/10', icon: 'text-orange-600' }, // Visit Us
                { bg: 'bg-red-500/10', icon: 'text-red-600' }      // Emergency Support
              ];
              return (
                <Card key={index} className="text-center h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className={`mx-auto mb-4 w-16 h-16 ${iconColors[index].bg} rounded-full flex items-center justify-center`}>
                      <IconComponent className={`h-8 w-8 ${iconColors[index].icon}`} />
                    </div>
                    <h3 className="text-lg mb-3 text-gray-800">{info.title}</h3>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 mb-1">{detail}</p>
                    ))}
                    <p className="text-sm text-[#16A5A5] mt-2">{info.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact Form & Quick Quote */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl text-gray-800">
                  <MessageSquare className="h-6 w-6 mr-2 text-[#16A5A5]" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Full Name *</Label>
                    <Input 
                      placeholder="Enter your full name" 
                      value={contactFormData.fullName}
                      onChange={(e) => setContactFormData({ ...contactFormData, fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Phone Number *</Label>
                    <Input 
                      placeholder="Enter your phone number" 
                      value={contactFormData.phone}
                      onChange={(e) => setContactFormData({ ...contactFormData, phone: e.target.value })}
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Email Address *</Label>
                    <Input 
                      type="email" 
                      placeholder="Enter your email" 
                      value={contactFormData.email}
                      onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Service Type</Label>
                    <Select
                      value={contactFormData.serviceType}
                      onValueChange={(value) => setContactFormData({ ...contactFormData, serviceType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="corporate">Corporate Car Hire</SelectItem>
                        <SelectItem value="employee">Employee Transportation</SelectItem>
                        <SelectItem value="event">Event Transportation</SelectItem>
                        <SelectItem value="conference">Conferences & Delegations</SelectItem>
                        <SelectItem value="hotel">Hotel Travel Desk</SelectItem>
                        <SelectItem value="lease">Long Term Lease</SelectItem>
                        <SelectItem value="leisure">Leisure Travel</SelectItem>
                        <SelectItem value="point">Point to Point</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="block text-sm mb-2 text-gray-700">Message *</Label>
                  <Textarea 
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    value={contactFormData.message}
                    onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                  />
                </div>

                <Button 
                  className="w-full bg-[#16A5A5] hover:bg-[#138A8A] text-white"
                  onClick={handleContactSubmit}
                  disabled={isSubmittingContact}
                >
                  {isSubmittingContact ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Quick Quote */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl text-gray-800">
                  <Car className="h-6 w-6 mr-2 text-[#16A5A5]" />
                  Get Quick Quote
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Pickup Location *</Label>
                    <Input 
                      placeholder="Enter pickup location" 
                      value={quoteFormData.pickupLocation}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, pickupLocation: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Drop Location *</Label>
                    <Input 
                      placeholder="Enter drop location" 
                      value={quoteFormData.dropLocation}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, dropLocation: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Journey Date *</Label>
                    <Input 
                      type="date" 
                      value={quoteFormData.journeyDate}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, journeyDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Return Date</Label>
                    <Input 
                      type="date" 
                      value={quoteFormData.returnDate}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, returnDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Car Category *</Label>
                    <Select
                      value={quoteFormData.carCategory}
                      onValueChange={(value) => setQuoteFormData({ ...quoteFormData, carCategory: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="base">Base Category</SelectItem>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                        <SelectItem value="luxury">Luxury</SelectItem>
                        <SelectItem value="premium-vans">Premium Vans</SelectItem>
                        <SelectItem value="luxury-vans">Luxury Vans</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="block text-sm mb-2 text-gray-700">Passengers *</Label>
                    <Select
                      value={quoteFormData.passengers}
                      onValueChange={(value) => setQuoteFormData({ ...quoteFormData, passengers: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select passengers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Passenger</SelectItem>
                        <SelectItem value="2">2 Passengers</SelectItem>
                        <SelectItem value="3">3 Passengers</SelectItem>
                        <SelectItem value="4">4 Passengers</SelectItem>
                        <SelectItem value="5">5+ Passengers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="block text-sm mb-2 text-gray-700">Additional Requirements</Label>
                  <Textarea 
                    placeholder="Any special requirements or preferences..."
                    rows={3}
                    value={quoteFormData.requirements}
                    onChange={(e) => setQuoteFormData({ ...quoteFormData, requirements: e.target.value })}
                  />
                </div>

                <Button 
                  className="w-full bg-[#16A5A5] hover:bg-[#138A8A] text-white"
                  onClick={handleQuoteSubmit}
                  disabled={isSubmittingQuote}
                >
                  {isSubmittingQuote ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Office Locations */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-6 text-gray-800">Our Offices</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We have offices across major cities in India to serve you better. 
              Visit us or contact our local teams for personalized assistance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl mb-4 text-[#16A5A5]">{office.city}</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 mr-2 mt-0.5 text-gray-400 flex-shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Headphones className="h-4 w-4 mr-2 text-gray-400" />
                      <span>Manager: {office.manager}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-[#16A5A5] text-white py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 text-center">
          <h2 className="text-3xl mb-4">24/7 Emergency Support</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Need immediate assistance? Our emergency support team is available round the clock 
            to help you with any urgent transportation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center text-2xl">
              <Phone className="h-6 w-6 mr-2" />
              <span>+91 9115992500</span>
            </div>
            <div className="hidden sm:block text-xl">|</div>
            <div className="flex items-center text-xl">
              <Mail className="h-5 w-5 mr-2" />
              <span>emergency@travelkarmaa.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}