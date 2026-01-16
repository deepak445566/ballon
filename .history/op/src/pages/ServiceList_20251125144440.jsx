// components/ServiceList.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { eventServices } from '../data/eventServices';

const ServiceList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredCard, setHoveredCard] = useState(null);

  // Get unique categories
  const categories = ['All', ...new Set(eventServices.map(service => service.category))];

  // Filter services based on search and category
  const filteredServices = eventServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
              Our Services
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our premium event decoration services tailored to make your celebrations unforgettable
            </p>
          </div>

         
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-8">
        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm">
            Showing <span className="font-bold text-purple-600">{filteredServices.length}</span> services
          </p>
          {selectedCategory !== 'All' && (
            <button 
              onClick={() => setSelectedCategory('All')}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium"
            >
              Clear Category
            </button>
          )}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredServices.map((service, index) => (
              <Link 
                key={service.id} 
                to={`/service/${service.id}`}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative">
                  
                  {/* Image Container */}
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-15${index}3862676-de8c9debad1d?w=400&h=300&fit=crop&auto=format`;
                      }}
                    />
                    
                    {/* Discount Badge */}
                    <div className="absolute top-2 left-2 z-20">
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        20% OFF
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-3">
                    {/* Service Name */}
                    <h3 className="text-sm font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
                      {service.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-xs text-gray-600 mb-3 line-clamp-1">
                      {service.description || "Decoration"}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-500 text-xs font-bold">
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-gray-700 ml-2">
                        New
                      </span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{service.subservices[0]?.discountedPrice || '2,999'}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{service.subservices[0]?.originalPrice || '3,999'}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        Save ₹600
                      </span>
                    </div>
                    
                    {/* CTA Button */}
                    <button className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-2 px-3 rounded-xl transition-all duration-300 text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse"></div>
              <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No services found</h3>
            <p className="text-gray-500 mb-6 text-sm">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 text-sm"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA Section - Mobile Optimized */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-12 mt-8">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to Transform Your Event?
          </h2>
          <p className="text-purple-100 mb-6 text-sm max-w-2xl mx-auto">
            Let us create magical balloon decorations that will make your event unforgettable
          </p>
          <div className="flex flex-col gap-3 justify-center">
            <button className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-sm">
              Book Consultation
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 text-sm">
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceList;