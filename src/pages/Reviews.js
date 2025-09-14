import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaUser } from 'react-icons/fa';
import { submitReview } from '../firebase/firestore';
import { allDummyReviews } from '../data/dummyReviews';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: '',
    location: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      // Use dummy reviews for now (since Firebase is not set up)
      setReviews(allDummyReviews);
      
      // Uncomment below when Firebase is set up
      // const result = await getApprovedReviews();
      // if (result.success) {
      //   setReviews(result.data);
      // }
    } catch (error) {
      console.error('Error loading reviews:', error);
      // Fallback to dummy reviews
      setReviews(allDummyReviews);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await submitReview(newReview);
      if (result.success) {
        setSubmitted(true);
        setNewReview({
          name: '',
          email: '',
          rating: 5,
          comment: '',
          location: ''
        });
        // Reload reviews to show the new one (if auto-approved)
        setTimeout(() => {
          loadReviews();
        }, 1000);
      } else {
        alert('Error submitting review. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Error submitting review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (rating) => {
    setNewReview(prev => ({
      ...prev,
      rating: rating
    }));
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={interactive ? () => onRatingChange(star) : undefined}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
            } transition-transform duration-200`}
          >
            <FaStar
              className={`text-lg ${
                star <= rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading reviews...</p>
        </div>
      </div>
    );
  }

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
              Customer Reviews
            </h1>
            <p 
              className="text-xl md:text-2xl text-primary-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              What our residents say about their experience
            </p>
          </div>
        </div>
      </section>

      {/* Rating Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Overall Rating
                </h2>
                <div className="flex items-center mb-6">
                  <div className="text-6xl font-bold text-primary-600 mr-4">
                    {averageRating}
                  </div>
                  <div>
                    <div className="flex items-center mb-2">
                      {renderStars(Math.round(averageRating))}
                    </div>
                    <p className="text-gray-600">
                      Based on {reviews.length} reviews
                    </p>
                  </div>
                </div>
                <p className="text-lg text-gray-600">
                  Our residents consistently rate us highly for our excellent service, 
                  comfortable accommodation, and friendly staff.
                </p>
              </div>
              <div data-aos="fade-left">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Rating Distribution</h3>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center">
                      <span className="w-8 text-sm font-medium text-gray-600">{rating}</span>
                      <FaStar className="text-yellow-400 mx-2" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mx-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{
                            width: `${reviews.length > 0 ? (ratingDistribution[rating] / reviews.length) * 100 : 0}%`
                          }}
                        ></div>
                      </div>
                      <span className="w-8 text-sm text-gray-600">
                        {ratingDistribution[rating]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Recent Reviews
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Read what our current and past residents have to say
              </p>
            </div>
            
            {reviews.length === 0 ? (
              <div className="text-center py-12">
                <FaQuoteLeft className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No reviews yet</h3>
                <p className="text-gray-500">Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reviews.map((review, index) => (
                  <div 
                    key={review.id}
                    className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                        <FaUser className="text-primary-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{review.name}</h4>
                        <p className="text-sm text-gray-500">{review.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center mb-3">
                      {renderStars(review.rating)}
                      <span className="ml-2 text-sm text-gray-500">
                        {new Date(review.timestamp?.toDate?.() || review.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-600 italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Review Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                data-aos="fade-up"
              >
                Share Your Experience
              </h2>
              <p 
                className="text-lg text-gray-600"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Help others by sharing your experience with Comfort Stay & PG
              </p>
            </div>

            {submitted ? (
              <div 
                className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-center"
                data-aos="fade-up"
              >
                <h3 className="font-semibold mb-2">Thank you for your review!</h3>
                <p>Your review has been submitted and will be published after approval.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-green-600 hover:text-green-800 underline"
                >
                  Submit another review
                </button>
              </div>
            ) : (
              <div 
                className="bg-white rounded-lg shadow-lg p-8"
                data-aos="fade-up"
              >
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={newReview.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={newReview.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={newReview.location}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="City, State"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rating *
                      </label>
                      <div className="flex items-center">
                        {renderStars(newReview.rating, true, handleRatingChange)}
                        <span className="ml-2 text-sm text-gray-600">
                          {newReview.rating} out of 5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Review *
                    </label>
                    <textarea
                      name="comment"
                      value={newReview.comment}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Share your experience with us..."
                    />
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </div>
                </form>
              </div>
            )}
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
            Ready to Experience It Yourself?
          </h2>
          <p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Join our community of satisfied residents and experience the comfort we provide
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
              Book Your Stay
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

export default Reviews;
