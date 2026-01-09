import React, { useState, useEffect, useRef } from 'react';
import { Card } from './ui/card';
import { Users, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Import vehicle images - SEDAN
import marutiDezireImg from 'figma:asset/5d084e7bff68bffe916b99cf99e78c8baa9a211d.png';
import hondaAmazeImg from 'figma:asset/c0b6e13a74c6eaf8eb1bc630c595a4167ae3a59c.png';
import hyundaiAuraImg from 'figma:asset/4884c68d753211b517c328836c809dc40cf0b74a.png';
import hyundaiAccentImg from 'figma:asset/2077cb7a6853513977dd3cd982d94655fec882c8.png';
import tataTiagoImg from 'figma:asset/66c10e84844c10ffa4f130290674878ee84e42f3.png';
import hondaCityImg from 'figma:asset/ab1cc57c871a666d0a7f2cbf1fac4cbd16e85f91.png';
import hyundaiVernaImg from 'figma:asset/b60d42e119e242f59722bacf8fef737a5f89666a.png';
import marutiCiazImg from 'figma:asset/981b7618a706d71963d085cef0e166c465fbb052.png';
import volkswagenVirtusImg from 'figma:asset/ea4d57c20cb836198359d9f8459e270c5bad9dc5.png';
import toyotaYarisImg from 'figma:asset/03a64cbb9c8a3a4841531a0b07dd40dca6e1ce76.png';
import toyotaCorollaAltisImg from 'figma:asset/d117e2c0a11acb0247a938ead6270e28fcaad57d.png';
import skodaSlaviaImg from 'figma:asset/9cce00ee47359a9ece78cc23285d8ccc5ad5c404.png';
import skodaOctaviaImg from 'figma:asset/3f5c922ece219f8369e7c4622a4e9bef81a5ccfd.png';
import hyundaiElantraImg from 'figma:asset/1d76b0ac181b14578c5a4044764cc4e8c886e01e.png';
import mercedesCClassImg from 'figma:asset/bf6e63f530aa7d32d13c2e9b3c71893e99539b77.png';
import bmw3SeriesImg from 'figma:asset/df821208f708e3dbba06205a21e0315de9229ede.png';

// Import vehicle images - SUV  
import hyundaiCretaImg from 'figma:asset/317a52ab5c9564387c07d8e72e30b5a37cd0eb9b.png';
import kiaSonetImg from 'figma:asset/02c7e5909c51a891aa29c0ecc7fa89be9895f798.png';
import hyundaiVenueImg from 'figma:asset/5f6af8902d653090715d803a5ef7276d88218437.png';
import marutiGrandVitaraImg from 'figma:asset/092e0a28cb8cff99edd5fbe509b9cd17a3b99f1b.png';
import kiaSelectosImg from 'figma:asset/10f61156ff9cc8988a54ac7c29fc874cfb298eeb.png';
import mgAstorImg from 'figma:asset/980857f4de15e8133fe96ccc6af2fe5aed8afe1e.png';
import bmwX3Img from 'figma:asset/dfc2c674f82f26d243de57cafee4bf0bed0ed481.png';
import audiQ5Img from 'figma:asset/4d4dd0e135b54dca962fd2bde57f06b20ae3b6a3.png';
import mercedesGLSImg from 'figma:asset/2f13e76fa1dcbb8402efe7f2238228993633f355.png';
import mercedesGLCImg from 'figma:asset/2b94c4d9c01e74af5e48f50ebc24cd5e7ecc6ce8.png';
import skodaKodiaqImg from 'figma:asset/071724db57356fb50dbb0dacdc1be520a87bd495.png';
import bmwX5Img from 'figma:asset/a9761ba76aced37a4b0c2ad9df320a52c4a43d85.png';
import bmwX7Img from 'figma:asset/00a42b5ad4f8183c2678dbe4ee2db4558ced4b91.png';
import audiQ7Img from 'figma:asset/6545b93488aef922a62358608d46379e32491941.png';
import audiQ8Img from 'figma:asset/2a66607d6bff01605a29a32b9e2464d60285fe0a.png';

// Import vehicle images - MUV/MPV
import marutiErtigaImg from 'figma:asset/34c83b1749365612f95ff153bff89b453d378083.png';
import marutiXL6Img from 'figma:asset/a18a454852a9eca1a535db0a3499e307a1bce61b.png';
import toyotaRumionImg from 'figma:asset/b6146978d21a42f584584d290c51e991180bb33a.png';
import kiaCarensImg from 'figma:asset/b6146978d21a42f584584d290c51e991180bb33a.png';
import toyotaInnovaCrystaImg from 'figma:asset/8eddd13caf3f2bfd3bbfc7e08b0e554f0dd871ac.png';
import toyotaInnovaHycrossImg from 'figma:asset/bdf39fca374c528bd370f653bc028b991bfd2746.png';
import kiaCarnivalImg from 'figma:asset/d18d4937e5bb090b78b17e0e6e4668bab39b1224.png';
import marutiInvictoImg from 'figma:asset/9585c5491874984553f763ef5237a354eea3b934.png';
import toyotaVellfireImg from 'figma:asset/afe663e0154f06328f1fe8ce94585e50f8a1a12b.png';

// Import vehicle images - VAN
import forceTravellerCommuterImg from 'figma:asset/d212bca84fc6a996d9219b5cf7db3ae21a85a510.png';
import forceUrbaniaImg from 'figma:asset/85647f38224e1f44c6ce5f8817d3ee898e5aae85.png';
import toyotaCommuterImg from 'figma:asset/b41476f75b8df8ea2715478c4cc072df149e84d9.png';
import toyotaHiAceImg from 'figma:asset/b587a9281fb503043bb466b423d4a28cc00120db.png';
import mercedesVClassImg from 'figma:asset/9a277f87b508bccb6d129746691f949b46ddeea2.png';
import mercedesSprinterImg from 'figma:asset/c348a0e691a9eb582db7accad7488de106442313.png';
import volkswagenCrafterImg from 'figma:asset/0c6e165bca7df936717779836f948a233e437eac.png';
import isuzuPremiumCustomizedImg from 'figma:asset/8e4fe63a1a4ea831015d65c4829af8b427ec9d40.png';
import tataWingerImg from 'figma:asset/825528eae30a7ea1004ebc911c89d35aeddd2adf.png';

// Import vehicle images - COACH
import ashokLeylandDostImg from 'figma:asset/e7fa2ea6bef277c65ae316c9438b7dc58c6d8a4f.png';
import swarajMazdaSamratImg from 'figma:asset/89bf42f2db43d2ca255770d2127c9f8425988845.png';
import ashokLeyland1620Img from 'figma:asset/0f7768657cfa120de74a5c4ecdda247162638790.png';
import ashokLeylandLynxImg from 'figma:asset/c75532bfe86b6eccda2f5d37e938238be4b60373.png';
import eicherSkyline3540Img from 'figma:asset/a3f2ea10d12296e48c99e125de7d772e32c09bcf.png';
import tataStarBusStaffImg from 'figma:asset/1c92463f563e0dbce49b47b95fe4ef42a776b87a.png';
import ashokLeylandOysterStaffImg from 'figma:asset/9be0b0a101d53db22eb0b7890b9040a878ca281c.png';
import eicherSkylineStaffImg from 'figma:asset/a3f2ea10d12296e48c99e125de7d772e32c09bcf.png';
import smlIsuzuStaffImg from 'figma:asset/dac989f6993a3be9e5ea06ecb5caa96fa1897435.png';
import tataStarBusImg from 'figma:asset/1c92463f563e0dbce49b47b95fe4ef42a776b87a.png';
import tataLPOImg from 'figma:asset/b0eabae10861dc63d83493bb8661401f091f6ffc.png';
import ashokLeylandVikingImg from 'figma:asset/91fadcab2291ac35696ed817e21b85ed5f6b4ae7.png';
import eicherSkylineProImg from 'figma:asset/da0b0d303d588274ead912ff2bee4cc04ab7e8f5.png';

// Unsplash constants for vehicles without Figma assets
const placeholderForceTempoTraveller = 'https://images.unsplash.com/photo-1748478782232-da5c4eaa0bf3?w=400';
const placeholderTataMagna = 'https://images.unsplash.com/photo-1766086884960-6391c83b3b44?w=400';
const placeholderVolvoMultiAxle = 'https://images.unsplash.com/photo-1634981297325-fbb675134d5a?w=400';
const placeholderCOACH = 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400';

export function AllFleet({ setActiveSection, onBookNow, initialCategory = 'all' }: { setActiveSection: (section: string) => void; onBookNow?: () => void; initialCategory?: string }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Update selectedCategory when initialCategory changes
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Scroll to category section when selectedCategory changes
  useEffect(() => {
    if (selectedCategory !== 'all' && categoryRefs.current[selectedCategory]) {
      // Small delay to ensure content is rendered
      setTimeout(() => {
        categoryRefs.current[selectedCategory]?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });
      }, 100);
    } else if (selectedCategory === 'all') {
      // Scroll to top when showing all vehicles
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedCategory]);

  // Vehicle data organized by category
  const vehicleData = {
    sedan: {
      name: 'SEDAN',
      description: 'Perfect for business travel and executive comfort',
      subcategories: {
        'Entry-Level Sedans': [
          { name: 'Tata Tiago', capacity: '4+1', route: 'fleet-tata-tiago', image: tataTiagoImg },
          { name: 'Maruti Dzire', capacity: '4+1', route: 'fleet-maruti-dezire', image: marutiDezireImg },
          { name: 'Honda Amaze', capacity: '4+1', route: 'fleet-honda-amaze', image: hondaAmazeImg },
          { name: 'Hyundai Aura', capacity: '4+1', route: 'fleet-hyundai-aura', image: hyundaiAuraImg },
          { name: 'Hyundai Accent', capacity: '4+1', route: 'fleet-hyundai-accent', image: hyundaiAccentImg }
        ],
        'Mid-Range Sedans': [
          { name: 'Honda City', capacity: '4+1', route: 'fleet-honda-city', image: hondaCityImg },
          { name: 'Hyundai Verna', capacity: '4+1', route: 'fleet-hyundai-verna', image: hyundaiVernaImg },
          { name: 'Maruti Ciaz', capacity: '4+1', route: 'fleet-maruti-ciaz', image: marutiCiazImg },
          { name: 'Skoda Slavia', capacity: '4+1', route: 'fleet-skoda-slavia', image: skodaSlaviaImg },
          { name: 'Volkswagen Virtus', capacity: '4+1', route: 'fleet-volkswagen-virtus', image: volkswagenVirtusImg }
        ],
        'Premium Sedans': [
          { name: 'Toyota Yaris', capacity: '4+1', route: 'fleet-toyota-yaris', image: toyotaYarisImg },
          { name: 'Toyota Corolla Altis', capacity: '4+1', route: 'fleet-toyota-corolla-altis', image: toyotaCorollaAltisImg },
          { name: 'Skoda Octavia', capacity: '4+1', route: 'fleet-skoda-octavia', image: skodaOctaviaImg },
          { name: 'Hyundai Elantra', capacity: '4+1', route: 'fleet-hyundai-elantra', image: hyundaiElantraImg }
        ],
        'Luxury Sedans': [
          { name: 'Mercedes C-Class', capacity: '4+1', route: 'fleet-mercedes-c-class', image: mercedesCClassImg },
          { name: 'BMW 3 Series', capacity: '4+1', route: 'fleet-bmw-3-series', image: bmw3SeriesImg }
        ]
      }
    },
    suv: {
      name: 'SUV',
      description: 'Ideal for family outings and off-road adventures',
      subcategories: {
        'Compact SUVs': [
          { name: 'Hyundai Creta', capacity: '5+1', route: 'fleet-hyundai-creta', image: hyundaiCretaImg },
          { name: 'Kia Sonet', capacity: '5+1', route: 'fleet-kia-sonet', image: kiaSonetImg },
          { name: 'Hyundai Venue', capacity: '5+1', route: 'fleet-hyundai-venue', image: hyundaiVenueImg },
          { name: 'Maruti Grand Vitara', capacity: '5+1', route: 'fleet-maruti-grand-vitara', image: marutiGrandVitaraImg },
          { name: 'Kia Selectos', capacity: '5+1', route: 'fleet-kia-selectos', image: kiaSelectosImg }
        ],
        'Mid-Range SUVs': [
          { name: 'MG Astor', capacity: '5+1', route: 'fleet-mg-astor', image: mgAstorImg },
          { name: 'BMW X3', capacity: '5+1', route: 'fleet-bmw-x3', image: bmwX3Img },
          { name: 'Audi Q5', capacity: '5+1', route: 'fleet-audi-q5', image: audiQ5Img }
        ],
        'Luxury SUVs': [
          { name: 'Mercedes GLS', capacity: '5+1', route: 'fleet-mercedes-benz-gls', image: mercedesGLSImg },
          { name: 'Mercedes GLC', capacity: '5+1', route: 'fleet-mercedes-benz-glc', image: mercedesGLCImg },
          { name: 'Skoda Kodiaq', capacity: '5+1', route: 'fleet-skoda-kodiaq', image: skodaKodiaqImg },
          { name: 'BMW X5', capacity: '5+1', route: 'fleet-bmw-x5', image: bmwX5Img },
          { name: 'BMW X7', capacity: '5+1', route: 'fleet-bmw-x7', image: bmwX7Img },
          { name: 'Audi Q7', capacity: '5+1', route: 'fleet-audi-q7', image: audiQ7Img },
          { name: 'Audi Q8', capacity: '5+1', route: 'fleet-audi-q8', image: audiQ8Img }
        ]
      }
    },
    muvmpv: {
      name: 'MUV/MPV',
      description: 'Spacious vehicles for family trips and group travel',
      subcategories: {
        'Compact MUV/MPV': [
          { name: 'Maruti Ertiga', capacity: '6+1', route: 'fleet-maruti-ertiga', image: marutiErtigaImg },
          { name: 'Maruti XL6', capacity: '6+1', route: 'fleet-maruti-xl6', image: marutiXL6Img },
          { name: 'Toyota Rumion', capacity: '6+1', route: 'fleet-toyota-rumion', image: toyotaRumionImg },
          { name: 'Kia Carens', capacity: '6+1', route: 'fleet-kia-carens', image: kiaCarensImg }
        ],
        'Premium MUV/MPV': [
          { name: 'Toyota Innova Crysta', capacity: '6+1', route: 'fleet-toyota-innova-crysta', image: toyotaInnovaCrystaImg },
          { name: 'Toyota Innova Hycross', capacity: '6+1', route: 'fleet-toyota-innova-hycross', image: toyotaInnovaHycrossImg }
        ],
        'Luxury MUV/MPV': [
          { name: 'Kia Carnival', capacity: '6+1', route: 'fleet-kia-carnival', image: kiaCarnivalImg },
          { name: 'Maruti Invicto', capacity: '6+1', route: 'fleet-maruti-invicto', image: marutiInvictoImg },
          { name: 'Toyota Vellfire', capacity: '6+1', route: 'fleet-toyota-vellfire', image: toyotaVellfireImg }
        ]
      }
    },
    van: {
      name: 'VAN',
      description: 'Perfect for group tours and corporate travel',
      subcategories: {
        'Standard Vans': [
          { name: 'Force Tempo Traveller', capacity: '12+1', route: 'fleet-force-tempo-traveller', image: placeholderForceTempoTraveller },
          { name: 'Force Traveller Commuter', capacity: '13+1', route: 'fleet-force-traveller-commuter', image: forceTravellerCommuterImg },
          { name: 'Force Urbania', capacity: '13+1', route: 'fleet-force-urbania', image: forceUrbaniaImg },
          { name: 'Toyota Commuter', capacity: '14+1', route: 'fleet-toyota-commuter', image: toyotaCommuterImg }
        ],
        'Premium Vans': [
          { name: 'Toyota HiAce', capacity: '14+1', route: 'fleet-toyota-hiace', image: toyotaHiAceImg },
          { name: 'Mercedes V-Class', capacity: '6+1', route: 'fleet-mercedes-v-class', image: mercedesVClassImg },
          { name: 'Mercedes Sprinter', capacity: '14+1', route: 'fleet-mercedes-sprinter', image: mercedesSprinterImg },
          { name: 'Volkswagen Crafter', capacity: '14+1', route: 'fleet-volkswagen-crafter', image: volkswagenCrafterImg }
        ],
        'Luxury Vans': [
          { name: 'Isuzu Premium Customized', capacity: '14+1', route: 'fleet-isuzu-premium-customized', image: isuzuPremiumCustomizedImg },
          { name: 'Tata Winger', capacity: '13+1', route: 'fleet-tata-winger', image: tataWingerImg }
        ]
      }
    },
    coach: {
      name: 'COACH',
      description: 'Large capacity buses for events and corporate transportation',
      subcategories: {
        'Mini Coaches': [
          { name: 'Ashok Leyland Dost', capacity: '17+1', route: 'fleet-ashok-leyland-dost', image: ashokLeylandDostImg },
          { name: 'Swaraj Mazda Samrat', capacity: '18+1', route: 'fleet-swaraj-mazda-samrat', image: swarajMazdaSamratImg },
          { name: 'Tata Magna', capacity: '26+1', route: 'fleet-tata-magna', image: placeholderTataMagna }
        ],
        'Standard Coaches': [
          { name: 'Ashok Leyland 1620', capacity: '32+1', route: 'fleet-ashok-leyland-1620', image: ashokLeyland1620Img },
          { name: 'Ashok Leyland Lynx', capacity: '35+1', route: 'fleet-ashok-leyland-lynx', image: ashokLeylandLynxImg },
          { name: 'Eicher Skyline 3540', capacity: '35+1', route: 'fleet-eicher-skyline-3540', image: eicherSkyline3540Img }
        ],
        'Staff Buses': [
          { name: 'Tata StarBus Staff', capacity: '32+1', route: 'fleet-tata-starbus-staff', image: tataStarBusStaffImg },
          { name: 'Ashok Leyland Oyster Staff', capacity: '35+1', route: 'fleet-ashok-leyland-oyster-staff', image: ashokLeylandOysterStaffImg },
          { name: 'Eicher Skyline Staff', capacity: '35+1', route: 'fleet-eicher-skyline-staff', image: eicherSkylineStaffImg },
          { name: 'SML Isuzu Staff', capacity: '26+1', route: 'fleet-sml-isuzu-staff', image: smlIsuzuStaffImg }
        ],
        'Luxury Coaches': [
          { name: 'Tata StarBus', capacity: '41+1', route: 'fleet-tata-starbus', image: tataStarBusImg },
          { name: 'Tata LPO', capacity: '45+1', route: 'fleet-tata-lpo', image: tataLPOImg },
          { name: 'Ashok Leyland Viking', capacity: '45+1', route: 'fleet-ashok-leyland-viking', image: ashokLeylandVikingImg },
          { name: 'Eicher Skyline Pro', capacity: '45+1', route: 'fleet-eicher-skyline-pro', image: eicherSkylineProImg },
          { name: 'BharatBenz 1623C', capacity: '45+1', route: 'fleet-bharatbenz-1623c', image: placeholderCOACH },
          { name: 'Volvo Multi-Axle', capacity: '49+1', route: 'fleet-volvo-multi-axle', image: placeholderVolvoMultiAxle }
        ]
      }
    }
  };

  const categories = [
    { id: 'all', name: 'All Vehicles' },
    { id: 'sedan', name: 'Sedan' },
    { id: 'suv', name: 'SUV' },
    { id: 'muvmpv', name: 'MUV/MPV' },
    { id: 'van', name: 'VAN' },
    { id: 'coach', name: 'COACH' }
  ];

  const getFilteredVehicles = () => {
    if (selectedCategory === 'all') {
      return vehicleData;
    }
    const categoryKey = selectedCategory as keyof typeof vehicleData;
    if (vehicleData[categoryKey]) {
      return { [selectedCategory]: vehicleData[categoryKey] };
    }
    return vehicleData;
  };

  const filteredData = getFilteredVehicles();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner - Similar to Contact Page */}
      <div className="relative bg-gradient-to-r from-gray-800 to-gray-700 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10 pt-16">
          <h1 className="text-4xl mb-6">Our Fleet</h1>
          <p className="text-base font-light max-w-3xl">
            Explore our comprehensive range of vehicles designed to meet every travel need.
          </p>
          <p className="text-base font-light max-w-3xl mt-2">
            From economical rides to luxury experiences, we have the perfect vehicle for you.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-12">
        {/* Filter Section */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-[#16A5A5] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Categories */}
        {Object.entries(filteredData).map(([key, category]) => (
          <div 
            key={key} 
            className="mb-16"
            ref={(el) => { categoryRefs.current[key] = el; }}
          >
            {/* Category Header */}
            <div className="mb-8">
              <h2 className="text-3xl mb-2 text-gray-800">{category.name}</h2>
              <p className="text-gray-600">{category.description}</p>
            </div>

            {/* Subcategories */}
            {Object.entries(category.subcategories).map(([subName, vehicles]) => (
              <div key={subName} className="mb-12">
                <h3 className="text-xl mb-6 text-gray-700 border-l-4 border-[#16A5A5] pl-4">
                  {subName}
                </h3>

                {/* Vehicle Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {vehicles.map((vehicle, index) => (
                    <Card
                      key={index}
                      className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden"
                      onClick={() => setActiveSection(vehicle.route)}
                    >
                      <div className="relative">
                        {/* Vehicle Image */}
                        <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 h-48 flex items-center justify-center">
                          <ImageWithFallback
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>

                        {/* Vehicle Info */}
                        <div className="p-4">
                          <h4 className="text-lg mb-2 text-gray-800 group-hover:text-[#16A5A5] transition-colors">
                            {vehicle.name}
                          </h4>
                          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span>{vehicle.capacity}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSection(vehicle.route);
                              }}
                              className="text-[#16A5A5] text-sm flex items-center gap-1 hover:gap-2 transition-all"
                            >
                              View Details
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}