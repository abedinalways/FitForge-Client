import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const BookedTrainer = () => {
  const queryClient = useQueryClient();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 0,
    feedback: '',
    trainerId: '',
  });

  const {
    data: bookings,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['bookedTrainer'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/member/booked-trainers',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: err => {
      console.error('Fetch booked trainers error:', err);
      toast.error('Failed to fetch booked trainers: ' + err.message);
    },
  });

  const submitReview = useMutation({
    mutationFn: async data => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        'https://fitforge-sage.vercel.app/reviews',
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log('Review submission response:', response.data); // Debug log
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['reviews']);
      toast.success('Review submitted successfully');
      setModalIsOpen(false);
      setReviewData({ rating: 0, feedback: '', trainerId: '' });
    },
    onError: err => {
      console.error('Review submission error:', err);
      toast.error('Failed to submit review: ' + err.message);
    },
  });

  if (isLoading)
    return <div className="text-center p-4">Loading booked trainers...</div>;
  if (error)
    return (
      <div className="text-center p-4 text-red-500">Error: {error.message}</div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Booked Trainers
      </h2>
      {bookings?.length === 0 ? (
        <p className="text-gray-600 text-center">No trainers booked yet.</p>
      ) : (
        <div className="grid gap-4">
          {bookings?.map(booking => (
            <div
              key={booking._id}
              className="bg-white shadow-md rounded-lg p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {booking.trainerName}
                  </h3>
                  <p className="text-gray-600">
                    Package: {booking.packageName}
                  </p>
                  <p className="text-gray-600">Slot: {booking.slot}</p>
                  <p className="text-gray-600">
                    Booked on: {new Date(booking.paymentDate).toLocaleString()}
                  </p>
                  {booking.availableDays && (
                    <p className="text-gray-600">
                      Days: {booking.availableDays.join(', ')}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  setReviewData({
                    ...reviewData,
                    trainerId: booking.trainerId,
                  });
                  setModalIsOpen(true);
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Submit Review
              </button>
            </div>
          ))}
        </div>
      )}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="bg-white p-6 rounded-lg max-w-md mx-auto mt-20 shadow-lg"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-xl font-semibold mb-4">Submit Review</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Rating</label>
          <select
            value={reviewData.rating}
            onChange={e =>
              setReviewData({ ...reviewData, rating: parseInt(e.target.value) })
            }
            className="w-full p-2 border rounded"
          >
            <option value="0">Select rating</option>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>
                {num} Star{num > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Feedback</label>
          <textarea
            value={reviewData.feedback}
            onChange={e =>
              setReviewData({ ...reviewData, feedback: e.target.value })
            }
            className="w-full p-2 border rounded"
            rows="4"
            placeholder="Enter your feedback"
          />
        </div>
        <div className="flex justify-end">
          <button
            onClick={() => setModalIsOpen(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded mr-2 hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (!reviewData.rating || !reviewData.feedback) {
                toast.error('Rating and feedback are required');
                return;
              }
              submitReview.mutate(reviewData);
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Submit
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default BookedTrainer;
