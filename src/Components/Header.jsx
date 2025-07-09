import React from 'react';
import logo from '../assets/generated-image.png';
import { Link, NavLink } from 'react-router';
import { Button } from 'flowbite-react';
const Header = () => {
  return (
    <div className="flex items-center px-10  font-[Suse] font-bold text-amber-100 bg-black sticky top-0 z-100  mx-auto">
      <div className=" flex flex-1  font-[sora] items-center justify-baseline">
        <img src={logo} alt="FitForge" className="w-13" />
        <h1 className="text-2xl">FitForge</h1>
      </div>
      <div className="md:flex flex-2 text-lg font-[Outfit] gap-6 items-center justify-center hidden ">
        <NavLink>Home</NavLink>
        <NavLink>All Trainer</NavLink>
        <NavLink>All Classes</NavLink>
        <NavLink>Forum</NavLink>
        <NavLink>Dashboard</NavLink>
      </div>
      <div className="md:flex hidden justify-end items-center gap-4 flex-1 ">
        <Link to="/login">
          <Button className="bg-gradient-to-r from-teal-200 to-lime-200 font-bold text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-lime-200 dark:focus:ring-teal-700 text-lg">
            Login
          </Button>
        </Link>
        <Link to="/register">
          <Button className="bg-gradient-to-r from-teal-200 to-lime-200 font-bold text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-lime-200 dark:focus:ring-teal-700 text-lg">
            Sign Up
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
