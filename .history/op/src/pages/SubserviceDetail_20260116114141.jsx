// components/SubserviceDetail.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventServices } from '../data/eventServices';

const SubserviceDetail = () => {
  const { serviceId, subserviceId } = useParams();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorite, setIsFavorite] = useState(false);
  const [pincode, setPincode] = useState('');
  const [bookingDate, setBookingDate] = useState('');

  const service = eventServices.find(s => s.id === parseInt(serviceId));
  const subservice = service?.subservices.find(sub => sub.id === parseInt(subserviceId));

  if (!service || !subservice) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Service Not Found</h2>
            <p className="text-gray-600 mb-6">The service you're looking for doesn't exist.</p>
            <Link 
              to="/" 
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/' },
    { name: service.name, path: `/service/${service.id}` },
    { name: subservice.name, path: '#' }
  ];

  const handleBookNow = () => {
    if (!pincode || !bookingDate) {
      alert('Please enter both pincode and booking date');
      return;
    }

    // Validate pincode (6 digits)
    const pincodeRegex = /^\d{6}$/;
    if (!pincodeRegex.test(pincode)) {
      alert('Please enter a valid 6-digit pincode');
      return;
    }

    // Validate date (not in past)
    const selectedDate = new Date(bookingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      alert('Please select a future date');
      return;
    }

    // Format date for display
    const formattedDate = new Date(bookingDate).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Create WhatsApp message
    const message = `Booking Request:%0A%0AService: ${subservice.name}%0APrice: ₹${subservice.discountedPrice}%0APincode: ${pincode}%0ABooking Date: ${formattedDate}%0A%0ATotal: ₹${subservice.discountedPrice * quantity}`;

    // Send to WhatsApp
    const whatsappUrl = `https://wa.me/9196672 77768?text=${message}`;
    window.open(whatsappUrl, '_blank');

    // Show confirmation
    alert(`Booking details sent to WhatsApp!\n\nService: ${subservice.name}\nPincode: ${pincode}\nDate: ${formattedDate}`);
  };

  const renderStars = (rating, size = 'w-5 h-5') => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`${size} ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const relatedServices = service.subservices
    .filter(sub => sub.id !== subservice.id)
    .slice(0, 4);

  // Get tomorrow's date for min date attribute
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8">
          <ol className="flex items-center space-x-2 text-sm">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.name} className="flex items-center">
                {index > 0 && (
                  <svg className="w-4 h-4 text-gray-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-gray-900 font-medium">{crumb.name}</span>
                ) : (
                  <Link 
                    to={crumb.path} 
                    className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                  >
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="lg:flex">
            {/* Image Section */}
            <div className="lg:w-1/2 p-6">
             <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 mb-4 shadow-lg hover:shadow-xl transition-all duration-300 group">
  {/* Main Image */}
  <img 
    src={subservice.images[selectedImageIndex]} 
    alt={subservice.name}
    className="w-full h-80 object-contain transition-transform duration-500 group-hover:scale-105"
    onError={(e) => {
      e.target.src = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop';
    }}
  />
  
  {/* Top Right - Favorite Button */}
  <button
    onClick={() => setIsFavorite(!isFavorite)}
    className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 transform hover:scale-110 z-10 ${
      isFavorite 
        ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' 
        : 'bg-white/90 text-gray-600 hover:text-red-500 hover:bg-white shadow-md'
    }`}
  >
    <svg 
      className={`w-5 h-5 transition-all duration-300 ${isFavorite ? 'animate-pulse' : ''}`} 
      fill={isFavorite ? "currentColor" : "none"} 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  </button>
  
  {/* Top Left - Discount Badge */}
  {subservice.discountPercent > 0 && (
    <div className="absolute top-4 left-4 z-10">
      <div className="relative">
        <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg">
          {subservice.discountPercent}% OFF
        </span>
      </div>
    </div>
  )}
  
  {/* BOTTOM RIGHT - TRENDING BADGE */}
  <div className="absolute bottom-20 lg:bottom-14 right-10 lg:right-42 z-20">
    <div className="relative group">
      {/* Main Badge with Gradient & Animation */}
      <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl shadow-orange-500/30 transform hover:scale-105 hover:shadow-3xl hover:shadow-orange-500/40 transition-all duration-300 animate-shimmer">
        <div className="flex items-center gap-2">
          {/* Fire Icon */}
          <div className="relative">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
            {/* Small Flame Animation */}
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full animate-ping opacity-70"></div>
          </div>
          
          <span className="tracking-wide">TRENDING</span>
          
          {/* Arrow Icon */}
          <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
        
        {/* Subtle shine effect on text */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shine"></div>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-300 rounded-full animate-bounce shadow-lg"></div>
      <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-orange-400 rounded-full animate-bounce shadow-lg" style={{animationDelay: '0.3s'}}></div>
      <div className="absolute top-1 -right-3 w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce shadow-lg" style={{animationDelay: '0.6s'}}></div>
    </div>
  </div>
  
  {/* Subtle Corner Glow Effect */}
  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-orange-500/10 to-transparent pointer-events-none rounded-tl-full"></div>
</div>

<style jsx>{`
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  
  @keyframes shine {
    0% { transform: translateX(-100%) skewX(-12deg); }
    100% { transform: translateX(200%) skewX(-12deg); }
  }
  
  .animate-shimmer {
    background-size: 200% auto;
    animation: shimmer 3s infinite linear;
  }
  
  .animate-shine {
    animation: shine 2s infinite;
  }
`}</style>
              
              {/* Thumbnails */}
              <div className="flex space-x-3 overflow-x-auto">
                {subservice.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 ${
                      selectedImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div className="lg:w-1/2 p-6 border-l border-gray-200">
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                  {service.category}
                </span>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{subservice.name}</h1>
              </div>
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center mr-3">
                  {renderStars(Math.floor(subservice.rating))}
                </div>
                <span className="text-lg font-semibold text-gray-900 mr-1">{subservice.rating}</span>
                <span className="text-gray-500">({subservice.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  {subservice.originalPrice > subservice.discountedPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{subservice.originalPrice}
                    </span>
                  )}
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{subservice.discountedPrice}
                  </span>
                </div>
                {subservice.originalPrice > subservice.discountedPrice && (
                  <div className="flex items-center space-x-2">
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded">
                      Save ₹{subservice.originalPrice - subservice.discountedPrice}
                    </span>
                  </div>
                )}
              </div>

              {/* Booking Details - NEW SECTION */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Pincode Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Pincode *
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="Enter 6-digit pincode"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      maxLength={6}
                    />
                  </div>

                  {/* Date Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={getTomorrowDate()}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    />
                  </div>
                </div>

               
              </div>

              {/* Action Buttons */}
              <div className="flex mb-6">
                <button
                  onClick={handleBookNow}
                  disabled={!pincode || !bookingDate}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Book Now
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">Quality</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">Fast Setup</span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="flex flex-wrap gap-2">
                  {subservice.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full border border-blue-100"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of the component remains the same */}
        {/* Tabs Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          {/* Tab Navigation */}
          <div className="flex space-x-8 mb-6 border-b border-gray-200">
            {['overview', 'features', 'reviews', 'faq'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-1 font-medium transition-colors duration-200 border-b-2 ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div>
            {activeTab === 'overview' && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Service Overview</h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {subservice.description || "Professional service with attention to detail. We ensure quality and timely delivery for your special events."}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="font-medium text-gray-700">Expert Team</span>
                    </div>
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="font-medium text-gray-700">Quality Materials</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">What's Included</h4>
                  <ul className="space-y-3">
                    {[
                      "Complete setup",
                      "Quality materials",
                      "Professional team",
                      "Cleanup service",
                      "Quality check"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: "🎯", title: "Precision", desc: "Accurate setup" },
                  { icon: "⚡", title: "Fast", desc: "Quick service" },
                  { icon: "🛡️", title: "Quality", desc: "Premium materials" },
                  { icon: "🎨", title: "Custom", desc: "Tailored options" },
                  { icon: "👥", title: "Experts", desc: "Professional team" },
                  { icon: "📞", title: "Support", desc: "24/7 help" }
                ].map((feature, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <h5 className="font-semibold text-gray-900 mb-1">{feature.title}</h5>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="text-center py-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">{subservice.rating}</div>
                  <div className="flex justify-center mb-2">
                    {renderStars(Math.floor(subservice.rating), 'w-6 h-6')}
                  </div>
                  <p className="text-gray-600">Based on {subservice.reviewCount} reviews</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {[1, 2].map(review => (
                    <div key={review} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center mb-3">
                        <div className="flex mr-2">
                          {renderStars(5, 'w-4 h-4')}
                        </div>
                        <span className="font-medium text-gray-900">Excellent!</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        "Great service and quality work. Highly recommended!"
                      </p>
                      <div className="text-xs text-gray-500">- Customer</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4">
                {[
                  { q: "Setup time?", a: "2-4 hours typically" },
                  { q: "Customization?", a: "Yes, available" },
                  { q: "Cancellation?", a: "48 hours free" },
                  { q: "Materials included?", a: "Yes, all included" }
                ].map((faq, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h5 className="font-semibold text-gray-900 mb-2">{faq.q}</h5>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Related Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedServices.map(related => (
                <Link 
                  key={related.id}
                  to={`/service/${service.id}/subservice/${related.id}`}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
                >
                <div className="relative h-40 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden group">
  <img 
    src={related.images[0]} 
    alt={related.name}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  />
  
  {/* TRENDING BADGE - Top Right Corner */}
  <div className="absolute bottom-2 right-13 z-20">
    <div className="relative">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-400/30 to-orange-500/30 blur-md rounded-lg -z-10"></div>
      
      {/* Main Badge */}
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 text-white text-[9px] md:text-[10px] font-extrabold px-6 py-2 rounded-lg shadow-lg transform group-hover:scale-105 transition-all duration-300 border border-white/30">
        <div className="flex items-center gap-1">
          {/* Fire Icon */}
          <svg className="w-2.5 h-2.5 md:w-3 md:h-3 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
          
          {/* Text */}
          <span className="tracking-tight">TREND</span>
          
          {/* Up Arrow */}
          <svg className="w-2 h-2 md:w-2.5 md:h-2.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        
        {/* Subtle Shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
      </div>
      
      {/* Floating Dot */}
      <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-yellow-300 rounded-full border border-white shadow-sm"></div>
    </div>
  </div>
  
  {/* Diagonal Corner Accent */}
  <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
    <div className="absolute top-0 right-0 w-0 h-0 
      border-l-[60px] border-l-transparent
      border-t-[60px] border-t-amber-500/15
      rotate-180">
    </div>
  </div>
</div>
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">{related.name}</h4>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900">₹{related.discountedPrice}</span>
                      {related.discountPercent > 0 && (
                        <span className="text-sm text-green-600 font-medium">{related.discountPercent}% OFF</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubserviceDetail;