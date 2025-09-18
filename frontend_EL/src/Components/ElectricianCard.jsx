// src/components/ElectricianCard.js
import React, { useState } from 'react';
import BookingModal from './BookingModal';

const ElectricianCard = ({ electrician }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { name, specialty, rating, reviews, rate, yearsExperience, profilePhoto } = electrician;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-4 h-4 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <img
                src={profilePhoto || '/default-avatar.png'}
                alt={name}
                className="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
              <p className="text-gray-600">{specialty}</p>
              <div className="flex items-center mt-1">
                <div className="flex">{renderStars(rating)}</div>
                <span className="ml-2 text-sm text-gray-600">
                  {rating} ({reviews} reviews)
                </span>
              </div>
              <p className="mt-2 text-gray-600">{yearsExperience} years of experience</p>
              <p className="mt-2 font-semibold text-gray-900">${rate}/hour</p>
            </div>
          </div>
          <div className="mt-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition duration-300"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        electrician={electrician}
      />
    </>
  );
};

export default ElectricianCard;