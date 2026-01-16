// components/AnniversaryDecoration.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AnniversaryDecoration = () => {
  const navigate = useNavigate();
  
  const handleAnniversary = () => {
    navigate("/service/6")
  }

  const services = [
    {
      id: 617,
      name: "Anniversary Balloon Decoration",
      originalPrice: 3999,
      discountedPrice: 2999,
      discountPercent: 25,
      rating: 5,
      reviewCount: 4,
      tags: ["balloon", "anniversary", "celebration", "simple"],
      images: ["/images/anni.webp"],
      serviceId: 6
    },
    {
      id: 612,
      name: "Anniversary Candlelight Decor",
      originalPrice: 2599,
      discountedPrice: 2099,
      discountPercent: 19,
      rating: 0,
      reviewCount: 0,
      tags: ["candlelight", "romantic", "dinner", "intimate"],
      images: ["/images/anni.avif"],
      serviceId: 6
    },
    {
      id: 611,
      name: "Anniversary Decor For Hubby",
      originalPrice: 2999,
      discountedPrice: 2599,
      discountPercent: 13,
      rating: 0,
      reviewCount: 0,
      tags: ["hubby", "husband", "surprise", "romantic"],
      images: ["/images/anni1.webp"],
      serviceId: 6
    },
    {
      id: 604,
      name: "Anniversary Decoration On Wall",
      originalPrice: 1799,
      discountedPrice: 1299,
      discountPercent: 28,
      rating: 5,
      reviewCount: 3,
      tags: ["wall", "decoration", "simple", "affordable"],
      images: ["/images/anni2.webp"],
      serviceId: 6
    },
  ];

  return (
    <div className="min-h-[70vh] bg-[#FAF2F9] p-4 lg:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className=" text-2xl lg:text-3xl font-bold text-gray-900 big">Romantic Anniversary Decoration</h1>
        <button 
          onClick={handleAnniversary} 
          className="text-[#FF3E6C] font-semibold py-2 px-6 rounded-lg text-base border border-[#FF3E6C] hover:bg-[#FF3E6C] hover:text-white transition-all duration-300"
        >
          View All
        </button>
      </div>

      {/* Services Grid - UPDATED FOR MOBILE */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div key={service.id} className="group">
            {/* Use Link to navigate to SubserviceDetail */}
            <Link 
              to={`/service/${service.serviceId}/subservice/${service.id}`}
              className="block"
            >
              <div className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="h-40 md:h-48 lg:h-56 bg-gradient-to-br from-red-50 to-pink-50 relative flex items-center justify-center">
                 
                  {/* Rating - Top Right */}
                  <div className="absolute top-2 right-2 z-10">
                    <div className="bg-white text-gray-800 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <span>{service.rating}</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-gray-500 hidden sm:inline">({service.reviewCount})</span>
                    </div>
                  </div>

                  {/* Service Image */}
                  <img 
                    src={service.images[0]} 
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback images for anniversary theme
                      const fallbackImages = [
                        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1549451371-64aa98a6f660?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop"
                      ];
                      e.target.src = fallbackImages[index % fallbackImages.length];
                    }}
                  />
                </div>

                {/* Content Section */}
                <div className="p-3">
                  {/* Service Title - ONLY 3 WORDS */}
                  <h3 className="text-sm md:text-base font-semibold text-gray-700 mb-2 leading-tight line-clamp-2">
                    {service.name.split(' ').slice(0, 3).join(' ')}
                  </h3>

                  {/* Price Section */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="text-base md:text-lg font-bold text-gray-900">₹{service.discountedPrice}</span>
                      <span className="text-sm md:text-base text-gray-500 line-through hidden sm:block">
                        ₹{service.originalPrice}
                      </span>
                    </div>
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {service.discountPercent}% OFF
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnniversaryDecoration;