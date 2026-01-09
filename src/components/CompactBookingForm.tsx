import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { User, Mail, Phone, Car, MapPin, Users, Calendar, MessageSquare, Route } from 'lucide-react';

export function CompactBookingForm() {
  return (
    <Card className="bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl rounded-lg w-full p-[6px]">
      <div className="flex items-center justify-center py-4">
        <h1 className="leading-tight text-center">
          <span className="block text-lg md:text-2xl lg:text-3xl font-light">India's Most Trusted</span>
          <span className="block text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-[#e1a219] to-[#dc2427] bg-clip-text text-transparent font-medium mt-[8px]">Corporate car hire company</span>
        </h1>
      </div>

      <div className="space-y-1">
        {/* First Name, Last Name, Phone, Email, and No. of Travellers in one row */}
        <div className="grid grid-cols-5 gap-1.5">
          <div className="relative">
            <User className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              placeholder="First Name" 
              className="h-7 text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7"
            />
          </div>
          <div className="relative">
            <User className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              placeholder="Last Name" 
              className="h-7 text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7"
            />
          </div>
          <div className="relative">
            <Phone className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              placeholder="Phone" 
              className="h-7 text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7"
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              placeholder="Email" 
              type="email"
              className="h-7 text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7"
            />
          </div>
          <div className="relative">
            <Users className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              placeholder="No. of Travellers" 
              type="number"
              min="1"
              className="h-7 text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7"
            />
          </div>
        </div>

        {/* City, Vehicle Type, Duty Type, Start Date, and End Date in one row */}
        <div className="grid grid-cols-5 gap-1.5">
          <div className="relative">
            <MapPin className="absolute left-2 top-1.5 h-3 w-3 text-white/50 z-10" />
            <Select>
              <SelectTrigger className="h-7 text-xs bg-white/10 border border-white/20 text-white pl-7 [&>span]:text-white">
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="bangalore">Bangalore</SelectItem>
                <SelectItem value="chennai">Chennai</SelectItem>
                <SelectItem value="kolkata">Kolkata</SelectItem>
                <SelectItem value="hyderabad">Hyderabad</SelectItem>
                <SelectItem value="pune">Pune</SelectItem>
                <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                <SelectItem value="jaipur">Jaipur</SelectItem>
                <SelectItem value="surat">Surat</SelectItem>
                <SelectItem value="lucknow">Lucknow</SelectItem>
                <SelectItem value="kanpur">Kanpur</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <Car className="absolute left-2 top-1.5 h-3 w-3 text-white/50 z-10" />
            <Select>
              <SelectTrigger className="h-7 text-xs bg-white/10 border border-white/20 text-white pl-7 [&>span]:text-white">
                <SelectValue placeholder="Vehicle Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hatchback">Hatchback</SelectItem>
                <SelectItem value="sedan">Sedan</SelectItem>
                <SelectItem value="muvs">MUV's</SelectItem>
                <SelectItem value="luxury-suv">Luxury SUV's</SelectItem>
                <SelectItem value="luxury-sedan">Luxury Sedan</SelectItem>
                <SelectItem value="premium-vans">Premium Vans</SelectItem>
                <SelectItem value="coaches">Coaches</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <Route className="absolute left-2 top-1.5 h-3 w-3 text-white/50 z-10" />
            <Select>
              <SelectTrigger className="h-7 text-xs bg-white/10 border border-white/20 text-white pl-7 [&>span]:text-white">
                <SelectValue placeholder="Duty Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="airport">Airport Transfer</SelectItem>
                <SelectItem value="local">Local Transfer</SelectItem>
                <SelectItem value="outstation">Outstation Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <Calendar className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              type="date" 
              placeholder="Start Date"
              className="h-7 text-white text-xs bg-white/10 border border-white/20 text-white pl-7"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
            <Input 
              type="date" 
              placeholder="End Date"
              className="h-7 text-white text-xs bg-white/10 border border-white/20 text-white pl-7"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        {/* Description / Additional Requirements */}
        <div className="relative">
          <MessageSquare className="absolute left-2 top-1.5 h-3 w-3 text-white/50" />
          <Textarea 
            placeholder="Additional Requirements / Itinerary Details"
            className="min-h-[40px] text-white text-xs bg-white/10 border border-white/20 placeholder:text-white/70 pl-7 pt-1.5 resize-none"
          />
        </div>

        {/* Book Now button in Red color - width matches Duty Type field (1/5) */}
        <div className="grid grid-cols-5 gap-1.5">
          <div></div>
          <div></div>
          <Button className="bg-red-600 hover:bg-red-700 text-white h-7 text-xs rounded-full">
            Book Now
          </Button>
        </div>
      </div>
    </Card>
  );
}