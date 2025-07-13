import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
const fetchData = async () => {
  const res = await axios.get('http://localhost:3000/allClasses');
  return res.data;
}
const AllClasses = () => {
  const { data, isLoading, error } = useQuery({ queryKey: ['allClasses'], queryFn: fetchData });
  if (isLoading) return <p>Loading.....</p>
  if (error) return <p>error loading..</p>
  return (
    <div>
      <h1>{data.name}</h1>
    </div>
  );
};

export default AllClasses;