import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Import your images
import christmasImg from '/images/uni.webp';
import birthdayImg from '/images/birthday.avif';
import partyImg from '/images/can.webp';
import housewarmingImg from '/images/marq.webp';
import babyshowerImg from '/images/bshower.avif';
import candlelightImg from '/images/pre.webp';
import haldiImg from '/images/haldi.avif';
import anniversaryImg from '/images/anni.avif';

const Mainservice = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Services with image imports
  const eventServices = [
    { id: 17, name: 'Jungle Theme', category: 'Decoration', image: christmasImg },
    { id: 1, name: 'Birthday', category: 'Celebration', image: birthdayImg },
    { id: 8, name: 'Canopy', category: 'Entertainment', image: partyImg },
    { id: 5, name: 'Love Theme', category: 'Ceremony', image: housewarmingImg },
    { id: 9, name: 'Baby Shower', category: 'Celebration', image: babyshowerImg },
    { id: 12, name: 'Premium Decoration', category: 'Romance', image: candlelightImg },
    { id: 16, name: 'Haldi/Mehndi', category: 'Traditional', image: haldiImg },
    { id: 6, name: 'Wedding Anniversary', category: 'Celebration', image: anniversaryImg }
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
          <h1 className="text-5xl font-bold text-[#5E0F4D] mb-4">
            Our Services
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our wide range of event services to make your celebrations unforgettable
          </p>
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
                <div className="h-58 relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                {/* Service Title Only */}
                <div className="p-2 text-center">
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 uppercase">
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