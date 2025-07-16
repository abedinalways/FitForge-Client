import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const ManageSlots = () => {
  const queryClient = useQueryClient();
  const { data: slots, isLoading } = useQuery({
    queryKey: ['slots'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/slots',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch slots'),
  });

  const deleteSlot = useMutation({
    mutationFn: async slotId => {
      const token = localStorage.getItem('jwtToken');
      await axios.delete(`https://fitforge-sage.vercel.app/slots/${slotId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['slots']);
      toast.success('Slot deleted successfully');
    },
    onError: () => toast.error('Failed to delete slot'),
  });

  if (isLoading) return <div className="text-center p-4">Loading slots...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Manage Slots</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Slot Name</th>
              <th className="p-3 text-left">Time</th>
              <th className="p-3 text-left">Class</th>
              <th className="p-3 text-left">Booked By</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {slots?.map(slot => (
              <tr key={slot._id} className="border-b">
                <td className="p-3">{slot.slotName}</td>
                <td className="p-3">{slot.slotTime}</td>
                <td className="p-3">{slot.className}</td>
                <td className="p-3">
                  {slot.bookedBy ? 'Booked' : 'Available'}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          'Are you sure you want to delete this slot?'
                        )
                      ) {
                        deleteSlot.mutate(slot._id);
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

export default ManageSlots;
