import React from 'react';
import { Button } from './ui/button';
import { ArrowLeft, FileText, Mail, Phone } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

export function TermsOfService({ onBack }: TermsOfServiceProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white py-16">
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
            <FileText className="h-12 w-12" />
            <h1 className="text-4xl md:text-5xl">Terms & Conditions</h1>
          </div>
          <p className="text-lg text-white/90 max-w-3xl">
            Travel Karmaa - Terms & Conditions for B2B and B2C Car Rental Services
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto px-4 md:px-6 lg:px-24 xl:px-32 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 max-w-6xl mx-auto">
          
          {/* TERMS & CONDITIONS SECTION */}
          <section>
            {/* 1. Definitions */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">1. Definitions</h3>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li className="pl-4 border-l-2 border-[#fbbf24]">
                  <strong>Travel Karmaa</strong>, "We", "Us", "Our" refers to Travel Karmaa.
                </li>
                <li className="pl-4 border-l-2 border-[#fbbf24]">
                  <strong>Customer</strong> refers to any individual booking (B2C) or corporate entity, travel partner, agent, or business client (B2B).
                </li>
                <li className="pl-4 border-l-2 border-[#fbbf24]">
                  <strong>Vehicle</strong> refers to any car, SUV, van, or transport service offered for rental.
                </li>
                <li className="pl-4 border-l-2 border-[#fbbf24]">
                  <strong>Booking</strong> means a confirmed reservation made through website, email, phone, or partner portal.
                </li>
                <li className="pl-4 border-l-2 border-[#fbbf24]">
                  <strong>Driver</strong> refers to the chauffeurs assigned by the Company.
                </li>
              </ul>
            </div>

            {/* 2. Scope of Services */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">2. Scope of Services</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-decimal">
                <li>We provide chauffeur-driven car rental services for local travel, outstation trips, corporate transfers, airport transfers, and events.</li>
                <li>Self-drive rentals may be provided only if mentioned explicitly.</li>
                <li>B2B clients may receive negotiated rates, credit limits, consolidated billing, and service-level agreements.</li>
              </ul>
            </div>

            {/* 3. Booking Policy */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">3. Booking Policy</h3>
              
              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.1 General Booking</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Bookings must mention date, time, pickup location, and trip details.</li>
                <li>Booking confirmation is subject to vehicle availability.</li>
                <li>Last-minute bookings may attract dynamic pricing.</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.2 B2C Bookings</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Full payment or advance may be required.</li>
                <li>ID proof may be requested at the time of travel.</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">3.3 B2B Bookings</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Email confirmation or portal confirmation will be considered a valid booking.</li>
                <li>Bookings made by a corporate agent are assumed to be authorized by the company.</li>
                <li>Rates will be as per agreed contract or email confirmation.</li>
              </ul>
            </div>

            {/* 4. Pricing & Payment Terms */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">4. Pricing & Payment Terms</h3>
              
              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.1 Standard Pricing</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Prices vary by vehicle category, travel distance, hours, tolls, parking, and seasonal demand.</li>
                <li>Dynamic pricing may apply during peak season, weekends, or high-demand periods.</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.2 Inclusions</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Driver charges</li>
                <li>Fuel as per package</li>
                <li>GST as applicable (if mentioned)</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.3 Exclusions (Billed Separately)</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Toll, parking, interstate permits</li>
                <li>Night allowances</li>
                <li>Outstation travel Allowance</li>
                <li>Additional kilometres or hours</li>
                <li>Hill/ghat charges, airport entry charges</li>
                <li>Waiting charges</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">4.4 Payment Terms</h4>
              <div className="bg-gray-50 p-4 rounded-lg mt-2 mb-2">
                <p className="font-semibold text-gray-800 mb-2">B2C Clients:</p>
                <ul className="space-y-1 text-gray-700 ml-4 list-disc">
                  <li>Full advance or 50% advance before travel.</li>
                  <li>Balance payment must be made before completion of the trip.</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-gray-800 mb-2">B2B Clients:</p>
                <ul className="space-y-1 text-gray-700 ml-4 list-disc">
                  <li>Credit period as mutually agreed (7/15/30 days).</li>
                  <li>Delayed payments may attract interest @ 18% per month.</li>
                  <li>Invoices will be raised weekly/monthly as per agreement.</li>
                </ul>
              </div>
            </div>

            {/* 5. Cancellation & Refund Policy */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">5. Cancellation & Refund Policy</h3>
              
              <h4 className="text-lg text-gray-800 mb-2 mt-4">5.1 B2C</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>0–24 hours before travel: 100% cancellation charge.</li>
                <li>24–48 hours: 50% cancellation charge.</li>
                <li>More than 48 hours: Full refund minus processing fee.</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">5.2 B2B</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Cancellation policy will follow the contract or agreed terms.</li>
                <li>No-show without cancellation may be billed 100%.</li>
              </ul>

              <h4 className="text-lg text-gray-800 mb-2 mt-4">5.3 Special Conditions</h4>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Peak season, holiday period, and event days may have non-refundable bookings.</li>
              </ul>
            </div>

            {/* 6. Vehicle & Driver Policy */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">6. Vehicle & Driver Policy</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-decimal">
                <li>All vehicles are maintained, insured, and driven by professional chauffeurs.</li>
                <li>Replacement vehicles will be provided in case of breakdown, subject to availability.</li>
                <li>Customers must maintain proper behaviour with drivers. Any misconduct may lead to immediate termination of the trip.</li>
                <li>Driver cannot extend trip beyond legal driving hours or safety norms.</li>
              </ul>
            </div>

            {/* 7. Customer Responsibilities */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">7. Customer Responsibilities</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Provide accurate booking details.</li>
                <li>Carry valid ID proof.</li>
                <li>Ensure timely pickup.</li>
                <li>Do not use the vehicle for illegal activities.</li>
                <li>Do not damage the vehicle; repair charges will apply if mishandled.</li>
                <li>Corporate clients must ensure booking requests are only sent by authorized personnel.</li>
              </ul>
            </div>

            {/* 8. Liability & Limitation */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">8. Liability & Limitation</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-decimal">
                <li>The Company is not liable for delays due to traffic, weather, breakdowns, or external factors.</li>
                <li>The Company is not responsible for loss of personal belongings inside the vehicle.</li>
                <li>In case of accident or unforeseen events, liability is limited to insurance coverage.</li>
                <li>For B2B clients, service disruptions are not ground for penalty unless mentioned in contract.</li>
              </ul>
            </div>

            {/* 9. No-Show Policy */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">9. No-Show Policy</h3>
              <p className="text-gray-700">
                If customer/guest is unavailable at pickup location for more than 30 minutes (local) or 60 minutes (airport/outstation), the booking will be treated as a no-show and full charges will apply.
              </p>
            </div>

            {/* 10. Modifications to Booking */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">10. Modifications to Booking</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-decimal">
                <li>Any change in itinerary must be informed at least 2 hours prior.</li>
                <li>Changes will be subject to availability and updated pricing.</li>
                <li>B2B date/time modifications will follow contractual terms.</li>
              </ul>
            </div>

            {/* 11. Data Privacy & Security */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">11. Data Privacy & Security</h3>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Customer data is used only for booking, billing, and communication.</li>
                <li>We do not sell or share personal data to third parties except required for operations.</li>
                <li>B2B corporate data is handled confidentially.</li>
              </ul>
            </div>

            {/* 12. Termination of Service */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">12. Termination of Service</h3>
              <p className="text-gray-700 mb-2">The Company reserves the right to terminate or refuse service if:</p>
              <ul className="space-y-2 text-gray-700 ml-4 list-disc">
                <li>Customer misbehaves with the staff/driver</li>
                <li>Payment terms are violated</li>
                <li>Illegal or unsafe activities are suspected</li>
              </ul>
            </div>

            {/* 13. Governing Law & Jurisdiction */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">13. Governing Law & Jurisdiction</h3>
              <p className="text-gray-700">
                These Terms & Conditions will be governed under the jurisdiction of Punjab - India.
              </p>
            </div>

            {/* 14. Changes to Terms */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">14. Changes to Terms</h3>
              <p className="text-gray-700">
                We may update these Terms & Conditions from time to time. Updated versions will be posted on the website.
              </p>
            </div>

            {/* 15. Contact Information */}
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl text-[#16A5A5] mb-4">15. Contact Information</h3>
              <p className="text-gray-700 mb-4">For any queries or concerns, please contact:</p>
              <div className="bg-gradient-to-r from-[#dc2626]/10 to-[#fbbf24]/10 p-6 rounded-lg border-l-4 border-[#dc2626]">
                <p className="text-gray-900 mb-3"><strong>Travel Karmaa</strong></p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#dc2626] mt-0.5" />
                    <div>
                      <p className="text-gray-700">cars@travelkarmaa.com</p>
                      <p className="text-gray-700">info@travelkarmaa.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#dc2626] mt-0.5" />
                    <div>
                      <p className="text-gray-700">+91 9115992495 / +91 9115992496</p>
                      <p className="text-gray-700">+91 9115992497 / +91 9115992498</p>
                      <p className="text-gray-700">+91 9115992499</p>
                    </div>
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
