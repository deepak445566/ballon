import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Import your images
// import christmasImg from '../images/christmas.jpg';
// import birthdayImg from '../images/birthday.jpg';
// import partyImg from '../images/party.jpg';
// import housewarmingImg from '../images/housewarming.jpg';
// import babyshowerImg from '../images/babyshower.jpg';
// import candlelightImg from '../images/candlelight.jpg';
// import haldiImg from '../images/haldi.jpg';
// import anniversaryImg from '../images/anniversary.jpg';

const Mainservice = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Services with image imports
  const eventServices = [
    { id: 1, name: 'Christmas Decorations', category: 'Decoration', image: christmasImg },
    { id: 2, name: 'Birthday', category: 'Celebration', image: birthdayImg },
    { id: 3, name: 'Lets Party', category: 'Entertainment', image: partyImg },
    { id: 4, name: 'House Warming', category: 'Ceremony', image: housewarmingImg },
    { id: 5, name: 'Baby Shower', category: 'Celebration', image: babyshowerImg },
    { id: 6, name: 'Candlelight Dinner', category: 'Romance', image: candlelightImg },
    { id: 7, name: 'Haldi/Mehndi', category: 'Traditional', image: haldiImg },
    { id: 8, name: 'Wedding Anniversary', category: 'Celebration', image: anniversaryImg }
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

        {/* Services Grid with Actual Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <Link
              key={service.id}
              to={`/service/${service.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                {/* Service Image */}
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                {/* Service Title Only */}
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {service.name}
                  </h3>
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

export default Mainservice;