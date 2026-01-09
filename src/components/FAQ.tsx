import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { HelpCircle, Phone, Mail, MessageSquare } from "lucide-react";
import faqVanImage from 'figma:asset/9ee2257387260b33ba2910af8e99c1d19f2a7aea.png';

const faqBannerImage = 'https://images.unsplash.com/photo-1496152658208-d41635783718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjBoZWxwJTIwZGVza3xlbnwxfHx8fDE3NjQ1MzQ4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

export function FAQ() {
  const faqs = [
    {
      question: "How old do you have to be to rent a car ?",
      answer: "You must be at least 21 years old to participate. You must present your driver's license with a photo and proof of age to the rental car salesperson. You may be charged a young driver fee if you are under the age of 25."
    },
    {
      question: "How do I find best car rental deals ?",
      answer: "To find the best car rental deals, we recommend booking in advance, comparing rates for different vehicle categories, and considering long-term rental packages which often offer better value. Contact our team for customized quotes based on your specific requirements."
    },
    {
      question: "How much does it cost to rent a car long term ?",
      answer: "Long-term rental costs vary based on the vehicle category, rental duration, and specific requirements. We offer competitive long-term lease packages with discounted rates for extended rentals. Contact us for a detailed quote tailored to your needs."
    },
    {
      question: "What documents do I need to rent a car?",
      answer: "You'll need a valid driver's license, government-issued photo ID (such as Aadhaar or Passport), and proof of address. For corporate bookings, we may require additional company documentation."
    },
    {
      question: "Can I modify or cancel my booking?",
      answer: "Yes, you can modify or cancel your booking. Please refer to our cancellation policy for specific terms and conditions. Contact our support team for assistance with changes to your reservation."
    },
    {
      question: "Do you provide driver services?",
      answer: "Yes, we offer both self-drive and chauffeur-driven car rental options. Our experienced drivers are well-trained, professional, and familiar with local routes across India."
    },
    {
      question: "What is included in the rental price?",
      answer: "Our rental prices typically include basic insurance, maintenance, and 24/7 roadside assistance. Fuel, tolls, and parking charges are usually extra. Contact us for detailed pricing information."
    },
    {
      question: "Do you offer airport pickup and drop services?",
      answer: "Yes, we provide convenient airport pickup and drop services across major cities in India. Our drivers will meet you at the designated pickup point with proper signage."
    }
  ];

  return (
    <section>
      {/* Hero Section - Similar to Contact Page */}
      <div className="relative bg-gradient-to-r from-gray-800 to-gray-700 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10 pt-16">
          <h1 className="text-4xl mb-6">Frequently Asked Questions</h1>
          <p className="text-base font-light max-w-3xl">
            Find answers to common questions about our car rental services.
          </p>
          <p className="text-base font-light max-w-3xl mt-2">
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Side - Title and Van Image */}
            <div className="relative lg:sticky lg:top-8">
              <div className="mb-8">
                <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#16A5A5] mb-2">
                  Questions
                </h2>
                <h3 className="text-4xl md:text-5xl lg:text-6xl text-[#16A5A5]">
                  FAQ
                </h3>
              </div>
              
              {/* Van Image - 20% off left side */}
              <div className="relative -ml-[20%] mt-12 hidden lg:block">
                <img 
                  src={faqVanImage} 
                  alt="White passenger van" 
                  className="w-full max-w-2xl"
                />
              </div>
            </div>

            {/* Right Side - FAQ Accordion */}
            <div>
              <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-white border border-gray-200 rounded-lg px-6 py-2"
                  >
                    <AccordionTrigger className="text-left text-[#16A5A5] hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 pt-2 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {/* View All Questions Button */}
              <div className="flex justify-center mt-8">
                <Button 
                  className="bg-[#16A5A5] hover:bg-[#128a8a] text-white px-12 py-6 rounded-full text-lg"
                >
                  View all questions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-6 text-gray-800">Still Need Help?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our customer support team is here to assist you 24/7. 
              Reach out to us through any of the following channels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto mb-4 w-16 h-16 bg-[#16A5A5]/10 rounded-full flex items-center justify-center">
                  <Phone className="h-8 w-8 text-[#16A5A5]" />
                </div>
                <h3 className="text-xl mb-3 text-gray-800">Call Us</h3>
                <p className="text-gray-600 mb-2">+91 9115992500</p>
                <p className="text-sm text-[#16A5A5]">24/7 Support Available</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto mb-4 w-16 h-16 bg-[#16A5A5]/10 rounded-full flex items-center justify-center">
                  <Mail className="h-8 w-8 text-[#16A5A5]" />
                </div>
                <h3 className="text-xl mb-3 text-gray-800">Email Us</h3>
                <p className="text-gray-600 mb-2">info@travelkarmaa.com</p>
                <p className="text-sm text-[#16A5A5]">Quick Response Guaranteed</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto mb-4 w-16 h-16 bg-[#16A5A5]/10 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-[#16A5A5]" />
                </div>
                <h3 className="text-xl mb-3 text-gray-800">Live Chat</h3>
                <p className="text-gray-600 mb-2">Chat with our team</p>
                <p className="text-sm text-[#16A5A5]">Instant Support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#16A5A5] text-white py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 text-center">
          <h2 className="text-3xl mb-4">Ready to Book Your Ride?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience premium car rental services with Travel Karmaa. 
            Contact us today for the best deals and personalized solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#16A5A5] hover:bg-gray-100 px-8 py-6 text-lg">
              Book Now
            </Button>
            <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}