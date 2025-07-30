import { QueryClient, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import { Card } from 'flowbite-react';
const fetchData = async () => {
  const res = await axios.get(
    'https://fitforge-sage.vercel.app/featuredClasses'
  );
  return res?.data || [];
};
const FeaturedClasses = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['featuredClasses'],
    queryFn: fetchData,
  });
  if (isLoading) return <p>loading data....</p>;
  if (error) return <p>Error loading classes</p>;
  return (
    <>
      <h1 className=" font-[Mulish] font-extrabold text-center mt-6 mb-4 md:text-5xl text-3xl text-white">
        Featured Classes
      </h1>
      <div className=" flex flex-col justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center font-[Nunito]">
          {data.map((classes, index) => (
            <div key={index}>
              <Card className="max-w-xs" imgSrc={classes?.image}>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {classes?.title}
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                  {classes?.description}
                </p>
                <span className="text-lime-600 dark:text-lime-200 font-bold">
                  <span className="text-gray-500">Total Bookings: </span>
                  {classes?.bookings}
                </span>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FeaturedClasses;
