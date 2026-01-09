import React from 'react';
import { Building2 } from 'lucide-react';
import cumminsLogo from 'figma:asset/01a1c4bbd6bc7f26ddcae5dd1ecf6b9750ccffb9.png';
import hclLogo from 'figma:asset/692670e31dc958092fe950201e85f7ce5c330b1a.png';
import worldBankLogo from 'figma:asset/8e8fd94695f5cb45db8d1cb351d6c1b79a906907.png';
import thomasCookLogo from 'figma:asset/3043552bd341254e6e7f1df86adea009a90e906a.png';
import tvsLogo from 'figma:asset/2bf605ba2804b4fbbf6b7153b3f3e50e08b825e4.png';
import tataElectronicsLogo from 'figma:asset/1a8be65d2dda3920839240be05b3eccb5c778e06.png';
import sotcLogo from 'figma:asset/56d85166a55f497b18a490f9f54e02140714fba8.png';
import dnataLogo from 'figma:asset/4a9d9dcb979de75e66a342193bad6d41b9c591a8.png';

export function OurClients() {
  const clients = [
    { name: 'Cummins', logo: cumminsLogo },
    { name: 'HCL Technologies', logo: hclLogo },
    { name: 'The World Bank', logo: worldBankLogo },
    { name: 'Thomas Cook', logo: thomasCookLogo },
    { name: 'TVS', logo: tvsLogo },
    { name: 'TATA Electronics', logo: tataElectronicsLogo },
    { name: 'SOTC', logo: sotcLogo },
    { name: 'dnata', logo: dnataLogo },
  ];

  // Duplicate clients array for seamless loop
  const allClients = [...clients, ...clients];

  return (
    <section className="py-8 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl mb-2">
            Our <span className="text-[#16A5A5]">Trusted</span> Clients
          </h2>
          <p className="text-sm md:text-base text-gray-600">
            Serving leading organizations across India
          </p>
        </div>

        {/* Clients Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {allClients.map((client, index) => (
              <div key={index} className="flex-shrink-0 px-6 py-4 w-48">
                <div className="flex items-center justify-center h-20">
                  <img 
                    src={client.logo} 
                    alt={client.name}
                    className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 md:mt-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[#16A5A5]/30">
            <Building2 className="w-4 h-4 text-[#16A5A5]" />
            <span className="text-sm text-gray-700">
              Trusted by <span className="text-[#16A5A5]">500+</span> Corporate Clients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}