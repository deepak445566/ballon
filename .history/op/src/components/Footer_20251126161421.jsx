// components/Footer.js
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF2F9] text-gray-800 shadow-lg">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">BB</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Best Balloon</h3>
                <p className="text-gray-600 text-sm">Event Decorations</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Transforming your special moments into unforgettable memories with premium event decoration services. From birthdays to weddings, we bring creativity to life.
            </p>
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-3">
              <div className="flex text-yellow-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="text-sm font-semibold text-gray-700">4.9/5 (500+ Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-blue-500 pl-3 text-gray-900">Quick Links</h4>
            <div className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Gallery", path: "/gallery" },
                { name: "Testimonials", path: "/testimonials" },
                { name: "Contact Us", path: "/contact" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  className="block text-gray-600 hover:text-blue-600 transition-colors duration-300 hover:translate-x-2 transform"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-pink-500 pl-3 text-gray-900">Contact Us</h4>
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <FaPhone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Call Us</p>
                  <a href="tel:+919667277348" className="font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                    +91 96672 77348
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <FaWhatsapp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">WhatsApp</p>
                  <a href="https://wa.me/919667277348" className="font-semibold text-gray-800 hover:text-green-600 transition-colors">
                    +91 96672 77348
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                  <FaEnvelope className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Email</p>
                  <a href="mailto:info@bestballoon.com" className="font-semibold text-gray-800 hover:text-purple-600 transition-colors">
                   digitalexpressindia30@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center group-hover:bg-pink-700 transition-colors">
                  <FaMapMarkerAlt className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Location</p>
                  <p className="font-semibold text-gray-800">N-1405, Aditya world City ghaziabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Policies Section */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <h4 className="text-lg font-semibold mb-6 text-center text-gray-900">Policies & Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Terms & Conditions */}
            <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors border border-gray-200">
              <h5 className="font-semibold mb-3 flex items-center text-gray-900">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Terms & Conditions
              </h5>
              <p className="text-gray-600 text-sm">
                Read our terms of service, booking policies, and general conditions for event decoration services.
              </p>
              <a href="/term" className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>

            {/* Privacy Policy */}
            <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors border border-gray-200">
              <h5 className="font-semibold mb-3 flex items-center text-gray-900">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Privacy Policy
              </h5>
              <p className="text-gray-600 text-sm">
                Learn how we protect your personal information and ensure your data privacy and security.
              </p>
              <a href="/privacy" className="text-green-600 hover:text-green-800 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>

            {/* Payments & Refund */}
            <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors border border-gray-200">
              <h5 className="font-semibold mb-3 flex items-center text-gray-900">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Cancellation Policy
              </h5>
              <p className="text-gray-600 text-sm">
                Understand our payment methods, cancellation policy, and refund procedures for bookings.
              </p>
              <a href="/cancel" className="text-purple-600 hover:text-purple-800 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 text-sm mb-4 md:mb-0">
              © {currentYear} Best Balloon Event Decorations. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="/term" className="text-gray-600 hover:text-blue-600 transition-colors">
                Terms & Conditions
              </a>
              <a href="/privacy" className="text-gray-600 hover:text-green-600 transition-colors">
                Privacy Policy
              </a>
              <a href="/cancel" className="text-gray-600 hover:text-purple-600 transition-colors">
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;