import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router';
import { Card, CardBody, Typography, Button } from '@material-tailwind/react';
import {
  UserIcon,
  ClockIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

const ActivityLog = () => {
  const {
    data: activities,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['activityLog'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      if (!token) throw new Error('No token found');
      const response = await axios.get(
        'https://fitforge-sage.vercel.app/activity-log',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log('Activity log response:', response.data); // Debug log
      return response.data;
    },
    onError: err => {
      console.error('Fetch activity log error:', err);
      toast.error('Failed to fetch activity log: ' + err.message);
    },
  });

  const getStatusBadge = status => {
    switch (status) {
      case 'pending':
        return (
          <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-[Mulish]">
            <ExclamationCircleIcon className="w-4 h-4" />
            <span>Pending</span>
          </div>
        );
      case 'approved':
        return (
          <div className="flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-[Mulish]">
            <CheckCircleIcon className="w-4 h-4" />
            <span>Approved</span>
          </div>
        );
      case 'rejected':
        return (
          <div className="flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full font-[Mulish]">
            <XCircleIcon className="w-4 h-4" />
            <span>Rejected</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full font-[Mulish]">
            <span>Unknown</span>
          </div>
        );
    }
  };

  const getStatusIcon = status => {
    switch (status) {
      case 'pending':
        return <ExclamationCircleIcon className="w-6 h-6 text-yellow-500" />;
      case 'approved':
        return <CheckCircleIcon className="w-6 h-6 text-green-500" />;
      case 'rejected':
        return <XCircleIcon className="w-6 h-6 text-red-500" />;
      default:
        return <UserIcon className="w-6 h-6 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <Card className="min-h-screen bg-white shadow-lg rounded-lg">
        <CardBody className="flex items-center justify-center p-6">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <Typography className="text-lg text-gray-600 font-[Raleway]">
              Loading activity log...
            </Typography>
          </div>
        </CardBody>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="min-h-screen bg-white shadow-lg rounded-lg">
        <CardBody className="text-center p-6">
          <XCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <Typography variant="h5" className="font-[Mulish] text-gray-800 mb-2">
            Error Loading Activity Log
          </Typography>
          <Typography className="text-red-600 font-[Raleway]">
            {error.message}
          </Typography>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card className="min-h-screen bg-white shadow-lg rounded-lg">
      <CardBody className="p-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 rounded-t-lg">
          <div className="flex justify-between items-center">
            <div>
              <Typography variant="h4" className="font-[Mulish] text-white">
                Activity Log
              </Typography>
              <Typography className="text-blue-100 font-[Raleway] mt-1">
                Track your trainer applications and their status
              </Typography>
            </div>
            <Link to="/dashboard/member/apply-trainer">
              <Button
                color="white"
                className="flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl"
              >
                <PlusIcon className="w-5 h-5" />
                Apply as Trainer
              </Button>
            </Link>
          </div>
        </div>

        <div className="p-6">
          {!activities || activities.length === 0 ? (
            <div className="text-center p-12">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserIcon className="w-12 h-12 text-blue-600" />
              </div>
              <Typography
                variant="h5"
                className="font-[Mulish] text-gray-800 mb-4"
              >
                No Applications Yet
              </Typography>
              <Typography className="text-gray-600 font-[Raleway] mb-8">
                You haven't applied to become a trainer yet. Start your journey
                by submitting an application!
              </Typography>
              <Link to="/dashboard/member/apply-trainer">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                  <PlusIcon className="w-5 h-5 mr-2" />
                  Apply Now
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {activities.map((activity, index) => (
                <Card
                  key={activity._id}
                  className="bg-gray-50 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardBody className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          {getStatusIcon(activity.applicationDetails.status)}
                        </div>
                        <div>
                          <Typography
                            variant="h6"
                            className="font-[Mulish] text-gray-800"
                          >
                            Trainer Application #{index + 1}
                          </Typography>
                          <Typography className="text-gray-600 font-[Raleway]">
                            Specialization:{' '}
                            {activity.applicationDetails.specialization ||
                              'N/A'}
                          </Typography>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(activity.applicationDetails.status)}
                        <Typography className="text-gray-500 text-sm font-[Raleway] mt-2">
                          Applied:{' '}
                          {new Date(
                            activity.applicationDetails.appliedAt
                          ).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </Typography>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                      <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                        <UserIcon className="w-8 h-8 text-blue-600" />
                        <div>
                          <Typography className="text-sm text-gray-600 font-[Raleway]">
                            Experience
                          </Typography>
                          <Typography className="font-semibold text-gray-800 font-[Raleway]">
                            {activity.applicationDetails.experience} years
                          </Typography>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                        <CurrencyDollarIcon className="w-8 h-8 text-green-600" />
                        <div>
                          <Typography className="text-sm text-gray-600 font-[Raleway]">
                            Expected Salary
                          </Typography>
                          <Typography className="font-semibold text-gray-800 font-[Raleway]">
                            ${activity.applicationDetails.salaryExpectation}
                            /month
                          </Typography>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                        <ClockIcon className="w-8 h-8 text-purple-600" />
                        <div>
                          <Typography className="text-sm text-gray-600 font-[Raleway]">
                            Available Times
                          </Typography>
                          <Typography className="font-semibold text-gray-800 font-[Raleway]">
                            {activity.applicationDetails.availableTimes ||
                              'N/A'}
                          </Typography>
                        </div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <Typography className="font-semibold text-gray-800 font-[Raleway] mb-3 flex items-center gap-2">
                          <CalendarIcon className="w-5 h-5 text-blue-600" />
                          Available Days
                        </Typography>
                        <div className="flex flex-wrap gap-2">
                          {activity.applicationDetails.availableDays?.map(
                            day => (
                              <span
                                key={day}
                                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-[Raleway]"
                              >
                                {day}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <Typography className="font-semibold text-gray-800 font-[Raleway] mb-3">
                          Certifications
                        </Typography>
                        <Typography className="text-gray-600 font-[Raleway]">
                          {activity.applicationDetails.certifications || 'N/A'}
                        </Typography>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                      <Typography className="font-semibold text-gray-800 font-[Raleway] mb-3">
                        Professional Bio
                      </Typography>
                      <Typography className="text-gray-600 font-[Raleway]">
                        {activity.applicationDetails.bio || 'N/A'}
                      </Typography>
                    </div>
                    {activity.applicationDetails.status === 'rejected' &&
                      activity.applicationDetails.rejectionReason && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <XCircleIcon className="w-5 h-5 text-red-600" />
                            <Typography className="font-semibold text-red-800 font-[Raleway]">
                              Rejection Reason
                            </Typography>
                          </div>
                          <Typography className="text-red-700 font-[Raleway]">
                            {activity.applicationDetails.rejectionReason}
                          </Typography>
                        </div>
                      )}
                  </CardBody>
                </Card>
              ))}
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default ActivityLog;
