import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NavLink } from 'react-router';
import axios from 'axios';
import toast from 'react-hot-toast';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const AppliedTrainers = () => {
  const queryClient = useQueryClient();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedTrainerId, setSelectedTrainerId] = useState(null);
  const [rejectionFeedback, setRejectionFeedback] = useState('');

  const { data: applications, isLoading } = useQuery({
    queryKey: ['appliedTrainers'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/applied-trainers',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch applications'),
  });

  const rejectTrainer = useMutation({
    mutationFn: async ({ trainerId, reason }) => {
      const token = localStorage.getItem('jwtToken');
      await axios.put(
        `https://fitforge-sage.vercel.app/applied-trainers/${trainerId}/reject`,
        { rejectionReason: reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['appliedTrainers']);
      toast.success('Trainer application rejected');
      setModalIsOpen(false);
      setRejectionFeedback('');
    },
    onError: () => toast.error('Failed to reject trainer'),
  });

  if (isLoading)
    return <div className="text-center p-4">Loading applications...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Applied Trainers</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications?.map(app => (
              <tr key={app._id} className="border-b">
                <td className="p-3">{app.applicationDetails.fullName}</td>
                <td className="p-3">{app.applicationDetails.email}</td>
                <td className="p-3">{app.status}</td>
                <td className="p-3">
                  <NavLink
                    to={`/dashboard/admin/applied-trainer/${app._id}`}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
                  >
                    Details
                  </NavLink>
                  <button
                    onClick={() => {
                      setSelectedTrainerId(app._id);
                      setRejectionFeedback('');
                      setModalIsOpen(true);
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
              rejectTrainer.mutate({
                trainerId: selectedTrainerId,
                reason: rejectionFeedback,
              });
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

export default AppliedTrainers;
