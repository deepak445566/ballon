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
      rating: "4.9",
      reviews: "487",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 2,
      title: "Rose Gold Birthday Home Decor",
      originalPrice: "¥1999",
      discountedPrice: "¥2999",
      discount: "$38 OFF",
      rating: "4.9",
      reviews: "532",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 3,
      title: "Adorable Birthday Arch Backdrop",
      originalPrice: "¥2499",
      discountedPrice: "¥3299",
      discount: "$38 OFF",
      rating: "4.9",
      reviews: "325",
      badge: "HAPPY BIRTHDAY"
    },
    {
      id: 4,
      title: "Blush & Glow Birthday Theme",
      originalPrice: "¥2199",
      discountedPrice: "¥3499",
      discount: "$28 OFF",
      rating: "5",
      reviews: "325",
      badge: "Happy Birthday"
    },
    {
      id: 5,
      title: "Premium Birthday Package",
      originalPrice: "¥2999",
      discountedPrice: "¥3999",
      discount: "$38 OFF",
      rating: "4.9",
      reviews: "287",
      badge: "HAPPY BIRTHDAY"
    }
  ];

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Birthday Decoration</h1>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
            {/* Image Section */}
            <div className="h-56 bg-gradient-to-br from-pink-50 to-purple-50 relative flex items-center justify-center">
              {/* Badge - Top Left */}
              <div className="absolute top-3 left-3">
                <span className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wide">
                  {service.badge}
                </span>
              </div>
              
              {/* Rating - Top Right */}
              <div className="absolute top-3 right-3">
                <div className="bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-md flex items-center gap-1 shadow-sm">
                  <span className="text-yellow-500">★</span>
                  <span>{service.rating}</span>
                  <span className="text-gray-500">({service.reviews})</span>
                </div>
              </div>

              {/* Placeholder Image Text */}
              <div className="text-gray-400 text-sm">Service Image</div>
            </div>

            {/* Content Section */}
            <div className="p-4">
              {/* Service Title */}
              <h3 className="text-base font-semibold text-gray-900 mb-3 leading-tight">
                {service.title}
              </h3>

              {/* Price Section */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">{service.discountedPrice}</span>
                  <span className="text-base text-gray-500 line-through">{service.originalPrice}</span>
                </div>
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded">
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