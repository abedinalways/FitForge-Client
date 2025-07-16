import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const AppliedTrainerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [rejectionFeedback, setRejectionFeedback] = useState('');

  const { data: application, isLoading } = useQuery({
    queryKey: ['appliedTrainer', id],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        `https://fitforge-sage.vercel.app/applied-trainers/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch application details'),
  });

  const confirmTrainer = useMutation({
    mutationFn: async () => {
      const token = localStorage.getItem('jwtToken');
      await axios.put(
        `https://fitforge-sage.vercel.app/applied-trainers/${id}/confirm`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['appliedTrainers']);
      toast.success('Trainer application confirmed');
      navigate('/dashboard/admin/applied-trainers');
    },
    onError: () => toast.error('Failed to confirm trainer'),
  });

  const rejectTrainer = useMutation({
    mutationFn: async reason => {
      const token = localStorage.getItem('jwtToken');
      await axios.put(
        `https://fitforge-sage.vercel.app/applied-trainers/${id}/reject`,
        { rejectionReason: reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['appliedTrainers']);
      toast.success('Trainer application rejected');
      setModalIsOpen(false);
      navigate('/dashboard/admin/applied-trainers');
    },
    onError: () => toast.error('Failed to reject trainer'),
  });

  if (isLoading)
    return <div className="text-center p-4">Loading application...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Trainer Application Details
      </h2>
      <div className="bg-white shadow-md rounded-lg p-6">
        <p>
          <strong>Name:</strong> {application?.applicationDetails.fullName}
        </p>
        <p>
          <strong>Email:</strong> {application?.applicationDetails.email}
        </p>
        <p>
          <strong>Age:</strong> {application?.applicationDetails.age}
        </p>
        <p>
          <strong>Skills:</strong>{' '}
          {application?.applicationDetails.skills?.join(', ')}
        </p>
        <p>
          <strong>Available Days:</strong>{' '}
          {application?.applicationDetails.availableDays?.join(', ')}
        </p>
        <p>
          <strong>Available Time:</strong>{' '}
          {application?.applicationDetails.availableTime}
        </p>
        <p>
          <strong>Status:</strong> {application?.status}
        </p>
        {application?.status === 'rejected' && (
          <p>
            <strong>Rejection Reason:</strong> {application?.rejectionReason}
          </p>
        )}
        <div className="mt-4">
          <button
            onClick={() => confirmTrainer.mutate()}
            className="bg-green-500 text-white px-4 py-2 rounded mr-2 hover:bg-green-600"
          >
            Confirm
          </button>
          <button
            onClick={() => setModalIsOpen(true)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Reject
          </button>
        </div>
      </div>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="bg-white p-6 rounded-lg max-w-md mx-auto mt-20 shadow-lg"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-xl font-semibold mb-4">
          Reject Trainer Application
        </h2>
        <textarea
          className="w-full p-2 border rounded mb-4"
          rows="4"
          value={rejectionFeedback}
          onChange={e => setRejectionFeedback(e.target.value)}
          placeholder="Enter rejection reason"
        />
        <div className="flex justify-end">
          <button
            onClick={() => setModalIsOpen(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded mr-2 hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (!rejectionFeedback) {
                toast.error('Rejection reason is required');
                return;
              }
              rejectTrainer.mutate(rejectionFeedback);
            }}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Submit
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default AppliedTrainerDetails;
