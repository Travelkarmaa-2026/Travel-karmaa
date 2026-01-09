import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { User, Mail, Phone, Car, MapPin, Users, Calendar, MessageSquare, Route, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingFormModal({ isOpen, onClose }: BookingFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    numberOfTravellers: '',
    city: '',
    vehicleType: '',
    dutyType: '',
    startDate: '',
    endDate: '',
    additionalRequirements: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      toast.error('Please fill in all required fields (Name, Phone, Email)');
      return;
    }

    if (!formData.email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!formData.phone.match(/^[0-9]{10,}$/)) {
      toast.error('Please enter a valid phone number (minimum 10 digits)');
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Booking request received! We will contact you soon.');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        numberOfTravellers: '',
        city: '',
        vehicleType: '',
        dutyType: '',
        startDate: '',
        endDate: '',
        additionalRequirements: ''
      });
      
      setIsSubmitting(false);
      
      // Close modal after 2 seconds
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-8 rounded-t-lg">
          <h2 className="text-3xl mb-2">Book Your Ride</h2>
          <p className="text-white/80">Fill in the details below and we'll get back to you shortly</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-xl text-gray-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  required
                  placeholder="First Name *"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  required
                  placeholder="Last Name *"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  required
                  type="tel"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  type="number"
                  min="1"
                  placeholder="Number of Travellers"
                  value={formData.numberOfTravellers}
                  onChange={(e) => handleInputChange('numberOfTravellers', e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div>
            <h3 className="text-xl text-gray-900 mb-4">Booking Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 z-10" />
                <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
                  <SelectTrigger className="h-12 pl-10">
                    <SelectValue placeholder="Select City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="pune">Pune</SelectItem>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                    <SelectItem value="chennai">Chennai</SelectItem>
                    <SelectItem value="kolkata">Kolkata</SelectItem>
                    <SelectItem value="hyderabad">Hyderabad</SelectItem>
                    <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                    <SelectItem value="jaipur">Jaipur</SelectItem>
                    <SelectItem value="surat">Surat</SelectItem>
                    <SelectItem value="lucknow">Lucknow</SelectItem>
                    <SelectItem value="kanpur">Kanpur</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Car className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 z-10" />
                <Select value={formData.vehicleType} onValueChange={(value) => handleInputChange('vehicleType', value)}>
                  <SelectTrigger className="h-12 pl-10">
                    <SelectValue placeholder="Select Vehicle Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedan-standard">Sedan - Standard</SelectItem>
                    <SelectItem value="sedan-premium">Sedan - Premium</SelectItem>
                    <SelectItem value="sedan-luxury">Sedan - Luxury</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="muv-mpv">MUV/MPV</SelectItem>
                    <SelectItem value="van">Van</SelectItem>
                    <SelectItem value="coach">Coach</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Route className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 z-10" />
                <Select value={formData.dutyType} onValueChange={(value) => handleInputChange('dutyType', value)}>
                  <SelectTrigger className="h-12 pl-10">
                    <SelectValue placeholder="Select Duty Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
                    <SelectItem value="local-transfer">Local Transfer</SelectItem>
                    <SelectItem value="outstation-transfer">Outstation Transfer</SelectItem>
                    <SelectItem value="corporate-car-hire">Corporate Car Hire</SelectItem>
                    <SelectItem value="employee-transportation">Employee Transportation</SelectItem>
                    <SelectItem value="event-transportation">Event Transportation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  type="date"
                  placeholder="Start Date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="pl-10 h-12"
                />
              </div>

              <div className="relative md:col-span-2">
                <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  type="date"
                  placeholder="End Date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  className="pl-10 h-12"
                />
              </div>
            </div>
          </div>

          {/* Additional Requirements */}
          <div>
            <h3 className="text-xl text-gray-900 mb-4">Additional Requirements</h3>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <Textarea
                placeholder="Please provide any additional requirements, special requests, or itinerary details..."
                value={formData.additionalRequirements}
                onChange={(e) => handleInputChange('additionalRequirements', e.target.value)}
                className="pl-10 pt-3.5 min-h-[120px] resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 justify-end pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="px-8"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-8"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Booking Request'
              )}
            </Button>
          </div>

          {/* Contact Information */}
          <div className="border-t pt-6 mt-6">
            <p className="text-sm text-gray-600 text-center">
              Need immediate assistance? Call us at{' '}
              <a href="tel:+919115992500" className="text-red-600 hover:underline font-medium">
                +91 9115992500
              </a>
              {' '}or email{' '}
              <a href="mailto:manpreet.singh@karbizz.com" className="text-red-600 hover:underline font-medium">
                manpreet.singh@karbizz.com
              </a>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}