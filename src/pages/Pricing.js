import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCheck, 
  FaWifi, 
  FaShieldAlt, 
  FaCar, 
  FaUtensils, 
  FaBed,
  FaTv,
  FaArrowRight
} from 'react-icons/fa';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const roomTypes = [
    {
      id: 'single',
      name: 'Single Room',
      monthlyPrice: 15000,
      dailyPrice: 800,
      description: 'Perfect for individuals who prefer privacy and personal space',
      features: [
        'Single bed with mattress',
        'Study table and chair',
        'Wardrobe and storage',
        'Personal bathroom',
        'Air conditioning',
        'High-speed WiFi',
        '24/7 security',
        'Meals included',
        'Laundry service',
        'Parking space'
      ],
      popular: false,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      id: 'double',
      name: 'Double Room',
      monthlyPrice: 12000,
      dailyPrice: 650,
      description: 'Shared accommodation for two people with all essential amenities',
      features: [
        'Two single beds',
        'Study tables and chairs',
        'Shared wardrobe',
        'Shared bathroom',
        'Air conditioning',
        'High-speed WiFi',
        '24/7 security',
        'Meals included',
        'Laundry service',
        'Parking space'
      ],
      popular: true,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      id: 'pg-sharing',
      name: 'PG Sharing (3-4 people)',
      monthlyPrice: 8000,
      dailyPrice: 450,
      description: 'Economical option for students and young professionals',
      features: [
        'Bunk beds for 3-4 people',
        'Shared study area',
        'Shared wardrobe',
        'Shared bathroom',
        'Fan cooling',
        'High-speed WiFi',
        '24/7 security',
        'Meals included',
        'Laundry service',
        'Parking space'
      ],
      popular: false,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80'
    },
    {
      id: 'full-pg',
      name: 'Full PG Stay',
      monthlyPrice: 20000,
      dailyPrice: 1200,
      description: 'Premium accommodation with all facilities and services included',
      features: [
        'Spacious room with double bed',
        'Private study area',
        'Large wardrobe and storage',
        'Private bathroom',
        'Air conditioning',
        'High-speed WiFi',
        '24/7 security',
        'Premium meals',
        'Laundry service',
        'Dedicated parking',
        'Room service',
        'TV in room'
      ],
      popular: false,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }
  ];

  const additionalServices = [
    {
      name: 'Extra Meal',
      price: 150,
      description: 'Additional meal per day'
    },
    {
      name: 'Laundry Service',
      price: 200,
      description: 'Wash and fold service per week'
    },
    {
      name: 'Room Cleaning',
      price: 100,
      description: 'Deep cleaning service per week'
    },
    {
      name: 'Parking (Additional)',
      price: 500,
      description: 'Extra parking space per month'
    }
  ];

  const getPrice = (room) => {
    return billingPeriod === 'monthly' ? room.monthlyPrice : room.dailyPrice;
  };

  const getPriceLabel = () => {
    return billingPeriod === 'monthly' ? 'per month' : 'per day';
  };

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
              Pricing & Plans
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Choose the perfect accommodation for your needs
            </p>
          </div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg p-1 shadow-lg">
              <div className="flex">
                <button
                  onClick={() => setBillingPeriod('monthly')}
                  className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                    billingPeriod === 'monthly'
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingPeriod('daily')}
                  className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                    billingPeriod === 'daily'
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  Daily
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {roomTypes.map((room, index) => (
                <div 
                  key={room.id}
                  className={`relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                    room.popular ? 'ring-2 ring-primary-600 scale-105' : ''
                  }`}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {room.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="mb-4">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{room.name}</h3>
                      <p className="text-gray-600 text-sm mb-4">{room.description}</p>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-primary-600">
                          ₹{getPrice(room).toLocaleString()}
                        </span>
                        <span className="text-gray-500 ml-1">{getPriceLabel()}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {room.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm">
                          <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact"
                      className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-all duration-300 transform hover:scale-105 ${
                        room.popular
                          ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                          : 'bg-gray-100 text-gray-800 hover:bg-primary-600 hover:text-white'
                      }`}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Additional Services
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Enhance your stay with our optional services
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalServices.map((service, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.name}</h3>
                  <div className="text-2xl font-bold text-primary-600 mb-2">
                    ₹{service.price}
                  </div>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                What's Included
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                All our accommodation plans include these essential services
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaWifi className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Free WiFi</h3>
                <p className="text-gray-600">High-speed internet throughout the property</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaShieldAlt className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Security</h3>
                <p className="text-gray-600">Round-the-clock security and surveillance</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUtensils className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Meals Included</h3>
                <p className="text-gray-600">Nutritious meals prepared daily</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCar className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Parking</h3>
                <p className="text-gray-600">Secure parking space for residents</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaBed className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Clean Rooms</h3>
                <p className="text-gray-600">Regular cleaning and maintenance</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaTv className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Common Areas</h3>
                <p className="text-gray-600">TV room, study area, and recreation space</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Frequently Asked Questions
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Common questions about our pricing and services
              </p>
            </div>
            <div className="space-y-6">
              <div 
                className="bg-white rounded-lg p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  What is included in the monthly rent?
                </h3>
                <p className="text-gray-600">
                  The monthly rent includes accommodation, three meals daily, WiFi, 
                  electricity, water, security, and basic housekeeping services.
                </p>
              </div>
              <div 
                className="bg-white rounded-lg p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Are there any additional charges?
                </h3>
                <p className="text-gray-600">
                  Additional charges may apply for extra meals, laundry services, 
                  or special requests. All charges are clearly communicated upfront.
                </p>
              </div>
              <div 
                className="bg-white rounded-lg p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  What is the minimum stay period?
                </h3>
                <p className="text-gray-600">
                  We have a minimum stay period of 1 month for monthly bookings 
                  and 3 days for daily bookings.
                </p>
              </div>
              <div 
                className="bg-white rounded-lg p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Do you offer any discounts?
                </h3>
                <p className="text-gray-600">
                  Yes, we offer discounts for long-term stays (6+ months) and 
                  group bookings. Contact us for more details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            data-aos="fade-up"
          >
            Ready to Book Your Stay?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Contact us today to check availability and secure your accommodation
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Link
              to="/contact"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
            >
              Book Now
              <FaArrowRight className="ml-2" />
            </Link>
            <a
              href="tel:+919876543210"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Call Us: +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
