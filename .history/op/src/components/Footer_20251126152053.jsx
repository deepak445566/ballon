// components/Footer.js
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaStar } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">BB</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Best Balloon</h3>
                <p className="text-gray-400 text-sm">Event Decorations</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transforming your special moments into unforgettable memories with premium event decoration services. From birthdays to weddings, we bring creativity to life.
            </p>
            <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-3">
              <div className="flex text-yellow-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="text-sm font-semibold">4.9/5 (500+ Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-blue-500 pl-3">Quick Links</h4>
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
                  className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-purple-500 pl-3">Our Services</h4>
            <div className="space-y-3">
              {[
                { name: "🎂 Birthday Decorations", path: "/birthday" },
                { name: "💒 Wedding Decor", path: "/wedding" },
                { name: "👶 Baby Shower", path: "/baby-shower" },
                { name: "💝 Anniversary", path: "/anniversary" },
                { name: "🏢 Corporate Events", path: "/corporate" },
                { name: "🎨 Custom Designs", path: "/custom" }
              ].map((service) => (
                <a
                  key={service.name}
                  href={service.path}
                  className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform"
                >
                  {service.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-pink-500 pl-3">Contact Us</h4>
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <FaPhone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Call Us</p>
                  <a href="tel:+919667277348" className="font-semibold hover:text-blue-400 transition-colors">
                    +91 96672 77348
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">WhatsApp</p>
                  <a href="https://wa.me/919667277348" className="font-semibold hover:text-green-400 transition-colors">
                    +91 96672 77348
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href="mailto:info@bestballoon.com" className="font-semibold hover:text-purple-400 transition-colors">
                    info@bestballoon.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center group-hover:bg-pink-700 transition-colors">
                  <FaMapMarkerAlt className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="font-semibold">Delhi NCR, India</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-semibold mb-4">Follow Us</h5>
              <div className="flex space-x-3">
                {[
                  { icon: <FaFacebook />, color: "hover:bg-blue-600", href: "#" },
                  { icon: <FaInstagram />, color: "hover:bg-pink-600", href: "#" },
                  { icon: <FaTwitter />, color: "hover:bg-blue-400", href: "#" },
                  { icon: <FaWhatsapp />, color: "hover:bg-green-500", href: "https://wa.me/919667277348" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Policies Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <h4 className="text-lg font-semibold mb-6 text-center">Policies & Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Terms & Conditions */}
            <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors">
              <h5 className="font-semibold mb-3 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Terms & Conditions
              </h5>
              <p className="text-gray-400 text-sm">
                Read our terms of service, booking policies, and general conditions for event decoration services.
              </p>
              <a href="/terms" className="text-blue-400 hover:text-blue-300 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>

            {/* Privacy Policy */}
            <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors">
              <h5 className="font-semibold mb-3 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Privacy Policy
              </h5>
              <p className="text-gray-400 text-sm">
                Learn how we protect your personal information and ensure your data privacy and security.
              </p>
              <a href="/privacy" className="text-green-400 hover:text-green-300 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>

            {/* Payments & Refund */}
            <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors">
              <h5 className="font-semibold mb-3 flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Payments & Refund Policy
              </h5>
              <p className="text-gray-400 text-sm">
                Understand our payment methods, cancellation policy, and refund procedures for bookings.
              </p>
              <a href="/refund" className="text-purple-400 hover:text-purple-300 text-sm font-medium mt-3 inline-block">
                Read More →
              </a>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Event?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Get a free consultation and quote for your special occasion. Let's create something amazing together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919667277348"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
            >
              <FaPhone className="mr-2" />
              Call Us Now
            </a>
            <a
              href="https://wa.me/919667277348"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center border-2 border-green-400"
            >
              <FaWhatsapp className="mr-2" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Best Balloon Event Decorations. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms & Conditions
              </a>
              <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/refund" className="text-gray-400 hover:text-white transition-colors">
                Payments & Refund
              </a>
              <a href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;