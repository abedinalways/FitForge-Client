import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';

const Root = () => {
  return (
    <div className='relative'>
      <Header/>
      <Outlet/>
    </div>
  );
};

export default Root;