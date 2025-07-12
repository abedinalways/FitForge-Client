import React from 'react';
import Banner from '../Components/Banner';
import Features from '../Components/Features';
import AboutUs from '../Components/AboutUs';
import FeaturedClasses from '../Components/FeaturedClasses';
import Reviews from '../Components/Reviews';
import LatestPosts from '../Components/LatestPosts';
import NewsLetter from '../Components/NewsLetter';
import Team from '../Components/Team';

const Home = () => {
  return (
    <div className='bg-black'>
      <Banner />
      <Features />
      <AboutUs />
      <FeaturedClasses />
      <Reviews />
      <LatestPosts />
      <NewsLetter />
      <Team/>
    </div>
  );
};

export default Home;