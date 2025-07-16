import React, { useState, useContext } from 'react';
import { useLoaderData, useNavigate, useSearchParams } from 'react-router';
import {
  Card,
  CardBody,
  Typography,
  Button,
  Input,
  Textarea,
} from '@material-tailwind/react';
import axios from 'axios';

import { Label } from 'flowbite-react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';
import { AuthContext } from '../Context/AuthContext';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK_KEY);

const CheckoutForm = ({ paymentData, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  const handleSubmit = async event => {
    event.preventDefault();
    setIsProcessing(true);
    setPaymentError(null);

    if (!stripe || !elements) {
      setIsProcessing(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    try {
      // Create payment intent on the backend
      const { data } = await axios.post(
        'https://fitforge-sage.vercel.app/create-payment-intent',
        {
          amount: paymentData.price * 100, // Convert to cents
          currency: 'usd',
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('jwtToken')}`,
          },
        }
      );

      // Confirm payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        data.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: paymentData.customerInfo.name,
              email: paymentData.customerInfo.email,
            },
          },
        }
      );

      if (error) {
        setPaymentError(error.message);
        toast.error(`Payment error: ${error.message}`);
      } else if (paymentIntent.status === 'succeeded') {
        // Payment successful, save to database
        const bookingData = {
          ...paymentData,
          paymentIntentId: paymentIntent.id,
          status: 'completed',
        };

        const bookingResponse = await axios.post(
          'https://fitforge-sage.vercel.app/payment-booking',
          bookingData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('jwtToken')}`,
            },
          }
        );
        console.log('Booking response:', bookingResponse.data); // Debug log
        onSuccess();
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed: ' + error.message);
      setPaymentError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 bg-gray-700 rounded-lg">
        <Label className="text-gray-300 mb-2 block">Card Details:</Label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#ffffff',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </div>

      {paymentError && (
        <div className="text-red-400 text-sm">{paymentError}</div>
      )}

      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        size="lg"
        className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold py-3 mt-6"
      >
        {isProcessing ? 'Processing...' : `Pay $${paymentData.price}`}
      </Button>
    </form>
  );
};

const Payment = () => {
  const trainerData = useLoaderData();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const slot = searchParams.get('slot');
  const packageId = searchParams.get('package');
  const packageName = searchParams.get('packageName');
  const price = searchParams.get('price');

  // Form data state
  const [formData, setFormData] = useState({
    name: user?.displayName || user?.name || '',
    email: user?.email || '',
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

  // Payment success handler
  const handlePaymentSuccess = () => {
    toast.success('Payment successful! Your booking has been confirmed');
    queryClient.invalidateQueries(['bookedTrainer']);
    navigate('/dashboard/member/booked-trainer');
  };

  const paymentData = {
    userId: user?.uid || user?._id || '', // Include user ID for backend filtering
    trainerId: trainerData._id,
    trainerName: trainerData.name,
    slot: slot,
    packageId: packageId,
    packageName: packageName,
    price: parseFloat(price),
    customerInfo: formData,
    paymentDate: new Date().toISOString(),
    status: 'pending',
  };

  return (
    <div className="min-h-screen text-white p-6 font-[raleway]">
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
                  <Typography className="text-gray-300">
                    Payment Date:
                  </Typography>
                  <Typography className="text-lime-300 font-semibold text-xs">
                    {new Date().toLocaleString()}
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
                Payment Information
              </Typography>

              <div className="space-y-4">
                <div>
                  <Label>Full Name:</Label>
                  <Input
                    name="name"
                    value={formData.name}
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
                    value={formData.email}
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
              </div>
              {/* Stripe Payment Form */}
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  paymentData={paymentData}
                  onSuccess={handlePaymentSuccess}
                />
              </Elements>

              {/* Security Info */}
              <div className="mt-4 text-center text-gray-400 text-sm">
                <p>🔒 Your payment information is secure and encrypted</p>
                <p>Powered by Stripe</p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;
