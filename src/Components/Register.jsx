import { Button, Checkbox, Label, TextInput } from 'flowbite-react';
import { Link } from 'react-router';
import { FaRegUser } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import Lottie from 'lottie-react';
import lottie from '../assets/lottie.json';
import { useState } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="flex items-center relative">
      <div className="relative flex-1 hidden md:block ml-10 w-sm">
        <Lottie animationData={lottie} loop={true} />
      </div>
      <div className="md:flex-2 mx-auto  relative ">
        <form className="flex max-w-sm mx-auto flex-col gap-4 border-2 border-lime-400 shadow-2xl p-4 bg-gray-900 rounded-xl font-[sora] mt-4 ">
          <div className="flex flex-col items-center justify-center text-lime-200">
            <h2>
              <FaRegUser size="30px" />
            </h2>
            <h1 className="md:text-2xl text-center font-extrabold ">
              Create Your Account
            </h1>
          </div>
          <div>
            <div className="mb-2 block">
              <Label>Your Name</Label>
            </div>
            <TextInput
              id="name"
              name="name"
              type="name"
              placeholder="Enter Your Name"
              required
              shadow
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email2">Your email</Label>
            </div>
            <TextInput
              id="email2"
              type="email"
              name="email"
              placeholder="Enter Your Email"
              required
              shadow
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label>Photo</Label>
            </div>
            <TextInput
              id="photo2"
              type="photo"
              name="photo"
              placeholder="Enter Your Photo URL"
              required
              shadow
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password2">Your password</Label>
            </div>
            <TextInput
              id="password2"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Set a Strong Password"
              required
              shadow
            />
          </div>
          <button onClick={()=>setShowPassword(!showPassword)}
          className='absolute top-106 left-116'
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          <div className="flex items-center gap-2">
            <Checkbox id="agree" />
            <Label htmlFor="agree" className="flex">
              I agree with the&nbsp;
              <Link
                href="#"
                className="text-cyan-600 hover:underline dark:text-cyan-500"
              >
                terms and conditions
              </Link>
            </Label>
          </div>
          <Button type="submit">Sign Up new account</Button>
          <div className="inline-flex items-center justify-center w-full">
            <hr className="w-64 h-px bg-gray-200 border-0 dark:bg-gray-700" />
            <span className="absolute mr-10 font-medium text-gray-900 -translate-x-1/2 bg-white left-1/2 dark:text-white dark:bg-gray-900">
              or
            </span>
          </div>
          <Button type="submit" className="flex items-center gap-2">
            <FcGoogle /> Sign Up With Google
          </Button>
          <p className="text-[10px] text-white font-semibold text-center">
            Already have an account? Please
            <Link to="/login" className="text-blue-600 underline ">
              Login
            </Link>
          </p>
        </form>
      </div>
      <div className="relative flex-1 mr-10 w-sm hidden md:block">
        <Lottie animationData={lottie} loop={true} />
      </div>
    </div>
  );
}
