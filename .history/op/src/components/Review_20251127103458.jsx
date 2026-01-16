import React, { useState, useEffect } from 'react';

const Review = () => {
  const reviews = [
    {
      id: 1,
      name: "Rahul Goel",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      review: "The decoration was all good and you have accept my request. Excellent service and quality!",
      product: "Blue Bliss Welcome Baby",
      productImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=80&h=80&fit=crop",
      rating: 5.0,
      verified: true,
      date: "2 days ago"
    },
    {
      id: 2,
      name: "Neha Gupta",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      review: "The decoration is nice and beautiful. Exceeded my expectations completely!",
      product: "White And Gold Bliss Floral",
      productImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=80&h=80&fit=crop",
      rating: 5.0,
      verified: true,
      date: "1 week ago"
    },
    {
      id: 3,
      name: "Neha Dhingra",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      review: "Good backdrop, the decoraters were professional and punctual. Highly recommended!",
      product: "Experiment with Einstein Kids",
      productImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=80&h=80&fit=crop",
      rating: 4.5,
      verified: true,
      date: "3 days ago"
    },
    {
      id: 4,
      name: "Shruti S Tripathi",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      review: "Great service.. appreciate a lot. Will definitely use again for future events!",
      product: "Hot Air Love Balloon Decor",
      productImage: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=80&h=80&fit=crop",
      rating: 5.0,
      verified: true,
      date: "2 weeks ago"
    },
    {
      id: 5,
      name: "Prasiddhy S",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      review: "It is good. Affordable pricing with premium quality decoration.",
      product: "Budget-Friendly Package",
      productImage: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=80&h=80&fit=crop",
      rating: 4.0,
      verified: false,
      date: "1 month ago"
    }
  ];

  const [isPaused, setIsPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Duplicate reviews for seamless infinite scroll
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  const filteredReviews = reviews.filter(review => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'verified') return review.verified;
    if (activeFilter === 'premium') return review.rating >= 4.5;
    return true;
  });

  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} ${rating % 1 !== 0 && i === Math.floor(rating) ? 'text-yellow-400' : ''}`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-sm font-bold text-gray-700 bg-yellow-50 px-2 py-1 rounded-full">
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 via-white to-blue-50 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied customers who have transformed their events with our premium decoration services
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {[
              { key: 'all', label: 'All Reviews', count: reviews.length },
              { key: 'verified', label: 'Verified', count: reviews.filter(r => r.verified).length },
              { key: 'premium', label: 'Premium (4.5+)', count: reviews.filter(r => r.rating >= 4.5).length }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeFilter === filter.key
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300'
                }`}
              >
                <span>{filter.label}</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  activeFilter === filter.key ? 'bg-white text-purple-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Infinite Scroll Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Enhanced Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-purple-50 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-blue-50 to-transparent z-20 pointer-events-none"></div>

          {/* Enhanced Scrolling Wrapper */}
          <div className={`flex space-x-6 pb-8 ${isPaused ? '' : 'animate-scroll'}`}>
            {duplicatedReviews.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="flex-shrink-0 w-80 lg:w-96 transform transition-all duration-500 hover:scale-105"
              >
                {/* Enhanced Review Card */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 h-full flex flex-col hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                  
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full -translate-y-16 translate-x-16 opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                  
                  {/* Header with Profile and Rating */}
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={review.image}
                          alt={review.name}
                          className="w-14 h-14 rounded-2xl object-cover ring-4 ring-white shadow-lg"
                        />
                        {review.verified && (
                          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-1.5 shadow-lg">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                        <StarRating rating={review.rating} />
                        <span className="text-sm text-gray-500 mt-1 block">{review.date}</span>
                      </div>
                    </div>
                    <div className="text-blue-500 opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                      </svg>
                    </div>
                  </div>

                  {/* Enhanced Review Text */}
                  <div className="flex-grow mb-6 relative z-10">
                    <p className="text-gray-700 leading-relaxed text-lg font-medium italic">
                      "{review.review}"
                    </p>
                  </div>

                  {/* Enhanced Product Info */}
                  <div className="flex items-center space-x-4 pt-6 border-t border-gray-100 relative z-10">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 shadow-lg ring-2 ring-white">
                      <img
                        src={review.productImage}
                        alt={review.product}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-base font-bold text-gray-900 truncate">
                        {review.product}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                          review.verified 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}>
                          {review.verified ? '✅ Verified Purchase' : '💬 Customer Review'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">2,500+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-gray-600">Would Recommend</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            Share Your Experience
          </button>
          <p className="text-gray-600 mt-4">Join our community of satisfied customers</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-344px * 5));
          }
        }

        .animate-scroll {
          animation: scroll 60s linear infinite;
          display: flex;
          width: max-content;
        }

        @media (max-width: 768px) {
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-320px * 5));
            }
          }
          
          .animate-scroll {
            animation: scroll 45s linear infinite;
          }
        }
      `}</style>
    </div>
  );
};

export default Review;