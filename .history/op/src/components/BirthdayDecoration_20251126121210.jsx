// components/BirthdayDecoration.js
import React from 'react';

const BirthdayDecoration = () => {
  const services = [
    {
      id: 101,
      name: "Birthday Balloon Decoration",
      originalPrice: 1999,
      discountedPrice: 1699,
      discountPercent: 15,
      rating: 5,
      reviewCount: 20,
      tags: ["balloon", "decoration"],
      images: ["/images/birthday/bir25.webp"]
    },
    {
      id: 102,
      name: "Pretty Pink Bow Birthday Decor",
      originalPrice: 2999,
      discountedPrice: 2399,
      discountPercent: 20,
      rating: 5,
      reviewCount: 2,
      tags: ["pink", "bow", "decor"],
      images: ["/images/birthday/bir22.webp"]
    },
    {
      id: 103,
      name: "Magical Moments Birthday Decoration",
      originalPrice: 3399,
      discountedPrice: 2899,
      discountPercent: 15,
      rating: 4.8,
      reviewCount: 5,
      tags: ["magical", "theme"],
      images: ["/images/birthday/bir4.webp"]
    },
    {
      id: 104,
      name: "Balloon Birthday Decoration",
      originalPrice: 1999,
      discountedPrice: 1199,
      discountPercent: 15,
      rating: 4.6,
      reviewCount: 14,
      tags: ["balloon", "basic"],
      images: ["/images/birthday/bir2.webp"]
    }
  ];

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Birthday Decoration</h1>
      </div>

      {/* Services Grid - ONLY 4 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
            {/* Image Section */}
            <div className="h-48 bg-gradient-to-br from-pink-50 to-purple-50 relative flex items-center justify-center">
              {/* Badge - Top Left */}
              <div className="absolute top-3 left-3">
                <span className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wide">
                  HAPPY BIRTHDAY
                </span>
              </div>
              
              {/* Rating - Top Right */}
              <div className="absolute top-3 right-3">
                <div className="bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-md flex items-center gap-1 shadow-sm">
                  <span className="text-yellow-500">★</span>
                  <span>{service.rating}</span>
                  <span className="text-gray-500">({service.reviewCount})</span>
                </div>
              </div>

              {/* Service Image */}
              <img 
                src={service.images[0]} 
                alt={service.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop";
                }}
              />
            </div>

            {/* Content Section */}
            <div className="p-4">
              {/* Service Title */}
              <h3 className="text-base font-semibold text-gray-900 mb-3 leading-tight">
                {service.name}
              </h3>

              {/* Price Section */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">₹{service.discountedPrice}</span>
                  <span className="text-base text-gray-500 line-through">₹{service.originalPrice}</span>
                </div>
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded">
                  Save ₹{service.originalPrice - service.discountedPrice}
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