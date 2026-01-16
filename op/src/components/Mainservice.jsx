import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();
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

  const handlemore = ()=>{
    navigate("/service")
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-[#5E0F4D] mb-4 big">
              Our Services
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our wide range of event services to make your celebrations unforgettable
            </p>
          </div>

          {/* Services Grid with Actual Images - UPDATED GRID */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                to={`/service/${service.id}`}
                className="group"
              >
                <div className="bg-white rounded-3xl border-3 border-[#FFB88B] shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                  {/* Service Image */}
                  <div className="h-40 md:h-48 lg:h-52 relative overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  
                </div>
                {/* Service Title Only */}
                  <div className="p-3 md:p-4 text-center">
                    <h3 className="text-sm md:text-base font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 uppercase leading-tight">
                      {service.name}
                    </h3>
                  </div>
              </Link>
            ))}
          </div>

          {/* Explore More Button */}
          <div className='flex justify-center mt-8 md:mt-10'>
            <button 
              onClick={handlemore} 
              className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-2xl px-6 md:px-8 py-3 md:py-4 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg flex items-center justify-center gap-2 md:gap-3 overflow-hidden"
            >
              <span className="relative z-10 text-sm md:text-base">Explore More</span>
              <svg className="w-4 h-4 md:w-5 md:h-5 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </div>
        </div>
      </div>
     
      <div>
        <img src='/images/main.avif' className='bg-[#FFFFFF] p-4 md:p-10 w-full' alt="Main banner" />
      </div>
    </>
  );
};

export default Mainservice;