import { Button, Checkbox, Label, TextInput } from 'flowbite-react';
import { Link, useNavigate } from 'react-router';
import { FaRegUser } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import Lottie from 'lottie-react';
import lottie from '../assets/lottie.json';
import { use, useEffect, useState } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { AuthContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';
import { updateProfile } from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';
export default function Register() {
  const { createUser, user, googleSignIn } = use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user) {
      navigate('/')
    }
  },[user, navigate])

  const handleRegister = e => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    setPasswordError('');
    if (!terms) {
      toast.error('please accept our terms & conditions');
      return;
    }
    // password verify
    const validatePassword = password => {
      if (password.length < 6) {
        return 'Password must be at least 6 characters long.';
      }
      if (!/[a-z]/.test(password)) {
        return 'Password must contain at least one lowercase letter.';
      }
      if (!/[A-Z]/.test(password)) {
        return 'Password must contain at least one uppercase letter.';
      }
      return '';
    };

    const passwordValidationError = validatePassword(password);
    if (passwordValidationError) {
      setPasswordError(passwordValidationError);
      return;
    }

    //create user
    createUser(email, password)
      .then(result => {
        console.log(result);

        // get user profile
        updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: photoURL,
        })
          .then(() => {
            toast.success('Registration successful!');
            navigate('/');
          })
          .catch(error => {
            toast.error(error.message);
          });
      })
      .catch(error => toast.error(error.message));
  };
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then(result => {
        console.log('Logged in with Google:', result);
        toast.success('Logged in with Google!');
        navigate('/');
      })
      .catch(error => {
        console.error('Google sign-in error:', error.message);
        toast.error(error.message);
      });
  };

  return (
    <div className="flex items-center relative">
      <div className="relative flex-1 hidden md:block ml-10 w-sm">
        <Lottie animationData={lottie} loop={true} />
      </div>
      <div className="md:flex-2 mx-auto  relative ">
        <form
          onSubmit={handleRegister}
          className="flex max-w-sm mx-auto flex-col gap-4 border-2 border-lime-400 shadow-2xl p-4 bg-gray-900 rounded-xl font-[sora] mt-4 "
        >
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
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-106 left-116"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          <div className="flex items-center gap-2">
            <Checkbox id="agree" name="terms" required />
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
          {passwordError && (
            <p className="text-red-500 text-xs italic">{passwordError}</p>
          )}
          <div className="inline-flex items-center justify-center w-full">
            <hr className="w-64 h-px bg-gray-200 border-0 dark:bg-gray-700" />
            <span className="absolute mr-10 font-medium text-gray-900 -translate-x-1/2 bg-white left-1/2 dark:text-white dark:bg-gray-900">
              or
            </span>
          </div>
          <Button onClick={handleGoogleSignIn} type="submit" className="flex items-center gap-2">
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
