import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, Calendar, ArrowLeft, Plane } from "lucide-react";

export default function PackageDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const packageData = location.state?.package;

  if (!packageData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Package Not Found</h1>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-6 h-6 text-blue-600" />
            <div className="font-extrabold text-lg">Unplanned <span className="text-blue-600">Trips</span></div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gray-100 text-gray-700 text-sm hover:bg-gray-200 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Packages
          </button>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-96">
        <img 
          src={packageData.img} 
          alt={packageData.title} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Badge and Rating */}
        <div className="absolute top-6 left-6 flex items-center gap-4">
          {packageData.badge && (
            <span className="text-sm font-semibold bg-orange-500 text-white px-3 py-1 rounded-full">
              {packageData.badge}
            </span>
          )}
          <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-semibold text-gray-800">
              {packageData.rating} ({packageData.reviews})
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Package Info */}
        <div className="mb-8">
          <span className="text-lg text-gray-600">{packageData.location}</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">{packageData.title}</h1>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-semibold text-lg">{packageData.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Capacity</p>
                <p className="font-semibold text-lg">{packageData.capacity}</p>
              </div>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {packageData.included.map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pricing</h2>
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-4xl font-bold text-gray-900">${packageData.price}</span>
            {packageData.originalPrice && (
              <span className="text-2xl text-gray-500 line-through">${packageData.originalPrice}</span>
            )}
          </div>
          <span className="text-lg text-gray-600">per person</span>
          {packageData.originalPrice && (
            <div className="mt-3">
              <span className="text-lg text-green-600 font-semibold">
                Save ${packageData.originalPrice - packageData.price} per person!
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 px-8 py-4 bg-blue-600 text-white font-semibold text-lg rounded-xl hover:bg-blue-700 transition">
            Book Now →
          </button>
          <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold text-lg rounded-xl hover:bg-blue-50 transition">
            Contact for Customization
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-6 bg-blue-50 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Why Choose This Package?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="mb-2">• Handpicked destinations for unforgettable experiences</p>
              <p className="mb-2">• Professional guides and local expertise</p>
              <p className="mb-2">• All-inclusive packages with no hidden costs</p>
            </div>
            <div>
              <p className="mb-2">• Flexible booking and cancellation policies</p>
              <p className="mb-2">• 24/7 customer support throughout your trip</p>
              <p className="mb-2">• Sustainable and responsible tourism practices</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
