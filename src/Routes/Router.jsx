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
import AllClasses from '../Pages/AllClasses';
import DashboardLayout from '../Layout/DashboardLayout';
import Dashboard from '../Dashboard/Dashboard';
import Forum from '../Pages/Forum';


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
        path: '/payment',
        hydrateFallbackElement: (
          <span className="loading loading-ball loading-xs"></span>
        ),
        loader: ({ request }) => {
          const url = new URL(request.url);
          const trainerId = url.searchParams.get('trainerId');

          if (!trainerId) {
            throw new Error('Trainer ID is required');
          }

          return fetch(`http://localhost:3000/trainer/${trainerId}`);
        },
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
      {
        path: '/allClasses',
        Component: AllClasses,
      },
      {
        path: '/forum',
        Component: Forum,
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
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      {
        path: '/dashboard',
        Component: Dashboard,
      },
    ],
  },
]);

export default router;