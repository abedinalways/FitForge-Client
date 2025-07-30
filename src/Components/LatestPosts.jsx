import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Avatar,
  Tooltip,
} from '@material-tailwind/react';
import { Link } from 'react-router';

const fetchData = async () => {
  const res = await axios.get('https://fitforge-sage.vercel.app/posts');
  return res?.data || [];
};

const LatestPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['latestPosts'],
    queryFn: fetchData,
  });
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error.message}</p>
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

  const posts = data?.posts || [];
  return (
    <>
      <h1 className="md:text-5xl text-3xl text-center font-extrabold font-[Mulish] text-white mt-12 mb-6">
        Latest Community Posts
      </h1>

      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  justify-center items-center gap-4">
          {posts.map((post, index) => (
            <div key={index}>
              <Card className="max-w-[24rem] overflow-hidden h-120 bg-gray-800 text-white font-[Raleway]">
                <CardHeader
                  floated={false}
                  shadow={false}
                  color="transparent"
                  className="m-0 rounded-none"
                >
                  <img src={post?.image} className="w-full" />
                </CardHeader>
                <CardBody>
                  <Typography
                    variant="h4"
                    color="blue-gray"
                    className="font-[suse]"
                  >
                    {post?.title}
                  </Typography>
                  <p
                    variant="lead"
                    color="gray"
                    className="mt-3 font-normal line-clamp-2"
                  >
                    {post?.description}
                  </p>
                  <Link className="undeline text-lime-100 font-bold">
                    See Details
                  </Link>
                </CardBody>
                <CardFooter className="flex items-center justify-between">
                  <div className="flex items-center -space-x-3">
                    <h2 className="text-sm font-bold text-lime-300">
                      Author: {post?.writer}
                    </h2>
                  </div>
                  <Typography className="font-normal text-xs">
                    {post?.date}
                  </Typography>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default LatestPosts;
