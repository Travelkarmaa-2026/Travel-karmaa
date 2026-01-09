import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { User, Mail, Phone, Car, MapPin, Users, Calendar, MessageSquare, Route, Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface VehicleBookingFormProps {
  vehicleName?: string;
}

export function VehicleBookingForm({ vehicleName }: VehicleBookingFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    vehicleType: vehicleName || '',
    dutyType: '',
    startDate: '',
    endDate: '',
    city: '',
    travellers: '',
    requirements: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Thank you for your enquiry!', {
        description: 'We have received your booking request and will contact you shortly.',
        duration: 5000,
      });

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        vehicleType: '',
        dutyType: '',
        startDate: '',
        endDate: '',
        city: '',
        travellers: '',
        requirements: ''
      });

      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Card className="bg-white border border-gray-200 p-6 shadow-lg rounded-lg sticky top-24">
      <div className="mb-4">
        <h3 className="text-xl text-gray-800">
          Book Your <span className="text-primary">Ride</span>
        </h3>
        <p className="text-sm text-gray-600 mt-1">Fill in the details below to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* First Name and Last Name */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="First Name" 
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              className="h-10 pl-10 border-gray-300"
              required
            />
          </div>
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Last Name" 
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              className="h-10 pl-10 border-gray-300"
              required
            />
          </div>
        </div>
        
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Email Address" 
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="h-10 pl-10 border-gray-300"
            required
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
          <Input 
            placeholder="Phone Number" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="h-10 border-gray-300"
            required
          />
        </div>

        {/* Vehicle Type */}
        <div className="relative">
          <Car className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
          <Select 
            value={formData.vehicleType}
            onValueChange={(value) => setFormData({...formData, vehicleType: value})}
          >
            <SelectTrigger className="h-10 border-gray-300 pl-10">
              <SelectValue placeholder="Select Vehicle Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Maruti Dezire">Maruti Dezire</SelectItem>
              <SelectItem value="Hyundai Accent">Hyundai Accent</SelectItem>
              <SelectItem value="Hyundai Aura">Hyundai Aura</SelectItem>
              <SelectItem value="Honda Amaze">Honda Amaze</SelectItem>
              <SelectItem value="Tata Tiago">Tata Tiago</SelectItem>
              <SelectItem value="Honda City">Honda City</SelectItem>
              <SelectItem value="Maruti Ciaz">Maruti Ciaz</SelectItem>
              <SelectItem value="Hyundai Verna">Hyundai Verna</SelectItem>
              <SelectItem value="Toyota Yaris">Toyota Yaris</SelectItem>
              <SelectItem value="Toyota Corolla Altis">Toyota Corolla Altis</SelectItem>
              <SelectItem value="Toyota Camry">Toyota Camry</SelectItem>
              <SelectItem value="BMW 3 Series">BMW 3 Series</SelectItem>
              <SelectItem value="BMW 5 Series">BMW 5 Series</SelectItem>
              <SelectItem value="BMW 7 Series">BMW 7 Series</SelectItem>
              <SelectItem value="Audi A4">Audi A4</SelectItem>
              <SelectItem value="Audi A6">Audi A6</SelectItem>
              <SelectItem value="Mercedes-Benz C-Class">Mercedes-Benz C-Class</SelectItem>
              <SelectItem value="Mercedes-Benz E-Class">Mercedes-Benz E-Class</SelectItem>
              <SelectItem value="Mercedes-Benz S-Class">Mercedes-Benz S-Class</SelectItem>
              <SelectItem value="Toyota Innova Crysta">Toyota Innova Crysta</SelectItem>
              <SelectItem value="Toyota Innova Hycross">Toyota Innova Hycross</SelectItem>
              <SelectItem value="Maruti Suzuki Invicto">Maruti Suzuki Invicto</SelectItem>
              <SelectItem value="Maruti Suzuki Ertiga">Maruti Suzuki Ertiga</SelectItem>
              <SelectItem value="Renault Triber">Renault Triber</SelectItem>
              <SelectItem value="Toyota Rumion">Toyota Rumion</SelectItem>
              <SelectItem value="Maruti Suzuki XL6">Maruti Suzuki XL6</SelectItem>
              <SelectItem value="Kia Carens">Kia Carens</SelectItem>
              <SelectItem value="Force Tempo Traveller">Force Tempo Traveller</SelectItem>
              <SelectItem value="Force Urbania">Force Urbania</SelectItem>
              <SelectItem value="Toyota HiAce">Toyota HiAce</SelectItem>
              <SelectItem value="Mercedes-Benz Sprinter">Mercedes-Benz Sprinter</SelectItem>
              <SelectItem value="Mercedes-Benz V-Class">Mercedes-Benz V-Class</SelectItem>
              <SelectItem value="Volkswagen Crafter">Volkswagen Crafter</SelectItem>
              <SelectItem value="Force Traveller Commuter">Force Traveller Commuter</SelectItem>
              <SelectItem value="sedan">Sedan</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="luxury">Luxury</SelectItem>
              <SelectItem value="van">Van</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Duty Type */}
        <div className="relative">
          <Route className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
          <Select
            value={formData.dutyType}
            onValueChange={(value) => setFormData({...formData, dutyType: value})}
          >
            <SelectTrigger className="h-10 border-gray-300 pl-10">
              <SelectValue placeholder="Select Duty Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="airport">Airport Transfer</SelectItem>
              <SelectItem value="local">Local Transfer</SelectItem>
              <SelectItem value="outstation">Outstation Transfer</SelectItem>
              <SelectItem value="daily">Daily Rental</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Start Date and End Date */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-600 mb-1 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Start Date
            </label>
            <Input 
              type="date" 
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              className="h-10 border-gray-300"
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              End Date
            </label>
            <Input 
              type="date" 
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              className="h-10 border-gray-300"
              min={formData.startDate || new Date().toISOString().split('T')[0]}
              required
            />
          </div>
        </div>

        {/* City */}
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
          <Select
            value={formData.city}
            onValueChange={(value) => setFormData({...formData, city: value})}
          >
            <SelectTrigger className="h-10 border-gray-300 pl-10">
              <SelectValue placeholder="Select City" />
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
              <SelectItem value="chandigarh">Chandigarh</SelectItem>
              <SelectItem value="mohali">Mohali</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Number of Travellers */}
        <div className="relative">
          <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Number of Travellers" 
            type="number"
            min="1"
            value={formData.travellers}
            onChange={(e) => setFormData({...formData, travellers: e.target.value})}
            className="h-10 pl-10 border-gray-300"
            required
          />
        </div>

        {/* Additional Requirements */}
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Textarea 
            placeholder="Additional Requirements / Itinerary Details"
            value={formData.requirements}
            onChange={(e) => setFormData({...formData, requirements: e.target.value})}
            className="min-h-[80px] pl-10 pt-3 resize-none border-gray-300"
          />
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full bg-[#dc2626] hover:bg-[#dc2626]/90 text-white h-11"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Sending...
            </>
          ) : (
            'Send Enquiry'
          )}
        </Button>

        <div className="text-center pt-2 border-t border-gray-200 mt-4">
          <p className="text-sm text-gray-600 mb-2">Or call us directly</p>
          <a 
            href="tel:+919115992500" 
            className="text-primary hover:text-primary/80 flex items-center justify-center gap-2"
          >
            <Phone className="h-4 w-4" />
            +91 9115992500
          </a>
          <p className="text-xs text-gray-500 mt-1">Available 24/7</p>
        </div>
      </form>
    </Card>
  );
}