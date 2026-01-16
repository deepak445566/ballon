// components/BirthdayDecoration.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const BirthdayDecoration = () => {
    const navigate =useNavigate();
  const handlebirth = ()=>{
navigate("/service/1")
  }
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
      images: ["/images/bi2.webp"],
      serviceId: 1 // Add serviceId for routing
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
      images: ["/images/bi1.webp"],
      serviceId: 1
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
      images: ["/images/birth.webp"],
      serviceId: 1
    },
    {
      id: 104,
      name: "Special Birthday Decoration",
      originalPrice: 1999,
      discountedPrice: 1199,
      discountPercent: 15,
      rating: 4.6,
      reviewCount: 14,
      tags: ["balloon", "basic"],
      images: ["/images/birthday.avif"],
      serviceId: 1
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF2F9] p-4 md:p-8 lg:p-15">
      {/* Header */}
      <div className="mb-8  flex justify-between">
        <h1 className=" text-2xl lg:text-3xl font-bold text-gray-900 mb-2 big">Birthday Decoration</h1>
          <button onClick={handlebirth} className=" text-[#FF3E6C] font-semibold  py-1 lg:py-3 px-8 rounded-lg text-md lg:text-lg">
          View All
        </button>
      </div>

      {/* Services Grid - ONLY 4 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {services.map((service) => (
          <div key={service.id} className="group">
            {/* Use Link to navigate to SubserviceDetail */}
            <Link 
              to={`/service/${service.serviceId}/subservice/${service.id}`}
              className="block"
            >
              <div className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="h-48 md:h-56 lg:h-74 bg-gradient-to-br from-pink-50 to-purple-50 relative flex items-center justify-center">
                  
                  {/* Rating - Top Right */}
                  <div className="absolute top-3 right-3 z-10">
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
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop";
                    }}
                  />
                </div>

                {/* Content Section */}
              
              </div>
                <div className="p-2">
                  {/* Service Title - ONLY 3 WORDS */}
                  <h3 className="text-md font-semibold text-gray-700 mb-3 leading-tight">
                    {service.name.split(' ').slice(0, 3).join(' ')}
                  </h3>

                  {/* Price Section */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">₹{service.discountedPrice}</span>
                      <span className="text-base text-gray-500 line-through">₹{service.originalPrice}</span>
                    </div>
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded">
                      Save ₹{service.originalPrice - service.discountedPrice}
                    </span>
                  </div>
                </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayDecoration;