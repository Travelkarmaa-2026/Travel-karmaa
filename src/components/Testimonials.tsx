import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import testimonialImage from 'figma:asset/be5dae8995d2183912ea8eae469d3f4cf779b23f.png';

const testimonials = [
  {
    id: 1,
    text: "This is the first time that I used this car service. The driver was very punctual and professional. The price was excellent. Will use this service in the future and recommend.",
    name: "Rajesh Kumar",
    designation: "Business Executive",
    image: "https://images.unsplash.com/photo-1758521961757-2f95c134c2f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzc21hbiUyMGNhciUyMHBob25lfGVufDF8fHx8MTc2NDI0NTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    text: "Excellent service! The vehicles are well-maintained and the drivers are professional. Travel Karmaa has been our go-to choice for corporate transportation for the past 3 years.",
    name: "Priya Sharma",
    designation: "HR Manager",
    image: "https://images.unsplash.com/photo-1758521961757-2f95c134c2f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzc21hbiUyMGNhciUyMHBob25lfGVufDF8fHx8MTc2NDI0NTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    text: "Reliable, professional, and affordable. Travel Karmaa has exceeded our expectations every time. Highly recommended for both corporate and leisure travel needs.",
    name: "Amit Patel",
    designation: "CEO, Tech Solutions",
    image: "https://images.unsplash.com/photo-1758521961757-2f95c134c2f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzc21hbiUyMGNhciUyMHBob25lfGVufDF8fHx8MTc2NDI0NTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="w-full">
        {/* Section Title */}
        <div className="text-center mb-8 md:mb-12 px-4 md:px-6 lg:px-24 xl:px-32">
          <h2 className="text-gray-800 mb-2">What Our Clients Say</h2>
          <p className="text-gray-600">Trusted by thousands of satisfied customers across India</p>
        </div>

        <div className="grid md:grid-cols-2 gap-0 items-center">
          {/* Left Side - Image */}
          <div className="relative h-[300px] md:h-[400px] overflow-hidden">
            <img 
              src={testimonialImage}
              alt="Customer testimonial"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Testimonial Content */}
          <div className="bg-gray-50 p-8 md:p-12 lg:p-16 h-[300px] md:h-[400px] flex flex-col justify-center relative">
            {/* Opening Quote */}
            <div className="text-[#FFC107] mb-4">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 32V19.2C0 12.8 1.6 7.73333 4.8 4C8 0.266667 12.2667 -1.06667 17.6 0.533333L16 6.4C14.1333 6.93333 12.5333 8 11.2 9.6C9.86667 11.2 9.2 13.0667 9.2 15.2V16H17.6V32H0ZM22.4 32V19.2C22.4 12.8 24 7.73333 27.2 4C30.4 0.266667 34.6667 -1.06667 40 0.533333L38.4 6.4C36.5333 6.93333 34.9333 8 33.6 9.6C32.2667 11.2 31.6 13.0667 31.6 15.2V16H40V32H22.4Z"/>
              </svg>
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-600 italic mb-6 text-sm md:text-base leading-relaxed">
              {currentTestimonial.text}
            </p>

            {/* Closing Quote */}
            <div className="text-[#FFC107] flex justify-end mb-6">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
                <path d="M0 32V19.2C0 12.8 1.6 7.73333 4.8 4C8 0.266667 12.2667 -1.06667 17.6 0.533333L16 6.4C14.1333 6.93333 12.5333 8 11.2 9.6C9.86667 11.2 9.2 13.0667 9.2 15.2V16H17.6V32H0ZM22.4 32V19.2C22.4 12.8 24 7.73333 27.2 4C30.4 0.266667 34.6667 -1.06667 40 0.533333L38.4 6.4C36.5333 6.93333 34.9333 8 33.6 9.6C32.2667 11.2 31.6 13.0667 31.6 15.2V16H40V32H22.4Z"/>
              </svg>
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center justify-center gap-2 mt-auto">
              <button
                onClick={prevTestimonial}
                className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#dc2427] w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}

              <button
                onClick={nextTestimonial}
                className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
