

// components/CancellationPolicy.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUndo, FaClock, FaCalendarAlt, FaMoneyBillWave, FaExclamationTriangle, FaPhone, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const CancellationPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mr-4">
              <FaUndo className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Cancellation Policy
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Clear and transparent cancellation policy to ensure smooth booking experience for all our customers.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start">
            <FaExclamationTriangle className="text-blue-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Important Notice</h3>
              <p className="text-blue-700">
                Please read our cancellation policy carefully before making a booking. All cancellations are subject to the terms outlined below.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          
          {/* Policy Overview */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              At Best Balloon, we understand that plans can change. Our cancellation policy is designed to be fair to both our customers and our business. We strive to provide flexibility while ensuring we can maintain the quality of service for all our clients.
            </p>
          </div>

          {/* Cancellation Timeline */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cancellation Timeline & Refunds</h2>
            
            <div className="space-y-6">
              {/* 72+ Hours */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaCheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">72+ Hours Before Event</h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      100% Refund
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Bookings cancelled more than 72 hours before the scheduled event time are eligible for a full 100% refund. The amount will be credited back to your original payment source within 7-10 business days.
                  </p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <FaClock className="mr-2" />
                    Refund processed in 7-10 business days
                  </div>
                </div>
              </div>

              {/* 24-72 Hours */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaClock className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">24-72 Hours Before Event</h3>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                      50% Refund
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Cancellations made between 24 to 72 hours before the event are eligible for a 50% refund. This helps cover preparation costs and materials already arranged for your event.
                  </p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <FaMoneyBillWave className="mr-2" />
                    50% of total amount will be refunded
                  </div>
                </div>
              </div>

              {/* Less than 24 Hours */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FaTimesCircle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">Less than 24 Hours</h3>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      No Refund
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Cancellations made less than 24 hours before the event are not eligible for refunds as our team would have already commenced preparations and allocated resources for your booking.
                  </p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <FaExclamationTriangle className="mr-2" />
                    No refund available for last-minute cancellations
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rescheduling Policy */}
          <div className="p-8 border-b border-gray-200 bg-blue-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Rescheduling Policy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <FaCalendarAlt className="w-8 h-8 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Rescheduling</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Free rescheduling available 48+ hours before event
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Subject to availability on new dates
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    One-time reschedule allowed per booking
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <FaClock className="w-8 h-8 text-yellow-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Late Rescheduling</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">!</span>
                    24-48 hours: 25% rescheduling fee
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Less than 24 hours: Not available
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    Weather-related reschedules: Free
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Special Cases */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Special Cases & Exceptions</h2>
            
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2">Peak Season Restrictions</h4>
                <p className="text-red-700 text-sm">
                  During peak seasons (Valentine's Week, New Year's Eve, Christmas, Diwali, etc.), cancellation and rescheduling policies may be stricter. Please check with our team during these periods.
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">Custom & Large Orders</h4>
                <p className="text-yellow-700 text-sm">
                  For custom decorations and large orders (above ₹50,000), a non-refundable deposit of 30% may apply. Specific terms will be communicated during booking.
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">Force Majeure</h4>
                <p className="text-green-700 text-sm">
                  In case of unforeseen circumstances like natural disasters, government restrictions, or other force majeure events, we'll work with you to reschedule or provide credit for future services.
                </p>
              </div>
            </div>
          </div>

          {/* How to Cancel */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Cancel or Reschedule</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaPhone className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Call Us</h4>
                <p className="text-gray-600 text-sm">
                  Call our customer service team at <strong>+91 96672 77348</strong> to process your cancellation.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUndo className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Email Request</h4>
                <p className="text-gray-600 text-sm">
                  Send cancellation requests to <strong>support@bestballoon.com</strong> with your booking details.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaClock className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Processing Time</h4>
                <p className="text-gray-600 text-sm">
                  Cancellation requests are processed within 24 hours. Refunds take 7-10 business days.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 text-white">
            <div className="flex items-center justify-between flex-col md:flex-row gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Need Help with Cancellation?</h3>
                <p className="text-blue-100">
                  Our support team is here to help you with any cancellation or rescheduling requests.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919667277348"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
                >
                  <FaPhone className="mr-2" />
                  Call Support
                </a>
                <a
                  href="mailto:support@bestballoon.com"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
                >
                  Email Us
                </a>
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
            <FaExclamationTriangle className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Terms & Conditions</h4>
            <p className="text-gray-600 text-sm">Read our complete terms</p>
          </Link>

          <Link
            to="/privacy"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <FaUndo className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-2">Privacy Policy</h4>
            <p className="text-gray-600 text-sm">Learn about data protection</p>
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

        {/* Final Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            By making a booking with Best Balloon, you agree to abide by this cancellation policy. We recommend reviewing this policy before confirming your reservation.
          </p>
        </div>

      </div>
    </div>
  );
};

export default CancellationPolicy;