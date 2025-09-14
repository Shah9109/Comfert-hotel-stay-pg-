import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaWifi, 
  FaShieldAlt, 
  FaCar, 
  FaUtensils, 
  FaBed, 
  FaStar,
  FaArrowRight,
  FaPlay,
  FaQuoteLeft
} from 'react-icons/fa';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero slideshow images
  const heroImages = [
    {
      src: '/images/comfort-stay-logo.jpg',
      alt: 'Comfort Stay & PG Logo'
    },
    {
      src: '/images/hallway-1.jpg',
      alt: 'Comfort Stay Hallway'
    },
    {
      src: '/images/hallway-2.jpg',
      alt: 'Comfort Stay Interior'
    }
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  // Facilities data
  const facilities = [
    {
      icon: FaWifi,
      title: 'Free WiFi',
      description: 'High-speed internet throughout the property'
    },
    {
      icon: FaShieldAlt,
      title: '24/7 Security',
      description: 'Round-the-clock security and surveillance'
    },
    {
      icon: FaCar,
      title: 'Parking',
      description: 'Secure parking space for residents'
    },
    {
      icon: FaUtensils,
      title: 'Mess Service',
      description: 'Delicious home-cooked meals available'
    },
    {
      icon: FaBed,
      title: 'Clean Rooms',
      description: 'Well-maintained and hygienic accommodation'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Excellent service and comfortable stay. The staff is very helpful and the facilities are top-notch.',
      location: 'Delhi'
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Best PG in the area! Clean rooms, good food, and great security. Highly recommended.',
      location: 'Mumbai'
    },
    {
      name: 'Amit Singh',
      rating: 5,
      text: 'Great value for money. The location is perfect and all amenities are well maintained.',
      location: 'Bangalore'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in"
            data-aos="fade-up"
          >
            Welcome to{' '}
            <span className="gradient-text">Comfort Stay & PG</span>
          </h1>
          <p 
            className="text-xl md:text-2xl mb-8 text-gray-200"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Your home away from home with premium facilities and exceptional service
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Link
              to="/contact"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              Book Now
              <FaArrowRight className="ml-2" />
            </Link>
            <Link
              to="/gallery"
              className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              <FaPlay className="mr-2" />
              View Gallery
            </Link>
          </div>
        </div>

        {/* Slideshow Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 
              className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
              data-aos="fade-up"
            >
              Why Choose Comfort Stay & PG?
            </h2>
            <p 
              className="text-lg text-gray-600 mb-12"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              We provide exceptional accommodation services with modern amenities, 
              ensuring a comfortable and secure living experience for all our residents.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaShieldAlt className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Safe & Secure</h3>
                <p className="text-gray-600">24/7 security with CCTV surveillance and secure access</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUtensils className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Food</h3>
                <p className="text-gray-600">Nutritious and delicious meals prepared with care</p>
              </div>
              <div 
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaWifi className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Modern Amenities</h3>
                <p className="text-gray-600">High-speed WiFi and all modern conveniences</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
              data-aos="fade-up"
            >
              Our Facilities
            </h2>
            <p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              We provide all the essential amenities to make your stay comfortable and convenient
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
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <facility.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{facility.title}</h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/facilities"
              className="btn-primary inline-flex items-center"
            >
              View All Facilities
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
              data-aos="fade-up"
            >
              What Our Residents Say
            </h2>
            <p 
              className="text-lg text-gray-600"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Don't just take our word for it - hear from our satisfied residents
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="flex items-center mb-4">
                  <FaQuoteLeft className="text-primary-600 text-2xl mr-3" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/reviews"
              className="btn-primary inline-flex items-center"
            >
              Read More Reviews
              <FaArrowRight className="ml-2" />
            </Link>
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
            Ready to Experience Comfort?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Book your stay today and enjoy premium accommodation with exceptional service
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

export default Home;
