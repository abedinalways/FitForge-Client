import React, { useState, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../../Context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    profilePicture: user?.profilePicture || '',
  });

  const { isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get('https://fitforge-sage.vercel.app/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    },
    onSuccess: data => {
      setFormData({
        name: data.name,
        profilePicture: data.profilePicture || '',
      });
    },
    onError: () => toast.error('Failed to fetch profile'),
  });

  const updateProfile = useMutation({
    mutationFn: async data => {
      const token = localStorage.getItem('jwtToken');
      await axios.put('https://fitforge-sage.vercel.app/profile', data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user']);
      toast.success('Profile updated successfully');
    },
    onError: () => toast.error('Failed to update profile'),
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.name) {
      toast.error('Name is required');
      return;
    }
    updateProfile.mutate(formData);
  };

  if (isLoading)
    return <div className="text-center p-4">Loading profile...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Profile</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6"
      >
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Profile Picture URL
          </label>
          <input
            type="text"
            value={formData.profilePicture}
            onChange={e =>
              setFormData({ ...formData, profilePicture: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="Enter image URL"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Email (Read-only)
          </label>
          <input
            type="text"
            value={user?.email || ''}
            readOnly
            className="w-full p-2 border rounded bg-gray-100"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Last Login</label>
          <input
            type="text"
            value={
              user?.lastLogin
                ? new Date(user.lastLogin).toLocaleString()
                : 'N/A'
            }
            readOnly
            className="w-full p-2 border rounded bg-gray-100"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
