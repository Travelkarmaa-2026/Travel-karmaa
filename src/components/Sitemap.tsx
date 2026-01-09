import React from 'react';
import { ChevronRight, Home, Info, Briefcase, Car, MapPin, Shield, FileText, Users, Phone } from 'lucide-react';

interface SitemapProps {
  setActiveSection: (section: string) => void;
}

export function Sitemap({ setActiveSection }: SitemapProps) {
  const sitemapData = {
    main: [
      { name: 'Home', section: 'home', icon: Home },
      { name: 'About Us', section: 'about', icon: Info },
      { name: 'Contact Us', section: 'contact', icon: Phone },
      { name: 'Career', section: 'career', icon: Users },
      { name: 'Cities We Serve', section: 'cities', icon: MapPin },
      { name: 'FAQ', section: 'faq', icon: FileText },
    ],
    services: [
      { name: 'All Services', section: 'all-services' },
      { name: 'Corporate Car Hire Services', section: 'service-corporate' },
      { name: 'Employee Transportation Services', section: 'service-employee' },
      { name: 'Event Transportation', section: 'service-event' },
      { name: 'Conferences and Delegations', section: 'service-conference' },
      { name: 'Hotel Travel Desk', section: 'service-hotel' },
      { name: 'Long Term Lease and Rental', section: 'service-lease' },
      { name: 'Car Hire for Leisure – FIT & GI', section: 'service-leisure' },
      { name: 'Point to Point Car Rental', section: 'service-point' },
    ],
    fleet: {
      sedan: [
        { name: 'Maruti Suzuki Dzire', section: 'car-dezire' },
        { name: 'Hyundai Accent', section: 'car-hyundai-accent' },
        { name: 'Hyundai Aura', section: 'car-hyundai-aura' },
        { name: 'Honda Amaze', section: 'car-honda-amaze' },
        { name: 'Tata Tiago', section: 'car-tata-tiago' },
        { name: 'Honda City', section: 'car-honda-city' },
        { name: 'Maruti Ciaz', section: 'car-maruti-ciaz' },
        { name: 'Hyundai Verna', section: 'car-hyundai-verna' },
        { name: 'Toyota Yaris', section: 'car-toyota-yaris' },
        { name: 'Toyota Corolla Altis', section: 'car-corolla-altis' },
        { name: 'Toyota Camry', section: 'car-toyota-camry' },
      ],
      luxury: [
        { name: 'BMW 3 Series', section: 'car-bmw-3-series' },
        { name: 'BMW 5 Series', section: 'car-bmw-5-series' },
        { name: 'BMW 7 Series', section: 'car-bmw-7-series' },
        { name: 'Audi A4', section: 'car-audi-a4' },
        { name: 'Audi A6', section: 'car-audi-a6' },
        { name: 'Mercedes C-Class', section: 'car-mercedes-c-class' },
        { name: 'Mercedes E-Class', section: 'car-mercedes-e-class' },
        { name: 'Mercedes S-Class', section: 'car-mercedes-s-class' },
      ],
      muv: [
        { name: 'Toyota Innova Crysta', section: 'van-innova-crysta' },
        { name: 'Toyota Innova Hycross', section: 'van-innova-hycross' },
        { name: 'Maruti Invicto', section: 'van-maruti-invicto' },
        { name: 'Maruti Suzuki Ertiga', section: 'van-maruti-ertiga' },
        { name: 'Renault Triber', section: 'van-renault-triber' },
        { name: 'Toyota Rumion', section: 'van-toyota-rumion' },
        { name: 'Maruti Suzuki XL6', section: 'van-maruti-xl6' },
        { name: 'Kia Carens', section: 'van-kia-carens' },
      ],
      van: [
        { name: 'Force Tempo Traveller', section: 'van-tempo-traveller' },
        { name: 'Force Urbania', section: 'van-force-urbania' },
        { name: 'Toyota HiAce', section: 'luxury-van-hiace' },
        { name: 'Mercedes Sprinter', section: 'luxury-van-sprinter' },
        { name: 'Mercedes V-Class', section: 'luxury-van-v-class' },
        { name: 'Volkswagen Crafter', section: 'luxury-van-crafter' },
        { name: 'Force Traveller Commuter', section: 'luxury-van-commuter' },
      ],
    },
    legal: [
      { name: 'Privacy Policy', section: 'privacy-policy' },
      { name: 'Terms of Service', section: 'terms-of-service' },
    ],
  };

  const handleNavigation = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-12 md:py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">Sitemap</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Navigate through all pages of Travel Karmaa - Your trusted car rental service
          </p>
        </div>

        <div className="grid gap-8">
          {/* Main Pages */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Home className="w-6 h-6 text-gray-700" />
              Main Pages
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.main.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.section}
                    onClick={() => handleNavigation(item.section)}
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                  >
                    <IconComponent className="w-5 h-5 text-gray-600 group-hover:text-gray-800" />
                    <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-gray-700" />
              Our Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.services.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Fleet - Sedan Segment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-gray-700" />
              Fleet - Sedan Segment
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.fleet.sedan.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Fleet - Luxury Segment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-gray-700" />
              Fleet - Luxury Segment
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.fleet.luxury.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Fleet - MUV/MPV Segment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-gray-700" />
              Fleet - MUV / MPV Segment
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.fleet.muv.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Fleet - Van & Coach Segment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-gray-700" />
              Fleet - Van & Coach Segment
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.fleet.van.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Legal Pages */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-gray-700" />
              Legal & Policies
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sitemapData.legal.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all duration-200 text-left group"
                >
                  <span className="text-gray-700 group-hover:text-gray-900">{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-12 text-center">
          <button
            onClick={() => handleNavigation('home')}
            className="inline-flex items-center gap-2 bg-gray-800 text-white px-8 py-4 rounded-lg hover:bg-gray-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}