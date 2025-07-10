import React, { use, useRef, useState } from 'react';
import { Button, Checkbox, Label, TextInput } from 'flowbite-react';
import { Link, useNavigate } from 'react-router';
import { FaRegUser } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';
import toast from 'react-hot-toast';
import { MenuHandler } from '@material-tailwind/react';
import { AuthContext } from '../Context/AuthContext';
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { signInUser, googleSignIn } = use(AuthContext);
  const emailRef = useRef();
  const navigate = useNavigate();
  
  //handle login
  const handleLogin = e => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    signInUser(email, password).then(() => {
      toast.success('Login Successfully')
      navigate('/')
    }).catch(error => {
      console.log(error.message)
      toast.error("write a wrong email or password")
  })
  }
  //handle forgot password
  const handleForgotPassword = () => {
    const email = emailRef.current.value;
    sendPasswordResetEmail(auth, email).then(() => {
      toast.success(
        'we have send you a password reset email. Please check your email'
      );
    }).catch(error=>toast.error(error.message))
  }

  //handle google sign in
  const handleGoogleSignIn = () => {
    googleSignIn()
    .then(result => {
      console.log(result);
      toast.success('Logged in with Google successfully!');
      navigate('/');
    })
    .catch(error => {
      console.error('Error signing in with Google:', error);
      toast.error(error.message);
    });
  }
  return (
    <div className="flex items-center relative">
      <div className="shadow-xl mx-auto  relative w-xs">
        <form
          onSubmit={handleLogin}
          className="flex  mx-auto flex-col gap-4 border-2 border-lime-400 shadow-2xl p-4 bg-gray-900 rounded-xl font-[sora] mt-4 "
        >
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
              ref={emailRef}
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
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter Your Password"
              required
              shadow
            />
          </div>
          <button onClick={() => setShowPassword(!showPassword)}
          className='absolute top-62 left-69'
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          <div
            onClick={handleForgotPassword}
            className="text-blue-600 text-xs underline font-bold cursor-pointer"
          >
            Forgot password?
          </div>
          <Button type="submit">Login</Button>
          <div className="inline-flex items-center justify-center w-full">
            <hr className="w-64 h-px bg-gray-200 border-0 dark:bg-gray-700" />
            <span className="absolute mr-10 font-medium text-gray-900 -translate-x-1/2 bg-white left-1/2 dark:text-white dark:bg-gray-900">
              or
            </span>
          </div>
          <Button
            type="submit"
            onClick={handleGoogleSignIn}
            className="flex items-center gap-2"
          >
            <FcGoogle /> Login With Google
          </Button>
          <p className="text-[10px] text-white font-semibold text-center">
            Don't have an account? Please
            <Link to="/register" className="text-blue-600 underline ">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;