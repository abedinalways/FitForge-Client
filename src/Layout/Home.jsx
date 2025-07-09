import React from 'react';
import Banner from '../Components/Banner';
import Features from '../Components/Features';
import AboutUs from '../Components/AboutUs';

const Home = () => {
  return (
    <div className='bg-black'>
      <Banner />
      <Features />
      <AboutUs/>
    </div>
  );
};

export default Home;