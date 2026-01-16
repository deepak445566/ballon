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
      {/* Services Grid */}
      <div className="container mx-auto px-4 py-4">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3 big mt-7">
            Our Services
          </h1>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Discover our premium event decoration services
          </p>
        </div>
        
        {/* Services Grid - UPDATED FOR MOBILE */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 p-4 md:p-5 rounded-2xl">
            {filteredServices.map((service, index) => (
              <Link 
                key={service.id} 
                to={`/service/${service.id}`}
                className="block group"
              >
                <div className="bg-white border-0 overflow-hidden rounded-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                  
                  {/* Image Container */}
                  <div className="relative h-40 md:h-48 lg:h-56 overflow-hidden rounded-t-2xl">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-15${index}3862676-de8c9debad1d?w=400&h=300&fit=crop&auto=format`;
                      }}
                    />
                    
                    {/* Exclusive Badge - Top Left */}
                    <div className="absolute top-2 left-2">
                      <span className="bg-black text-white text-[10px] md:text-xs font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded-sm">
                        Exclusive
                      </span>
                    </div>

                    {/* Rating Badge - Top Right */}
                    <div className="absolute top-2 right-2">
                      <div className="bg-white text-gray-800 text-[10px] md:text-xs font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded-sm flex items-center gap-0.5 md:gap-1 shadow-sm">
                        <span className="text-yellow-500">★</span>
                        <span>4.9</span>
                        <span className="text-gray-500 hidden md:inline">(287)</span>
                      </div>
                    </div>
                  </div>
                
                </div>
                 
                  {/* Content */}
                  <div className="p-3 md:p-4 text-center">
                    {/* Service Name */}
                    <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-1 leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                      {service.name}
                    </h3>
                    
                    {/* Category Tag */}
                    <div className="mt-2">
                      <span className="inline-block bg-gray-100 text-gray-600 text-xs md:text-sm px-2 md:px-3 py-1 rounded-full">
                        {service.category}
                      </span>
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
    </div>
  );
};

export default ServiceList;