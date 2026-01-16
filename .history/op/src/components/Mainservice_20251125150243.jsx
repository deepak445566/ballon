import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Mainservice = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Services from your screenshot
  const eventServices = [
    { id: 1, name: 'Christmas Decorations', category: 'Decoration' },
    { id: 2, name: 'Birthday', category: 'Celebration' },
    { id: 3, name: 'Lets Party', category: 'Entertainment' },
    { id: 4, name: 'House Warming', category: 'Ceremony' },
    { id: 5, name: 'Baby Shower', category: 'Celebration' },
    { id: 6, name: 'Candlelight Dinner', category: 'Romance' },
    { id: 7, name: 'Haldi/Mehndi', category: 'Traditional' },
    { id: 8, name: 'Wedding Anniversary', category: 'Celebration' }
  ];

  const filteredServices = eventServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Our Services
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our wide range of event services to make your celebrations unforgettable
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center items-center">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search services..."
              className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg 
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <select
            className="w-full sm:w-48 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Decoration">Decoration</option>
            <option value="Celebration">Celebration</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Ceremony">Ceremony</option>
            <option value="Romance">Romance</option>
            <option value="Traditional">Traditional</option>
          </select>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => (
            <Link
              key={service.id}
              to={`/service/${service.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                {/* Service Image/Icon */}
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-4xl font-bold opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                    {index + 1}
                  </div>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  
                  {/* Service-specific icon */}
                  <div className="absolute text-white text-6xl">
                    {getServiceIcon(service.name)}
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {getServiceDescription(service.name)}
                  </p>
                  
                  <div className="inline-flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    <span>Explore Services</span>
                    <svg 
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results Message */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No services found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Can't find what you're looking for? Contact us for custom services!</p>
        </div>
      </div>
    </div>
  );
};

// Helper function to get service icons
const getServiceIcon = (serviceName) => {
  const icons = {
    'Christmas Decorations': '🎄',
    'Birthday': '🎂',
    'Lets Party': '🎉',
    'House Warming': '🏠',
    'Baby Shower': '👶',
    'Candlelight Dinner': '🕯️',
    'Haldi/Mehndi': '🌺',
    'Wedding Anniversary': '💍'
  };
  return icons[serviceName] || '🎀';
};

// Helper function to get service descriptions
const getServiceDescription = (serviceName) => {
  const descriptions = {
    'Christmas Decorations': 'Beautiful festive decorations for your home and office',
    'Birthday': 'Memorable birthday celebrations for all ages',
    'Lets Party': 'Epic party planning and execution services',
    'House Warming': 'Warm welcomes for your new home',
    'Baby Shower': 'Joyful celebrations for the new arrival',
    'Candlelight Dinner': 'Romantic and intimate dining experiences',
    'Haldi/Mehndi': 'Traditional ceremonies with modern touches',
    'Wedding Anniversary': 'Celebrating years of love and togetherness'
  };
  return descriptions[serviceName] || 'Professional event services';
};

export default Mainservice;