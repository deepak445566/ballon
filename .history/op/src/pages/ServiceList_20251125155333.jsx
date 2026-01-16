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
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our Services
            </h1>
            <p className="text-gray-600 text-base max-w-2xl mx-auto">
              Discover our premium event decoration services
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-8">
            {/* Search Bar */}
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
              />
              <svg
                className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-8">
        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm">
            Showing <span className="font-bold text-gray-800">{filteredServices.length}</span> services
          </p>
          {selectedCategory !== 'All' && (
            <button 
              onClick={() => setSelectedCategory('All')}
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              Clear filter
            </button>
          )}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service, index) => (
              <Link 
                key={service.id} 
                to={`/service/${service.id}`}
                className="block"
              >
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                  
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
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
                      <span className="bg-black text-white text-xs font-medium px-2 py-1 rounded">
                        Exclusive
                      </span>
                    </div>

                    {/* Rating Badge - Top Right */}
                    <div className="absolute top-2 right-2">
                      <div className="bg-white text-gray-800 text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span>4.9</span>
                        <span className="text-gray-500">(287)</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-3">
                    {/* Service Name */}
                    <h3 className="text-sm font-normal text-gray-900 mb-2 leading-tight line-clamp-2">
                      {service.name}
                    </h3>
                    
                    {/* Price Section */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-gray-900">
                          ₹{service.subservices[0]?.discountedPrice || '8,499'}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{service.subservices[0]?.originalPrice || '8,999'}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                        6% OFF
                      </span>
                    </div>
                    
                    {/* CTA Button */}
                    <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 px-3 rounded text-sm transition-colors duration-200">
                      View Details
                    </button>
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

      {/* CTA Section */}
      <div className="bg-gray-50 py-12 mt-8 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            Need Help With Your Event?
          </h2>
          <p className="text-gray-600 mb-6 text-sm max-w-2xl mx-auto">
            Contact us for custom decoration solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button className="bg-gray-800 text-white px-6 py-2 rounded text-sm font-medium hover:bg-gray-700 transition-colors">
              Contact Us
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-sm font-medium hover:bg-gray-50 transition-colors">
              View Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceList;