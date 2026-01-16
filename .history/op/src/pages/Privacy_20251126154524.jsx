// components/PrivacyPolicy.js
import React from 'react';
import { Link } from 'react-router-dom';
import {  FaShieldAlt , FaLock, FaUserShield, FaCookie, FaLink, FaEnvelope } from 'react-icons/fa';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mr-4">
              <FaLock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
        </div>

        {/* Last Updated */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
          <div className="flex items-center">
            <FaShieldAlt className="text-blue-500 mr-3" />
            <p className="text-blue-800 font-semibold">
              Last Updated: {new Date().toLocaleDateString('en-IN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Privacy Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          
          {/* Introduction */}
          <div className="p-8 border-b border-gray-200">
            <p className="text-gray-700 leading-relaxed">
              At Best Balloon, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
          </div>

          {/* Sections */}
          <div className="divide-y divide-gray-200">
            
            {/* Section 1 - Information Collection */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaUserShield className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">What Information Do We Collect?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We collect information from you when you register on our website, fill out interest forms, or engage with our services through various channels including:
                  </p>
                </div>
              </div>
              
              <div className="ml-14 space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Personal Information We Collect:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Full Name</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Email Address</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Phone Number</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Location/Geography</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Event Details</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Payment Information</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  <strong>Note:</strong> You can browse through some sections of our website without registration, but certain features require personal information to function properly.
                </p>
              </div>
            </div>

            {/* Section 2 - Information Usage */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaEnvelope className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">How Do We Use Your Information?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    The information we collect helps us provide better services and improve your experience with Best Balloon.
                  </p>
                </div>
              </div>
              
              <div className="ml-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Personalize Your Experience</h4>
                        <p className="text-gray-600 text-sm mt-1">Your information helps us better respond to your individual needs and preferences.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Improve Our Platform</h4>
                        <p className="text-gray-600 text-sm mt-1">We continuously strive to improve our website based on your information and feedback.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Customer Service</h4>
                        <p className="text-gray-600 text-sm mt-1">Your information helps us more effectively respond to your service requests and support needs.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">4</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Process Transactions</h4>
                        <p className="text-gray-600 text-sm mt-1">Your information will not be sold, exchanged, or transferred without your consent, except for delivering services.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">5</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Communication</h4>
                        <p className="text-gray-600 text-sm mt-1">We send order updates, company news, and service information. Unsubscribe options are available.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                        <span className="text-white text-sm">6</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Contests & Promotions</h4>
                        <p className="text-gray-600 text-sm mt-1">To administer contests, promotions, surveys, or other site features.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 - Information Protection */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaShieldAlt className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">How Do We Protect Your Information?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We implement comprehensive security measures to ensure the safety of your personal information.
                  </p>
                </div>
              </div>
              
              <div className="ml-14">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Security Measures Include:</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Secure servers for all transactions and payments
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Regular security assessments and updates
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Encrypted data transmission
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Restricted access to personal information
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Compliance with data protection regulations
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 4 - Cookies */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaCookie className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Do We Use Cookies?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Yes, we use cookies to enhance your browsing experience and provide personalized services.
                  </p>
                </div>
              </div>
              
              <div className="ml-14 space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-gray-700">
                    <strong>What are cookies?</strong> Cookies are small files that enable a browser to store specific information for a given user. Best Balloon places both temporary and permanent cookies on your browsing device.
                  </p>
                </div>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    Our cookies don't contain any personal information
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    You can switch off cookies from your browser settings
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    Most browsers accept cookies by default
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    Disabling cookies may reduce your experience of our website
                  </li>
                </ul>
                <p className="text-gray-600 text-sm font-semibold">
                  We recommend leaving cookies enabled for the best user experience.
                </p>
              </div>
            </div>

            {/* Section 5 - Information Disclosure */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaLock className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Do We Disclose Information to Outside Parties?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We value your privacy and are committed to protecting your personal information.
                  </p>
                </div>
              </div>
              
              <div className="ml-14 space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">We Do Not:</h4>
                  <p className="text-gray-700">
                    Sell, trade, or otherwise transfer your personal information to outside parties.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Exceptions Include:</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Trusted third parties who assist us in operating our website and conducting our business
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Parties who agree to keep this information confidential
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      When required to comply with the law or protect our rights
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Non-personal visitor information may be shared for analytics and marketing
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 6 - Third Party Links */}
            <div className="p-8">
              <div className="flex items-start mb-6">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaLink className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Third Party Links</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Occasionally, we may include third-party links, products, or services on our platform.
                  </p>
                </div>
              </div>
              
              <div className="ml-14">
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                  <div className="space-y-3">
                    <p className="text-gray-700">
                      These third-party sites have separate and independent privacy policies. We therefore have no responsibility or liability for the content and activities of these linked sites.
                    </p>
                    <p className="text-gray-700 font-semibold">
                      Nonetheless, we seek to protect the integrity of our site and welcome any feedback about these links.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 text-white">
            <div className="flex items-center justify-between flex-col md:flex-row gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Questions About Privacy?</h3>
                <p className="text-blue-100">
                  Contact us if you have any questions about our privacy practices or your personal information.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="mailto:privacy@bestballoon.com"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
                >
                  <FaEnvelope className="mr-2" />
                  Email Privacy Team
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
            to="/terms"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaShieldAlt className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Terms & Conditions</h4>
            <p className="text-gray-600 text-sm">Read our terms of service</p>
          </Link>

          <Link
            to="/refund"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaUserShield className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Refund Policy</h4>
            <p className="text-gray-600 text-sm">Understand our refund procedures</p>
          </Link>

          <Link
            to="/contact"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaEnvelope className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Contact Us</h4>
            <p className="text-gray-600 text-sm">Get in touch with our team</p>
          </Link>
        </div>

        {/* Acceptance Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            By using our platform and services, you consent to our Privacy Policy and agree to its terms.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Privacy;