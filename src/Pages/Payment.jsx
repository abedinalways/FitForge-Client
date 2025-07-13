import React, { use, useState } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import {
  Card,
  CardBody,
  Typography,
  Button,
  Input,
  Textarea,
} from '@material-tailwind/react';
import axios from 'axios';
import { AuthContext } from '../Context/AuthContext';
import { Label } from 'flowbite-react';

const Payment = () => {
  const trainerData = useLoaderData(); 
  const [searchParams] = useSearchParams();
  const { user } = use(AuthContext);
  
  const slot = searchParams.get('slot');
  const packageId = searchParams.get('package');
  const packageName = searchParams.get('packageName');
  const price = searchParams.get('price');

  // Form data state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
   
  });

  // Form input change handler
  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Payment submit handler
  const handlePaymentSubmit = async e => {
    e.preventDefault();

    try {
      const paymentData = {
        trainerId: trainerData._id,
        trainerName: trainerData.name,
        slot: slot,
        packageId: packageId,
        packageName: packageName,
        price: price,
        customerInfo: formData,
        paymentDate: new Date().toISOString(),
        status: 'pending',
      };

      const response = await axios.post(
        'http://localhost:3000/payment-booking',
        paymentData
      );

      if (response.data.success) {
        alert('Payment request submitted successfully!');
        
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen  text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-8 font-[Mulish]">
          Payment Details
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gray-800 text-white">
            <CardBody className="p-6">
              <Typography
                variant="h4"
                className="mb-6 text-center text-lime-400"
              >
                Booking Summary
              </Typography>

              {/* Trainer Info */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={trainerData.photo}
                    alt={trainerData.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <Typography variant="h5" className="text-lime-300">
                      {trainerData.name}
                    </Typography>
                    <Typography className="text-gray-300">
                      Certified Trainer
                    </Typography>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gray-600 pb-2">
                  <Typography className="text-gray-300">
                    Selected Slot:
                  </Typography>
                  <Typography className="text-lime-300 font-semibold">
                    {slot}
                  </Typography>
                </div>

                <div className="flex justify-between items-center border-b border-gray-600 pb-2">
                  <Typography className="text-gray-300">Package:</Typography>
                  <Typography className="text-lime-300 font-semibold">
                    {packageName}
                  </Typography>
                </div>

                <div className="flex justify-between items-center border-b border-gray-600 pb-2">
                  <Typography className="text-gray-300">
                    Monthly Price:
                  </Typography>
                  <Typography className="text-lime-300 font-semibold text-xl">
                    ${price}
                  </Typography>
                </div>

                <div className="flex justify-between items-center border-b border-gray-600 pb-2">
                  <Typography className="text-gray-300">Setup Fee:</Typography>
                  <Typography className="text-lime-300 font-semibold">
                    $0
                  </Typography>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <Typography variant="h5" className="text-white">
                    Total:
                  </Typography>
                  <Typography variant="h5" className="text-lime-400 font-bold">
                    ${price}
                  </Typography>
                </div>
              </div>

              {/* Trainer Expertise */}
              <div className="mt-6">
                <Typography variant="h6" className="mb-2 text-lime-300">
                  Trainer Expertise:
                </Typography>
                <div className="flex flex-wrap gap-2">
                  {trainerData.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-lime-600 text-white px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Right Side - Customer Information Form */}
          <Card className="bg-gray-800 text-white">
            <CardBody className="p-6">
              <Typography
                variant="h4"
                className="mb-6 text-center text-lime-400"
              >
                Your Information
              </Typography>

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div>
                  <Label>Full Name:</Label>
                  <Input
                    name="name"
                    value={user?.displayName}
                    onChange={handleInputChange}
                    readOnly
                    className="text-white"
                    labelProps={{
                      className: 'text-gray-300',
                    }}
                  />
                </div>

                <div>
                  <Label>Email Address:</Label>
                  <Input
                    name="email"
                    type="email"
                    value={user.email}
                    onChange={handleInputChange}
                    readOnly
                    className="text-white"
                    labelProps={{
                      className: 'text-gray-300',
                    }}
                  />
                </div>

                <div>
                  <Label>Phone Number:</Label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                   
                    className="text-white"
                    labelProps={{
                      className: 'text-gray-300',
                    }}
                  />
                </div>

                <div>
                  <Label>Home Address:</Label>
                  <Textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    
                    className="text-white"
                    labelProps={{
                      className: 'text-gray-300',
                    }}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold py-3 mt-6"
                >
                  Proceed to Payment (${price})
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;
