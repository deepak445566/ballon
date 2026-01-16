// components/SubservicePage.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventServices } from '../data/eventServices';

const SubservicePage = () => {
  const { serviceId } = useParams();
  const [sortBy, setSortBy] = useState('name');
  const [filterRating, setFilterRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const service = eventServices.find(s => s.id === parseInt(serviceId));

  // Extract all unique tags for filtering
  const allTags = [...new Set(service?.subservices.flatMap(sub => sub.tags) || [])];

  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-white/30">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-red-100 to-pink-200 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Service Not Found
          </h2>
          <p className="text-gray-600 mb-8 text-lg">The service you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Services
          </Link>
        </div>
      </div>
    );
  }

  // Filter and sort subservices
  let filteredSubservices = service.subservices.filter(sub => 
    sub.rating >= filterRating &&
    sub.discountedPrice >= priceRange[0] &&
    sub.discountedPrice <= priceRange[1] &&
    (selectedTags.length === 0 || selectedTags.some(tag => sub.tags.includes(tag)))
  );

  filteredSubservices.sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.discountedPrice - b.discountedPrice;
      case 'price-high':
        return b.discountedPrice - a.discountedPrice;
      case 'rating':
        return b.rating - a.rating;
      case 'discount':
        return b.discountPercent - a.discountPercent;
      default:
        return a.name.localeCompare(b.name);
    }
  });

  // Generate star rating display
  const renderStars = (rating, size = 'w-4 h-4') => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`${size} ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        } ${rating % 1 !== 0 && i === Math.floor(rating) ? 'text-yellow-400' : ''}`}
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  // Single Grid View Component - UPDATED FOR MOBILE
  const GridView = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {filteredSubservices.map(subservice => (
        <SubserviceCard key={subservice.id} subservice={subservice} />
      ))}
    </div>
  );

  const SubserviceCard = ({ subservice }) => {
    return (
     
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-3 md:px-4 py-6 md:py-8">
        {/* Header Section */}
        <div className="text-center mb-6 md:mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-white/95 backdrop-blur-lg hover:bg-white text-gray-700 font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg border border-white/30 mb-4 md:mb-6 text-sm md:text-base"
          >
            <svg className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2 transform group-hover:-translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Services
          </Link>
          
          <h1  className="text-2xl big md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3 md:mb-4">
            {service.name}
          </h1>
          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto">
            Discover the perfect {service.name.toLowerCase()} services for your needs
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl shadow-lg md:shadow-xl p-4 md:p-6 mb-6 md:mb-8 border border-white/30">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 md:gap-6">
            <div className="flex-1">
              <h2 className="text-lg md:text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-1 md:mb-2">
                Find Your Perfect Service
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                <span className="font-bold text-blue-600">{filteredSubservices.length}</span> services available
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full lg:w-auto">
              {/* Sort By */}
              <div className="flex-1 min-w-[120px] md:min-w-[150px]">
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Sort by</label>
                <select
                  className="w-full bg-white border border-gray-300 rounded-lg md:rounded-xl px-3 py-2 md:px-4 md:py-3 text-gray-700 focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium appearance-none text-xs md:text-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rating</option>
                  <option value="discount">Best Discount</option>
                </select>
              </div>
              
              {/* Rating Filter */}
              <div className="flex-1 min-w-[120px] md:min-w-[150px]">
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Min Rating</label>
                <select
                  className="w-full bg-white border border-gray-300 rounded-lg md:rounded-xl px-3 py-2 md:px-4 md:py-3 text-gray-700 focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium text-xs md:text-sm"
                  value={filterRating}
                  onChange={(e) => setFilterRating(parseFloat(e.target.value))}
                >
                  <option value={0}>Any Rating</option>
                  <option value={4}>⭐ 4.0+</option>
                  <option value={4.5}>⭐ 4.5+</option>
                  <option value={5}>⭐ 5.0</option>
                </select>
              </div>

             
            </div>
          </div>

         
        </div>

        {/* Services Grid */}
        <GridView />

        
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(59, 130, 246, 0.4);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </div>
  );
};

export default SubservicePage;