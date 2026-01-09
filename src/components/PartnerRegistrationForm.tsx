import React, { useState } from 'react';
import { X, Upload, Building2, Phone, Mail, Globe, Users, Car, FileText, CheckCircle, MapPin, Calendar, Briefcase, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';

interface PartnerRegistrationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PartnerRegistrationForm({ isOpen, onClose }: PartnerRegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Company Information
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    alternatePhone: '',
    website: '',
    
    // Business Details
    businessType: '',
    yearEstablished: '',
    gstNumber: '',
    panNumber: '',
    registeredAddress: '',
    city: '',
    state: '',
    pincode: '',
    operatingCities: '',
    
    // Fleet Information
    totalVehicles: '',
    vehicleTypes: [] as string[],
    fleetDescription: '',
    hasDrivers: '',
    numberOfDrivers: '',
    
    // Documents
    gstCertificate: null as File | null,
    panCard: null as File | null,
    companyRegistration: null as File | null,
    vehicleDocuments: null as File | null,
    insuranceDocuments: null as File | null,
    
    // Additional Information
    experience: '',
    servicesOffered: [] as string[],
    coverageArea: '',
    expectedBookings: '',
    
    // Agreement
    termsAccepted: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field: string, file: File | null) => {
    setFormData(prev => ({ ...prev, [field]: file }));
  };

  const handleCheckboxChange = (field: string, value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      toast.success('Partnership application submitted successfully!', {
        duration: 5000,
        icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      });
      setLoading(false);
    }, 1000);
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
        <Card className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl mb-2 text-gray-900">Partnership Request Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in partnering with Travel Karmaa. Our partnership team will review your application and contact you within 3-5 business days to discuss the next steps.
          </p>
          <Button
            onClick={onClose}
            className="w-full bg-[#16A5A5] hover:bg-[#138888] text-white py-3 rounded-full"
          >
            Close
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl text-gray-900">Partner Registration</h2>
            <p className="text-sm text-gray-500 mt-1">Step {step} of 4</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between mb-2">
            {['Company', 'Business', 'Fleet', 'Documents'].map((label, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                  step > index + 1 ? 'bg-[#16A5A5] text-white' : 
                  step === index + 1 ? 'bg-[#16A5A5] text-white' : 
                  'bg-gray-200 text-gray-500'
                }`}>
                  {step > index + 1 ? '✓' : index + 1}
                </div>
                {index < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step > index + 1 ? 'bg-[#16A5A5]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step Content */}
          <div className="p-6 min-h-[400px]">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Company Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Company Name *</label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="Enter company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Contact Person Name *</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.contactPerson}
                        onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="Full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="company@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Primary Phone *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Alternate Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.alternatePhone}
                        onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Company Website</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="https://www.example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Business Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Business Type *</label>
                    <select
                      required
                      value={formData.businessType}
                      onChange={(e) => handleInputChange('businessType', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Business Type</option>
                      <option value="Private Limited">Private Limited Company</option>
                      <option value="Partnership">Partnership Firm</option>
                      <option value="Proprietorship">Sole Proprietorship</option>
                      <option value="LLP">Limited Liability Partnership (LLP)</option>
                      <option value="Individual">Individual</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Year Established *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.yearEstablished}
                        onChange={(e) => handleInputChange('yearEstablished', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="2010"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">GST Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.gstNumber}
                      onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="22AAAAA0000A1Z5"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">PAN Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.panNumber}
                      onChange={(e) => handleInputChange('panNumber', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="ABCDE1234F"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Registered Address *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <textarea
                        required
                        value={formData.registeredAddress}
                        onChange={(e) => handleInputChange('registeredAddress', e.target.value)}
                        rows={2}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="Enter complete registered address"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="Enter city"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">State *</label>
                    <select
                      required
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select State</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="West Bengal">West Bengal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Pincode *</label>
                    <input
                      type="text"
                      required
                      value={formData.pincode}
                      onChange={(e) => handleInputChange('pincode', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="110001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Industry Experience *</label>
                    <select
                      required
                      value={formData.experience}
                      onChange={(e) => handleInputChange('experience', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Experience</option>
                      <option value="0-2">0-2 Years</option>
                      <option value="3-5">3-5 Years</option>
                      <option value="5-10">5-10 Years</option>
                      <option value="10+">10+ Years</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Operating Cities *</label>
                    <input
                      type="text"
                      required
                      value={formData.operatingCities}
                      onChange={(e) => handleInputChange('operatingCities', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="e.g., Delhi, Mumbai, Bangalore"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Fleet Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Total Number of Vehicles *</label>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        required
                        value={formData.totalVehicles}
                        onChange={(e) => handleInputChange('totalVehicles', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="10"
                        min="1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Expected Monthly Bookings *</label>
                    <select
                      required
                      value={formData.expectedBookings}
                      onChange={(e) => handleInputChange('expectedBookings', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Range</option>
                      <option value="1-50">1-50 Bookings</option>
                      <option value="50-100">50-100 Bookings</option>
                      <option value="100-500">100-500 Bookings</option>
                      <option value="500+">500+ Bookings</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Types Available *</label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {['Sedans', 'SUVs', 'Luxury Sedans', 'Premium Vans', 'Luxury Vans', 'Buses'].map((type) => (
                        <label key={type} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.vehicleTypes.includes(type)}
                            onChange={(e) => handleCheckboxChange('vehicleTypes', type, e.target.checked)}
                            className="h-4 w-4 text-[#16A5A5] border-gray-300 rounded focus:ring-[#16A5A5]"
                          />
                          <span className="text-sm text-gray-700">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Fleet Description</label>
                    <textarea
                      value={formData.fleetDescription}
                      onChange={(e) => handleInputChange('fleetDescription', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="Describe your fleet, including makes, models, and special features..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Do you have drivers? *</label>
                    <select
                      required
                      value={formData.hasDrivers}
                      onChange={(e) => handleInputChange('hasDrivers', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  {formData.hasDrivers === 'Yes' && (
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Number of Drivers</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="number"
                          value={formData.numberOfDrivers}
                          onChange={(e) => handleInputChange('numberOfDrivers', e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                          placeholder="5"
                          min="1"
                        />
                      </div>
                    </div>
                  )}

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Services You Can Offer *</label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {[
                        'Corporate Transportation',
                        'Airport Transfers',
                        'Outstation Trips',
                        'Wedding Events',
                        'Conferences',
                        'Employee Transport',
                        'Long Term Rentals',
                        'Hourly Rentals'
                      ].map((service) => (
                        <label key={service} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.servicesOffered.includes(service)}
                            onChange={(e) => handleCheckboxChange('servicesOffered', service, e.target.checked)}
                            className="h-4 w-4 text-[#16A5A5] border-gray-300 rounded focus:ring-[#16A5A5]"
                          />
                          <span className="text-sm text-gray-700">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Documents & Verification</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">GST Certificate *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('gstCertificate', e.target.files?.[0] || null)}
                        className="hidden"
                        id="gst-upload"
                      />
                      <label htmlFor="gst-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.gstCertificate ? formData.gstCertificate.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">PAN Card Copy *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('panCard', e.target.files?.[0] || null)}
                        className="hidden"
                        id="pan-upload"
                      />
                      <label htmlFor="pan-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.panCard ? formData.panCard.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Company Registration Certificate *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('companyRegistration', e.target.files?.[0] || null)}
                        className="hidden"
                        id="registration-upload"
                      />
                      <label htmlFor="registration-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.companyRegistration ? formData.companyRegistration.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Registration Documents (Sample)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('vehicleDocuments', e.target.files?.[0] || null)}
                        className="hidden"
                        id="vehicle-upload"
                      />
                      <label htmlFor="vehicle-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.vehicleDocuments ? formData.vehicleDocuments.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 10MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Insurance Documents (Sample)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('insuranceDocuments', e.target.files?.[0] || null)}
                        className="hidden"
                        id="insurance-upload"
                      />
                      <label htmlFor="insurance-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.insuranceDocuments ? formData.insuranceDocuments.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 10MB)</p>
                      </label>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                    <h4 className="text-sm text-gray-900 mb-2">Partnership Benefits:</h4>
                    <ul className="text-xs text-gray-700 space-y-1 ml-4 list-disc">
                      <li>Access to Travel Karmaa's corporate client network</li>
                      <li>Automated booking and fleet management system</li>
                      <li>Competitive commission structure</li>
                      <li>24/7 support and dedicated account manager</li>
                      <li>Marketing and promotional support</li>
                    </ul>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="partner-terms"
                      checked={formData.termsAccepted}
                      onChange={(e) => handleInputChange('termsAccepted', e.target.checked)}
                      className="mt-1 h-4 w-4 text-[#16A5A5] border-gray-300 rounded focus:ring-[#16A5A5]"
                    />
                    <label htmlFor="partner-terms" className="text-sm text-gray-700">
                      I agree to the Partnership Terms and Conditions, Privacy Policy, and Service Level Agreement. I understand that Travel Karmaa will verify all submitted documents and conduct due diligence before finalizing the partnership.
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
            <Button
              type="button"
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-2 rounded-full ${
                step === 1 
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Previous
            </Button>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-full"
              >
                Cancel
              </Button>
              
              {step < 4 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2 bg-[#16A5A5] hover:bg-[#138888] text-white rounded-full"
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={!formData.termsAccepted}
                  className={`px-6 py-2 rounded-full ${
                    formData.termsAccepted
                      ? 'bg-[#dc2626] hover:bg-[#b91c1c] text-white'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Submit Application'}
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}