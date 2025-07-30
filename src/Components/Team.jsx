import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from '@material-tailwind/react';
import { Link } from 'react-router';

const fetchData = async () => {
  const res = await axios.get('https://fitforge-sage.vercel.app/team');
  return res?.data || [];
};

const Team = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['team'],
    queryFn: fetchData,
  });

  if (isLoading)
    return <p className="text-center mt-6 text-white">Loading...</p>;
  if (error)
    return <p className="text-center mt-6 text-red-400">Error loading team!</p>;

  return (
    <div className="mt-6 px-4 sm:px-6 md:px-10 max-w-7xl mx-auto">
      {/* Heading */}
      <h1 className="text-3xl  md:text-5xl lg:text-5xl text-center font-extrabold font-[Mulish] text-white mt-4 mb-8">
        Meet Our Trainers
      </h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((trainer, index) => (
          <Card
            key={index}
            color="transparent"
            shadow={false}
            className="flex flex-col justify-between bg-gray-800 text-lime-100 p-4 rounded-xl hover:shadow-lg transition-all duration-300"
          >
            {/* Image */}
            <CardHeader
              color="transparent"
              floated={false}
              shadow={false}
              className="mx-0 flex items-center justify-center"
            >
              <img
                src={trainer?.photo}
                className="rounded-xl object-cover w-full h-48 sm:h-56 md:h-64"
                alt={trainer?.name}
              />
            </CardHeader>

            {/* Card Body */}
            <CardBody className="flex flex-col flex-grow">
              <Typography className="text-lg sm:text-xl font-bold text-center sm:text-left">
                {trainer?.name}
              </Typography>

              <p className="line-clamp-3 text-sm sm:text-base mt-2 text-gray-300">
                {trainer?.bio}
              </p>

              {/* Expertise */}
              <div className="mt-4">
                <Typography className="font-semibold text-sm sm:text-base mb-2">
                  Areas of Expertise:
                </Typography>
                <div className="flex flex-wrap gap-2">
                  {trainer?.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 font-[sora] text-xs sm:text-sm text-blue-950 px-2 py-1 rounded-full font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </CardBody>

            {/* Button */}
            <Link to={`/allTrainer/${trainer?._id}`} className="mt-4">
              <Button className="w-full py-2 text-sm sm:text-base bg-lime-300 text-blue-950 font-semibold hover:bg-lime-400 transition-colors">
                See details
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Team;
