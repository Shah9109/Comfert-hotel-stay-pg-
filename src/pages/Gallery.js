import React, { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaSearch } from 'react-icons/fa';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'rooms', name: 'Rooms' },
    { id: 'common', name: 'Common Areas' },
    { id: 'food', name: 'Food & Dining' },
    { id: 'facilities', name: 'Facilities' },
    { id: 'exterior', name: 'Exterior' }
  ];

  const galleryImages = [
    // Rooms
    {
      id: 1,
      src: '/images/hallway-1.jpg',
      alt: 'Comfort Stay Hallway',
      category: 'rooms',
      title: 'Single Room'
    },
    {
      id: 2,
      src: '/images/hallway-2.jpg',
      alt: 'Comfort Stay Interior',
      category: 'rooms',
      title: 'Double Room'
    },
    {
      id: 3,
      src: '/images/hallway-1.jpg',
      alt: 'PG Sharing Room',
      category: 'rooms',
      title: 'PG Sharing Room'
    },
    {
      id: 4,
      src: '/images/hallway-2.jpg',
      alt: 'Deluxe Room',
      category: 'rooms',
      title: 'Deluxe Room'
    },
    // Common Areas
    {
      id: 5,
      src: '/images/hallway-1.jpg',
      alt: 'Lobby Area',
      category: 'common',
      title: 'Lobby Area'
    },
    {
      id: 6,
      src: '/images/hallway-2.jpg',
      alt: 'TV Room',
      category: 'common',
      title: 'TV Room'
    },
    {
      id: 7,
      src: '/images/hallway-1.jpg',
      alt: 'Study Room',
      category: 'common',
      title: 'Study Room'
    },
    {
      id: 8,
      src: '/images/hallway-2.jpg',
      alt: 'Recreation Area',
      category: 'common',
      title: 'Recreation Area'
    },
    // Food & Dining
    {
      id: 9,
      src: '/images/hallway-1.jpg',
      alt: 'Dining Hall',
      category: 'food',
      title: 'Dining Hall'
    },
    {
      id: 10,
      src: '/images/hallway-2.jpg',
      alt: 'Fresh Food',
      category: 'food',
      title: 'Fresh Food'
    },
    {
      id: 11,
      src: '/images/hallway-1.jpg',
      alt: 'Kitchen Area',
      category: 'food',
      title: 'Kitchen Area'
    },
    // Facilities
    {
      id: 12,
      src: '/images/hallway-2.jpg',
      alt: 'Parking Area',
      category: 'facilities',
      title: 'Parking Area'
    },
    {
      id: 13,
      src: '/images/hallway-1.jpg',
      alt: 'Laundry Service',
      category: 'facilities',
      title: 'Laundry Service'
    },
    {
      id: 14,
      src: '/images/hallway-2.jpg',
      alt: 'Security Office',
      category: 'facilities',
      title: 'Security Office'
    },
    // Exterior
    {
      id: 15,
      src: '/images/shop-front-1.jpg',
      alt: 'Building Exterior',
      category: 'exterior',
      title: 'Building Exterior'
    },
    {
      id: 16,
      src: '/images/shop-front-2.jpg',
      alt: 'Garden Area',
      category: 'exterior',
      title: 'Garden Area'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    setSelectedImage(filteredImages[prevIndex]);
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
              Photo Gallery
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Take a virtual tour of our facilities
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((image, index) => (
                <div 
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                  onClick={() => openLightbox(image)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <FaSearch className="text-white text-3xl" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <h3 className="text-white font-semibold">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200 z-10"
            >
              <FaTimes className="text-3xl" />
            </button>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-10"
            >
              <FaChevronLeft className="text-3xl" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-10"
            >
              <FaChevronRight className="text-3xl" />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <h3 className="text-white text-xl font-semibold">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            data-aos="fade-up"
          >
            Ready to See More?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Schedule a visit to experience our facilities in person
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <a
              href="/contact"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
            >
              Schedule a Visit
            </a>
            <a
              href="/pricing"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
