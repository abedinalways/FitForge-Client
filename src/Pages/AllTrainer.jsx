import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Button } from 'flowbite-react';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router';

const fetchData = async () => {
  const res = await axios.get('https://fitforge-sage.vercel.app/allTrainer');
  return res.data;
};
const AllTrainer = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['allTrainer'],
    queryFn: fetchData,
  });
  if (isLoading) return <p>Loading....</p>;
  if (error) return <p>error in loading data</p>;

  return (
    <>
      <Helmet>
        <title>All the Trainer Here You See</title>
      </Helmet>
      <div className=" px-6 mx-auto">
        <h1 className="md:text-5xl text-center font-extrabold font-[Mulish] text-white mt-6 mb-4">
          Meet Our Trainers
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-center items-center ">
          {(data || []).map((trainer, index) => (
            <div key={index}>
              <div className="bg-gray-800 text-white rounded-2xl p-5 h-110 mx-auto font-[sora] px-4 ">
                <img
                  src={trainer?.photo}
                  className="rounded-full w-1/2 h-1/2 mx-auto"
                />
                <h2>{trainer.name}</h2>
                <div className=" rounded">
                  <h3 className="font-semibold mb-2">Areas of Expertise:</h3>
                  <div className="flex flex-wrap gap-1">
                    {(trainer.expertise || []).map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs mb-2"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mb-2">
                  <div>
                    <div className=" rounded">
                      <h3 className="font-semibold">Available Days:</h3>
                      <ul className="list-disc ml-4 mt-1">
                        {(trainer.availableDays || []).map((day, idx) => (
                          <li key={idx} className="text-xs">
                            {day}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div>
                    <span>
                      <button className="cursor-pointer">
                        <img
                          width="32"
                          height="32"
                          src="https://img.icons8.com/color/48/facebook-new.png"
                          alt="facebook-new"
                        />
                      </button>
                      <button className="cursor-pointer">
                        <img
                          width="32"
                          height="32"
                          src="https://img.icons8.com/fluency/48/instagram-new.png"
                          alt="instagram-new"
                        />
                      </button>
                      <button className="cursor-pointer">
                        <img
                          width="32"
                          height="32"
                          src="https://img.icons8.com/fluency/48/linkedin.png"
                          alt="linkedin"
                        />
                      </button>
                      <Link
                        className="cursor-pointer"
                        to={`/allTrainer/${trainer._id}`}
                      >
                        <Button>Know More</Button>
                      </Link>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AllTrainer;
