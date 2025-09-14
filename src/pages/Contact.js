import React, { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaUser,
  FaPaperPlane,
  FaCheckCircle,
  FaTimes
} from 'react-icons/fa';
import { submitContactForm, submitBookingRequest } from '../firebase/firestore';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    subject: 'General Inquiry'
  });
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: 'single',
    guests: 1,
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (activeTab === 'contact') {
      setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setBookingData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      let result;
      if (activeTab === 'contact') {
        result = await submitContactForm(formData);
      } else {
        result = await submitBookingRequest(bookingData);
      }

      if (result.success) {
        setSubmitted(true);
        // Reset form
        if (activeTab === 'contact') {
          setFormData({
            name: '',
            email: '',
            phone: '',
            message: '',
            subject: 'General Inquiry'
          });
        } else {
          setBookingData({
            name: '',
            email: '',
            phone: '',
            checkIn: '',
            checkOut: '',
            roomType: 'single',
            guests: 1,
            message: ''
          });
        }
      } else {
        setError(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone',
      details: ['+91 97702 36735', '+91 79-87782056', '+91 78790 28316'],
      description: 'Call us for immediate assistance'
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['comfortstaypg@gmail.com'],
      description: 'Send us an email anytime'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Address',
      details: ['Behind Ram Leela Maidan', 'Baliyar Road, Waidhan', 'Singrauli (M.P.) - In front MPC Hospital'],
      description: 'Visit us at our location'
    },
    {
      icon: FaClock,
      title: 'Office Hours',
      details: ['Monday - Sunday: 24/7', 'Emergency: Always Available'],
      description: 'We are always here to help'
    }
  ];

  const roomTypes = [
    { value: 'single', label: 'Single Room' },
    { value: 'double', label: 'Double Room' },
    { value: 'pg-sharing', label: 'PG Sharing (3-4 people)' },
    { value: 'full-pg', label: 'Full PG Stay' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 
              className="text-4xl md:text-6xl font-bold mb-6"
              data-aos="fade-up"
            >
              Contact Us
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Get in touch with us for bookings and inquiries
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="text-center bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="text-2xl text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600">{detail}</p>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">{info.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Get In Touch
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Choose how you'd like to contact us
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('contact')}
                  className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                    activeTab === 'contact'
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  General Inquiry
                </button>
                <button
                  onClick={() => setActiveTab('booking')}
                  className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                    activeTab === 'booking'
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  Book a Room
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div data-aos="fade-right">
                {submitted ? (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                    <div className="flex items-center">
                      <FaCheckCircle className="mr-2" />
                      <div>
                        <h3 className="font-semibold">Thank you for your message!</h3>
                        <p>We'll get back to you within 24 hours.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-green-600 hover:text-green-800 underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">
                      {activeTab === 'contact' ? 'Send us a Message' : 'Book Your Stay'}
                    </h3>
                    
                    {error && (
                      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                        <div className="flex items-center">
                          <FaTimes className="mr-2" />
                          {error}
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="name"
                              value={activeTab === 'contact' ? formData.name : bookingData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Enter your name"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="email"
                              name="email"
                              value={activeTab === 'contact' ? formData.email : bookingData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Enter your email"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="tel"
                              name="phone"
                              value={activeTab === 'contact' ? formData.phone : bookingData.phone}
                              onChange={handleInputChange}
                              required
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Enter your phone number"
                            />
                          </div>
                        </div>
                        {activeTab === 'contact' ? (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Subject
                            </label>
                            <select
                              name="subject"
                              value={formData.subject}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            >
                              <option value="General Inquiry">General Inquiry</option>
                              <option value="Pricing">Pricing</option>
                              <option value="Facilities">Facilities</option>
                              <option value="Availability">Availability</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        ) : (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Room Type
                            </label>
                            <select
                              name="roomType"
                              value={bookingData.roomType}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            >
                              {roomTypes.map((type) => (
                                <option key={type.value} value={type.value}>
                                  {type.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>

                      {activeTab === 'booking' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Check-in Date *
                            </label>
                            <input
                              type="date"
                              name="checkIn"
                              value={bookingData.checkIn}
                              onChange={handleInputChange}
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Check-out Date *
                            </label>
                            <input
                              type="date"
                              name="checkOut"
                              value={bookingData.checkOut}
                              onChange={handleInputChange}
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Number of Guests
                            </label>
                            <input
                              type="number"
                              name="guests"
                              value={bookingData.guests}
                              onChange={handleInputChange}
                              min="1"
                              max="10"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {activeTab === 'contact' ? 'Message *' : 'Additional Requirements'}
                        </label>
                        <textarea
                          name="message"
                          value={activeTab === 'contact' ? formData.message : bookingData.message}
                          onChange={handleInputChange}
                          required={activeTab === 'contact'}
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder={
                            activeTab === 'contact' 
                              ? 'Tell us how we can help you...'
                              : 'Any special requirements or requests...'
                          }
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {submitting ? (
                          <>
                            <div className="spinner mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <FaPaperPlane className="mr-2" />
                            {activeTab === 'contact' ? 'Send Message' : 'Request Booking'}
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Map */}
              <div data-aos="fade-left">
                <div className="bg-white rounded-lg shadow-lg p-6 h-full">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Find Us</h3>
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <FaMapMarkerAlt className="text-primary-600 mr-2" />
                      <span className="font-semibold text-gray-800">Our Location</span>
                    </div>
                    <p className="text-gray-600">
                      123 Comfort Street<br />
                      City Center, State 12345<br />
                      India
                    </p>
                  </div>
                  
                  {/* Google Maps Embed */}
                  <div className="rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1478.123456789!2d82.123456789!3d24.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDA3JzI0LjQiTiA4MsKwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Comfort Stay & PG Location - Behind Ram Leela Maidan, Baliyar Road, Waidhan, Singrauli"
                    ></iframe>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <a
                      href="https://maps.google.com/?q=Behind+Ram+Leela+Maidan+Baliyar+Road+Waidhan+Singrauli+MPC+Hospital"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 font-semibold"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            data-aos="fade-up"
          >
            Need Immediate Assistance?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Call us directly for urgent inquiries or emergency assistance
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <a
              href="tel:+919770236735"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
            >
              <FaPhone className="mr-2" />
              Call: +91 97702 36735
            </a>
            <a
              href="mailto:comfortstaypg@gmail.com"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              <FaEnvelope className="mr-2" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
