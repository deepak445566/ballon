// components/BabyShowerDecoration.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Anni = () => {
  const navigate =useNavigate();
  const handlebaby =()=>{
    navigate("/service/9")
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
    <div className="min-h-screen bg-[#FAF2F9] p-4 md:p-8 lg:p-15">
      {/* Header */}
      <div className="mb-8 flex justify-between">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 big">Romantic Anniversary Decoration</h1>
         <button onClick={handlebaby} className=" text-[#FF3E6C] font-semibold py-3 px-8 rounded-lg text-lg">
          View All
        </button>
      </div>

      {/* Services Grid - ONLY 4 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div key={service.id} className="group">
            {/* Use Link to navigate to SubserviceDetail */}
            <Link 
              to={`/service/${service.serviceId}/subservice/${service.id}`}
              className="block"
            >
              <div className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="h-48 md:h-56 lg:h-74 bg-gradient-to-br from-blue-50 to-pink-50 relative flex items-center justify-center">
                 
                  {/* Rating - Top Right */}
                  <div className="absolute top-3 right-3 z-10">
                    <div className="bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-md flex items-center gap-1 shadow-sm">
                      <span>{service.rating}</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-gray-500">({service.reviewCount})</span>
                    </div>
                  </div>

                  {/* Service Image */}
                  <img 
                    src={service.images[0]} 
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback images for baby shower theme
                      const fallbackImages = [
                        "https://images.unsplash.com/photo-1515488042367-5b47b3e7931a?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1534528741771-0a1a76a8e76d?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                        "https://images.unsplash.com/photo-1494790108755-2616e9af8b15?w=400&h=300&fit=crop"
                      ];
                      e.target.src = fallbackImages[index % fallbackImages.length];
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

                  {/* Price Section - EXACT like screenshot */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">₹{service.discountedPrice}</span>
                      <span className="text-base text-gray-500 line-through">₹{service.originalPrice}</span>
                    </div>
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded">
                      {service.discountPercent}% OFF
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

export default Anni;