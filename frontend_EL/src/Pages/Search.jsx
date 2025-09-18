// src/pages/Search.js
import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ElectricianCard from '../components/ElectricianCard';

const Search = () => {
  const [electricians, setElectricians] = useState([]);
  const [filteredElectricians, setFilteredElectricians] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    const mockElectricians = [
      {
        id: 1,
        name: "John Electrica",
        specialty: "Residential Electrical",
        rating: 4.8,
        reviews: 124,
        rate: 75,
        yearsExperience: 12,
        profilePhoto: "/electrician1.jpg",
        location: "New York"
      },
      {
        id: 2,
        name: "Mike Wattson",
        specialty: "Commercial Installations",
        rating: 4.6,
        reviews: 89,
        rate: 85,
        yearsExperience: 8,
        profilePhoto: "/electrician2.jpg",
        location: "Chicago"
      },
      {
        id: 3,
        name: "Sarah Volt",
        specialty: "Emergency Repairs",
        rating: 4.9,
        reviews: 156,
        rate: 90,
        yearsExperience: 15,
        profilePhoto: "/electrician3.jpg",
        location: "Los Angeles"
      },
      {
        id: 4,
        name: "David Ampere",
        specialty: "Smart Home Installations",
        rating: 4.7,
        reviews: 67,
        rate: 80,
        yearsExperience: 6,
        profilePhoto: "/electrician4.jpg",
        location: "Seattle"
      }
    ];

    setElectricians(mockElectricians);
    setFilteredElectricians(mockElectricians);
    setIsLoading(false);
  }, []);

  const handleSearch = (filters) => {
    let results = electricians;

    if (filters.location) {
      results = results.filter(e => 
        e.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.service) {
      results = results.filter(e => 
        e.specialty.toLowerCase().includes(filters.service.toLowerCase())
      );
    }

    setFilteredElectricians(results);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <SearchBar onSearch={handleSearch} />
      
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6">
          {filteredElectricians.length} Electricians Available
        </h2>
        
        {filteredElectricians.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900">No electricians found</h3>
            <p className="mt-1 text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredElectricians.map(electrician => (
              <ElectricianCard key={electrician.id} electrician={electrician} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;