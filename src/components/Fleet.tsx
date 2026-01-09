import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle, Users, Luggage, Star, ChevronRight, Sparkles, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import standardCarImage from 'figma:asset/749acd1b91b4449c8e0518e8d46d71f89a5b0c79.png';
import premiumCarImage from 'figma:asset/9ae44bbea1fd6162178feba10692e5e4260cf44a.png';
import luxuryCarImage from 'figma:asset/c5ced30c65e2da8079ba03098ba864d697f0d923.png';
import premiumVanImage from 'figma:asset/9a2eabcb0b76888faf5474ca75891516e7131c84.png';
import luxuryVanImage from 'figma:asset/5550c49a6c43a752a3fbd10719a9ca0d713f5d62.png';
import suvImage from 'figma:asset/73008cd7324ac51693c31073bcfa3701a69c6b69.png';
import coachImage from 'figma:asset/60a0d5706766f7798f83c58f13148ff87af7b70e.png';

export function Fleet({ onBookNow, setActiveSection, showAll = false }: { onBookNow?: () => void; setActiveSection?: (section: string) => void; showAll?: boolean }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const fleetCategories = [
    {
      id: 'sedan',
      name: 'SEDAN SEGMENT',
      image: standardCarImage,
      capacity: '4-5 Pax',
      subcategories: ['Entry-Level Sedans', 'Mid-Range Sedans', 'Premium Sedans', 'Luxury Sedans', 'Mid-Range Luxury Sedans', 'Ultra-Luxury Sedans'],
      features: ['Entry to Ultra-Luxury', 'AC', 'Premium Comfort', 'Executive Travel']
    },
    {
      id: 'muv-mpv',
      name: 'MUV / MPV SEGMENT',
      image: premiumCarImage,
      capacity: '6-8 Pax',
      subcategories: ['Entry-Level MUVs', 'Mid-Range MUVs', 'Premium MUVs', 'Luxury MPVs'],
      features: ['Family Travel', 'Spacious', 'Comfortable', 'Premium Options']
    },
    {
      id: 'suv',
      name: 'SUV SEGMENT',
      image: suvImage,
      capacity: '5-7 Pax',
      subcategories: ['Compact SUVs', 'Mid-Size SUVs', 'Upper Mid-Size SUVs', 'Full-Size SUVs', 'Premium Luxury SUVs', 'Mid-Range Luxury SUVs', 'Ultra-Luxury SUVs'],
      features: ['Compact to Ultra-Luxury', 'Powerful', 'Advanced Safety', 'All-Terrain']
    },
    {
      id: 'van',
      name: 'VAN SEGMENT',
      image: premiumVanImage,
      capacity: '10-17 Pax',
      subcategories: ['Premium Passenger Vans', 'Executive Vans', 'Luxury Vans', 'Ultra-Luxury Customized Vans'],
      features: ['Group Travel', 'Premium to Ultra-Luxury', 'Spacious', 'Customized Options']
    },
    {
      id: 'coach',
      name: 'COACH SEGMENT',
      image: coachImage,
      capacity: '20-50 Pax',
      subcategories: ['Mini Coaches / Mini Buses', 'Mid-Size Coaches', 'Full-Size Coaches', 'Premium Luxury Coaches', 'Ultra-Luxury Customized Coaches', 'Shuttle / Staff Coaches'],
      features: ['Large Groups', 'Long Distance', 'Luxury Options', 'Corporate Events']
    }
  ];

  const FleetCard = ({ category }: { category: any }) => (
    <div 
      className="group relative pt-24 cursor-pointer"
      onClick={() => {
        if (setActiveSection) {
          setActiveSection(`all-fleet-${category.id}`);
        }
      }}
    >
      {/* Category Label */}
      <div className="text-center mb-16">
        <h3 className="text-white text-lg tracking-wider">
          {category.name}
        </h3>
      </div>

      {/* Card with Teal Border and Glow */}
      <div className="relative rounded-2xl overflow-visible bg-gradient-to-b from-[#1a1f2e] to-[#0f1419] border-2 border-[#16A5A5] shadow-lg shadow-[#16A5A5]/30 hover:shadow-[#16A5A5]/50 transition-all duration-500 hover:scale-105">
        {/* Car Image Container - Positioned to overflow top */}
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-full h-40 flex items-center justify-center px-6 z-20">
          <ImageWithFallback 
            src={category.image}
            alt={category.name}
            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl"
          />
        </div>

        {/* Bottom Info Section */}
        <div className="relative bg-black/40 backdrop-blur-sm p-4 border-t border-[#16A5A5]/30 mt-20 rounded-t-[0px] rounded-b-[16px]">
          {/* Capacity */}
          <div className="text-center">
            <p className="text-white">{category.capacity}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const cardsPerView = 3;
  const maxSlides = Math.max(1, fleetCategories.length - cardsPerView + 1);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  return (
    <section id="fleet" className="py-16 md:py-20 bg-gradient-to-b from-[#0f1419] via-[#1a1f2e] to-[#0f1419] relative">
      {/* Subtle background texture/pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 20px 20px, rgba(255,255,255,0.1) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10">
        {/* Header */}
        <div className="text-center mb-1">
          <div className="inline-flex items-center gap-2 bg-[#16A5A5]/20 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-[#16A5A5]" />
            <span className="text-sm text-gray-300">Our Fleet</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 text-white">
            Browse our <span className="bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-medium">Fleet</span>
          </h2>
          
          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            Discover our comprehensive range of vehicles designed to meet every travel need. 
            From economical rides to luxury experiences, we have the perfect car for you.
          </p>
        </div>

        {/* Fleet Slider */}
        <div className="relative mb-12 px-12 md:px-16">
          {/* Left Navigation Button */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-[#16A5A5] hover:bg-[#16A5A5]/80 text-white p-3 rounded-full shadow-lg hover:shadow-[#16A5A5]/50 transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Slider Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
            >
              {fleetCategories.map((category) => (
                <div key={category.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4 md:px-6">
                  <FleetCard category={category} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Navigation Button */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-[#16A5A5] hover:bg-[#16A5A5]/80 text-white p-3 rounded-full shadow-lg hover:shadow-[#16A5A5]/50 transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-[#16A5A5] w-8' : 'bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Button - Only show when not showing all categories */}
        {!showAll && (
          <div className="text-center mb-4">
            <Button 
              onClick={() => setActiveSection && setActiveSection('all-fleet')}
              className="bg-gradient-to-r from-[#dc2427] to-[#a01d1f] hover:shadow-lg hover:shadow-[#dc2427]/30 text-white px-8 py-6 text-lg hover:scale-105 transition-all duration-300"
            >
              View All Fleet Categories
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}