import React, { useState } from 'react';
import { IoIosCheckmarkCircleOutline } from 'react-icons/io';
import { Link, useLoaderData, useSearchParams } from 'react-router';
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from '@material-tailwind/react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="h-3 w-3"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  );
}

const paymentData = async () => {
  const res = await axios.get('https://fitforge-sage.vercel.app/payment');
  return res.data;
};

const TrainerBooking = () => {
  const bookingData = useLoaderData();
  const [searchParams] = useSearchParams();
  const slot = searchParams.get('slot');
  const { data, isLoading, error } = useQuery({
    queryKey: ['payment'],
    queryFn: paymentData,
  });
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Add loading state for booking data
  if (!bookingData) {
    return <p>Loading booking data...</p>;
  }

  if (isLoading) return <p>Loading payment data...</p>;
  if (error) return <p>Error loading payment data</p>;

  const handlePackage = paymentData => {
    setSelectedPackage(paymentData);
  };

  const createPaymentUrl = () => {
    const params = new URLSearchParams(searchParams);
    params.set('trainerId', bookingData._id);

    if (selectedPackage) {
      params.set('packageId', selectedPackage._id);
      params.set('packageName', selectedPackage.Membership);
      params.set('price', selectedPackage.Payment);
    }

    return `/payment?${params.toString()}`;
  };

  return (
    <div className="text-white">
      <h1 className="md:text-5xl text-center font-extrabold font-[Mulish] text-white mt-6 mb-4">
        Trainer Booking Information
      </h1>

      <Card className="w-full max-w-[48rem] flex-row font-[sora] mx-auto mt-18">
        <CardHeader
          shadow={false}
          floated={false}
          className="m-0 w-2/5 shrink-0 rounded-r-none"
        >
          <img
            src={bookingData.photo}
            alt="card-image"
            className="h-full w-full object-cover"
          />
        </CardHeader>
        <CardBody>
          <Typography variant="h3" color="gray" className="mb-4 uppercase">
            <h1>{bookingData.name}</h1>
          </Typography>
          <Typography variant="h5" color="blue-gray" className="mb-2">
            <h3>Selected Session: {slot}</h3>
          </Typography>
          <Typography color="gray" className="mb-8 font-normal">
            <div className=" rounded">
              <h3 className="font-bold mb-2">Classes:</h3>
              <ul className=" ml-3 list-disc">
                {/* Add null check for expertise */}
                {bookingData.expertise && bookingData.expertise.length > 0 ? (
                  bookingData.expertise.map((skill, idx) => (
                    <li
                      key={idx}
                      className=" text-blue-800 px-2 py-1 rounded-full text-sm mb-2"
                    >
                      {skill}
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500">
                    No expertise information available
                  </li>
                )}
              </ul>
            </div>
          </Typography>
          <Typography>
            <div className="rounded-full">
              <h3 className="font-semibold">Available Days:</h3>
              <ul className="list-disc ml-4 mt-1">
                {/* Add null check for availableDays */}
                {bookingData.availableDays &&
                bookingData.availableDays.length > 0 ? (
                  bookingData.availableDays.map((day, idx) => (
                    <li key={idx} className="text-xs">
                      {day}
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500 text-xs">
                    No available days information
                  </li>
                )}
              </ul>
            </div>
          </Typography>
        </CardBody>
      </Card>
      <h2 className="text-3xl text-center font-extrabold font-[sora] mt-5">
        OUR PACKAGES
      </h2>
      {/* Payment Packages */}

      <div className="md:flex items-center justify-center gap-4 cursor-pointer">
        {data &&
          data
            .filter(pay => pay.Membership && pay.Payment && pay.Facilities)
            .map((pay, index) => (
              <div key={index}>
                <Card
                  color="gray"
                  variant="gradient"
                  className={`w-full max-w-[20rem] p-8 border-2 h-130 ${
                    selectedPackage?._id === pay._id
                      ? 'border-green-500 bg-lime-800'
                      : 'border-lime-600'
                  }`}
                  onClick={() => handlePackage(pay)}
                >
                  <CardHeader
                    floated={false}
                    shadow={false}
                    color="transparent"
                    className="m-0 mb-8 rounded-none border-b border-white/10 pb-8 text-center"
                  >
                    <Typography
                      variant="medium"
                      color="white"
                      className="font-normal uppercase font-[Suse]"
                    >
                      {pay.Membership}
                    </Typography>
                    <Typography
                      variant="h1"
                      color="white"
                      className="mt-6 flex justify-center gap-1 text-7xl font-normal"
                    >
                      <span className="mt-2 text-4xl">$</span>
                      {pay.Payment}{' '}
                      <span className="self-end text-4xl">/mo</span>
                    </Typography>
                  </CardHeader>
                  <CardBody className="p-0">
                    <ul className="flex flex-col gap-4">
                      <Typography>
                        {pay.Facilities &&
                          pay.Facilities.map((facility, index) => (
                            <li key={index} className="text-sm mb-3">
                              <span className="flex gap-2">
                                <IoIosCheckmarkCircleOutline size="25px" />{' '}
                                {facility}
                              </span>
                            </li>
                          ))}
                      </Typography>
                    </ul>
                  </CardBody>
                  {selectedPackage?._id === pay._id && (
                    <div className="text-center mt-4">
                      <span className="bg-lime-600 text-white px-3 py-1 rounded-full text-sm">
                        Selected
                      </span>
                    </div>
                  )}
                </Card>
              </div>
            ))}
      </div>

      <Link
        to={createPaymentUrl()}
        className={selectedPackage ? '' : 'pointer-events-none'}
      >
        <Button
          size="lg"
          color="white"
          className={`w-70 text-xl mx-auto mt-5 h-10 ${
            selectedPackage
              ? 'text-black cursor-pointer'
              : 'text-gray-500 cursor-not-allowed opacity-50'
          }`}
          ripple={false}
          fullWidth={true}
          disabled={!selectedPackage}
        >
          {selectedPackage ? 'Join Now' : 'Select a Package First'}
        </Button>
      </Link>
    </div>
  );
};

export default TrainerBooking;
