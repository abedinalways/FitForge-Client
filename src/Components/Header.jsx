import React, { useState, useContext } from 'react';
import logo from '../assets/generated-image.png';
import { Link, NavLink } from 'react-router';
import { Button } from 'flowbite-react';
import { AuthContext } from '../Context/AuthContext';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleSignOut = () => {
    signOutUser()
      .then(() => toast.success('Log Out Successfully'))
      .catch(error => console.log(error));
  };

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  return (
    <>
      {/* Header Bar */}
      <header className="flex items-center justify-between px-4 sm:px-6 md:px-10 py-3 font-[Suse] font-bold text-amber-100 bg-black sticky top-0 z-50">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden text-2xl text-amber-100"
            onClick={toggleDrawer}
          >
            {isDrawerOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
          <img src={logo} alt="FitForge" className="w-10" />
          <h1 className="text-xl sm:text-2xl font-bold">FitForge</h1>
        </div>

        {/* Center Nav (Desktop Only) */}
        <nav className="hidden md:flex gap-6 text-lg font-[Outfit]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'underline text-orange-500' : 'hover:text-orange-300'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/allTrainer"
            className={({ isActive }) =>
              isActive ? 'underline text-orange-500' : 'hover:text-orange-300'
            }
          >
            All Trainer
          </NavLink>
          <NavLink
            to="/allClasses"
            className={({ isActive }) =>
              isActive ? 'underline text-orange-500' : 'hover:text-orange-300'
            }
          >
            All Classes
          </NavLink>
          <NavLink
            to="/forum"
            className={({ isActive }) =>
              isActive ? 'underline text-orange-500' : 'hover:text-orange-300'
            }
          >
            Forum
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? 'underline text-orange-500' : 'hover:text-orange-300'
            }
          >
            Dashboard
          </NavLink>
        </nav>

        {/* Right: Auth Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <img
                src={user?.photoURL}
                className="w-8 h-8 rounded-full border border-gray-400"
                alt="User"
              />
              <Button
                onClick={handleSignOut}
                className="hidden md:block w-20 bg-gradient-to-r from-teal-200 to-lime-200 text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 text-sm font-semibold"
              >
                LogOut
              </Button>
            </>
          ) : (
            <div className="hidden md:flex gap-3">
              <Link to="/login">
                <Button className="bg-gradient-to-r from-teal-200 to-lime-200 font-bold text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 text-sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-to-r from-teal-200 to-lime-200 font-bold text-gray-900 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 text-sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer (Slide-in menu) */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black text-amber-100 shadow-lg transform ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 z-40`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={toggleDrawer} className="text-2xl">
            <HiX />
          </button>
        </div>

        {/* Drawer Links */}
        <nav className="flex flex-col gap-4 p-4 text-lg">
          <NavLink
            to="/"
            onClick={toggleDrawer}
            className={({ isActive }) =>
              isActive ? 'text-orange-500' : 'hover:text-orange-300'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/allTrainer"
            onClick={toggleDrawer}
            className={({ isActive }) =>
              isActive ? 'text-orange-500' : 'hover:text-orange-300'
            }
          >
            All Trainer
          </NavLink>
          <NavLink
            to="/allClasses"
            onClick={toggleDrawer}
            className={({ isActive }) =>
              isActive ? 'text-orange-500' : 'hover:text-orange-300'
            }
          >
            All Classes
          </NavLink>
          <NavLink
            to="/forum"
            onClick={toggleDrawer}
            className={({ isActive }) =>
              isActive ? 'text-orange-500' : 'hover:text-orange-300'
            }
          >
            Forum
          </NavLink>
          <NavLink
            to="/dashboard"
            onClick={toggleDrawer}
            className={({ isActive }) =>
              isActive ? 'text-orange-500' : 'hover:text-orange-300'
            }
          >
            Dashboard
          </NavLink>

          {/* Auth Buttons (Mobile) */}
          {user ? (
            <Button
              onClick={() => {
                handleSignOut();
                toggleDrawer();
              }}
              className="mt-4 bg-gradient-to-r from-teal-200 to-lime-200 text-gray-900"
            >
              Logout
            </Button>
          ) : (
            <>
              <Link to="/login" onClick={toggleDrawer}>
                <Button className="mt-2 w-full bg-gradient-to-r from-teal-200 to-lime-200 text-gray-900">
                  Login
                </Button>
              </Link>
              <Link to="/register" onClick={toggleDrawer}>
                <Button className="mt-2 w-full bg-gradient-to-r from-teal-200 to-lime-200 text-gray-900">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Drawer Overlay (click outside to close) */}
      {isDrawerOpen && (
        <div
          onClick={toggleDrawer}
          className="fixed inset-0 bg-black/40 z-30"
        ></div>
      )}
    </>
  );
};

export default Header;
