import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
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

import Forum from '../Pages/Forum';

import AdminRoute from './AdminRoute';

import TrainerRoute from './TrainerRoute';

import MemberRoute from './MemberRoute';

import NewsletterSubscribers from '../Dashboard/ComponentsOfDashboard/NewsletterSubscribers';
import AllTrainers from '../Dashboard/ComponentsOfDashboard/AllTrainers';
import AppliedTrainers from '../Dashboard/ComponentsOfDashboard/AppliedTrainers';
import AppliedTrainerDetails from '../Dashboard/ComponentsOfDashboard/AppliedTrainerDetails';
import Balance from '../Dashboard/ComponentsOfDashboard/Balance';
import AddClass from '../Dashboard/ComponentsOfDashboard/AddClass';
import AddForum from '../Dashboard/ComponentsOfDashboard/AddForum';
import ManageSlots from '../Dashboard/ComponentsOfDashboard/ManageSlots';
import AddSlot from '../Dashboard/ComponentsOfDashboard/AddSlot';
import ActivityLog from '../Dashboard/ComponentsOfDashboard/ActivityLog';
import Profile from '../Dashboard/ComponentsOfDashboard/Profile';
import BookedTrainer from '../Dashboard/ComponentsOfDashboard/BookedTrainer';
import ApplyTrainerForm from '../Dashboard/ComponentsOfDashboard/ApplyTrainerForm';
import ForumDetail from '../Pages/ForumDetails';
import ErrorPage from '../Components/ErrorPage';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <ErrorPage />,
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
          fetch(`https://fitforge-sage.vercel.app/allTrainer/${params.id}`),
        errorElement: <ErrorPage />,
        Component: TrainerDetails,
      },
      {
        path: '/trainer/:id',
        hydrateFallbackElement: (
          <span className="loading loading-ball loading-xs"></span>
        ),
        loader: ({ params }) =>
          fetch(`https://fitforge-sage.vercel.app/trainer/${params.id}`),
        errorElement: <ErrorPage />,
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
          if (!trainerId) throw new Error('Trainer ID is required');
          return fetch(`https://fitforge-sage.vercel.app/trainer/${trainerId}`);
        },
        errorElement: <ErrorPage />,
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
        path: '/forum/:id',
        Component: ForumDetail,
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
    path: '/dashboard',
    Component: DashboardLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'admin/newsletter-subscribers',
        element: (
          <PrivateRoute>
            <NewsletterSubscribers />
          </PrivateRoute>
        ),
      },
      {
        path: 'admin/all-trainers',
        element: (
          <AdminRoute>
            <AllTrainers />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/applied-trainers',
        element: (
          <AdminRoute>
            <AppliedTrainers />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/applied-trainer/:id',
        element: (
          <AdminRoute>
            <AppliedTrainerDetails />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/balance',
        element: (
          <AdminRoute>
            <Balance />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/add-class',
        element: (
          <AdminRoute>
            <AddClass />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/add-forum',
        element: (
          <AdminRoute>
            <AddForum />
          </AdminRoute>
        ),
      },
      {
        path: 'trainer/manage-slots',
        element: (
          <TrainerRoute>
            <ManageSlots />
          </TrainerRoute>
        ),
      },
      {
        path: 'trainer/add-slot',
        element: (
          <TrainerRoute>
            <AddSlot />
          </TrainerRoute>
        ),
      },
      {
        path: 'trainer/add-forum',
        element: (
          <TrainerRoute>
            <AddForum />
          </TrainerRoute>
        ),
      },
      {
        path: 'member/activity-log',
        element: (
          <MemberRoute>
            <ActivityLog />
          </MemberRoute>
        ),
      },
      {
        path: 'member/profile',
        element: (
          <MemberRoute>
            <Profile />
          </MemberRoute>
        ),
      },
      {
        path: 'member/booked-trainer',
        element: (
          <MemberRoute>
            <BookedTrainer />
          </MemberRoute>
        ),
      },
      {
        path: 'member/apply-trainer',
        element: (
          <MemberRoute>
            <ApplyTrainerForm />
          </MemberRoute>
        ),
      },
      {
        path: '*',
        element: (
          <PrivateRoute>
            <Navigate to="/dashboard/admin/newsletter-subscribers" />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
