import React, { useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router';

import toast from 'react-hot-toast';
import { ThumbsUp, ThumbsDown, MessageCircle, ArrowLeft } from 'lucide-react';
import { AuthContext } from '../Context/AuthContext';
import { Helmet } from 'react-helmet-async';

const ForumDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, jwtToken } = useContext(AuthContext);
  const queryClient = useQueryClient();

  // Fetch single post
  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['post', id],
    queryFn: async () => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts/${id}`
      );
      if (!response.ok) throw new Error('Failed to fetch post');
      return response.json();
    },
  });

  // Upvote mutation
  const upvoteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts/${id}/upvote`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${jwtToken}`,
            'Content-Type': 'application/json',
          },
        }
      );
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upvote post');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['post', id]);
    },
    onError: error => {
      if (error.message.includes('Unauthorized')) {
        navigate('/login');
      }
    },
  });

  // Downvote mutation
  const downvoteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts/${id}/downvote`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${jwtToken}`,
            'Content-Type': 'application/json',
          },
        }
      );
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to downvote post');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['post', id]);
    },
    onError: error => {
      if (error.message.includes('Unauthorized')) {
        navigate('/login');
      }
    },
  });

  // Handle vote
  const handleVote = type => {
    if (!user || !jwtToken) {
      navigate('/login');
      return;
    }
    if (type === 'upvote') {
      upvoteMutation.mutate();
      toast.success('Upvoted successfully');
    } else {
      downvoteMutation.mutate();
      toast.success('Downvoted successfully');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading post...</p>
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
            onClick={() => navigate(-1)}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Forum Details</title>
      </Helmet>
      <div className="min-h-screen bg-black text-white">
        {/* Header */}
        <div className="py-6 px-4 border-b border-gray-800">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-purple-400 hover:text-purple-300 mb-4"
            >
              <ArrowLeft className="mr-2" /> Back to Forum
            </button>
            <h1 className="text-4xl font-bold">{post?.title}</h1>
            <div className="flex items-center mt-2 text-gray-400">
              <span>By {post?.writer}</span>
              <span className="mx-2">•</span>
              <span>{new Date(post?.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Post Content */}
            <div className="lg:col-span-2">
              <div className="bg-gray-900 rounded-lg p-6 mb-8">
                <img
                  src={post?.image}
                  alt={post?.title}
                  className="w-full h-96 object-cover rounded-lg mb-6"
                />
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg whitespace-pre-line">
                    {post?.description}
                  </p>
                </div>
              </div>

              {/* Voting Section */}
              <div className="flex gap-6 mb-8">
                <button
                  onClick={() => handleVote('upvote')}
                  disabled={upvoteMutation.isLoading}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    post?.upvotes?.includes(user?.userId)
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span>{post?.upvotes?.length || 0}</span>
                </button>
                <button
                  onClick={() => handleVote('downvote')}
                  disabled={downvoteMutation.isLoading}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    post?.downvotes?.includes(user?.userId)
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  <ThumbsDown className="w-5 h-5" />
                  <span>{post?.downvotes?.length || 0}</span>
                </button>
              </div>

              {/* Comments Section (Placeholder) */}
              <div className="bg-gray-900 rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <MessageCircle className="mr-2 text-purple-500" />
                  Comments
                </h2>
                <div className="space-y-4">
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <p className="text-gray-400">
                      Comments feature coming soon!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-lg p-6 sticky top-6">
                <h3 className="text-xl font-bold mb-4">About the Author</h3>
                <div className="flex items-center mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                  <div className="ml-4">
                    <h4 className="font-bold">{post?.writer}</h4>
                    <p className="text-gray-400 text-sm">Fitness Expert</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-6">
                  Certified trainer with 5+ years of experience. Specialized in
                  strength training and nutrition.
                </p>

                <div className="mb-6">
                  <h4 className="font-bold mb-2">Other Posts</h4>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="text-purple-400 hover:text-purple-300"
                      >
                        Best Exercises for Core Strength
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-purple-400 hover:text-purple-300"
                      >
                        Nutrition Guide for Muscle Gain
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-purple-400 hover:text-purple-300"
                      >
                        How to Stay Motivated in Your Fitness Journey
                      </a>
                    </li>
                  </ul>
                </div>

                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg">
                  Follow Author
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForumDetail;
