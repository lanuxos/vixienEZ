// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('userData');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock bookings data
    const mockBookings = [
      {
        id: 1,
        electricianName: 'John Electrica',
        service: 'Outlet Installation',
        date: '2023-10-15',
        time: '10:00 AM',
        status: 'confirmed',
        address: '123 Main St, New York, NY'
      },
      {
        id: 2,
        electricianName: 'Sarah Volt',
        service: 'Circuit Repair',
        date: '2023-10-20',
        time: '2:00 PM',
        status: 'pending',
        address: '456 Oak Ave, New York, NY'
      },
      {
        id: 3,
        electricianName: 'Mike Wattson',
        service: 'Lighting Installation',
        date: '2023-10-05',
        time: '11:30 AM',
        status: 'completed',
        address: '789 Pine Rd, New York, NY'
      }
    ];

    setBookings(mockBookings);
  }, []);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p>Please log in to view your dashboard.</p>
          <Link to="/login" className="text-primary-600 hover:text-primary-700">
            Login
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Upcoming Bookings</h3>
          <p className="text-3xl font-bold text-primary-600">
            {bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Completed Services</h3>
          <p className="text-3xl font-bold text-primary-600">
            {bookings.filter(b => b.status === 'completed').length}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Spent</h3>
          <p className="text-3xl font-bold text-primary-600">$345</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Your Bookings</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {bookings.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-gray-500">You don't have any bookings yet.</p>
              <Link to="/search" className="text-primary-600 hover:text-primary-700 mt-2 inline-block">
                Find an Electrician
              </Link>
            </div>
          ) : (
            bookings.map(booking => (
              <div key={booking.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{booking.service}</h3>
                    <p className="text-gray-600">with {booking.electricianName}</p>
                    <p className="text-gray-600">{booking.date} at {booking.time}</p>
                    <p className="text-gray-600">{booking.address}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                    <div className="mt-2 space-x-2">
                      <button className="text-primary-600 hover:text-primary-700 text-sm">
                        View Details
                      </button>
                      {booking.status === 'pending' && (
                        <button className="text-red-600 hover:text-red-700 text-sm">
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;