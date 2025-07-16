import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddClass = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    description: '',
    category: '',
  });

  const addClass = useMutation({
    mutationFn: async data => {
      const token = localStorage.getItem('jwtToken');
      await axios.post('https://fitforge-sage.vercel.app/classes', data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['classes']);
      toast.success('Class added successfully');
      setFormData({ title: '', image: '', description: '', category: '' });
    },
    onError: () => toast.error('Failed to add class'),
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      toast.error('Title and description are required');
      return;
    }
    addClass.mutate(formData);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add New Class</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6"
      >
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Class Name</label>
          <input
            type="text"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Enter class name"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input
            type="text"
            value={formData.image}
            onChange={e => setFormData({ ...formData, image: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Enter image URL"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={e =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full p-2 border rounded"
            rows="4"
            placeholder="Enter class description"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Category</label>
          <input
            type="text"
            value={formData.category}
            onChange={e =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="Enter category"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Class
        </button>
      </form>
    </div>
  );
};

export default AddClass;
