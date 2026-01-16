// components/SubservicePage.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventServices } from '../data/eventServices';

const SubservicePage = () => {
  const { serviceId } = useParams();
  const [sortBy, setSortBy] = useState('name');
  const [filterRating, setFilterRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [viewMode, setViewMode] = useState('grid');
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

  // View Mode Components - UPDATED FOR 2 CARDS ON MOBILE
  c// components/SubservicePage.js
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

  // Single Grid View Component
  const GridView = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredSubservices.map(subservice => (
        <SubserviceCard key={subservice.id} subservice={subservice} />
      ))}
    </div>
  );

  const SubserviceCard = ({ subservice }) => {
    return (
      <div className="group bg-white/95 backdrop-blur-lg rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/30 overflow-hidden flex flex-col h-full">
        {/* Image Section */}
        <Link 
          to={`/service/${service.id}/subservice/${subservice.id}`}
          className="relative block overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 h-48"
        >
          <img 
            src={subservice.images[0]} 
            alt={subservice.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=200&fit=crop';
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {subservice.discountPercent > 0 && (
              <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                {subservice.discountPercent}% OFF
              </span>
            )}
            {subservice.isFeatured && (
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                ⭐ Featured
              </span>
            )}
          </div>

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        </Link>

        {/* Content Section */}
        <div className="flex-1 p-4 flex flex-col">
          {/* Title and Rating */}
          <div className="mb-3">
            <Link to={`/service/${service.id}/subservice/${subservice.id}`} className="block">
              <h3 className="font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200 text-sm leading-tight line-clamp-2 mb-2">
                {subservice.name}
              </h3>
            </Link>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                {renderStars(subservice.rating, 'w-3 h-3')}
                <span className="text-xs font-bold text-gray-700 ml-1">
                  {subservice.rating > 0 ? subservice.rating.toFixed(1) : 'New'}
                </span>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {subservice.reviews} reviews
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {subservice.tags.slice(0, 2).map(tag => (
              <span 
                key={tag} 
                className="inline-block bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-full border border-blue-200/50"
              >
                {tag}
              </span>
            ))}
            {subservice.tags.length > 2 && (
              <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                +{subservice.tags.length - 2}
              </span>
            )}
          </div>

          {/* Price Section */}
          <div className="mt-auto">
            <div className="flex items-center mb-3">
              <span className="text-lg font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                ₹{subservice.discountedPrice.toLocaleString()}
              </span>
              {subservice.originalPrice > subservice.discountedPrice && (
                <>
                  <span className="ml-2 text-sm text-gray-500 line-through">
                    ₹{subservice.originalPrice.toLocaleString()}
                  </span>
                  <span className="ml-2 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    Save ₹{(subservice.originalPrice - subservice.discountedPrice).toLocaleString()}
                  </span>
                </>
              )}
            </div>

            {/* Action Button */}
            <Link 
              to={`/service/${service.id}/subservice/${subservice.id}`}
              className="w-full bg-black text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg flex items-center justify-center group/btn"
            >
              <span>View Details</span>
              <svg className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center px-4 py-2 bg-white/95 backdrop-blur-lg hover:bg-white text-gray-700 font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg border border-white/30 mb-6"
          >
            <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Services
          </Link>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            {service.name}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the perfect {service.name.toLowerCase()} services for your needs
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl p-6 mb-8 border border-white/30">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                Find Your Perfect Service
              </h2>
              <p className="text-gray-600">
                <span className="font-bold text-blue-600">{filteredSubservices.length}</span> services available
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              {/* Sort By */}
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sort by</label>
                <select
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium appearance-none"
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
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Minimum Rating</label>
                <select
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium"
                  value={filterRating}
                  onChange={(e) => setFilterRating(parseFloat(e.target.value))}
                >
                  <option value={0}>Any Rating</option>
                  <option value={4}>⭐ 4.0+</option>
                  <option value={4.5}>⭐ 4.5+</option>
                  <option value={5}>⭐ 5.0</option>
                </select>
              </div>

              {/* Filter Toggle Button */}
              <div className="flex-1 min-w-[120px] flex items-end">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-md"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
                  </svg>
                  More Filters
                </button>
              </div>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price Range: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                  </label>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                </div>

                {/* Tags Filter */}
                {allTags.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Filter by Tags</label>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-4 py-2 text-sm rounded-xl border transition-all duration-200 transform hover:-translate-y-0.5 ${
                            selectedTags.includes(tag)
                              ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Services Grid */}
        <GridView />

        {/* Empty State */}
        {filteredSubservices.length === 0 && (
          <div className="text-center py-16 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">
              No services found
            </h3>
            <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
              Try adjusting your filters or search criteria to see more options.
            </p>
            <button 
              onClick={() => {
                setFilterRating(0);
                setPriceRange([0, 100000]);
                setSelectedTags([]);
                setShowFilters(false);
              }}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Clear All Filters
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 6px rgba(59, 130, 246, 0.4);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 6px rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </div>
  );
};

export default SubservicePage;
  );

  const SubserviceCard = ({ subservice, view }) => {
    const isList = view === 'list';
    const isMasonry = view === 'masonry';

    return (
      <div className={`
        group bg-white/95 w-75 backdrop-blur-lg rounded-xl shadow-md hover:shadow-xl 
        transition-all duration-300 transform hover:-translate-y-1 border border-white/30
        overflow-hidden
        ${isList ? 'flex flex-col md:flex-row gap-3 p-3' : 'break-inside-avoid'}
        ${isMasonry ? 'p-3' : 'p-0'}
      `}>
        {/* Image */}
        <Link 
          to={`/service/${service.id}/subservice/${subservice.id}`}
          className={`
            relative block overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100
            ${isList ? 'md:w-48 flex-shrink-0 rounded-lg' : 'rounded-t-xl'}
            ${isMasonry ? 'rounded-lg' : ''}
            ${!isList ? 'h-56 ' : 'h-46 md:h-full'}
          `}
        >
          <img 
            src={subservice.images[0]} 
            alt={subservice.name}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=200&fit=crop';
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {subservice.discountPercent > 0 && (
              <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                {subservice.discountPercent}% OFF
              </span>
            )}
            {subservice.isFeatured && (
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                ⭐ Featured
              </span>
            )}
          </div>

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300" />
        </Link>

        {/* Content */}
        <div className={isList ? 'flex-1 p-1' : 'p-3'}>
          <div className="flex items-start justify-between mb-2">
            <Link to={`/service/${service.id}/subservice/${subservice.id}`} className="flex-1">
              <h3 className={`
                font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200
                ${isList ? 'text-base' : 'text-sm'}
                ${!isList ? 'line-clamp-2' : ''}
                leading-tight
              `}>
                {subservice.name}
              </h3>
            </Link>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1 mb-2">
            <div className="flex items-center space-x-0.5">
              {renderStars(subservice.rating, 'w-3 h-3')}
            </div>
            <span className="text-xs font-bold text-gray-700">
              {subservice.rating > 0 ? subservice.rating.toFixed(1) : 'New'}
            </span>
          </div>

          {/* Description - Only for list view */}
          {isList && (
            <p className="text-gray-600 mb-3 leading-relaxed text-xs line-clamp-2">
              {subservice.description || "Premium service with exceptional quality."}
            </p>
          )}

          {/* Price */}
          <div className="flex items-center mb-2">
            <span className="text-base font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              ₹{subservice.discountedPrice.toLocaleString()}
            </span>
            {subservice.originalPrice > subservice.discountedPrice && (
              <>
                <span className="ml-1 text-xs text-gray-500 line-through">₹{subservice.originalPrice.toLocaleString()}</span>
                <span className="ml-1 text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
                  Save ₹{(subservice.originalPrice - subservice.discountedPrice).toLocaleString()}
                </span>
              </>
            )}
          </div>

          {/* Tags - Only show on hover or in list view */}
          {isList && (
            <div className="flex flex-wrap gap-1 mb-3">
              {subservice.tags.slice(0, 3).map(tag => (
                <span 
                  key={tag} 
                  className="inline-block bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-full border border-blue-200/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Action Button */}
          <div className="flex gap-1">
            <Link 
              to={`/service/${service.id}/subservice/${subservice.id}`}
              className="flex-1 bg-black text-white font-medium py-2 px-3 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center text-xs"
            >
              <span>View</span>
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-3 py-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 mb-4">
          {/* Back Button */}
          <Link 
            to="/" 
            className="group inline-flex items-center px-3 py-1.5 bg-white/95 backdrop-blur-lg hover:bg-white text-gray-700 font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg border border-white/30 text-sm"
          >
            <svg className="w-3 h-3 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            All Services
          </Link>
          
          {/* View Controls */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-lg text-gray-700 font-medium rounded-lg shadow-md border border-white/30 text-sm"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
              </svg>
              Filters
            </button>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-white/95 backdrop-blur-lg rounded-lg p-0.5 shadow-md border border-white/30 ml-auto lg:ml-0">
              {['grid', 'list', 'masonry'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-1.5 rounded-md transition-all duration-300 ${
                    viewMode === mode 
                      ? 'bg-blue-600 text-white shadow-md transform -translate-y-0.5' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-white'
                  }`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {mode === 'grid' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />}
                    {mode === 'list' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />}
                    {mode === 'masonry' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6h6M10 12h6m-6 6h6M4 6h1m0 0v12m0-12h1m0 12H4m0 0h1" />}
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        

        {/* Filters and Results Header */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl shadow-lg p-3 mb-4 border border-white/30">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
            <div>
              <h2 className="text-lg font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-0.5">
                Available Options
              </h2>
              <p className="text-gray-600 text-xs">
                <span className="font-bold text-blue-600">{filteredSubservices.length}</span> services found
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <div className="flex-1 min-w-[120px]">
                <label className="block text-xs font-bold text-gray-700 mb-1">Sort by</label>
                <div className="relative">
                  <select
                    className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium"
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
              </div>
              
              <div className="flex-1 min-w-[120px]">
                <label className="block text-xs font-bold text-gray-700 mb-1">Min Rating</label>
                <div className="relative">
                  <select
                    className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent shadow-sm font-medium"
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

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200 lg:hidden">
              <div className="space-y-3">
                {/* Price Range Filter */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Price Range: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                  </label>
                  <div className="space-y-1">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full slider"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full slider"
                    />
                  </div>
                </div>

                {/* Tags Filter */}
                {allTags.length > 0 && (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Filter by Tags</label>
                    <div className="flex flex-wrap gap-1">
                      {allTags.map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-2 py-1 text-xs rounded-full border transition-all duration-200 ${
                            selectedTags.includes(tag)
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

     

        {/* Dynamic Content View */}
        {viewMode === 'grid' && <GridView />}
        {viewMode === 'list' && <ListView />}
        {viewMode === 'masonry' && <MasonryView />}

        {/* Empty State */}
        {filteredSubservices.length === 0 && (
          <div className="text-center py-8 bg-white/95 backdrop-blur-lg rounded-xl shadow-lg border border-white/30">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-md">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">
              No services found
            </h3>
            <p className="text-gray-500 text-xs mb-4 max-w-md mx-auto">
              Try adjusting your filters or search criteria to see more options.
            </p>
            <button 
              onClick={() => {
                setFilterRating(0);
                setPriceRange([0, 100000]);
                setSelectedTags([]);
                setShowFilters(false);
              }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg text-xs"
            >
              Clear All Filters
            </button>
          </div>
        )}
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
          box-shadow: 0 1px 4px rgba(59, 130, 246, 0.4);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 4px rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </div>
  );
};

export default SubservicePage;