import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaWifi, 
  FaShieldAlt, 
  FaCar, 
  FaUtensils, 
  FaBed, 
  FaTv,
  FaFan,
  FaWater,
  FaLock,
  FaBroom,
  FaTshirt,
  FaGamepad,
  FaBook,
  FaPhone,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa';

const Facilities = () => {
  const facilities = [
    {
      icon: FaWifi,
      title: 'Free WiFi',
      description: 'High-speed internet connection available throughout the property',
      features: ['Unlimited data', '24/7 connectivity', 'Multiple device support', 'Fast speeds']
    },
    {
      icon: FaShieldAlt,
      title: '24/7 Security',
      description: 'Round-the-clock security with CCTV surveillance and secure access',
      features: ['CCTV cameras', 'Security guards', 'Secure entry', 'Emergency response']
    },
    {
      icon: FaCar,
      title: 'Parking',
      description: 'Secure parking space for residents and visitors',
      features: ['Covered parking', 'Security monitoring', 'Visitor parking', 'Easy access']
    },
    {
      icon: FaUtensils,
      title: 'Mess Service',
      description: 'Delicious and nutritious meals prepared with fresh ingredients',
      features: ['3 meals daily', 'Vegetarian options', 'Hygienic kitchen', 'Flexible timings']
    },
    {
      icon: FaBed,
      title: 'Clean Rooms',
      description: 'Well-maintained and hygienic accommodation with regular cleaning',
      features: ['Daily cleaning', 'Fresh linens', 'Spacious rooms', 'Natural lighting']
    },
    {
      icon: FaTv,
      title: 'Common TV Room',
      description: 'Shared entertainment area with cable TV and comfortable seating',
      features: ['Cable TV', 'Comfortable seating', 'Air conditioning', 'Group viewing']
    },
    {
      icon: FaFan,
      title: 'Air Conditioning',
      description: 'Climate-controlled rooms for comfortable living in all seasons',
      features: ['Individual control', 'Energy efficient', 'Silent operation', 'All rooms']
    },
    {
      icon: FaWater,
      title: 'Hot Water',
      description: '24/7 hot water supply for all bathrooms and kitchen areas',
      features: ['24/7 availability', 'Instant heating', 'Multiple outlets', 'Reliable supply']
    },
    {
      icon: FaLock,
      title: 'Secure Lockers',
      description: 'Individual lockers for personal belongings and valuables',
      features: ['Individual keys', 'Spacious storage', 'Secure locking', 'Easy access']
    },
    {
      icon: FaBroom,
      title: 'Housekeeping',
      description: 'Regular cleaning and maintenance of all common areas',
      features: ['Daily cleaning', 'Weekly deep clean', 'Trash disposal', 'Maintenance']
    },
    {
      icon: FaTshirt,
      title: 'Laundry Service',
      description: 'Convenient laundry service for residents at reasonable rates',
      features: ['Wash & fold', 'Dry cleaning', 'Quick turnaround', 'Affordable rates']
    },
    {
      icon: FaGamepad,
      title: 'Recreation Room',
      description: 'Common area with games and entertainment for residents',
      features: ['Indoor games', 'Board games', 'Social space', 'Entertainment']
    },
    {
      icon: FaBook,
      title: 'Study Room',
      description: 'Quiet study area with proper lighting and seating',
      features: ['Quiet environment', 'Good lighting', 'Individual desks', 'WiFi access']
    },
    {
      icon: FaPhone,
      title: 'Emergency Support',
      description: '24/7 emergency assistance and medical support',
      features: ['Emergency contact', 'Medical assistance', 'Quick response', 'Always available']
    }
  ];

  const additionalServices = [
    'Room service available',
    'Luggage storage',
    'Travel assistance',
    'Local area guidance',
    'Maintenance support',
    'Internet troubleshooting',
    'Food delivery coordination',
    'Transportation help'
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
              Our Facilities
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Everything you need for a comfortable stay
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Premium Amenities
              </h2>
              <p 
                className="text-lg text-gray-600 max-w-2xl mx-auto"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                We provide all essential facilities and services to ensure your stay 
                is comfortable, safe, and convenient.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilities.map((facility, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <facility.icon className="text-3xl text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{facility.title}</h3>
                  <p className="text-gray-600 mb-4">{facility.description}</p>
                  <ul className="space-y-2">
                    {facility.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <FaCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Additional Services
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Beyond the basic facilities, we offer additional services to make 
                  your stay even more convenient and enjoyable.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {additionalServices.map((service, index) => (
                    <div 
                      key={index}
                      className="flex items-center space-x-3"
                      data-aos="fade-up"
                      data-aos-delay={index * 50}
                    >
                      <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div data-aos="fade-left">
                <img
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80"
                  alt="Additional Services"
                  className="rounded-lg shadow-xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Highlights */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Why Our Facilities Stand Out
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                We continuously upgrade and maintain our facilities to provide the best experience
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaShieldAlt className="text-3xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Safety First</h3>
                <p className="text-gray-600">
                  All facilities are designed with safety in mind, from secure access 
                  to emergency response systems.
                </p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaWifi className="text-3xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Modern Technology</h3>
                <p className="text-gray-600">
                  We use the latest technology to ensure reliable and efficient 
                  service delivery.
                </p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUtensils className="text-3xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Quality Service</h3>
                <p className="text-gray-600">
                  Our staff is trained to provide excellent service and maintain 
                  high standards in all facilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Maintenance"
                  className="rounded-lg shadow-xl w-full h-96 object-cover"
                />
              </div>
              <div data-aos="fade-left">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Regular Maintenance
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  We believe in preventive maintenance to ensure all facilities 
                  are always in perfect working condition.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Daily Inspections</h4>
                      <p className="text-gray-600 text-sm">Regular checks of all facilities and equipment</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Weekly Deep Cleaning</h4>
                      <p className="text-gray-600 text-sm">Thorough cleaning of all common areas and rooms</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Monthly Equipment Check</h4>
                      <p className="text-gray-600 text-sm">Professional maintenance of all electrical and plumbing systems</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Quick Response</h4>
                      <p className="text-gray-600 text-sm">Immediate attention to any issues or complaints</p>
                    </div>
                  </li>
                </ul>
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
            Experience Our Facilities
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Book a visit to see our facilities in person and experience the comfort we provide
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
              Schedule a Visit
              <FaArrowRight className="ml-2" />
            </Link>
            <Link
              to="/pricing"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;
