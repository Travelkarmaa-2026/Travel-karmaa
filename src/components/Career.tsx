import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Briefcase, MapPin, Clock, Users, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CareerProps {
  onBack?: () => void;
}

export function Career({ onBack }: CareerProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    location: '',
    coverLetter: '',
    resume: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const positions = [
    {
      title: 'Reservation Executive',
      location: 'Multiple Cities',
      type: 'Full Time',
      description: 'Handle customer reservations, manage booking systems, and provide excellent customer service.',
      requirements: [
        'Excellent communication skills',
        'Experience in customer service',
        'Knowledge of reservation systems',
        'Ability to multitask'
      ]
    },
    {
      title: 'Billing Executive',
      location: 'Multiple Cities',
      type: 'Full Time',
      description: 'Manage invoicing, billing operations, and financial documentation for car rental services.',
      requirements: [
        'Proficiency in accounting software',
        'Attention to detail',
        'Basic accounting knowledge',
        'Strong organizational skills'
      ]
    },
    {
      title: 'Operations Manager',
      location: 'Delhi NCR',
      type: 'Full Time',
      description: 'Oversee daily operations, fleet management, and ensure smooth service delivery.',
      requirements: [
        'Experience in operations management',
        'Leadership skills',
        'Problem-solving abilities',
        'Knowledge of car rental industry'
      ]
    },
    {
      title: 'Customer Support Executive',
      location: 'Multiple Cities',
      type: 'Full Time',
      description: 'Provide support to customers, resolve queries, and ensure customer satisfaction.',
      requirements: [
        'Strong communication skills',
        'Problem-solving mindset',
        'Patience and empathy',
        'Computer proficiency'
      ]
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, resume: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.fullName || !formData.email || !formData.phone || !formData.position) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Application submitted successfully!', {
        description: 'Thank you for your interest. We will review your application and contact you if there is a match.',
        duration: 5000,
        icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      });

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        location: '',
        coverLetter: '',
        resume: null
      });

      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center">
            <Badge className="bg-red-600 text-white mb-4">Join Our Team</Badge>
            <h1 className="text-3xl md:text-5xl mb-4">Career Opportunities</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Be part of India's most trusted car rental service. Join Travel Karmaa and grow your career with us.
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl mb-4">Why Work With Travel Karmaa?</h2>
            <p className="text-gray-600">Join a company with 10+ years of excellence in the car rental industry</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Briefcase,
                title: 'Career Growth',
                description: 'Opportunities for professional development'
              },
              {
                icon: Users,
                title: 'Great Team',
                description: 'Work with experienced professionals'
              },
              {
                icon: MapPin,
                title: 'Pan India Presence',
                description: 'Locations across major cities'
              },
              {
                icon: Clock,
                title: 'Work-Life Balance',
                description: 'Flexible working hours'
              }
            ].map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-gray-700" />
                    </div>
                    <h3 className="text-lg mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl mb-4">Open Positions</h2>
            <p className="text-gray-600">Explore exciting career opportunities with us</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {positions.map((position, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl">{position.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {position.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {position.type}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Hiring
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mt-3">{position.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm">Requirements:</p>
                    <ul className="space-y-1">
                      {position.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-4xl mb-4">Apply Now</h2>
              <p className="text-gray-600">Fill out the form below to submit your application</p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="position">Position *</Label>
                      <Select
                        value={formData.position}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, position: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select position" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Reservation Executive">Reservation Executive</SelectItem>
                          <SelectItem value="Billing Executive">Billing Executive</SelectItem>
                          <SelectItem value="Operations Manager">Operations Manager</SelectItem>
                          <SelectItem value="Customer Support Executive">Customer Support Executive</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Experience</Label>
                      <Input
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        placeholder="e.g., 2 years"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Preferred Location</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., Delhi, Mumbai"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resume">Upload Resume</Label>
                    <Input
                      id="resume"
                      name="resume"
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="cursor-pointer"
                    />
                    <p className="text-xs text-gray-500">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverLetter">Cover Letter</Label>
                    <Textarea
                      id="coverLetter"
                      name="coverLetter"
                      value={formData.coverLetter}
                      onChange={handleInputChange}
                      placeholder="Tell us why you'd be a great fit for this position..."
                      rows={5}
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      type="submit" 
                      className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </Button>
                    {onBack && (
                      <Button type="button" variant="outline" onClick={onBack}>
                        Back to Home
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}