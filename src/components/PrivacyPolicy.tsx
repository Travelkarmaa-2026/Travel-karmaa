import React from 'react';
import { Button } from './ui/button';
import { ArrowLeft, Shield, Mail, Phone, MapPin } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#16A5A5] to-[#138888] text-white py-16">
        <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32">
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-6 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-12 w-12" />
            <h1 className="text-4xl md:text-5xl">Privacy Policy</h1>
          </div>
          <p className="text-lg text-white/90 max-w-3xl">
            Travel Karmaa - Privacy Policy for B2B and B2C Car Rental Services
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 max-w-6xl mx-auto">
          
          {/* PRIVACY POLICY SECTION */}
          <section>
            <h2 className="text-3xl md:text-4xl text-[#dc2626] mb-8 pb-4 border-b-2 border-[#fbbf24]">
              Privacy Policy
            </h2>

            {/* 1. Introduction */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">1. Introduction</h3>
              <p className="text-gray-700 mb-2">
                This Privacy Policy explains how Travel Karmaa ("we", "us", or "our") collects, uses, stores, and protects your personal information when you use our website, mobile application, or car rental services (B2B and B2C).
              </p>
              <p className="text-gray-700">
                By accessing our services, you agree to the practices described in this policy.
              </p>
            </div>

            {/* 2. Information We Collect */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">2. Information We Collect</h3>
              <p className="text-gray-700 mb-3">We collect the following categories of information:</p>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">2.1 Personal Information (B2C & B2B)</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Full Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Billing address</li>
                <li>Government ID (if required – e.g., Aadhaar, PAN, Passport, Driving License)</li>
                <li>Emergency contact (optional)</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">2.2 Booking Details</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Pickup and drop location</li>
                <li>Travel date and time</li>
                <li>Travel preferences</li>
                <li>Corporate booking ID or employee ID (for B2B clients)</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">2.3 Payment Information</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>UPI, card, or wallet payment details (processed via secure third-party gateways)</li>
                <li>GST details (for B2B)</li>
                <li>Billing information</li>
              </ul>
              <p className="text-sm text-gray-600 italic mt-2 ml-4">
                Note: We do not store card or UPI data internally. It is handled via secure payment gateway providers.
              </p>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">2.4 Technical & Device Information</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>IP address</li>
                <li>Device type and OS</li>
                <li>Browser type</li>
                <li>Cookies and tracking data</li>
                <li>Location data (only if you allow)</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">2.5 Business Information (B2B)</h4>
              <p className="text-gray-700 mb-2">For corporate clients, we may collect:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Company name</li>
                <li>GST number</li>
                <li>Billing contacts</li>
                <li>Travel policies and approval matrix</li>
                <li>Contract terms and credit limit details</li>
              </ul>
            </div>

            {/* 3. How We Use Your Information */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">3. How We Use Your Information</h3>
              <p className="text-gray-700 mb-3">We use your personal data for:</p>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.1 Booking & Service Delivery</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Processing and confirming bookings</li>
                <li>Allocating vehicles and drivers</li>
                <li>Providing real-time service updates</li>
                <li>Communicating service details</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.2 Customer Support</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Responding to queries</li>
                <li>Resolving disputes</li>
                <li>Providing service updates or alerts</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.3 Payment & Billing</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Generating invoices</li>
                <li>Processing payments</li>
                <li>Managing B2B credit accounts</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.4 Business Operations</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Improving our website and service quality</li>
                <li>Safety and security monitoring</li>
                <li>Driver allocation optimization</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.5 Marketing & Notifications</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Sending promotional offers (only if you opt in)</li>
                <li>Sharing updates about new services</li>
                <li>Transaction notifications</li>
              </ul>
            </div>

            {/* 4. Sharing of Information */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">4. Sharing of Information</h3>
              <p className="text-gray-700 mb-3">We do not sell your information. We may share your data only with:</p>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.1 Internal & Operational Partners</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Drivers assigned to your trip</li>
                <li>Verified fleet partners (for outsourced vehicles)</li>
                <li>Payment gateway providers</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.2 Corporate Clients (B2B Only)</h4>
              <p className="text-gray-700">
                Employee travel details may be shared with authorized company representatives for billing and MIS purposes.
              </p>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.3 Legal Requirements</h4>
              <p className="text-gray-700 mb-2">We may share data:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>With law enforcement</li>
                <li>To comply with legal obligations</li>
                <li>To prevent fraud or misuse</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.4 Service Providers</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>SMS/WhatsApp API providers</li>
                <li>Email service providers</li>
                <li>Cloud hosting services</li>
              </ul>
            </div>

            {/* 5. How We Protect Your Information */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">5. How We Protect Your Information</h3>
              <p className="text-gray-700 mb-3">We use industry-standard security practices, including:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>SSL encryption</li>
                <li>Access control protocols</li>
                <li>Secure cloud storage</li>
                <li>Regular system audits</li>
                <li>Limited data access to authorized staff only</li>
              </ul>
              <p className="text-gray-700 mt-3 italic">
                Despite safeguards, no online system is 100% secure, but we take all reasonable measures to protect your data.
              </p>
            </div>

            {/* 6. Data Retention */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">6. Data Retention</h3>
              <p className="text-gray-700 mb-3">We retain data only for as long as necessary:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Booking & invoice data: 7–10 years (as per tax compliance)</li>
                <li>Corporate travel records: As per contract</li>
                <li>User accounts: Until voluntarily deleted</li>
                <li>ID proofs: Retained only if legally required</li>
              </ul>
            </div>

            {/* 7. Cookies & Tracking */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">7. Cookies & Tracking</h3>
              <p className="text-gray-700 mb-3">Our website uses cookies to:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Improve user experience</li>
                <li>Remember login sessions</li>
                <li>Track website performance</li>
                <li>Offer personalized suggestions</li>
              </ul>
              <p className="text-gray-700 mt-3">
                Users may disable cookies in browser settings, though some features may not work fully.
              </p>
            </div>

            {/* 8. Your Rights */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">8. Your Rights</h3>
              <p className="text-gray-700 mb-3">Depending on your jurisdiction, you may request:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Access to your personal data</li>
                <li>Correction of incorrect information</li>
                <li>Deletion of your account</li>
                <li>Opt-out from marketing communication</li>
                <li>Copy of data we hold (data portability)</li>
              </ul>
              <p className="text-gray-700 mt-3">
                Requests can be submitted to: <a href="mailto:info@travelkarmaa.com" className="text-[#16A5A5] hover:underline">info@travelkarmaa.com</a>
              </p>
            </div>

            {/* 9. Policy for Minors */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">9. Policy for Minors</h3>
              <p className="text-gray-700 mb-2">
                Our services are not intended for individuals under the age of 18 unless accompanied by an adult.
              </p>
              <p className="text-gray-700">
                We do not knowingly collect information from minors.
              </p>
            </div>

            {/* 10. Third-Party Links */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">10. Third-Party Links</h3>
              <p className="text-gray-700 mb-2">
                Our website may contain links to other websites (payment gateways, travel partners).
              </p>
              <p className="text-gray-700">
                We are not responsible for their privacy practices or content.
              </p>
            </div>

            {/* 11. Updates to Privacy Policy */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">11. Updates to Privacy Policy</h3>
              <p className="text-gray-700 mb-2">
                We may update this Privacy Policy from time to time.
              </p>
              <p className="text-gray-700">
                Changes will be posted on our website with a "Last Updated" date.
              </p>
            </div>

            {/* 12. Contact Us */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">12. Contact Us</h3>
              <p className="text-gray-700 mb-4">For any questions, data requests, or privacy concerns:</p>
              <div className="bg-gradient-to-r from-[#16A5A5]/10 to-[#fbbf24]/10 p-6 rounded-lg border-l-4 border-[#16A5A5]">
                <p className="text-gray-900 mb-3"><strong>Travel Karmaa</strong></p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#16A5A5] mt-0.5" />
                    <div>
                      <p className="text-gray-700">info@travelkarmaa.com</p>
                      <p className="text-gray-700">cars@travelkarmaa.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#16A5A5] mt-0.5" />
                    <p className="text-gray-700">+91 9115992500</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#16A5A5] mt-0.5" />
                    <p className="text-gray-700">SCO 9, 2nd floor, Sector – 82, JLPL – Mohali – 140308 (Punjab)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Last Updated */}
          <div className="mt-12 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Last Updated: November 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}