import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import jaipurImage from 'figma:asset/de8ca39804bdf2e2dc1d52907508afb342d8ed45.png';
import amritsarImage from 'figma:asset/ee4f64b0e0a876c5c6644186957c402942fda34a.png';
import hyderabadImage from 'figma:asset/1b82c665377366c7d35b3499dbf753b4bac47573.png';
import udaipurImage from 'figma:asset/ff12a0b69b929cf2fa9c65c2de3484c13d2a5b4a.png';
import mysoreImage from 'figma:asset/aaa2ad29a0638b1ab063a918833b56d5704e7247.png';

export function ExploreIndia({ setActiveSection, onSelectCity, onBookNow }: { setActiveSection?: (section: string) => void; onSelectCity?: (city: string) => void; onBookNow?: () => void }) {
  const allCities = [
    {
      name: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80',
      gradient: 'from-purple-900/70 to-blue-900/60'
    },
    {
      name: 'New Delhi',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
      gradient: 'from-red-900/70 to-orange-900/60'
    },
    {
      name: 'Jaipur',
      image: jaipurImage,
      gradient: 'from-pink-900/70 to-red-900/60'
    },
    {
      name: 'Agra',
      image: 'https://images.unsplash.com/photo-1576135872771-b3205260262f?w=800&q=80',
      gradient: 'from-blue-800/70 to-indigo-900/60'
    },
    {
      name: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&q=80',
      gradient: 'from-green-900/70 to-teal-900/60'
    },
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
      gradient: 'from-orange-900/70 to-yellow-800/60'
    },
    {
      name: 'Udaipur',
      image: udaipurImage,
      gradient: 'from-indigo-900/70 to-purple-800/60'
    },
    {
      name: 'Varanasi',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80',
      gradient: 'from-amber-900/70 to-orange-900/60'
    },
    {
      name: 'Chennai',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
      gradient: 'from-blue-900/70 to-cyan-800/60'
    },
    {
      name: 'Kolkata',
      image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80',
      gradient: 'from-gray-900/70 to-slate-800/60'
    },
    {
      name: 'Hyderabad',
      image: hyderabadImage,
      gradient: 'from-violet-900/70 to-purple-900/60'
    },
    {
      name: 'Amritsar',
      image: amritsarImage,
      gradient: 'from-yellow-900/70 to-amber-800/60'
    },
    {
      name: 'Pune',
      image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&q=80',
      gradient: 'from-emerald-900/70 to-green-800/60'
    },
    {
      name: 'Kochi',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
      gradient: 'from-teal-900/70 to-cyan-800/60'
    },
    {
      name: 'Mysore',
      image: mysoreImage,
      gradient: 'from-rose-900/70 to-pink-800/60'
    }
  ];

  // Divide cities into 3 rows
  const row1 = allCities.slice(0, 5);
  const row2 = allCities.slice(5, 10);
  const row3 = allCities.slice(10, 15);

  return (
    <section className="py-8 md:py-12 bg-gray-50 overflow-hidden">
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 mb-6 md:mb-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-3 text-gray-800">
            Explore India On <span className="bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-medium">Wheels</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the beauty and diversity of India with our premium car rental services. 
            From bustling metros to heritage cities, travel in comfort and style.
          </p>
        </div>
      </div>

      {/* Full Width Horizontal Scrolling Rows */}
      <div className="space-y-3 mb-8">
        {/* Row 1 - Scroll Left */}
        <ScrollingRow cities={row1} direction="left" rowIndex={0} onSelectCity={onSelectCity} />
        
        {/* Row 2 - Scroll Right */}
        <ScrollingRow cities={row2} direction="right" rowIndex={1} onSelectCity={onSelectCity} />
        
        {/* Row 3 - Scroll Left */}
        <ScrollingRow cities={row3} direction="left" rowIndex={2} onSelectCity={onSelectCity} />
      </div>

      {/* CTA Section */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
        <div className="text-center">
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-xl md:text-2xl mb-4 text-gray-800">
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-600 mb-6">
              Book your premium car rental service today and explore India with comfort and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-[#dc2427] to-[#a01d1f] hover:shadow-lg hover:shadow-[#dc2427]/30 hover:scale-105 transition-all duration-300 text-white px-6 py-3" onClick={onBookNow}>
                Book Now
              </Button>
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10 px-6 py-3"
                onClick={() => setActiveSection && setActiveSection('cities')}
              >
                View All Cities
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollingRow({ cities, direction, rowIndex, onSelectCity }: { cities: any[]; direction: 'left' | 'right'; rowIndex: number; onSelectCity?: (city: string) => void }) {
  const [isPaused, setIsPaused] = React.useState(false);
  
  // Duplicate cities for infinite scroll effect
  const duplicatedCities = [...cities, ...cities, ...cities];
  
  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className="flex gap-5"
        style={{ 
          animation: direction === 'left' 
            ? 'scroll-left 80s linear infinite' 
            : 'scroll-right 80s linear infinite',
          width: 'max-content',
          animationPlayState: isPaused ? 'paused' : 'running'
        }}
      >
        {duplicatedCities.map((city, index) => (
          <CityCard key={`${city.name}-${index}`} city={city} onSelectCity={onSelectCity} />
        ))}
      </div>
    </div>
  );
}

function CityCard({ city, onSelectCity }: { city: any; onSelectCity?: (city: string) => void }) {
  return (
    <Card 
      onClick={() => onSelectCity?.(city.name)}
      className="relative overflow-hidden group cursor-pointer transition-all duration-500 shadow-lg hover:shadow-2xl rounded-2xl border-0 flex-shrink-0"
      style={{ 
        width: '350px',
        height: '200px'
      }}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `url('${city.image}')`
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${city.gradient} group-hover:opacity-80 transition-opacity duration-300`} />
      <div className="absolute inset-0 flex items-end p-5">
        <div className="text-white transform transition-all duration-300 group-hover:translate-y-[-4px]">
          <h3 className="text-xl md:text-2xl mb-1">
            {city.name}
          </h3>
          <p className="text-xs md:text-sm opacity-90 transition-opacity duration-300 group-hover:opacity-100">
            Premium car rentals available
          </p>
        </div>
      </div>
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
          <ArrowRight className="h-4 w-4 text-white" />
        </div>
      </div>
    </Card>
  );
}