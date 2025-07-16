import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const NewsletterSubscribers = () => {
  const { data: subscribers, isLoading } = useQuery({
    queryKey: ['newsletterSubscribers'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/newsletter-subscriber',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch subscribers'),
  });

  if (isLoading)
    return <div className="text-center p-4">Loading subscribers...</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Newsletter Subscribers</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Subscribed Date</th>
            </tr>
          </thead>
          <tbody>
            {subscribers?.map(subscriber => (
              <tr key={subscriber._id} className="border-b">
                <td className="p-3">{subscriber.name}</td>
                <td className="p-3">{subscriber.email}</td>
                <td className="p-3">
                  {new Date(subscriber.subscribedDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NewsletterSubscribers;
