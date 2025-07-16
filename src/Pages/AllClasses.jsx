import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

// Mapping of class titles to expertise keywords
const classToExpertiseMap = {
  'Zumba Fusion': ['Zumba', 'Dance Cardio'],
  'CrossFit Ignite': ['Athletic Conditioning', 'Strength Training'],
  'Barre Sculpt': ['Mobility', 'Posture Correction'],
  'Meditation Flow': ['Mindfulness', 'Yoga'],
  AquaFit: ['Cardio Fitness'],
  'Power Yoga': ['Yoga', 'Mobility'],
  'HIIT Blast': ['HIIT', 'Metabolic Training'],
  'Strength Lab': ['Strength Training', 'Hypertrophy'],
  'Spin & Sweat': ['Cardio Fitness'],
  'Pilates Core': ['Posture Correction', 'Mobility'],
  'Kickboxing Burn': ['Cardio Fitness', 'Endurance Training'],
  'Bootcamp X': ['Bootcamp', 'Endurance Training'],
  'DanceFit Groove': ['Dance Cardio', 'Group Fitness'],
};

const AllClasses = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const classesPerPage = 6;
  const navigate = useNavigate();

  // Fetch classes
  const {
    data: classesData,
    isLoading: classesLoading,
    error: classesError,
  } = useQuery({
    queryKey: ['classes', currentPage],
    queryFn: async () => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/allClasses?page=${currentPage}&limit=${classesPerPage}`
      );
      if (!response.ok) throw new Error('Failed to fetch classes');
      return response.json();
    },
  });

  // Fetch all trainers
  const { data: allTrainers = [], isLoading: trainersLoading } = useQuery({
    queryKey: ['trainers'],
    queryFn: async () => {
      const response = await fetch(
        'https://fitforge-sage.vercel.app/allTrainer'
      );
      if (!response.ok) throw new Error('Failed to fetch trainers');
      return response.json();
    },
  });

  // Function to filter trainers for a specific class
  const getTrainersForClass = classTitle => {
    if (!allTrainers.length) return [];

    // Get the expertise keywords for the class
    const expertiseKeywords = classToExpertiseMap[classTitle] || [];

    return allTrainers
      .filter(trainer =>
        (trainer.expertise || []).some(skill =>
          expertiseKeywords.some(
            keyword => skill.toLowerCase() === keyword.toLowerCase()
          )
        )
      )
      .slice(0, 5);
  };

  // Handle page change
  const handlePageChange = pageNumber => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle trainer click
  const handleTrainerClick = trainerId => {
    navigate(`/allTrainer/${trainerId}`);
  };

  // Loading state
  if (classesLoading || trainersLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading classes...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (classesError) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {classesError.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { classes = [], pagination = { totalPages: 1, totalClasses: 0 } } =
    classesData || {};

  return (
    <>
      <Helmet>
        <title>All Classes Here You See😎</title>
      </Helmet>
      <div className="min-h-screen bg-black">
        {/* Header */}
        <div className=" text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-2 text-center">All Classes</h1>
            <p className="text-lg text-center">
              Explore our fitness classes to achieve your goals.
            </p>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          {classes.length === 0 ? (
            <p className="text-center text-gray-300">No classes found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classes.map(classItem => {
                const trainers = getTrainersForClass(classItem.title);

                return (
                  <div
                    key={classItem._id}
                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  >
                    {/* Class Image */}
                    <div className="h-48 relative">
                      <img
                        src={classItem.image}
                        alt={classItem.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute top-4 right-4 bg-white/80 px-2 py-1 rounded">
                        <span className="flex items-center text-sm text-gray-700">
                          <Users className="w-4 h-4 mr-1" />
                          {classItem.bookings}
                        </span>
                      </div>
                    </div>

                    {/* Class Info */}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {classItem.title}
                      </h3>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                        {classItem.description}
                      </p>

                      {/* Trainers Section */}
                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-gray-700">
                          Trainers ({trainers.length})
                        </h4>
                        {trainers.length > 0 ? (
                          <div className="flex gap-2 mt-2">
                            {trainers.map(trainer => (
                              <div
                                key={trainer._id}
                                onClick={() => handleTrainerClick(trainer._id)}
                                className="group cursor-pointer relative"
                              >
                                <img
                                  src={trainer.photo}
                                  alt={trainer.name}
                                  className="w-10 h-10 rounded-full border-2 border-gray-200 group-hover:border-purple-500"
                                />
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                  {trainer.name}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-sm">
                            No trainers found
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded border disabled:bg-gray-200 disabled:text-gray-400"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {Array.from({ length: pagination.totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handlePageChange(i + 1)}
                  className={`px-4 py-2 rounded border ${
                    currentPage === i + 1
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-purple-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pagination.totalPages}
                className="p-2 rounded border disabled:bg-gray-200 disabled:text-gray-400"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Page Info */}
          <p className="text-center text-gray-300 mt-4">
            Showing {(currentPage - 1) * classesPerPage + 1} to{' '}
            {Math.min(currentPage * classesPerPage, pagination.totalClasses)} of{' '}
            {pagination.totalClasses} classes
          </p>
        </div>
      </div>
    </>
  );
};

export default AllClasses;
