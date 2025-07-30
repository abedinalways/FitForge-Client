import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import Orb from '../Backgrounds/Orb/Orb';
const fetchData = async () => {
  const res = await axios.get('https://fitforge-sage.vercel.app/reviews');
  return res?.data || [];
};
const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;
  const { data, isLoading, error } = useQuery({
    queryKey: ['reviews'],
    queryFn: fetchData,
  });
  if (isLoading) return <p>loading data....</p>;
  if (error) return <p>Error loading reviews</p>;
  //handle next and previes
  const handlePrev = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === 0
        ? Math.floor((data.length - 1) / itemsPerPage) * itemsPerPage
        : prevIndex - itemsPerPage
    );
  };
  const handleNext = () => {
    setCurrentIndex(prevIndex =>
      prevIndex + itemsPerPage >= data.length ? 0 : prevIndex + itemsPerPage
    );
  };

  const currentReviews = Array.isArray(data)
    ? data.slice(currentIndex, currentIndex + itemsPerPage)
    : [];

  return (
    <>
      <h1 className="md:text-5xl text-3xl text-center font-extrabold font-[Mulish] text-white mt-12 mb-4">
        Reviews
      </h1>
      <Orb
        hoverIntensity={0.5}
        rotateOnHover={true}
        hue={0}
        forceHoverState={false}
      />

      <div className="relative max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentReviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-lg shadow-md h-full flex flex-col justify-between"
            >
              <FaQuoteLeft className="text-3xl text-blue-500 mb-4" />
              <p className="text-gray-700 flex-grow">{review?.comment}</p>
              <div className="flex items-center mt-6">
                <img
                  src={review?.image}
                  alt={review?.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">{review?.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="absolute top-1/2 transform -translate-y-1/2 left-2">
          <button
            onClick={handlePrev}
            className="bg-white p-2 rounded-full shadow hover:bg-blue-100"
          >
            <FaChevronLeft />
          </button>
        </div>
        <div className="absolute top-1/2 transform -translate-y-1/2 right-2">
          <button
            onClick={handleNext}
            className="bg-white p-2 rounded-full shadow hover:bg-blue-100"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: Math.ceil(data.length / itemsPerPage) }).map(
            (_, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 rounded-full ${
                  idx * itemsPerPage === currentIndex
                    ? 'bg-gray-900'
                    : 'bg-gray-400'
                }`}
              ></span>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default Reviews;
