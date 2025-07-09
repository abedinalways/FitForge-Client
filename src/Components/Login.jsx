import React from 'react';
import { Button, Checkbox, Label, TextInput } from 'flowbite-react';
import { Link } from 'react-router';
import { FaRegUser } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
  return (
    <div className="flex items-center relative">
      <div className="shadow-xl mx-auto  relative ">
        <form className="flex  mx-auto flex-col gap-4 border-2 border-lime-400 shadow-2xl p-4 bg-gray-900 rounded-xl font-[sora] mt-4 ">
          <div className="flex flex-col items-center justify-center text-lime-200">
            <h2>
              <FaRegUser size="30px" />
            </h2>
            <h1 className="md:text-2xl text-center font-extrabold ">
              Welcome Back!
            </h1>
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
              <Label htmlFor="password2">Your password</Label>
            </div>
            <TextInput
              id="password2"
              type="password"
              name="password"
              placeholder='Enter Your Password'
              required
              shadow
            />
          </div>

          <Button type="submit">Login</Button>
          <div className="inline-flex items-center justify-center w-full">
            <hr className="w-64 h-px bg-gray-200 border-0 dark:bg-gray-700" />
            <span className="absolute mr-10 font-medium text-gray-900 -translate-x-1/2 bg-white left-1/2 dark:text-white dark:bg-gray-900">
              or
            </span>
          </div>
          <Button type="submit" className="flex items-center gap-2">
            <FcGoogle /> Login With Google
          </Button>
        </form>
      </div>
      
    </div>
  );
};

export default Login;