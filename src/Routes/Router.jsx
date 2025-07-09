import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Layout/Home';
import Login from '../Components/Login';
import Register from '../Components/Register';


const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        path: '/',
        Component:Home,
      },
      {
        path: '/login',
        Component:Login,
      },
      {
        path: '/register',
        Component:Register,
      }
    ]
  },
  
])

export default router;