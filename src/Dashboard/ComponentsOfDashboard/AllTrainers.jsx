import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const AllTrainers = () => {
  const queryClient = useQueryClient();
  const { data: trainers, isLoading } = useQuery({
    queryKey: ['trainers'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/trainers',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch trainers'),
  });

  const deleteTrainer = useMutation({
    mutationFn: async trainerId => {
      const token = localStorage.getItem('jwtToken');
      await axios.put(
        `https://fitforge-sage.vercel.app/trainers/${trainerId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['trainers']);
      toast.success('Trainer role changed to member');
    },
    onError: () => toast.error('Failed to delete trainer'),
  });

  if (isLoading)
    return <div className="text-center p-4">Loading trainers...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">All Trainers</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {trainers?.map(trainer => (
              <tr key={trainer._id} className="border-b">
                <td className="p-3">{trainer.name}</td>
                <td className="p-3">{trainer.email}</td>
                <td className="p-3">
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          'Are you sure you want to remove this trainer?'
                        )
                      ) {
                        deleteTrainer.mutate(trainer._id);
                      }
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTrainers;
