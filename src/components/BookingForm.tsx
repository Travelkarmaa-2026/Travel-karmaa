import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { User, Mail, Phone, Car, MapPin, Users, Calendar, MessageSquare } from 'lucide-react';
import { Checkbox } from './ui/checkbox';

export function BookingForm() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto p-8 bg-white shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-4">
              Book Your <span className="text-red-600">Car</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Enter Your Name" 
                className="h-12 pl-10"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Enter Email Id" 
                type="email"
                className="h-12 pl-10"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <div className="flex gap-2">
                <Select defaultValue="+91">
                  <SelectTrigger className="w-24 h-12 pl-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="+91">+91</SelectItem>
                    <SelectItem value="+1">+1</SelectItem>
                    <SelectItem value="+44">+44</SelectItem>
                  </SelectContent>
                </Select>
                <Input 
                  placeholder="Phone No" 
                  className="flex-1 h-12"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="relative">
              <Car className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select>
                <SelectTrigger className="h-12 pl-10">
                  <SelectValue placeholder="Select Service Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="corporate">Corporate Car Hire</SelectItem>
                  <SelectItem value="employee">Employee Transportation</SelectItem>
                  <SelectItem value="event">Event Transportation</SelectItem>
                  <SelectItem value="conference">Conferences & Delegations</SelectItem>
                  <SelectItem value="hotel">Hotel Travel Desk</SelectItem>
                  <SelectItem value="lease">Long Term Lease</SelectItem>
                  <SelectItem value="leisure">Car Hire for Leisure</SelectItem>
                  <SelectItem value="point-to-point">Point to Point Rental</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select defaultValue="india">
                <SelectTrigger className="h-12 pl-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="india">India</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                  <SelectItem value="kolkata">Kolkata</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                type="date" 
                className="h-12 pl-10"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="mb-6">
            <div className="relative">
              <Users className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="No. of Travellers" 
                type="number"
                min="1"
                className="h-12 pl-10"
              />
            </div>
          </div>

          <div className="mb-6">
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Textarea 
                placeholder="Any specific requirement / itinerary"
                className="min-h-[100px] resize-none pl-10"
              />
            </div>
          </div>

          <div className="flex items-start gap-3 mb-6">
            <Checkbox id="terms" className="mt-1" />
            <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
              By clicking "Send Enquiry" button, you agree to our{' '}
              <span className="text-red-600 underline cursor-pointer">Terms & Conditions</span> and{' '}
              <span className="text-red-600 underline cursor-pointer">Privacy Policy</span>
            </label>
          </div>

          <Button className="w-full bg-red-600 hover:bg-red-700 text-white h-12 text-lg">
            Send Enquiry
          </Button>
        </Card>
      </div>
    </section>
  );
}