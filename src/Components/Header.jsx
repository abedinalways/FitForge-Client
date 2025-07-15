import React, { use } from 'react';
import logo from '../assets/generated-image.png';
import { Link, NavLink } from 'react-router';
import { Button } from 'flowbite-react';
import { AuthContext } from '../Context/AuthContext';
import NavDrawer from './NavDrawer';
import toast from 'react-hot-toast';
const Header = () => {
  const { user, signOutUser } = use(AuthContext);
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success('Log Out Successfully');
      })
      .catch(error => console.log(error));
  };
  return (
    <div className="flex items-center px-10  font-[Suse] font-bold text-amber-100 bg-black sticky top-0 z-100  mx-auto">
      <div className="md:hidden">
        <NavDrawer />
      </div>
      <div className=" flex flex-1  font-[sora] items-center justify-baseline">
        <img src={logo} alt="FitForge" className="w-13" />
        <h1 className="text-2xl">FitForge</h1>
      </div>
      <div className="md:flex flex-2 text-lg font-[Outfit] gap-6 items-center justify-center hidden ">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'underline text-orange-500' : ''
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/allTrainer"
          className={({ isActive }) =>
            isActive ? 'underline text-orange-500' : ''
          }
        >
          All Trainer
        </NavLink>
        <NavLink
          to="/allClasses"
          className={({ isActive }) =>
            isActive ? 'underline text-orange-500' : ''
          }
        >
          All Classes
        </NavLink>
        <NavLink
          to="/forum"
          className={({ isActive }) =>
            isActive ? 'underline text-orange-500' : ''
          }
        >
          Forum
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? 'underline text-orange-500' : ''
          }
        >
          Dashboard
        </NavLink>
      </div>
      {user ? (
        <>
          <button className="w-10">
            <img src={user?.photoURL} className="w-8 h-8 rounded-full mt-1" />
          </button>
          <Link onClick={handleSignOut}>
            <Button className="w-20 bg-gradient-to-r from-teal-200 to-lime-200  text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-lime-200 dark:focus:ring-teal-700 text-sm font-semibold">
              LogOut
            </Button>
          </Link>
        </>
      ) : (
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
      )}
    </div>
  );
};

export default Header;
