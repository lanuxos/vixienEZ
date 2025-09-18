// src/components/SearchBar.js
import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [service, setService] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, service });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Find an Electrician</h2>
      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-0 md:flex md:space-x-4">
        <div className="flex-grow">
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your city or zip code"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div className="flex-grow">
          <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
            Service Needed
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Select a service</option>
            <option value="installation">Installation</option>
            <option value="repair">Repair</option>
            <option value="inspection">Safety Inspection</option>
            <option value="emergency">Emergency Service</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="self-end">
          <button
            type="submit"
            className="w-full md:w-auto bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition duration-300"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;