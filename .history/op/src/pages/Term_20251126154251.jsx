// components/TermsAndConditions.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaLock, FaUserCheck, FaExclamationTriangle, FaPhone, FaShieldAlt } from 'react-icons/fa';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-4">
              <FaShieldAlt className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Terms & Conditions
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Please read this terms of service agreement carefully. By using this platform or ordering products and services from this platform you agree to be bound by all of the terms and conditions of this agreement.
          </p>
        </div>

        {/* Last Updated */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
          <div className="flex items-center">
            <FaExclamationTriangle className="text-yellow-500 mr-3" />
            <p className="text-yellow-800 font-semibold">
              Last Updated: {new Date().toLocaleDateString('en-IN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Terms Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          
          {/* Introduction */}
          <div className="p-8 border-b border-gray-200">
            <p className="text-gray-700 leading-relaxed">
              This Terms of Service Agreement (the "Agreement") governs your use of this website, its associated social media profiles, Best Balloon Events ("Best Balloon") offer of products and services for purchase on this Platform, or your purchase of products and services available on this Platform. This Agreement includes, and incorporates by this reference, the policies and guidelines referenced below. Best Balloon reserves the right to change or revise the terms and conditions of this Agreement at any time by posting any changes or a revised Agreement on this Platform.
            </p>
          </div>

          {/* Sections */}
          <div className="divide-y divide-gray-200">
            
            {/* Section 1 */}
            <div className="p-8">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Membership Eligibility</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-12">
                Use of Best Balloon Platform is only for those individuals or legal entities who can form legally binding contracts under the applicable law. Therefore, if you are a minor, that is below 18 years of age, you are not eligible to use or transact on this Platform.
              </p>
            </div>

            {/* Section 2 */}
            <div className="p-8">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Products and Services</h3>
              </div>
              
              <div className="ml-12 space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Terms of Offer</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Best Balloon is an online marketplace for providing Event Decoration Services. "Services" are certain products and services packaged together, and marketed, sold via the Platform. By placing an order for Services through Best Balloon, you agree to the terms set forth in this Agreement.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Communication</h4>
                  <p className="text-gray-700 leading-relaxed">
                    If you use the Platform or send emails or other data, information or communication to the Platform, you consent to receive communication from the Platform and its employees and shareholders by email, SMS, electronic alert and call to provide you with, but not limited to, updates, reminders and feedback requests.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Customer Solicitation</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Unless you notify Best Balloon sales reps, while they are calling you, of your desire to opt out from further direct company communications and solicitations, you are agreeing to continue to receive further emails, notifications, messages and call solicitations from Best Balloon and its designated in-house or third party call and message team(s).
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Important Notes</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      In case of damage or loss to/of any person or material property during the event organised by the company, Best Balloon won't be responsible.
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      In case of damage or loss of/due to Addons (included in the package) such as photographs, cake, etc. provided by Best Balloon, an appropriate refund (equivalent to the cost of damaged Addon) may be claimed at a later date.
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      Best Balloon won't be responsible for any accident or loss of life occurred during any event organised.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="p-8">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Platform Usage</h3>
              </div>
              
              <div className="ml-12 space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Best Balloon is not responsible for any damages resulting from the use of this Platform by anyone. You will not use the Platform for illegal purposes. You will abide by all applicable local, state, national, and international laws and regulations in your use of the Platform.
                </p>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Payment Terms</h4>
                  <p className="text-gray-700 text-sm">
                    Using any of the payment method/s on the Platform, Best Balloon will not be responsible or assume any liability, whatsoever in respect of any loss or damage arising directly or indirectly to you due to lack of authorization for any transaction/s, or exceeding the limit mutually agreed by You and between "Bank/s", or any payment issues arising out of the transaction.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="p-8">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Disclaimer of Warranties</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-12">
                Your use of this platform and/or services are at your sole risk. The platform and services are offered on an "as-is" and "as-available" basis. Best Balloon expressly disclaims all warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose and non-infringement.
              </p>
            </div>

            {/* Section 10 - Cancellation Policy */}
            <div className="p-8 bg-red-50">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-red-600 font-bold">10</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Cancellation Policy</h3>
              </div>
              
              <div className="ml-12 space-y-4">
                <ul className="text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Bookings once confirmed can be cancelled before 72 hours of the booking date for refund of 100% in the bank account or credited to payment source account in 7-10 days.
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Reschedule can be done 24 working hours before delivery time.
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Last minute modifications i.e 12 hours before the delivery time shall not be entertained.
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    No cancellations would be accepted for the booking on special peak dates (Valentine's Week, New Year, etc.)
                  </li>
                </ul>
              </div>
            </div>

          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-center justify-between flex-col md:flex-row gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Questions About Our Terms?</h3>
                <p className="text-blue-100">
                  Contact our support team for any clarification regarding our terms and conditions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919667277348"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
                >
                  <FaPhone className="mr-2" />
                  Call Us Now
                </a>
                <Link
                  to="/contact"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/privacy"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaLock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Privacy Policy</h4>
            <p className="text-gray-600 text-sm">Learn how we protect your data</p>
          </Link>

          <Link
            to="/refund"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaUserCheck className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Refund Policy</h4>
            <p className="text-gray-600 text-sm">Understand our refund procedures</p>
          </Link>

          <Link
            to="/contact"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaPhone className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Contact Us</h4>
            <p className="text-gray-600 text-sm">Get in touch with our team</p>
          </Link>
        </div>

        {/* Acceptance Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            By using our platform and services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
          </p>
        </div>

      </div>
    </div>
  );
};

export default TermsAndConditions;