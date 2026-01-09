import React, { useState, useEffect } from 'react';
import { CompactBookingForm } from './CompactBookingForm';
import heroBannerImage from 'figma:asset/07deb586f7fe6e3983672ed56031a38283530908.png';
import heroBannerImage2 from 'figma:asset/cf74f840060ca56e0350dd4916ab0a3c2bbbc56c.png';
import heroBannerImage3 from 'figma:asset/546ad9d1b0f19cf6b4fd3b511687d2320b60c7e4.png';
import heroBannerImage4 from 'figma:asset/62cb7ece068f3723419289621fdf64f866456e15.png';
import heroBannerImage5 from 'figma:asset/5e73f4da92ea8140be12ef041e1b1cf6385e1676.png';

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = [heroBannerImage, heroBannerImage2, heroBannerImage3, heroBannerImage4, heroBannerImage5];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative text-white overflow-hidden h-screen w-full">
      {/* Background Images - Full Width with Carousel */}
      <div className="absolute inset-0 w-full h-full">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url('${banner}')`
            }}
          />
        ))}
      </div>

      {/* Text Overlay at Bottom Center */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-8 md:pb-12">
        <div className="text-center">
          <div className="text-base md:text-lg lg:text-2xl text-white font-light mb-1">
            India's most trusted
          </div>
          <div className="text-4xl md:text-6xl lg:text-5xl bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-bold text-[48px] pb-2 bg-[rgba(0,0,0,0)]">
            Car hire company
          </div>
        </div>
      </div>
    </section>
  );
}