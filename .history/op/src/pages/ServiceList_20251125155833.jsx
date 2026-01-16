// components/ServiceList.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { eventServices } from '../data/eventServices';

const ServiceList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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
    <div className="min-h-screen bg-white">
      {/* Header Section - REMOVED as not in reference image */}
      
      {/* Services Grid */}
      <div className="container mx-auto px-4 py-4">
        {/* Results Count - REMOVED as not in reference image */}

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredServices.map((service, index) => (
              <Link 
                key={service.id} 
                to={`/service/${service.id}`}
                className="block"
              >
                <div className="bg-white rounded-none border-0 overflow-hidden rounded-2xl">
                  
                  {/* Image Container */}
                  <div className="relative h-60 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-15${index}3862676-de8c9debad1d?w=400&h=300&fit=crop&auto=format`;
                      }}
                    />
                    
                    {/* Exclusive Badge - Top Left */}
                    <div className="absolute top-2 left-2">
                      <span className="bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                        Exclusive
                      </span>
                    </div>

                    {/* Rating Badge - Top Right */}
                    <div className="absolute top-2 right-2">
                      <div className="bg-white text-gray-800 text-[10px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                        <span className="text-yellow-500">★</span>
                        <span>4.9</span>
                        <span className="text-gray-500">(287)</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-2">
                    {/* Service Name */}
                    <h3 className="text-xs font-normal text-gray-900 mb-1 leading-tight line-clamp-2">
                      {service.name}
                    </h3>
                    
                    {/* Price Section - EXACT same layout */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-baseline gap-1">
                        <span className="text-sm font-bold text-gray-900">
                          ₹8,499
                        </span>
                        <span className="text-xs text-gray-500 line-through">
                          ₹8,999
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1 py-0.5 rounded">
                        6% OFF
                      </span>
                    </div>
                    
                    {/* CTA Button - REMOVED as not in reference image */}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4">
              <svg className="w-20 h-20 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No services found</h3>
            <p className="text-gray-500 mb-6 text-sm">Try adjusting your search or filter</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="bg-gray-800 text-white px-5 py-2 rounded text-sm hover:bg-gray-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA Section - REMOVED as not in reference image */}
    </div>
  );
};

export default ServiceList;