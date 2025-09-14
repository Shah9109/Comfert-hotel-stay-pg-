import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaAward, 
  FaUsers, 
  FaClock, 
  FaHeart,
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
  FaUtensils,
  FaWifi
} from 'react-icons/fa';

const About = () => {
  const stats = [
    { number: '500+', label: 'Happy Residents', icon: FaUsers },
    { number: '5+', label: 'Years Experience', icon: FaAward },
    { number: '24/7', label: 'Customer Support', icon: FaClock },
    { number: '98%', label: 'Satisfaction Rate', icon: FaHeart }
  ];

  const values = [
    {
      icon: FaShieldAlt,
      title: 'Safety First',
      description: 'We prioritize the safety and security of all our residents with 24/7 surveillance and secure access systems.'
    },
    {
      icon: FaUtensils,
      title: 'Quality Service',
      description: 'Our dedicated staff ensures clean rooms, quality food, and excellent service round the clock.'
    },
    {
      icon: FaWifi,
      title: 'Modern Amenities',
      description: 'We provide all modern conveniences including high-speed WiFi, parking, and laundry services.'
    },
    {
      icon: FaHeart,
      title: 'Community Feel',
      description: 'We foster a warm, welcoming environment where residents feel at home and build lasting friendships.'
    }
  ];

  const features = [
    '24/7 Security with CCTV surveillance',
    'High-speed WiFi throughout the property',
    'Clean and well-maintained rooms',
    'Nutritious and delicious meals',
    'Laundry service available',
    'Secure parking space',
    'Regular housekeeping',
    'Emergency medical assistance',
    'Common areas for relaxation',
    'Flexible payment options'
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
              About Comfort Stay & PG
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Your trusted partner in comfortable living
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Founded in 2019, Comfort Stay & PG has been providing exceptional 
                  accommodation services to students, working professionals, and travelers 
                  in the heart of the city. What started as a small family business has 
                  grown into a trusted name in the hospitality industry.
                </p>
                <p className="text-lg text-gray-600 mb-6">
                  Our mission is simple: to provide a safe, comfortable, and affordable 
                  living space where residents can focus on their studies or work without 
                  worrying about basic amenities. We believe that everyone deserves a 
                  place they can call home, even when they're away from their families.
                </p>
                <p className="text-lg text-gray-600">
                  Over the years, we have hosted hundreds of residents from different 
                  backgrounds, creating a diverse and inclusive community that supports 
                  each other's growth and success.
                </p>
              </div>
              <div data-aos="fade-left">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Comfort Stay & PG Building"
                  className="rounded-lg shadow-xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Our Achievements
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Numbers that speak for our commitment to excellence
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center bg-white rounded-lg p-8 shadow-lg"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="text-3xl text-primary-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Our Core Values
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="text-2xl text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  What We Offer
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  We provide comprehensive services and amenities to ensure your stay 
                  is comfortable, safe, and convenient. Here's what you can expect:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center space-x-3"
                      data-aos="fade-up"
                      data-aos-delay={index * 50}
                    >
                      <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div data-aos="fade-left">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Our Facilities"
                  className="rounded-lg shadow-xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Meet Our Team
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Dedicated professionals committed to your comfort
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div 
                className="text-center bg-white rounded-lg p-8 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">RS</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Rajesh Sharma</h3>
                <p className="text-primary-600 mb-4">Founder & Manager</p>
                <p className="text-gray-600 text-sm">
                  With 10+ years in hospitality, Rajesh ensures every resident feels at home.
                </p>
              </div>
              <div 
                className="text-center bg-white rounded-lg p-8 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">PS</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Priya Singh</h3>
                <p className="text-primary-600 mb-4">Operations Head</p>
                <p className="text-gray-600 text-sm">
                  Priya manages day-to-day operations and ensures smooth service delivery.
                </p>
              </div>
              <div 
                className="text-center bg-white rounded-lg p-8 shadow-lg"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">AK</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Amit Kumar</h3>
                <p className="text-primary-600 mb-4">Customer Relations</p>
                <p className="text-gray-600 text-sm">
                  Amit handles customer queries and ensures resident satisfaction.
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
            Ready to Join Our Community?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Experience the comfort and convenience that hundreds of residents already enjoy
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
              Book Your Stay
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

export default About;
