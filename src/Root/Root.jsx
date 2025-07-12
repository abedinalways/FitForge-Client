import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';




const Root = () => {
  return (
    <div className='relative bg-black'>
      <Header />
      <div className="min-h-[calc(200vh-200px)]">
      <Outlet />
      </div>
      
      <Footer/>
    </div>
  );
};

export default Root;