
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Avatar,
  IconButton,
  Button,
} from '@material-tailwind/react';
import { Link } from 'react-router';

const fetchData = async() => {
  const res = await axios.get('http://localhost:3000/team');
  return res.data;
}
const Team = () => {
  const { data, isLoading, error } = useQuery({ queryKey: ['team'], queryFn: fetchData });
  if (isLoading) return <p>loading.....</p>
  if (error) return <p>Error Loading team </p>
  return (
    <div className="max-h-screen mt-16 px-6 mx-auto">
      <h1 className="md:text-5xl text-center font-extrabold font-[Mulish] text-white mt-6 mb-4">
        Meet Our Trainers
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {data.map((trainer, index) => (
          <div key={index}>
            <Card
              color="transparent"
              shadow={false}
              className="h-3/5 max-w-[26rem] bg-gray-800 text-lime-100 p-5 font-[relaway]"
            >
              <CardHeader
                color="transparent"
                floated={false}
                shadow={false}
                className="mx-0 flex items-center gap-4 pt-0 pb-8"
              >
                <img src={trainer.photo} className="rounded-xl" alt="" />
              </CardHeader>
              <CardBody className="mb-6 p-0">
                <Typography className="text-xl font-bold">
                  {trainer.name}
                </Typography>
                <p className="line-clamp-2">{trainer.bio}</p>
                <div className="rounded">
                  <Typography className="font-semibold mb-1">
                    Areas of Expertise:
                  </Typography>
                  <div className="flex flex-wrap gap-1">
                    {trainer.expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 font-[sora] text-xs text-blue-950 px-2 py-1 rounded-full font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardBody>
              <Link to={`/allTrainer/${trainer._id}`}>
                <Button className="h-10 w-30 p-2 mb-4 cursor-pointer bg-lime-300 text-blue-950">
                  See details
                </Button>
              </Link>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;