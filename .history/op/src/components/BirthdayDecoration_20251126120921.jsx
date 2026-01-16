// components/BirthdayDecoration.js
import React from 'react';

const BirthdayDecoration = () => {
  const services = [
    {
      id: 1,
      title: "Simple Balloon Decor for Home",
      originalPrice: "¥1499",
      discountedPrice: "¥9999",
      discount: "$38 OFF",
      rating: "4.9 ★ (487)",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 2,
      title: "Rose Gold Birthday Home Decor",
      originalPrice: "¥1999",
      discountedPrice: "¥2999",
      discount: "$38 OFF",
      rating: "4.9 ★ (532)",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 3,
      title: "Adorable Birthday Arch Backdrop",
      originalPrice: "¥2499",
      discountedPrice: "¥3299",
      discount: "$38 OFF",
      rating: "4.9 ★ (325)",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 4,
      title: "Blush & Glow Birthday Theme",
      originalPrice: "¥2199",
      discountedPrice: "¥3499",
      discount: "$28 OFF",
      rating: "5 ★ (325)",
      badge: "Happy Birthday"
    },
    {
      id: 5,
      title: "Premium Birthday Package",
      originalPrice: "¥2999",
      discountedPrice: "¥3999",
      discount: "$38 OFF",
      rating: "4.9 ★ (287)",
      badge: "HAPPY BIRTHDAY"
    }
  ];

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Birthday Decoration</h1>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-pink-100 to-purple-100 relative">
              {/* Badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded">
                  {service.badge}
                </span>
              </div>
              
              {/* Rating */}
              <div className="absolute top-3 right-3">
                <span className="bg-white text-gray-800 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                  {service.rating.split(' ★ ')[0]} ★ <span className="text-gray-500">({service.rating.split('(')[1]}</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>

              {/* Price Section */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">{service.discountedPrice}</span>
                  <span className="text-lg text-gray-500 line-through">{service.originalPrice}</span>
                </div>
                <span className="bg-green-500 text-white text-sm font-bold px-2 py-1 rounded">
                  {service.discount}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayDecoration;