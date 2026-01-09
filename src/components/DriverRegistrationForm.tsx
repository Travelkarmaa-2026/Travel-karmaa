import React, { useState } from 'react';
import { X, Upload, User, Phone, Mail, CreditCard, Car, Calendar, MapPin, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';

interface DriverRegistrationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DriverRegistrationForm({ isOpen, onClose }: DriverRegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // License Information
    licenseNumber: '',
    licenseType: '',
    licenseExpiry: '',
    licenseIssueDate: '',
    
    // Vehicle Information
    vehicleType: '',
    vehicleNumber: '',
    vehicleModel: '',
    vehicleYear: '',
    
    // Experience
    drivingExperience: '',
    previousEmployer: '',
    
    // Documents
    licenseDocument: null as File | null,
    aadharDocument: null as File | null,
    vehicleRC: null as File | null,
    photo: null as File | null,
    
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      toast.success('Application submitted successfully!', {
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
          <h2 className="text-2xl mb-2 text-gray-900">Application Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering with Travel Karmaa. Our team will review your application and get back to you within 2-3 business days.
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
            <h2 className="text-2xl text-gray-900">Driver Registration</h2>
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
            {['Personal', 'License', 'Vehicle', 'Documents'].map((label, index) => (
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
                <h3 className="text-lg text-gray-900 mb-4">Personal Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="Enter your full name"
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
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Phone Number *</label>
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
                    <label className="block text-sm text-gray-700 mb-2">Date of Birth *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        required
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Address *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <textarea
                        required
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        rows={2}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="Enter your complete address"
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
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">License Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Driving License Number *</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.licenseNumber}
                        onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="DL-1234567890123"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">License Type *</label>
                    <select
                      required
                      value={formData.licenseType}
                      onChange={(e) => handleInputChange('licenseType', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select License Type</option>
                      <option value="LMV">LMV - Light Motor Vehicle</option>
                      <option value="MCWG">MCWG - Motorcycle with Gear</option>
                      <option value="HMV">HMV - Heavy Motor Vehicle</option>
                      <option value="PSV">PSV - Public Service Vehicle</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">License Issue Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.licenseIssueDate}
                      onChange={(e) => handleInputChange('licenseIssueDate', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">License Expiry Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.licenseExpiry}
                      onChange={(e) => handleInputChange('licenseExpiry', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Driving Experience (Years) *</label>
                    <select
                      required
                      value={formData.drivingExperience}
                      onChange={(e) => handleInputChange('drivingExperience', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Experience</option>
                      <option value="1-2">1-2 Years</option>
                      <option value="3-5">3-5 Years</option>
                      <option value="5-10">5-10 Years</option>
                      <option value="10+">10+ Years</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">Previous Employer (if any)</label>
                    <input
                      type="text"
                      value={formData.previousEmployer}
                      onChange={(e) => handleInputChange('previousEmployer', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="Company name"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Vehicle Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Type *</label>
                    <select
                      required
                      value={formData.vehicleType}
                      onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                    >
                      <option value="">Select Vehicle Type</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Luxury Sedan">Luxury Sedan</option>
                      <option value="Van">Van</option>
                      <option value="Bus">Bus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Number *</label>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.vehicleNumber}
                        onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                        placeholder="DL-01-AB-1234"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Model *</label>
                    <input
                      type="text"
                      required
                      value={formData.vehicleModel}
                      onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="e.g., Honda City, Toyota Innova"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Year *</label>
                    <input
                      type="text"
                      required
                      value={formData.vehicleYear}
                      onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5]"
                      placeholder="2024"
                    />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> Your vehicle should be in good condition with valid insurance and pollution certificate. Our team will verify these documents during the onboarding process.
                  </p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg text-gray-900 mb-4">Upload Documents</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Driving License Copy *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('licenseDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="license-upload"
                      />
                      <label htmlFor="license-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.licenseDocument ? formData.licenseDocument.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Aadhar Card Copy *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('aadharDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="aadhar-upload"
                      />
                      <label htmlFor="aadhar-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.aadharDocument ? formData.aadharDocument.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle RC Copy *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('vehicleRC', e.target.files?.[0] || null)}
                        className="hidden"
                        id="rc-upload"
                      />
                      <label htmlFor="rc-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.vehicleRC ? formData.vehicleRC.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Profile Photo *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#16A5A5] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange('photo', e.target.files?.[0] || null)}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label htmlFor="photo-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.photo ? formData.photo.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">JPG or PNG (max. 2MB)</p>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={formData.termsAccepted}
                      onChange={(e) => handleInputChange('termsAccepted', e.target.checked)}
                      className="mt-1 h-4 w-4 text-[#16A5A5] border-gray-300 rounded focus:ring-[#16A5A5]"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I agree to the Terms and Conditions and Privacy Policy. I understand that Travel Karmaa will verify my documents and conduct a background check as part of the onboarding process.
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