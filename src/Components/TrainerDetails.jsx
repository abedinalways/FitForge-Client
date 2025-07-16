import React from 'react';
import { Link, useLoaderData } from 'react-router';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Tooltip,
  Button,
} from '@material-tailwind/react';

const TrainerDetails = () => {
  const trainer = useLoaderData();

  return (
    <div>
      <h1 className="md:text-5xl text-center font-extrabold font-[Mulish] text-white mt-6 mb-4">
        Trainer Information : For Your Concern
      </h1>
      <div className="flex justify-center items-basement gap-6">
        <div className="text-white bg-gray-850 font-[sora]">
          <Card className="w-110 h-full bg-lime-200">
            <CardHeader floated={false} className="h-80">
              <img src={trainer?.photo} alt="profile-picture" />
            </CardHeader>
            <CardBody className="">
              <Typography variant="h4" color="blue-gray" className="mb-2">
                {trainer?.name}
              </Typography>
              <div className=" rounded">
                <h3 className="font-bold mb-2">Skills:</h3>
                <div className="flex flex-wrap gap-1">
                  {trainer?.expertise?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs mb-2"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-full">
                <h3 className="font-semibold">Available Days:</h3>
                <ul className="list-disc ml-4 mt-1">
                  {trainer?.availableDays?.map((day, idx) => (
                    <li key={idx} className="text-xs">
                      {day}
                    </li>
                  ))}
                </ul>
              </div>
              {/* social media address */}
              <span>
                <button className="cursor-pointer">
                  <img
                    width="26"
                    height="26"
                    src="https://img.icons8.com/color/48/facebook-new.png"
                    alt="facebook-new"
                  />
                </button>
                <button className="cursor-pointer">
                  <img
                    width="26"
                    height="26"
                    src="https://img.icons8.com/fluency/48/instagram-new.png"
                    alt="instagram-new"
                  />
                </button>
                <button className="cursor-pointer">
                  <img
                    width="26"
                    height="26"
                    src="https://img.icons8.com/fluency/48/linkedin.png"
                    alt="linkedin"
                  />
                </button>
              </span>
            </CardBody>
          </Card>
        </div>
        <div className="font-[sora]">
          <Card className=" rounded-2xl bg-lime-200 p-20">
            <h3 className="font-semibold">Available Slots:</h3>
            <div className="flex flex-col gap-4 justify-center">
              {trainer?.availableSlots?.map((day, idx) => (
                <Link to={`/trainer/${trainer._id}?slot=${day}`}>
                  <Button
                    key={idx}
                    className="text-sm flex flex-col gap-5 py-4 cursor-pointer"
                  >
                    {day}
                  </Button>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <div className='font-[Suse] flex flex-col justify-center items-center mt-6 bg-lime-200 w-96 mx-auto rounded-2xl p-10 ml-100'>
        <h1 className='text-3xl text-center font-bold text-gray-800 mb-5'>Career Oportunity</h1>
        <Link to={'/dashboard/member/apply-trainer'}>
          <Button>Be A Trainer</Button>
        </Link>
      </div>
    </div>
  );
};

export default TrainerDetails;
