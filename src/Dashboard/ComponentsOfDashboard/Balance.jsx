import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const Balance = () => {
  const { data: balanceData, isLoading } = useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/balance',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onError: () => toast.error('Failed to fetch balance data'),
  });

  if (isLoading)
    return <div className="text-center p-4">Loading balance...</div>;

  // Compute chart data values
  const subscribersCount = balanceData?.subscribersCount || 0;
  const paidMembersCount = balanceData?.paidMembersCount || 0;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Financial Overview</h2>
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <p className="text-lg font-semibold">
          Total Balance: ${balanceData?.totalBalance || 0}
        </p>
      </div>
      <h3 className="text-xl font-semibold mb-4">Last 6 Transactions</h3>
      <div className="bg-white shadow-md rounded-lg overflow-hidden mb-6">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            {balanceData?.transactions?.map(transaction => (
              <tr key={transaction._id} className="border-b">
                <td className="p-3">
                  {new Date(transaction.createdAt).toLocaleDateString()}
                </td>
                <td className="p-3">${transaction.amount}</td>
                <td className="p-3">
                  {transaction.description || 'Booking Payment'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="text-xl font-semibold mb-4">
        Subscribers vs Paid Members
      </h3>
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {subscribersCount}
            </div>
            <div className="text-gray-600">Newsletter Subscribers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {paidMembersCount}
            </div>
            <div className="text-gray-600">Paid Members</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Balance;
