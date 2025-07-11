import React from 'react';
import Banner from '../Components/Banner';
import Features from '../Components/Features';
import AboutUs from '../Components/AboutUs';
import FeaturedClasses from '../Components/FeaturedClasses';

const Home = () => {
  return (
    <div className='bg-black'>
      <Banner />
      <Features />
      <AboutUs />
      <FeaturedClasses/>
    </div>
  );
};

export default Home;