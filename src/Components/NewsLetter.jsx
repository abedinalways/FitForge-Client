import axios from 'axios';
import { Button, Checkbox, Label, TextInput } from 'flowbite-react';
import React from 'react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
const NewsLetter = () => {
  const handleSubscriber = async e => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    const subscriber = { name, email };
    try {
      const res = await axios.post(
        'https://fitforge-sage.vercel.app/subscriber',
        subscriber
      );
      if (res.data.insertedId) {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'You have Sucessfully Subscribed',
          showConfirmButton: false,
          timer: 1500,
        });
        form.reset();
      } else {
        toast.error('Subscription failed. Please try again.');
      }
    } catch (error) {
      if (!error.response || error.response.status !== 401) {
        toast.error('Failed to Subscribe. Please try again.');
      }
    }
  };
  return (
    <div className="flex flex-col justify-center items-center mt-12 mb-6">
      <h1 className=" font-[Mulish] font-extrabold text-center md:text-5xl text-white">
        Subscribe to Our Newsletter
      </h1>
      <p>
        Stay updated with the latest fitness articles, tips, and challenges.
      </p>
      <form
        onSubmit={handleSubscriber}
        className="flex max-w-md flex-col gap-4 px-6 py-8 md:px-12 md:py-10 rounded-2xl shadow-2xl bg-gray-800 font-[suse]"
      >
        <div className="flex gap-8 items-center justify-center">
          <div>
            <Label htmlFor="email1">Your Email </Label>
          </div>
          <TextInput
            id="email1"
            type="email"
            name="email"
            placeholder="name@gmail.com"
            required
            className="w-60"
          />
        </div>
        <div className="flex gap-8 items-center justify-center">
          <div>
            <Label htmlFor="name1">Your Name</Label>
          </div>
          <TextInput
            id="name1"
            type="text"
            name="name"
            placeholder="your name"
            required
            className="w-60"
          />
        </div>
        <Button type="submit" className="w-60 ml-27">
          Submit
        </Button>
      </form>
    </div>
  );
};
export default NewsLetter;
