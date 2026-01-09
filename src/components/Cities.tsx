import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, MapPin, Phone, Car, Search } from 'lucide-react';
import citiesBannerImage from 'figma:asset/778a033311a2bd61e2a18594f228e22019350f3a.png';
import kolkataImage from 'figma:asset/1512b8a76bd90aff513e9c5ee07a17bde3854749.png';
import nashikImage from 'figma:asset/fd7788a57ba46a29b7b31bae60c552e587f8809e.png';
import aurangabadImage from 'figma:asset/f8865d6140fe57bf931cde278e8cead5dc9b4b4d.png';
import naviMumbaiImage from 'figma:asset/62883043492cff52dd85e4daf741ba72f6150869.png';
import nagpurImage from 'figma:asset/c936728fbe539908e7adfda6ec850315a92052c7.png';
import solapurImage from 'figma:asset/afac0d1e7918f6d48103542c8aa172b23e6da48f.png';
import kolhapurImage from 'figma:asset/5d3a346708338168def727a1ee761573cfe20855.png';
import ahmadnagarImage from 'figma:asset/d4f545506b33547c5de72805a24a011eb03245db.png';
import laturImage from 'figma:asset/8cd104b55ceda9361d12840d567a30e274099e99.png';
import sangliImage from 'figma:asset/ef8116546c184b7e18e2f2978579f48ae5b01eb5.png';
import ratnagiriImage from 'figma:asset/1322996d0a52e1b1562f82638bf430d2a2a97d3d.png';
import suratImage from 'figma:asset/b0775e025d83e70296afd318790541dae5387088.png';
import vadodaraImage from 'figma:asset/8e4bd532fcd71072c38f2daf59662ed0edefc5d5.png';
import rajkotImage from 'figma:asset/619d0e27183a93444dfe06a302ab77c418e0052a.png';
import bhavnagarImage from 'figma:asset/f97720f064229cfdb17bf638ca30a0b622f6a7fe.png';
import jamnagarImage from 'figma:asset/0d29da7e7d37bdd79329c6c682d0591e003c42eb.png';
import gandhinagarImage from 'figma:asset/7f1578f876f00c6cc805522fae30742f30b412af.png';
import anandImage from 'figma:asset/55ec7b42468d06131ab446dae3b43d049d46fe32.png';
import vapiImage from 'figma:asset/9cc32691a6aebb4a9e4a39b958f89214eac4803f.png';
import valsadImage from 'figma:asset/252a000a4b2634f7265b923a291dc67c683a7235.png';
import jaipurImage from 'figma:asset/baaea559c48a766394f8fe6deda9ce5383373c36.png';
import jodhpurImage from 'figma:asset/a8be8095b84ff2335edaa5dfbe28e00faa61a0e9.png';
import udaipurImage from 'figma:asset/b3980f176b5c67f9a2126ba3e59dad1b5c144b67.png';
import ajmerImage from 'figma:asset/f32d27a2e257d2969873aa9e571ccb5b38b76cd5.png';
import kotaImage from 'figma:asset/baa46d550f196f70443e8d5920bcfbd108f2839e.png';
import bikanerImage from 'figma:asset/0aa09d2bb0b6594aa3ee23dcc03b8d13f8fa09a5.png';
import alwarImage from 'figma:asset/5f9d5d8f0459a20f7824a2aa8619f486e77db3a1.png';
import sikarImage from 'figma:asset/9296c2dd7345f66b487821e5e7812a2c38f8bafc.png';
import bharatpurImage from 'figma:asset/a6161a815f23fe1a27d8718db30d558adedbaca0.png';
import lucknowImage from 'figma:asset/bf21eee61e82be8905841afed05d2fcbab826523.png';
import kanpurImage from 'figma:asset/29acffc98ca3e292e2583dba8a849cf319813481.png';

export function Cities({ onBookNow, onSelectCity }: { onBookNow?: () => void; onSelectCity?: (city: string) => void }) {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const cities = [
    // Featured Cities - Tier 1
    { name: 'Mumbai', state: 'Maharashtra', region: 'western', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1080', gradient: 'from-purple-900/70 to-blue-900/60', description: 'Financial capital of India', featured: true },
    { name: 'New Delhi', state: 'Delhi', region: 'northern', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1080', gradient: 'from-red-900/70 to-orange-900/60', description: 'Capital city of India', featured: true },
    { name: 'Bangalore', state: 'Karnataka', region: 'southern', image: 'https://images.unsplash.com/photo-1707247111403-c9a0cf872fee?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Silicon Valley of India', featured: true },
    { name: 'Kolkata', state: 'West Bengal', region: 'eastern', image: kolkataImage, gradient: 'from-yellow-900/70 to-red-900/60', description: 'City of Joy', featured: true },
    { name: 'Chennai', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1717310686662-d1d0ca8427ff?w=1080', gradient: 'from-orange-900/70 to-amber-900/60', description: 'Gateway to South India', featured: true },
    { name: 'Hyderabad', state: 'Telangana', region: 'southern', image: 'https://images.unsplash.com/photo-1663745352553-b74529d4a7f9?w=1080', gradient: 'from-yellow-900/70 to-orange-900/60', description: 'City of Nizams', featured: true },
    { name: 'Pune', state: 'Maharashtra', region: 'western', image: 'https://images.unsplash.com/photo-1709995904988-4a9fd416c5a9?w=1080', gradient: 'from-purple-800/70 to-pink-900/60', description: 'Cultural capital', featured: true },
    
    // Maharashtra
    { name: 'Nagpur', state: 'Maharashtra', region: 'central', image: nagpurImage, gradient: 'from-orange-800/70 to-red-800/60', description: 'Orange City', featured: false },
    { name: 'Nashik', state: 'Maharashtra', region: 'western', image: nashikImage, gradient: 'from-green-800/70 to-teal-800/60', description: 'Wine Capital', featured: false },
    { name: 'Aurangabad', state: 'Maharashtra', region: 'central', image: aurangabadImage, gradient: 'from-amber-800/70 to-orange-800/60', description: 'City of Gates', featured: false },
    { name: 'Thane', state: 'Maharashtra', region: 'western', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1080', gradient: 'from-blue-800/70 to-cyan-800/60', description: 'City of Lakes', featured: false },
    { name: 'Navi Mumbai', state: 'Maharashtra', region: 'western', image: naviMumbaiImage, gradient: 'from-indigo-800/70 to-purple-800/60', description: 'Planned City', featured: false },
    { name: 'Solapur', state: 'Maharashtra', region: 'western', image: solapurImage, gradient: 'from-rose-800/70 to-pink-800/60', description: 'Textile Hub', featured: false },
    { name: 'Kolhapur', state: 'Maharashtra', region: 'western', image: kolhapurImage, gradient: 'from-yellow-800/70 to-amber-800/60', description: 'Historical City', featured: false },
    { name: 'Ahmednagar', state: 'Maharashtra', region: 'western', image: ahmadnagarImage, gradient: 'from-amber-900/70 to-orange-900/60', description: 'Cantonment City', featured: false },
    { name: 'Latur', state: 'Maharashtra', region: 'central', image: laturImage, gradient: 'from-purple-900/70 to-pink-900/60', description: 'Sugar Bowl', featured: false },
    { name: 'Sangli', state: 'Maharashtra', region: 'western', image: sangliImage, gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Turmeric City', featured: false },
    { name: 'Ratnagiri', state: 'Maharashtra', region: 'western', image: ratnagiriImage, gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Mango Hub', featured: false },
    
    // Gujarat
    { name: 'Ahmedabad', state: 'Gujarat', region: 'western', image: 'https://images.unsplash.com/photo-1600238323632-0e514bebf8e6?w=1080', gradient: 'from-cyan-900/70 to-blue-900/60', description: 'Commercial capital', featured: true },
    { name: 'Surat', state: 'Gujarat', region: 'western', image: suratImage, gradient: 'from-emerald-800/70 to-green-800/60', description: 'Diamond City', featured: false },
    { name: 'Vadodara', state: 'Gujarat', region: 'western', image: vadodaraImage, gradient: 'from-violet-800/70 to-purple-800/60', description: 'Cultural Capital', featured: false },
    { name: 'Rajkot', state: 'Gujarat', region: 'western', image: rajkotImage, gradient: 'from-blue-800/70 to-indigo-800/60', description: 'Industrial Hub', featured: false },
    { name: 'Bhavnagar', state: 'Gujarat', region: 'western', image: bhavnagarImage, gradient: 'from-teal-800/70 to-cyan-800/60', description: 'Coastal City', featured: false },
    { name: 'Jamnagar', state: 'Gujarat', region: 'western', image: jamnagarImage, gradient: 'from-orange-800/70 to-red-800/60', description: 'Brass City', featured: false },
    { name: 'Gandhinagar', state: 'Gujarat', region: 'western', image: gandhinagarImage, gradient: 'from-green-800/70 to-emerald-800/60', description: 'Capital of Gujarat', featured: false },
    { name: 'Anand', state: 'Gujarat', region: 'western', image: anandImage, gradient: 'from-slate-800/70 to-gray-800/60', description: 'Milk Capital', featured: false },
    { name: 'Vapi', state: 'Gujarat', region: 'western', image: vapiImage, gradient: 'from-gray-900/70 to-slate-900/60', description: 'Industrial Hub', featured: false },
    { name: 'Valsad', state: 'Gujarat', region: 'western', image: valsadImage, gradient: 'from-green-900/70 to-emerald-900/60', description: 'Fruit Bowl', featured: false },
    
    // Rajasthan
    { name: 'Jaipur', state: 'Rajasthan', region: 'northern', image: jaipurImage, gradient: 'from-pink-900/70 to-red-900/60', description: 'The Pink City', featured: true },
    { name: 'Jodhpur', state: 'Rajasthan', region: 'northern', image: jodhpurImage, gradient: 'from-blue-900/70 to-indigo-900/60', description: 'The Blue City', featured: false },
    { name: 'Udaipur', state: 'Rajasthan', region: 'northern', image: udaipurImage, gradient: 'from-teal-900/70 to-cyan-900/60', description: 'City of Lakes', featured: false },
    { name: 'Ajmer', state: 'Rajasthan', region: 'northern', image: ajmerImage, gradient: 'from-amber-900/70 to-yellow-900/60', description: 'Holy City', featured: false },
    { name: 'Kota', state: 'Rajasthan', region: 'northern', image: kotaImage, gradient: 'from-purple-900/70 to-pink-900/60', description: 'Education Hub', featured: false },
    { name: 'Bikaner', state: 'Rajasthan', region: 'northern', image: bikanerImage, gradient: 'from-orange-900/70 to-red-900/60', description: 'Desert City', featured: false },
    { name: 'Alwar', state: 'Rajasthan', region: 'northern', image: alwarImage, gradient: 'from-red-900/70 to-pink-900/60', description: 'Tiger Gate', featured: false },
    { name: 'Sikar', state: 'Rajasthan', region: 'northern', image: sikarImage, gradient: 'from-indigo-900/70 to-purple-900/60', description: 'Shekhawati', featured: false },
    { name: 'Bharatpur', state: 'Rajasthan', region: 'northern', image: bharatpurImage, gradient: 'from-green-900/70 to-teal-900/60', description: 'Bird Paradise', featured: false },
    
    // Uttar Pradesh
    { name: 'Agra', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1576135872771-b3205260262f?w=1080', gradient: 'from-blue-800/70 to-indigo-900/60', description: 'Home to Taj Mahal', featured: true },
    { name: 'Lucknow', state: 'Uttar Pradesh', region: 'northern', image: lucknowImage, gradient: 'from-yellow-800/70 to-amber-800/60', description: 'City of Nawabs', featured: false },
    { name: 'Kanpur', state: 'Uttar Pradesh', region: 'northern', image: kanpurImage, gradient: 'from-gray-800/70 to-slate-800/60', description: 'Industrial City', featured: false },
    { name: 'Varanasi', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-orange-900/70 to-amber-900/60', description: 'Spiritual Capital', featured: false },
    { name: 'Ghaziabad', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-800/70 to-cyan-800/60', description: 'Gateway of UP', featured: false },
    { name: 'Noida', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-800/70 to-teal-800/60', description: 'IT Hub', featured: false },
    { name: 'Meerut', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-red-800/70 to-orange-800/60', description: 'Sports City', featured: false },
    { name: 'Allahabad', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-indigo-800/70 to-purple-800/60', description: 'City of Sangam', featured: false },
    { name: 'Bareilly', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-pink-800/70 to-rose-800/60', description: 'Furniture Hub', featured: false },
    { name: 'Aligarh', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Lock City', featured: false },
    { name: 'Moradabad', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-amber-900/70 to-yellow-900/60', description: 'Brass City', featured: false },
    { name: 'Saharanpur', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Wood Carving', featured: false },
    { name: 'Gorakhpur', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Temple City', featured: false },
    { name: 'Mathura', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Birthplace of Krishna', featured: false },
    { name: 'Firozabad', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-cyan-900/70 to-teal-900/60', description: 'Glass City', featured: false },
    { name: 'Jhansi', state: 'Uttar Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-red-900/70 to-orange-900/60', description: 'Gateway to Bundelkhand', featured: false },
    
    // Punjab & Chandigarh
    { name: 'Ludhiana', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1080', gradient: 'from-blue-900/70 to-black/50', description: 'Industrial hub', featured: true },
    { name: 'Amritsar', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-orange-900/60', description: 'Holy City', featured: false },
    { name: 'Jalandhar', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Sports Hub', featured: false },
    { name: 'Patiala', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Royal City', featured: false },
    { name: 'Bathinda', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Industrial City', featured: false },
    { name: 'Pathankot', state: 'Punjab', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Gateway City', featured: false },
    { name: 'Chandigarh', state: 'Chandigarh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'City Beautiful', featured: false },
    
    // Haryana
    { name: 'Gurgaon', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Millennium City', featured: false },
    { name: 'Faridabad', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Industrial City', featured: false },
    { name: 'Panipat', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Textile Hub', featured: false },
    { name: 'Ambala', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Cantonment City', featured: false },
    { name: 'Rohtak', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Political Hub', featured: false },
    { name: 'Hisar', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Steel City', featured: false },
    { name: 'Karnal', state: 'Haryana', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-cyan-900/70 to-blue-900/60', description: 'Rice Bowl', featured: false },
    
    // Karnataka
    { name: 'Mysore', state: 'Karnataka', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-amber-900/70 to-yellow-900/60', description: 'City of Palaces', featured: false },
    { name: 'Mangalore', state: 'Karnataka', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-teal-900/60', description: 'Coastal Paradise', featured: false },
    { name: 'Hubli', state: 'Karnataka', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Commercial Hub', featured: false },
    { name: 'Belgaum', state: 'Karnataka', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-indigo-900/70 to-purple-900/60', description: 'Border City', featured: false },
    
    // Tamil Nadu
    { name: 'Coimbatore', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Manchester of South', featured: false },
    { name: 'Madurai', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Temple City', featured: false },
    { name: 'Tiruchirappalli', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Rock Fort City', featured: false },
    { name: 'Salem', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Steel City', featured: false },
    { name: 'Tirunelveli', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-cyan-900/70 to-blue-900/60', description: 'Oxford of South', featured: false },
    { name: 'Vellore', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-teal-900/70 to-green-900/60', description: 'Fort City', featured: false },
    { name: 'Erode', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-indigo-900/70 to-purple-900/60', description: 'Textile Hub', featured: false },
    { name: 'Thanjavur', state: 'Tamil Nadu', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Rice Bowl', featured: false },
    
    // Kerala
    { name: 'Kochi', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1080', gradient: 'from-green-800/70 to-emerald-900/60', description: 'Queen of Arabian Sea', featured: false },
    { name: 'Thiruvananthapuram', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'Capital of Kerala', featured: false },
    { name: 'Kozhikode', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'City of Spices', featured: false },
    { name: 'Thrissur', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Cultural Capital', featured: false },
    { name: 'Kollam', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-emerald-900/70 to-teal-900/60', description: 'Cashew Capital', featured: false },
    { name: 'Kannur', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Land of Looms', featured: false },
    { name: 'Alappuzha', state: 'Kerala', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Venice of East', featured: false },
    
    // Andhra Pradesh & Telangana
    { name: 'Vijayawada', state: 'Andhra Pradesh', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Business Capital', featured: false },
    { name: 'Visakhapatnam', state: 'Andhra Pradesh', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'City of Destiny', featured: false },
    { name: 'Warangal', state: 'Telangana', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-amber-900/70 to-orange-900/60', description: 'Historic City', featured: false },
    { name: 'Guntur', state: 'Andhra Pradesh', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-red-900/70 to-orange-900/60', description: 'Chilli City', featured: false },
    { name: 'Tirupati', state: 'Andhra Pradesh', region: 'southern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Temple City', featured: false },
    { name: 'Nellore', state: 'Andhra Pradesh', region: 'southern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-cyan-900/70 to-blue-900/60', description: 'Rice Granary', featured: false },
    
    // Goa
    { name: 'Goa', state: 'Goa', region: 'western', image: 'https://images.unsplash.com/photo-1706806326312-836000df9e1b?w=1080', gradient: 'from-emerald-900/70 to-teal-900/60', description: 'Beach paradise', featured: false },
    { name: 'Panaji', state: 'Goa', region: 'western', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-cyan-900/70 to-blue-900/60', description: 'Capital of Goa', featured: false },
    
    // West Bengal
    { name: 'Durgapur', state: 'West Bengal', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-gray-900/70 to-slate-900/60', description: 'Steel City', featured: false },
    { name: 'Siliguri', state: 'West Bengal', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Gateway to NE', featured: false },
    { name: 'Asansol', state: 'West Bengal', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Industrial Hub', featured: false },
    
    // Odisha
    { name: 'Bhubaneswar', state: 'Odisha', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Temple City', featured: false },
    { name: 'Cuttack', state: 'Odisha', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'Silver City', featured: false },
    { name: 'Puri', state: 'Odisha', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-orange-900/60', description: 'Holy City', featured: false },
    { name: 'Rourkela', state: 'Odisha', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-gray-900/70 to-zinc-900/60', description: 'Steel City', featured: false },
    { name: 'Sambalpur', state: 'Odisha', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-amber-900/70 to-orange-900/60', description: 'Textile Hub', featured: false },
    
    // Bihar
    { name: 'Patna', state: 'Bihar', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-amber-900/70 to-yellow-900/60', description: 'Ancient Capital', featured: false },
    { name: 'Gaya', state: 'Bihar', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Religious Center', featured: false },
    { name: 'Bhagalpur', state: 'Bihar', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-yellow-900/70 to-amber-900/60', description: 'Silk City', featured: false },
    { name: 'Muzaffarpur', state: 'Bihar', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Litchi Kingdom', featured: false },
    
    // Jharkhand
    { name: 'Ranchi', state: 'Jharkhand', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'City of Waterfalls', featured: false },
    { name: 'Jamshedpur', state: 'Jharkhand', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-gray-900/70 to-zinc-900/60', description: 'Steel City', featured: false },
    { name: 'Dhanbad', state: 'Jharkhand', region: 'eastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-gray-900/70 to-slate-900/60', description: 'Coal Capital', featured: false },
    { name: 'Bokaro', state: 'Jharkhand', region: 'eastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Steel City', featured: false },
    
    // Madhya Pradesh
    { name: 'Indore', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Cleanest City', featured: false },
    { name: 'Bhopal', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'City of Lakes', featured: false },
    { name: 'Jabalpur', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Marble City', featured: false },
    { name: 'Gwalior', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-amber-900/70 to-yellow-900/60', description: 'Fort City', featured: false },
    { name: 'Ujjain', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Temple City', featured: false },
    { name: 'Sagar', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'Lake City', featured: false },
    { name: 'Ratlam', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'Gold City', featured: false },
    { name: 'Satna', state: 'Madhya Pradesh', region: 'central', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Cement City', featured: false },
    
    // Chhattisgarh
    { name: 'Raipur', state: 'Chhattisgarh', region: 'central', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'Rice Bowl', featured: false },
    { name: 'Bhilai', state: 'Chhattisgarh', region: 'central', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-gray-900/70 to-slate-900/60', description: 'Steel City', featured: false },
    
    // Uttarakhand
    { name: 'Dehradun', state: 'Uttarakhand', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Valley City', featured: false },
    { name: 'Haridwar', state: 'Uttarakhand', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-orange-900/70 to-yellow-900/60', description: 'Gateway to Gods', featured: false },
    { name: 'Nainital', state: 'Uttarakhand', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Lake City', featured: false },
    { name: 'Rishikesh', state: 'Uttarakhand', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-teal-900/70 to-green-900/60', description: 'Yoga Capital', featured: false },
    
    // Himachal Pradesh
    { name: 'Shimla', state: 'Himachal Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Queen of Hills', featured: false },
    { name: 'Manali', state: 'Himachal Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-cyan-900/70 to-teal-900/60', description: 'Hill Station', featured: false },
    { name: 'Dharamshala', state: 'Himachal Pradesh', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Home of Dalai Lama', featured: false },
    
    // Jammu & Kashmir
    { name: 'Srinagar', state: 'Jammu & Kashmir', region: 'northern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Paradise on Earth', featured: false },
    { name: 'Jammu', state: 'Jammu & Kashmir', region: 'northern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-orange-900/70 to-red-900/60', description: 'City of Temples', featured: false },
    
    // Assam
    { name: 'Guwahati', state: 'Assam', region: 'northeastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-green-900/70 to-teal-900/60', description: 'Gateway to NE', featured: false },
    { name: 'Dibrugarh', state: 'Assam', region: 'northeastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-emerald-900/70 to-green-900/60', description: 'Tea City', featured: false },
    
    // Meghalaya
    { name: 'Shillong', state: 'Meghalaya', region: 'northeastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-cyan-900/60', description: 'Scotland of East', featured: false },
    
    // Tripura
    { name: 'Agartala', state: 'Tripura', region: 'northeastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-purple-900/70 to-pink-900/60', description: 'Capital City', featured: false },
    
    // Manipur
    { name: 'Imphal', state: 'Manipur', region: 'northeastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-teal-900/70 to-cyan-900/60', description: 'Jewel of India', featured: false },
    
    // Nagaland
    { name: 'Kohima', state: 'Nagaland', region: 'northeastern', image: 'https://images.unsplash.com/photo-1626240130051-68871c71de47?w=1080', gradient: 'from-green-900/70 to-emerald-900/60', description: 'Land of Warriors', featured: false },
    
    // Mizoram
    { name: 'Aizawl', state: 'Mizoram', region: 'northeastern', image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1080', gradient: 'from-blue-900/70 to-indigo-900/60', description: 'Hill Capital', featured: false }
  ];

  const regions = [
    { id: 'all', name: 'All Cities', count: cities.length },
    { id: 'northern', name: 'North India', count: cities.filter(c => c.region === 'northern').length },
    { id: 'southern', name: 'South India', count: cities.filter(c => c.region === 'southern').length },
    { id: 'eastern', name: 'East India', count: cities.filter(c => c.region === 'eastern').length },
    { id: 'western', name: 'West India', count: cities.filter(c => c.region === 'western').length },
    { id: 'central', name: 'Central India', count: cities.filter(c => c.region === 'central').length },
    { id: 'northeastern', name: 'Northeast India', count: cities.filter(c => c.region === 'northeastern').length }
  ];

  const filteredCities = selectedRegion === 'all' 
    ? cities 
    : cities.filter(city => city.region === selectedRegion);

  const searchFilteredCities = filteredCities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner - Similar to Contact/FAQ/About Pages */}
      <div className="relative bg-gradient-to-r from-gray-800 to-gray-700 text-white py-24">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${citiesBannerImage}')` }}
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32 relative z-10 pt-16">
          <h1 className="text-4xl mb-6">Cities We Serve</h1>
          <p className="text-base font-light max-w-3xl">
            Travel Karmaa provides premium car rental services across major cities in India.
          </p>
          <p className="text-base font-light max-w-3xl mt-2">
            From business hubs to tourist destinations, we ensure reliable transportation everywhere.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-8 md:py-16">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search cities by name or state..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-base border border-gray-300 rounded-full focus:outline-none focus:border-[#16A5A5] focus:ring-2 focus:ring-[#16A5A5]/20 transition-all duration-200 shadow-md"
            />
          </div>
        </div>

        {/* Region Filter */}
        <div className="mb-12">
          <div className="flex gap-2 justify-center flex-nowrap">
            {regions.map((region) => (
              <Button
                key={region.id}
                variant={selectedRegion === region.id ? "default" : "outline"}
                onClick={() => setSelectedRegion(region.id)}
                className={`px-3 py-2 text-xs whitespace-nowrap ${
                  selectedRegion === region.id 
                    ? 'bg-primary text-white border-primary' 
                    : 'border-gray-300 text-black hover:bg-gray-50'
                }`}
              >
                {region.name} ({region.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {searchFilteredCities.map((city, index) => (
            <CityCard key={index} city={city} onSelectCity={onSelectCity} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg max-w-3xl mx-auto">
            <h3 className="text-xl md:text-2xl mb-4 text-gray-800">
              Don't See Your City?
            </h3>
            <p className="text-gray-600 mb-6">
              We're constantly expanding our services. Contact us to check availability in your area 
              or to discuss custom transportation solutions for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contact Us
              </Button>
              <Button 
                onClick={onBookNow}
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10 px-6 py-3 flex items-center gap-2"
              >
                <Car className="h-4 w-4" />
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CityCard({ city, onSelectCity }: { city: any; onSelectCity?: (city: string) => void }) {
  return (
    <Card 
      onClick={() => onSelectCity?.(city.name)}
      className="relative overflow-hidden h-64 md:h-72 group cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${city.image}')`
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${city.gradient} group-hover:opacity-80 transition-opacity duration-300`} />
      
      {/* Featured Badge */}
      {city.featured && (
        <div className="absolute top-4 right-4 bg-[#dc2626] text-white px-3 py-1 rounded-full text-xs font-medium">
          Featured
        </div>
      )}

      <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6">
        {/* City Info */}
        <div className="text-white">
          <div className="flex items-center gap-1 mb-2 opacity-90">
            <MapPin className="h-3 w-3" />
            <span className="text-xs">{city.state}</span>
          </div>
        </div>

        {/* Bottom Content */}
        <div className="text-white">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1">
            {city.name}
          </h3>
          <p className="text-sm md:text-base opacity-90 mb-3">
            {city.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-75">Premium rentals available</span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}