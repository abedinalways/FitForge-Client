import React from 'react';
import Banner from '../Components/Banner';
import Features from '../Components/Features';
import AboutUs from '../Components/AboutUs';
import FeaturedClasses from '../Components/FeaturedClasses';
import Reviews from '../Components/Reviews';

const Home = () => {
  return (
    <div className='bg-black'>
      <Banner />
      <Features />
      <AboutUs />
      <FeaturedClasses />
      <Reviews/>
    </div>
  );
};

export default Home;