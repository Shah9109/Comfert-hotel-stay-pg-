import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './config';

// Contact form submissions
export const submitContactForm = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      ...formData,
      timestamp: new Date(),
      status: 'new'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error: error.message };
  }
};

// Get all contact submissions
export const getContactSubmissions = async () => {
  try {
    const q = query(collection(db, 'contactSubmissions'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    const submissions = [];
    querySnapshot.forEach((doc) => {
      submissions.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: submissions };
  } catch (error) {
    console.error('Error getting contact submissions:', error);
    return { success: false, error: error.message };
  }
};

// Update contact submission status
export const updateContactStatus = async (id, status) => {
  try {
    const docRef = doc(db, 'contactSubmissions', id);
    await updateDoc(docRef, { status });
    return { success: true };
  } catch (error) {
    console.error('Error updating contact status:', error);
    return { success: false, error: error.message };
  }
};

// Delete contact submission
export const deleteContactSubmission = async (id) => {
  try {
    await deleteDoc(doc(db, 'contactSubmissions', id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting contact submission:', error);
    return { success: false, error: error.message };
  }
};

// Reviews
export const submitReview = async (reviewData) => {
  try {
    const docRef = await addDoc(collection(db, 'reviews'), {
      ...reviewData,
      timestamp: new Date(),
      approved: false
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting review:', error);
    return { success: false, error: error.message };
  }
};

// Get approved reviews
export const getApprovedReviews = async () => {
  try {
    const q = query(
      collection(db, 'reviews'), 
      orderBy('timestamp', 'desc'),
      limit(20)
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.approved) {
        reviews.push({ id: doc.id, ...data });
      }
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Error getting reviews:', error);
    return { success: false, error: error.message };
  }
};

// Get all reviews for admin
export const getAllReviews = async () => {
  try {
    const q = query(collection(db, 'reviews'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Error getting all reviews:', error);
    return { success: false, error: error.message };
  }
};

// Approve/Disapprove review
export const updateReviewStatus = async (id, approved) => {
  try {
    const docRef = doc(db, 'reviews', id);
    await updateDoc(docRef, { approved });
    return { success: true };
  } catch (error) {
    console.error('Error updating review status:', error);
    return { success: false, error: error.message };
  }
};

// Delete review
export const deleteReview = async (id) => {
  try {
    await deleteDoc(doc(db, 'reviews', id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting review:', error);
    return { success: false, error: error.message };
  }
};

// Delete booking request
export const deleteBookingRequest = async (id) => {
  try {
    await deleteDoc(doc(db, 'bookingRequests', id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting booking request:', error);
    return { success: false, error: error.message };
  }
};

// Booking requests
export const submitBookingRequest = async (bookingData) => {
  try {
    const docRef = await addDoc(collection(db, 'bookingRequests'), {
      ...bookingData,
      timestamp: new Date(),
      status: 'pending'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting booking request:', error);
    return { success: false, error: error.message };
  }
};

// Get all booking requests
export const getBookingRequests = async () => {
  try {
    const q = query(collection(db, 'bookingRequests'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    const bookings = [];
    querySnapshot.forEach((doc) => {
      bookings.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: bookings };
  } catch (error) {
    console.error('Error getting booking requests:', error);
    return { success: false, error: error.message };
  }
};
