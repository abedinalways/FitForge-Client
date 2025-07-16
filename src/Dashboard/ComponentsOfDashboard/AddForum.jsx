import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddForum = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });

  const addForum = useMutation({
    mutationFn: async data => {
      const token = localStorage.getItem('jwtToken');
      await axios.post('https://fitforge-sage.vercel.app/posts', data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['posts']);
      toast.success('Forum post added successfully');
      setFormData({ title: '', content: '' });
    },
    onError: () => toast.error('Failed to add forum post'),
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      toast.error('Title and content are required');
      return;
    }
    addForum.mutate(formData);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add New Forum Post</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6"
      >
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Enter post title"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea
            value={formData.content}
            onChange={e =>
              setFormData({ ...formData, content: e.target.value })
            }
            className="w-full p-2 border rounded"
            rows="6"
            placeholder="Enter post content"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Post
        </button>
      </form>
    </div>
  );
};

export default AddForum;
