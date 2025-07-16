import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Select from 'react-select';
import toast from 'react-hot-toast';

const AddSlot = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    slotName: '',
    slotTime: '',
    className: '',
    availableDays: [],
  });

  const { data: application } = useQuery({
    queryKey: ['trainerApplication'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/applied-trainers',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return (
        response.data.find(app => app.status === 'confirmed')
          ?.applicationDetails || {}
      );
    },
    onError: () => toast.error('Failed to fetch trainer application'),
  });

  const { data: classes } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/allClassesComplete'
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch classes'),
  });

  const addSlot = useMutation({
    mutationFn: async data => {
      const token = localStorage.getItem('jwtToken');
      await axios.post('https://fitforge-sage.vercel.app/slots', data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['slots']);
      toast.success('Slot added successfully');
      setFormData({
        slotName: '',
        slotTime: '',
        className: '',
        availableDays: [],
      });
    },
    onError: () => toast.error('Failed to add slot'),
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (
      !formData.slotName ||
      !formData.slotTime ||
      !formData.className ||
      !formData.availableDays.length
    ) {
      toast.error('All fields are required');
      return;
    }
    addSlot.mutate(formData);
  };

  const daysOptions = [
    { value: 'Sunday', label: 'Sunday' },
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add New Slot</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6"
      >
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Full Name (Read-only)
          </label>
          <input
            type="text"
            value={application?.fullName || ''}
            readOnly
            className="w-full p-2 border rounded bg-gray-100"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Email (Read-only)
          </label>
          <input
            type="text"
            value={application?.email || ''}
            readOnly
            className="w-full p-2 border rounded bg-gray-100"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Slot Name</label>
          <input
            type="text"
            value={formData.slotName}
            onChange={e =>
              setFormData({ ...formData, slotName: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="e.g., Morning Slot"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Slot Time</label>
          <input
            type="text"
            value={formData.slotTime}
            onChange={e =>
              setFormData({ ...formData, slotTime: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="e.g., 1 hour"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Class</label>
          <select
            value={formData.className}
            onChange={e =>
              setFormData({ ...formData, className: e.target.value })
            }
            className="w-full p-2 border rounded"
          >
            <option value="">Select a class</option>
            {classes?.map(cls => (
              <option key={cls._id} value={cls.title}>
                {cls.title}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Available Days
          </label>
          <Select
            isMulti
            options={daysOptions}
            value={daysOptions.filter(option =>
              formData.availableDays.includes(option.value)
            )}
            onChange={selected =>
              setFormData({
                ...formData,
                availableDays: selected.map(s => s.value),
              })
            }
            className="basic-multi-select"
            classNamePrefix="select"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Slot
        </button>
      </form>
    </div>
  );
};

export default AddSlot;
