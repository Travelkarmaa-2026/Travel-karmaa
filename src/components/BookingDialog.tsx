import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { X, User, Mail, Phone, Car, MapPin, Users, Calendar, MessageSquare, Shield, Route, Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface BookingDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingDialog({ isOpen, onClose }: BookingDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    serviceType: '',
    vehicleType: '',
    dutyType: '',
    city: 'india',
    travellers: '',
    date: '',
    requirements: '',
    termsAccepted: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.termsAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Booking enquiry sent successfully!', {
        description: 'We have received your booking request and will contact you shortly.',
        duration: 5000,
        icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      });

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        countryCode: '+91',
        phone: '',
        serviceType: '',
        vehicleType: '',
        dutyType: '',
        city: 'india',
        travellers: '',
        date: '',
        requirements: '',
        termsAccepted: false
      });

      setIsSubmitting(false);

      // Close dialog after short delay
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-2xl md:text-3xl text-center">
            Book Your <span className="text-red-600">Car</span>
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Fill in the details below to book your car rental service
          </DialogDescription>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-6">
          {/* First Name and Last Name in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="First Name" 
                className="h-12 pl-10"
                required
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
              />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Last Name" 
                className="h-12 pl-10"
                required
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
              />
            </div>
          </div>

          {/* Email and Phone number in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Enter Email Id" 
                type="email"
                className="h-12 pl-10"
                required
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <div className="flex gap-2">
                <Select defaultValue={formData.countryCode}>
                  <SelectTrigger className="w-24 h-12 pl-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="+91">+91</SelectItem>
                    <SelectItem value="+1">+1</SelectItem>
                    <SelectItem value="+44">+44</SelectItem>
                    <SelectItem value="+61">+61</SelectItem>
                    <SelectItem value="+971">+971</SelectItem>
                  </SelectContent>
                </Select>
                <Input 
                  placeholder="Phone Number" 
                  className="flex-1 h-12"
                  required
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Service Type and Vehicle Type in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Car className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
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
              <Car className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select value={formData.vehicleType} onValueChange={(value) => handleInputChange('vehicleType', value)}>
                <SelectTrigger className="h-12 pl-10">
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
          </div>

          {/* Duty Type and City selection in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Route className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select value={formData.dutyType} onValueChange={(value) => handleInputChange('dutyType', value)}>
                <SelectTrigger className="h-12 pl-10">
                  <SelectValue placeholder="Select Duty Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="airport">Airport Transfer</SelectItem>
                  <SelectItem value="local">Local Transfer</SelectItem>
                  <SelectItem value="outstation">Outstation Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 z-10" />
              <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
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
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="pune">Pune</SelectItem>
                  <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                  <SelectItem value="jaipur">Jaipur</SelectItem>
                  <SelectItem value="surat">Surat</SelectItem>
                  <SelectItem value="lucknow">Lucknow</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Travellers count and calendar in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Users className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="No. of Travellers" 
                type="number"
                min="1"
                className="h-12 pl-10"
                required
                value={formData.travellers}
                onChange={(e) => handleInputChange('travellers', e.target.value)}
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input 
                type="date" 
                className="h-12 pl-10"
                required
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
              />
            </div>
          </div>

          {/* Additional Requirements */}
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Textarea 
              placeholder="Any specific requirement / itinerary"
              className="min-h-[100px] resize-none pl-10"
              value={formData.requirements}
              onChange={(e) => handleInputChange('requirements', e.target.value)}
            />
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border">
            <Checkbox id="terms" className="mt-1" required checked={formData.termsAccepted} onCheckedChange={(checked) => handleInputChange('termsAccepted', checked === true)} />
            <div className="flex items-start gap-2 flex-1">
              <Shield className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                By clicking "Send Enquiry" button, you agree to our{' '}
                <span className="text-red-600 underline cursor-pointer hover:text-red-700 font-medium">
                  Terms & Conditions
                </span>{' '}
                and{' '}
                <span className="text-red-600 underline cursor-pointer hover:text-red-700 font-medium">
                  Privacy Policy
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white h-12"
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send Enquiry'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}