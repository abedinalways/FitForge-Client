import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './Routes/Router.jsx'
import { ThemeProvider } from '@material-tailwind/react'
import { Toaster } from 'react-hot-toast';
import AuthProvider from './Context/AuthProvider.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <ThemeProvider>
      <RouterProvider router={router}></RouterProvider>
      <Toaster position="top-center" reverseOrder={false} />
    </ThemeProvider>
    </AuthProvider>
  </StrictMode>
);
