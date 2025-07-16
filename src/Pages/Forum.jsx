import React, { useState, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';

const Forum = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const navigate = useNavigate();
  const { user, jwtToken } = useContext(AuthContext);
  const queryClient = useQueryClient();

  // Fetch posts
  const {
    data: postsData,
    isLoading: postsLoading,
    error: postsError,
  } = useQuery({
    queryKey: ['posts', currentPage],
    queryFn: async () => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts?page=${currentPage}&limit=${postsPerPage}`
      );
      if (!response.ok) throw new Error('Failed to fetch posts');
      return response.json();
    },
  });

  // Upvote mutation
  const upvoteMutation = useMutation({
    mutationFn: async postId => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts/${postId}/upvote`,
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
      queryClient.invalidateQueries(['posts', currentPage]);
    },
    onError: error => {
      if (error.message.includes('Unauthorized')) {
        navigate('/login');
      }
    },
  });

  // Downvote mutation
  const downvoteMutation = useMutation({
    mutationFn: async postId => {
      const response = await fetch(
        `https://fitforge-sage.vercel.app/posts/${postId}/downvote`,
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
      queryClient.invalidateQueries(['posts', currentPage]);
    },
    onError: error => {
      if (error.message.includes('Unauthorized')) {
        navigate('/login');
      }
    },
  });

  // Handle vote
  const handleVote = (postId, type) => {
    if (!user || !jwtToken) {
      navigate('/login');
      return;
    }
    if (type === 'upvote') {
      upvoteMutation.mutate(postId);
      toast.success('Vote Successfully');
    } else {
      downvoteMutation.mutate(postId);
      toast.success('Vote Successfully');
    }
  };

  // Handle page change
  const handlePageChange = pageNumber => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Loading state
  if (postsLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading posts...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (postsError) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {postsError.message}</p>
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

  const { posts = [], pagination = { totalPages: 1, totalPosts: 0 } } =
    postsData || {};

  return (
    <>
      <Helmet>
        <title>Forum of FitForge</title>
      </Helmet>
      <div className="min-h-screen bg-black">
        {/* Header */}
        <div className=" text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-2 text-center">
              Community Forum
            </h1>
            <p className="text-lg text-center">
              Share and discover fitness insights with our community.
            </p>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          {posts.length === 0 ? (
            <p className="text-center text-gray-300">No posts found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => (
                <Link to={`/forum/${post._id}`} key={post._id}>
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    {/* Post Image */}
                    <div className="h-48 relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                    </div>

                    {/* Post Info */}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        By {post.writer} •{' '}
                        {new Date(post.date).toLocaleDateString()}
                      </p>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-3">
                        {post.description}
                      </p>

                      {/* Voting Section */}
                      <div className="mt-4 flex items-center gap-4">
                        <button
                          onClick={() => handleVote(post._id, 'upvote')}
                          disabled={upvoteMutation.isLoading}
                          className="flex items-center gap-1 text-gray-700 hover:text-purple-600 disabled:opacity-50"
                        >
                          <ThumbsUp className="w-5 h-5" />
                          <span>{post.upvotes?.length || 0}</span>
                        </button>
                        <button
                          onClick={() => handleVote(post._id, 'downvote')}
                          disabled={downvoteMutation.isLoading}
                          className="flex items-center gap-1 text-gray-700 hover:text-purple-600 disabled:opacity-50"
                        >
                          <ThumbsDown className="w-5 h-5" />
                          <span>{post.downvotes?.length || 0}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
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
            Showing {(currentPage - 1) * postsPerPage + 1} to{' '}
            {Math.min(currentPage * postsPerPage, pagination.totalPosts)} of{' '}
            {pagination.totalPosts} posts
          </p>
        </div>
      </div>
    </>
  );
};

export default Forum;
