// src/pages/Admin.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    earnings: 0
  });
  const [profile, setProfile] = useState({
    name: '',
    specialty: '',
    rate: '',
    yearsExperience: '',
    description: '',
    services: []
  });
  const [availability, setAvailability] = useState({
    Monday: { available: true, start: '09:00', end: '17:00' },
    Tuesday: { available: true, start: '09:00', end: '17:00' },
    Wednesday: { available: true, start: '09:00', end: '17:00' },
    Thursday: { available: true, start: '09:00', end: '17:00' },
    Friday: { available: true, start: '09:00', end: '17:00' },
    Saturday: { available: false, start: '09:00', end: '17:00' },
    Sunday: { available: false, start: '09:00', end: '17:00' }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // If user is not an electrician, redirect (handled in real app)
      if (parsedUser.role !== 'electrician') {
        console.log('Access denied: User is not an electrician');
      }
    }

    // Load data
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    setIsLoading(true);
    
    // Mock data - in a real app, this would come from an API
    const mockBookings = [
      {
        id: 1,
        customerName: 'Sarah Johnson',
        service: 'Outlet Installation',
        date: '2023-10-15',
        time: '10:00 AM',
        status: 'confirmed',
        address: '123 Main St, New York, NY',
        duration: 2,
        price: 150
      },
      {
        id: 2,
        customerName: 'Michael Chen',
        service: 'Circuit Repair',
        date: '2023-10-16',
        time: '2:00 PM',
        status: 'pending',
        address: '456 Oak Ave, New York, NY',
        duration: 3,
        price: 225
      },
      {
        id: 3,
        customerName: 'Emily Williams',
        service: 'Lighting Installation',
        date: '2023-10-12',
        time: '11:30 AM',
        status: 'completed',
        address: '789 Pine Rd, New York, NY',
        duration: 4,
        price: 300
      },
      {
        id: 4,
        customerName: 'David Brown',
        service: 'Electrical Inspection',
        date: '2023-10-18',
        time: '9:00 AM',
        status: 'confirmed',
        address: '321 Elm St, New York, NY',
        duration: 2,
        price: 120
      }
    ];

    setBookings(mockBookings);
    
    // Calculate stats
    const totalBookings = mockBookings.length;
    const pending = mockBookings.filter(b => b.status === 'pending').length;
    const confirmed = mockBookings.filter(b => b.status === 'confirmed').length;
    const completed = mockBookings.filter(b => b.status === 'completed').length;
    const earnings = mockBookings.filter(b => b.status === 'completed')
      .reduce((sum, booking) => sum + booking.price, 0);
    
    setStats({
      totalBookings,
      pending,
      confirmed,
      completed,
      earnings
    });

    // Mock profile data
    setProfile({
      name: 'John Electrica',
      specialty: 'Residential Electrical',
      rate: '75',
      yearsExperience: '12',
      description: 'Licensed electrician with 12 years of experience in residential electrical work. Specializing in installations, repairs, and safety inspections.',
      services: ['Outlet Installation', 'Lighting Installation', 'Circuit Repair', 'Electrical Inspection', 'Panel Upgrade']
    });
    
    setIsLoading(false);
  };

  const handleStatusUpdate = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
    
    // Update stats
    const updatedStats = { ...stats };
    const booking = bookings.find(b => b.id === bookingId);
    
    if (booking) {
      // Decrement old status count
      if (booking.status === 'pending') updatedStats.pending--;
      if (booking.status === 'confirmed') updatedStats.confirmed--;
      if (booking.status === 'completed') updatedStats.completed--;
      
      // Increment new status count
      if (newStatus === 'pending') updatedStats.pending++;
      if (newStatus === 'confirmed') updatedStats.confirmed++;
      if (newStatus === 'completed') {
        updatedStats.completed++;
        updatedStats.earnings += booking.price;
      }
      
      setStats(updatedStats);
    }
    
    // In a real app, you would make an API call here
    console.log(`Booking ${bookingId} status updated to ${newStatus}`);
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // In a real app, you would make an API call here
    console.log('Profile updated:', profile);
    alert('Profile updated successfully!');
  };

  const handleAvailabilityChange = (day, field, value) => {
    setAvailability({
      ...availability,
      [day]: {
        ...availability[day],
        [field]: field === 'available' ? value === 'true' : value
      }
    });
  };

  const saveAvailability = () => {
    // In a real app, you would make an API call here
    console.log('Availability saved:', availability);
    alert('Availability saved successfully!');
  };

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

  const toggleDayAvailability = (day) => {
    setAvailability({
      ...availability,
      [day]: {
        ...availability[day],
        available: !availability[day].available
      }
    });
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p>Please log in to access the admin dashboard.</p>
          <Link to="/login" className="text-primary-600 hover:text-primary-700">
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (user.role !== 'electrician') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
          <p className="mt-2">You need to be registered as an electrician to access this page.</p>
          <Link to="/register" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
            Register as Electrician
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Electrician Dashboard</h1>
        <div className="text-sm text-gray-600">
          Welcome back, {user.name}
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {['dashboard', 'bookings', 'profile', 'availability'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Bookings</h3>
              <p className="text-3xl font-bold text-primary-600">{stats.totalBookings}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Pending</h3>
              <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Confirmed</h3>
              <p className="text-3xl font-bold text-green-600">{stats.confirmed}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Completed</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.completed}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Earnings</h3>
              <p className="text-3xl font-bold text-purple-600">${stats.earnings}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Recent Bookings</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {bookings.slice(0, 5).map(booking => (
                <div key={booking.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{booking.service}</h3>
                      <p className="text-gray-600">Customer: {booking.customerName}</p>
                      <p className="text-gray-600">{booking.date} at {booking.time}</p>
                      <p className="text-gray-600">{booking.address}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                      <p className="mt-2 font-semibold">${booking.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-gray-50">
              <button 
                onClick={() => setActiveTab('bookings')}
                className="text-primary-600 hover:text-primary-700"
              >
                View all bookings →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">All Bookings</h2>
            <button 
              onClick={loadDashboardData}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200"
            >
              Refresh
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {bookings.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-gray-500">You don't have any bookings yet.</p>
              </div>
            ) : (
              bookings.map(booking => (
                <div key={booking.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{booking.service}</h3>
                      <p className="text-gray-600">Customer: {booking.customerName}</p>
                      <p className="text-gray-600">{booking.date} at {booking.time}</p>
                      <p className="text-gray-600">{booking.address}</p>
                      <p className="text-gray-600">Duration: {booking.duration} hours</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)} mb-2`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                      <p className="font-semibold text-lg">${booking.price}</p>
                      <div className="mt-3 space-x-2">
                        {booking.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                              className="px-3 py-1 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
                            >
                              Confirm
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                              className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
                            >
                              Decline
                            </button>
                          </>
                        )}
                        {booking.status === 'confirmed' && (
                          <>
                            <button 
                              onClick={() => handleStatusUpdate(booking.id, 'completed')}
                              className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                            >
                              Mark Complete
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                              className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {(booking.status === 'completed' || booking.status === 'cancelled') && (
                          <button 
                            onClick={() => handleStatusUpdate(booking.id, 'pending')}
                            className="px-3 py-1 bg-gray-600 text-white rounded-md text-sm hover:bg-gray-700"
                          >
                            Reopen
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
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Your Profile</h2>
          </div>
          <div className="p-6">
            <form onSubmit={handleProfileUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">
                    Specialty
                  </label>
                  <input
                    type="text"
                    id="specialty"
                    value={profile.specialty}
                    onChange={(e) => setProfile({...profile, specialty: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="rate" className="block text-sm font-medium text-gray-700 mb-1">
                    Hourly Rate ($)
                  </label>
                  <input
                    type="number"
                    id="rate"
                    value={profile.rate}
                    onChange={(e) => setProfile({...profile, rate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    id="experience"
                    value={profile.yearsExperience}
                    onChange={(e) => setProfile({...profile, yearsExperience: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  value={profile.description}
                  onChange={(e) => setProfile({...profile, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services Offered
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Outlet Installation', 'Lighting Installation', 'Circuit Repair', 'Electrical Inspection', 'Panel Upgrade', 'Emergency Service'].map(service => (
                    <div key={service} className="flex items-center">
                      <input
                        type="checkbox"
                        id={service}
                        checked={profile.services.includes(service)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setProfile({...profile, services: [...profile.services, service]});
                          } else {
                            setProfile({...profile, services: profile.services.filter(s => s !== service)});
                          }
                        }}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor={service} className="ml-2 text-sm text-gray-700">
                        {service}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Availability Tab */}
      {activeTab === 'availability' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Set Your Availability</h2>
          </div>
          <div className="p-6">
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-4">
                Set your weekly availability. Customers will only be able to book appointments during your available hours.
              </p>
              
              <div className="space-y-4">
                {Object.entries(availability).map(([day, schedule]) => (
                  <div key={day} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={schedule.available}
                        onChange={() => toggleDayAvailability(day)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-3 text-sm font-medium text-gray-700 min-w-[100px]">
                        {day}
                      </span>
                    </div>
                    
                    {schedule.available ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="time"
                          value={schedule.start}
                          onChange={(e) => handleAvailabilityChange(day, 'start', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                        />
                        <span className="text-gray-500">to</span>
                        <input
                          type="time"
                          value={schedule.end}
                          onChange={(e) => handleAvailabilityChange(day, 'end', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">Not available</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={saveAvailability}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Save Availability
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;