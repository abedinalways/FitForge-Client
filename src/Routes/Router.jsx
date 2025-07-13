import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Layout/Home';
import Login from '../Components/Login';
import Register from '../Components/Register';
import AllTrainer from '../Pages/AllTrainer';
import TrainerDetails from '../Components/TrainerDetails';
import PrivateRoute from './PrivateRoute';
import TrainerBooking from '../Pages/TrainerBooking';
import Payment from '../Pages/Payment';


const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        path: '/',
        Component: Home,
      },
      {
        path: '/allTrainer',
        Component: AllTrainer,
      },
      {
        path: '/allTrainer/:id',
        hydrateFallbackElement: (
          <span className="loading loading-ball loading-xs"></span>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/allTrainer/${params.id}`),
        Component: TrainerDetails,
      },
      {
        path: '/trainer/:id',
        hydrateFallbackElement: (
          <span className="loading loading-ball loading-xs"></span>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/trainer/${params.id}`),
        element: (
          <PrivateRoute>
            <TrainerBooking />
          </PrivateRoute>
        ),
      },
      {
        path: '/paymentDetail/:id',
        hydrateFallbackElement: (
          <span className="loading loading-ball loading-xs"></span>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/paymentDetail/${params.id}`),
        element: (
          <PrivateRoute>
            <Payment/>
          </PrivateRoute>
        ),
      },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/register',
        Component: Register,
      },
    ],
  },
]);

export default router;