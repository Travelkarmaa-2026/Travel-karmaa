import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Plane, Train, Navigation, Bus } from 'lucide-react';
import { VehicleBookingForm } from './VehicleBookingForm';

interface CityDetailProps {
  city: string;
  setActiveSection: (section: string) => void;
}

export function CityDetail({ city: cityName, setActiveSection }: CityDetailProps) {
  const handleBack = () => {
    setActiveSection('cities');
  };

  // Get icon color based on type
  const getIconColor = (type: string) => {
    switch (type) {
      case 'airport':
        return 'text-[#16A5A5]'; // cyan
      case 'train':
        return 'text-[#dc2626]'; // red
      case 'bus':
        return 'text-[#fbbf24]'; // yellow
      case 'landmark':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  // Get row background color based on type
  const getRowBg = (type: string, index: number) => {
    const isEven = index % 2 === 0;
    switch (type) {
      case 'airport':
        return isEven ? 'bg-cyan-50' : 'bg-white';
      case 'train':
        return isEven ? 'bg-red-50' : 'bg-white';
      case 'bus':
        return isEven ? 'bg-yellow-50' : 'bg-white';
      case 'landmark':
        return isEven ? 'bg-purple-50' : 'bg-white';
      default:
        return isEven ? 'bg-gray-50' : 'bg-white';
    }
  };

  // City data (you can expand this with more comprehensive data)
  const cityData: Record<string, any> = {
    'Mumbai': {
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1080',
      state: 'Maharashtra',
      description: 'Mumbai, the capital of Maharashtra, radiates charm and tranquility. Nestled amidst lush greenery, this city seamlessly blends modernity with a rich historical tapestry. Its cultural vibrancy is exemplified by vibrant festivals like Ganesh Chaturthi, where the community comes together in celebration. The city\'s architectural gems, such as the Gateway of India and Marine Drive, reflect its regal past. With a burgeoning economy and picturesque landscapes, Mumbai is not just a city but an embodiment of harmony and progress.',
      nearestAirport: 'Chhatrapati Shivaji Maharaj International Airport',
      airportCode: 'BOM',
      distanceFromAirport: '28 km',
      railwayStation: 'Mumbai Central Railway Station',
      distanceFromStation: '2.5 km',
      touristPlaces: [
        { name: 'Gateway of India', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=600' },
        { name: 'Marine Drive', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600' },
        { name: 'Elephanta Caves', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600' },
        { name: 'Haji Ali Dargah', image: 'https://images.unsplash.com/photo-1632225474398-fb10e1dce499?w=600' },
        { name: 'Chhatrapati Shivaji Terminus', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=600' },
        { name: 'Juhu Beach', image: 'https://images.unsplash.com/photo-1586276393635-5ecd8a851acc?w=600' }
      ],
      placesToVisit: [
        { name: 'Sanjay Gandhi National Park', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400' },
        { name: 'Siddhivinayak Temple', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
        { name: 'Bandra-Worli Sea Link', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
        { name: 'Colaba Causeway', image: 'https://images.unsplash.com/photo-1529403892377-59a96e107ee3?w=400' }
      ],
      distances: [
        { place: 'Chhatrapati Shivaji Maharaj International Airport', distance: '28 km', duration: '45-60 mins', type: 'airport', icon: 'Plane' },
        { place: 'Mumbai Central Railway Station', distance: '2.5 km', duration: '10-15 mins', type: 'train', icon: 'Train' },
        { place: 'Chhatrapati Shivaji Maharaj Terminus (CST)', distance: '4 km', duration: '15-20 mins', type: 'train', icon: 'Train' },
        { place: 'Mumbai Central ISBT', distance: '3 km', duration: '10-15 mins', type: 'bus', icon: 'Bus' },
        { place: 'Gateway of India', distance: '5 km', duration: '15-20 mins', type: 'landmark', icon: 'MapPin' },
        { place: 'BKC (Business District)', distance: '12 km', duration: '25-30 mins', type: 'landmark', icon: 'MapPin' }
      ]
    },
    'New Delhi': {
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1080',
      state: 'Delhi',
      description: 'New Delhi, the capital city of India, radiates charm and tranquility. Nestled amidst lush greenery and historical monuments, this city seamlessly blends modernity with a rich historical tapestry. Its cultural vibrancy is exemplified by vibrant festivals, where the community comes together in celebration. The city\'s architectural gems, such as India Gate and Red Fort, reflect its regal past. With a burgeoning economy and picturesque landscapes, Delhi is not just a city but an embodiment of harmony and progress.',
      nearestAirport: 'Indira Gandhi International Airport',
      airportCode: 'DEL',
      distanceFromAirport: '16 km',
      railwayStation: 'New Delhi Railway Station',
      distanceFromStation: '1 km',
      touristPlaces: [
        { name: 'India Gate', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600' },
        { name: 'Red Fort', image: 'https://images.unsplash.com/photo-1597075095650-6e879f45e0b8?w=600' },
        { name: 'Qutub Minar', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600' },
        { name: 'Lotus Temple', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=600' },
        { name: 'Humayun\'s Tomb', image: 'https://images.unsplash.com/photo-1632225474398-fb10e1dce499?w=600' },
        { name: 'Akshardham Temple', image: 'https://images.unsplash.com/photo-1586276393635-5ecd8a851acc?w=600' }
      ],
      placesToVisit: [
        { name: 'Chandni Chowk', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400' },
        { name: 'Jama Masjid', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
        { name: 'Connaught Place', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
        { name: 'Lodhi Gardens', image: 'https://images.unsplash.com/photo-1529403892377-59a96e107ee3?w=400' }
      ],
      distances: [
        { place: 'Indira Gandhi International Airport', distance: '16 km', duration: '30-40 mins', type: 'airport', icon: 'Plane' },
        { place: 'New Delhi Railway Station', distance: '1 km', duration: '5-10 mins', type: 'train', icon: 'Train' },
        { place: 'Old Delhi Railway Station', distance: '4 km', duration: '15-20 mins', type: 'train', icon: 'Train' },
        { place: 'Kashmere Gate ISBT', distance: '5 km', duration: '15-25 mins', type: 'bus', icon: 'Bus' },
        { place: 'India Gate', distance: '3 km', duration: '10-15 mins', type: 'landmark', icon: 'MapPin' },
        { place: 'Connaught Place', distance: '2 km', duration: '8-12 mins', type: 'landmark', icon: 'MapPin' }
      ]
    },
    'Bangalore': {
      image: 'https://images.unsplash.com/photo-1707247111403-c9a0cf872fee?w=1080',
      state: 'Karnataka',
      description: 'Bangalore, the capital of Karnataka, radiates charm and tranquility. Nestled amidst lush greenery, this city seamlessly blends modernity with a rich historical tapestry. Its cultural vibrancy is exemplified by vibrant festivals, where the community comes together in celebration. The city\'s architectural gems and technological prowess reflect its progressive nature. With a burgeoning economy and picturesque landscapes, Bangalore is not just a city but an embodiment of harmony and progress.',
      nearestAirport: 'Kempegowda International Airport',
      airportCode: 'BLR',
      distanceFromAirport: '40 km',
      railwayStation: 'Bangalore City Railway Station',
      distanceFromStation: '3 km',
      touristPlaces: [
        { name: 'Lalbagh Botanical Garden', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600' },
        { name: 'Bangalore Palace', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600' },
        { name: 'Cubbon Park', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=600' },
        { name: 'Vidhana Soudha', image: 'https://images.unsplash.com/photo-1632225474398-fb10e1dce499?w=600' },
        { name: 'ISKCON Temple', image: 'https://images.unsplash.com/photo-1586276393635-5ecd8a851acc?w=600' },
        { name: 'Nandi Hills', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600' }
      ],
      placesToVisit: [
        { name: 'Bannerghatta National Park', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400' },
        { name: 'Tipu Sultan\'s Palace', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
        { name: 'Commercial Street', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
        { name: 'UB City Mall', image: 'https://images.unsplash.com/photo-1529403892377-59a96e107ee3?w=400' }
      ],
      distances: [
        { place: 'Kempegowda International Airport', distance: '40 km', duration: '60-90 mins', type: 'airport', icon: 'Plane' },
        { place: 'Bangalore City Railway Station', distance: '3 km', duration: '10-15 mins', type: 'train', icon: 'Train' },
        { place: 'Yeshwantpur Railway Station', distance: '12 km', duration: '25-30 mins', type: 'train', icon: 'Train' },
        { place: 'Kempegowda Bus Station (Majestic)', distance: '4 km', duration: '12-18 mins', type: 'bus', icon: 'Bus' },
        { place: 'MG Road', distance: '2 km', duration: '8-12 mins', type: 'landmark', icon: 'MapPin' },
        { place: 'Electronic City', distance: '22 km', duration: '35-45 mins', type: 'landmark', icon: 'MapPin' }
      ]
    },
    'Agartala': {
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080',
      state: 'Tripura',
      description: 'Agartala, the capital of Tripura, radiates charm and tranquility. Nestled amidst lush greenery, this city seamlessly blends modernity with a rich historical tapestry. Its cultural vibrancy is exemplified by vibrant festivals like Durga Puja and Diwali, where the community comes together in celebration. Agartala\'s welcoming locals contribute to its warm atmosphere, making visitors feel right at home. The city\'s architectural gems, such as the Ujjayanta Palace, reflect its regal past. With a burgeoning economy and picturesque landscapes, Agartala is not just a city but an embodiment of harmony and progress.',
      nearestAirport: 'Maharaja Bir Bikram Airport',
      airportCode: 'IXA',
      distanceFromAirport: '14 km',
      railwayStation: 'Agartala Railway Station',
      distanceFromStation: '5.5 km',
      touristPlaces: [
        { name: 'Ujjayanta Palace', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600' },
        { name: 'Neermahal', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=600' },
        { name: 'Tripura Sundari Temple', image: 'https://images.unsplash.com/photo-1632225474398-fb10e1dce499?w=600' },
        { name: 'Sepahijala Wildlife Sanctuary', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600' },
        { name: 'Unakoti', image: 'https://images.unsplash.com/photo-1586276393635-5ecd8a851acc?w=600' },
        { name: 'Heritage Park', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600' }
      ],
      placesToVisit: [
        { name: 'Kamalasagar', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400' },
        { name: 'Pilak', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
        { name: 'Jampui Hills', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
        { name: 'Dumboor Lake', image: 'https://images.unsplash.com/photo-1529403892377-59a96e107ee3?w=400' }
      ],
      distances: [
        { place: 'Maharaja Bir Bikram Airport', distance: '14 km', duration: '25-30 mins', type: 'airport', icon: 'Plane' },
        { place: 'Agartala Railway Station', distance: '5.5 km', duration: '15-20 mins', type: 'train', icon: 'Train' },
        { place: 'Agartala Motor Stand (ISBT)', distance: '3 km', duration: '10-12 mins', type: 'bus', icon: 'Bus' },
        { place: 'Ujjayanta Palace', distance: '2 km', duration: '8-10 mins', type: 'landmark', icon: 'MapPin' },
        { place: 'Heritage Park', distance: '4 km', duration: '12-15 mins', type: 'landmark', icon: 'MapPin' },
        { place: 'MBB College Chowmuhani', distance: '1.5 km', duration: '5-8 mins', type: 'landmark', icon: 'MapPin' }
      ]
    }
  };

  // Get city data or use default
  const city = cityData[cityName] || {
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080',
    state: 'India',
    description: `${cityName}, located in India, is a vibrant city that seamlessly blends modernity with rich cultural heritage. The city is known for its architectural landmarks, bustling markets, and warm hospitality. With excellent connectivity and growing infrastructure, ${cityName} serves as an important hub for business and tourism.`,
    nearestAirport: `${cityName} International Airport`,
    airportCode: 'N/A',
    distanceFromAirport: 'Contact us for details',
    railwayStation: `${cityName} Railway Station`,
    distanceFromStation: 'Contact us for details',
    touristPlaces: [
      { name: 'Historic Monument', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600' },
      { name: 'City Center', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=600' },
      { name: 'Cultural Site', image: 'https://images.unsplash.com/photo-1632225474398-fb10e1dce499?w=600' },
      { name: 'Shopping District', image: 'https://images.unsplash.com/photo-1586276393635-5ecd8a851acc?w=600' },
      { name: 'Religious Place', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600' },
      { name: 'Park & Gardens', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600' }
    ],
    placesToVisit: [
      { name: 'Attraction 1', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400' },
      { name: 'Attraction 2', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
      { name: 'Attraction 3', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
      { name: 'Attraction 4', image: 'https://images.unsplash.com/photo-1529403892377-59a96e107ee3?w=400' }
    ],
    distances: [
      { place: 'Airport', distance: '15 km', duration: '30 mins', type: 'airport', icon: 'Plane' },
      { place: 'Railway Station', distance: '5 km', duration: '15 mins', type: 'train', icon: 'Train' },
      { place: 'Bus Stand (ISBT)', distance: '3 km', duration: '10 mins', type: 'bus', icon: 'Bus' },
      { place: 'City Center', distance: '2 km', duration: '8 mins', type: 'landmark', icon: 'MapPin' }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${city.image}')` }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - About, City Info, Tourist Places & Distances */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-4">Book your car in {cityName}</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                {city.description}
              </p>
            </Card>

            {/* Available Car Types Table */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Available Car Types & Rates</h2>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#16A5A5] to-[#16A5A5]/80">
                      <th className="text-left py-4 px-4 text-sm text-white">Car Type</th>
                      <th className="text-left py-4 px-4 text-sm text-white">Models Includes</th>
                      <th className="text-left py-4 px-4 text-sm text-white">Starting Rates</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-cyan-50 hover:bg-cyan-100 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Base Category</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Maruti Dezire, Hyundai Aura, Honda Amaze, Tata Tiago</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#16A5A5]">₹2,500 - ₹3,500/day</span>
                      </td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Standard</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Honda City, Maruti Ciaz, Hyundai Verna, Toyota Yaris</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#dc2626]">₹3,500 - ₹5,000/day</span>
                      </td>
                    </tr>
                    <tr className="bg-yellow-50 hover:bg-yellow-100 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Premium</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Toyota Camry, Toyota Corolla Altis, Skoda Superb</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#fbbf24]">₹5,000 - ₹7,000/day</span>
                      </td>
                    </tr>
                    <tr className="bg-purple-50 hover:bg-purple-100 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Luxury</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">BMW 3/5/7 Series, Audi A4/A6, Mercedes C/E/S Class</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-purple-600">₹8,000 - ₹15,000/day</span>
                      </td>
                    </tr>
                    <tr className="bg-cyan-50 hover:bg-cyan-100 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Premium Vans</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Toyota Innova Crysta, Innova Hycross, Maruti Invicto</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#16A5A5]">₹4,000 - ₹6,000/day</span>
                      </td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors border-b border-gray-100">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Luxury Vans</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Mercedes V-Class, Toyota HiAce, Mercedes Sprinter</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#dc2626]">₹10,000 - ₹18,000/day</span>
                      </td>
                    </tr>
                    <tr className="bg-yellow-50 hover:bg-yellow-100 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-800">Tempo Traveller</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">Force Tempo Traveller, Force Urbania (12-20 Seater)</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#fbbf24]">₹5,500 - ₹8,000/day</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-l-4 border-green-600">
                <p className="text-sm text-gray-700">
                  <strong className="text-green-700">💡 Note:</strong> Rates are indicative and may vary based on duration, season, and specific requirements. 
                  All rates include driver charges, fuel, and toll charges. For customized packages and long-term rentals, please contact us.
                </p>
              </div>
            </Card>

            {/* Distance from Different Places */}
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl mb-6">Distance from Different Places</h2>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#fbbf24] to-[#fbbf24]/80">
                      <th className="text-left py-3 px-4 text-sm text-white">Destination</th>
                      <th className="text-left py-3 px-4 text-sm text-white">Distance</th>
                      <th className="text-left py-3 px-4 text-sm text-white">Approx. Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {city.distances?.map((item: any, index: number) => (
                      <tr 
                        key={index} 
                        className={`${getRowBg(item.type, index)} hover:shadow-md transition-all duration-200 border-b border-gray-100`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            {item.icon === 'Plane' && <Plane className={`h-4 w-4 ${getIconColor(item.type)}`} />}
                            {item.icon === 'Train' && <Train className={`h-4 w-4 ${getIconColor(item.type)}`} />}
                            {item.icon === 'Bus' && <Bus className={`h-4 w-4 ${getIconColor(item.type)}`} />}
                            {item.icon === 'MapPin' && <MapPin className={`h-4 w-4 ${getIconColor(item.type)}`} />}
                            <span className="text-sm md:text-base text-gray-800">{item.place}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm md:text-base text-gray-700">{item.distance}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm md:text-base text-gray-600">{item.duration}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-l-4 border-[#16A5A5]">
                <p className="text-sm text-gray-700">
                  <strong className="text-[#16A5A5]">Note:</strong> Distances and durations are approximate and may vary based on traffic conditions and route taken. 
                  For accurate travel planning, please contact us.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form & Places of Tourist Interest */}
          <div className="space-y-6">
            {/* Booking Form - First */}
            <VehicleBookingForm />

            {/* Places of Tourist Interest - Second */}
            <Card className="p-6">
              <h3 className="text-lg mb-4">Places of Tourist Interest</h3>
              <div className="grid grid-cols-1 gap-3">
                {city.touristPlaces.map((place: any, index: number) => (
                  <div key={index} className="relative h-32 rounded-lg overflow-hidden group cursor-pointer">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundImage: `url('${place.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white text-sm">{place.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}