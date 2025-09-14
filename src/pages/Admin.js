import React, { useState, useEffect } from 'react';
import { 
  FaEnvelope, 
  FaStar,
  FaUser,
  FaBed,
  FaFilter,
  FaSearch
} from 'react-icons/fa';
import { 
  getContactSubmissions, 
  getBookingRequests, 
  getAllReviews,
  updateContactStatus,
  deleteContactSubmission,
  updateReviewStatus,
  deleteReview,
  deleteBookingRequest
} from '../firebase/firestore';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('contacts');
  const [contacts, setContacts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [contactsResult, bookingsResult, reviewsResult] = await Promise.all([
        getContactSubmissions(),
        getBookingRequests(),
        getAllReviews()
      ]);

      if (contactsResult.success) setContacts(contactsResult.data);
      if (bookingsResult.success) setBookings(bookingsResult.data);
      if (reviewsResult.success) setReviews(reviewsResult.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (type, id, status) => {
    try {
      let result;
      if (type === 'contact') {
        result = await updateContactStatus(id, status);
      } else if (type === 'review') {
        result = await updateReviewStatus(id, status);
      }

      if (result.success) {
        loadData(); // Reload data
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      let result;
      if (type === 'contact') {
        result = await deleteContactSubmission(id);
      } else if (type === 'review') {
        result = await deleteReview(id);
      } else if (type === 'booking') {
        result = await deleteBookingRequest(id);
      }

      if (result.success) {
        loadData(); // Reload data
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'read':
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'replied':
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.roomType?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.comment?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || (statusFilter === 'approved' ? review.approved : !review.approved);
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage contacts, bookings, and reviews</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <FaEnvelope className="text-blue-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{contacts.length}</h3>
                  <p className="text-gray-600">Contact Messages</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <FaBed className="text-green-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{bookings.length}</h3>
                  <p className="text-gray-600">Booking Requests</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                  <FaStar className="text-yellow-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{reviews.length}</h3>
                  <p className="text-gray-600">Reviews</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <FaUser className="text-purple-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {contacts.filter(c => c.status === 'new').length + 
                     bookings.filter(b => b.status === 'pending').length}
                  </h3>
                  <p className="text-gray-600">Pending Items</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-lg shadow-lg mb-8">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('contacts')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'contacts'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Contact Messages ({contacts.length})
                </button>
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'bookings'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Booking Requests ({bookings.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'reviews'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Reviews ({reviews.length})
                </button>
              </nav>
            </div>

            {/* Search and Filter */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <FaFilter className="text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Status</option>
                    {activeTab === 'contacts' && (
                      <>
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                      </>
                    )}
                    {activeTab === 'bookings' && (
                      <>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </>
                    )}
                    {activeTab === 'reviews' && (
                      <>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                      </>
                    )}
                  </select>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === 'contacts' && (
                <div className="space-y-4">
                  {filteredContacts.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No contact messages found</p>
                  ) : (
                    filteredContacts.map((contact) => (
                      <div key={contact.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{contact.name}</h3>
                            <p className="text-sm text-gray-600">{contact.email}</p>
                            <p className="text-sm text-gray-500">{contact.subject}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)}`}>
                              {contact.status}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(contact.timestamp?.toDate?.() || contact.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3">{contact.message}</p>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleStatusUpdate('contact', contact.id, 'read')}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200"
                          >
                            Mark as Read
                          </button>
                          <button
                            onClick={() => handleStatusUpdate('contact', contact.id, 'replied')}
                            className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200"
                          >
                            Mark as Replied
                          </button>
                          <button
                            onClick={() => handleDelete('contact', contact.id)}
                            className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  {filteredBookings.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No booking requests found</p>
                  ) : (
                    filteredBookings.map((booking) => (
                      <div key={booking.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{booking.name}</h3>
                            <p className="text-sm text-gray-600">{booking.email} • {booking.phone}</p>
                            <p className="text-sm text-gray-500">
                              {booking.roomType} • {booking.guests} guests
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(booking.timestamp?.toDate?.() || booking.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-sm text-gray-600">
                              <strong>Check-in:</strong> {booking.checkIn}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Check-out:</strong> {booking.checkOut}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              <strong>Room Type:</strong> {booking.roomType}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Guests:</strong> {booking.guests}
                            </p>
                          </div>
                        </div>
                        {booking.message && (
                          <p className="text-gray-700 mb-3">{booking.message}</p>
                        )}
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleStatusUpdate('booking', booking.id, 'confirmed')}
                            className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleStatusUpdate('booking', booking.id, 'cancelled')}
                            className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm hover:bg-red-200"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleDelete('booking', booking.id)}
                            className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {filteredReviews.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No reviews found</p>
                  ) : (
                    filteredReviews.map((review) => (
                      <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{review.name}</h3>
                            <p className="text-sm text-gray-600">{review.email}</p>
                            <p className="text-sm text-gray-500">{review.location}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={`text-sm ${
                                    i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              review.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {review.approved ? 'Approved' : 'Pending'}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(review.timestamp?.toDate?.() || review.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3 italic">"{review.comment}"</p>
                        <div className="flex space-x-2">
                          {!review.approved && (
                            <button
                              onClick={() => handleStatusUpdate('review', review.id, true)}
                              className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200"
                            >
                              Approve
                            </button>
                          )}
                          {review.approved && (
                            <button
                              onClick={() => handleStatusUpdate('review', review.id, false)}
                              className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-sm hover:bg-yellow-200"
                            >
                              Unapprove
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete('review', review.id)}
                            className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
