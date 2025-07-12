import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Layout/Home';
import Login from '../Components/Login';
import Register from '../Components/Register';
import AllTrainer from '../Pages/AllTrainer';
import TrainerDetails from '../Components/TrainerDetails';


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
        loader: ({ params }) => fetch(`http://localhost:3000/allTrainer/${params.id}`),
        Component:TrainerDetails,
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