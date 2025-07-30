# FitForge Frontend

![FitForge](https://github.com/Programming-Hero-Web-Course4/b11a12-client-side-abedinalways/blob/main/Screenshot%202025-07-16%20223444.png)

The frontend of **FitForge**, a fitness platform, provides a responsive and user-friendly interface for members to apply as trainers, view their application status, and interact with fitness-related features. Built with React and styled with Material Tailwind, it ensures a seamless experience across devices.
FitForge Client-side
The frontend of FitForge, a fitness platform, provides a responsive and user-friendly interface for members to apply as trainers, view their application status, and interact with fitness-related features. Built with React and styled with Material Tailwind, it ensures a seamless experience across devices.

Table of Contents

Features
Tech Stack
Prerequisites
Installation
Usage
Project Structure
Contributing
License

Live Link https://fitforge-5c5d1.web.app



Features:

Trainer Application Form: Submit detailed trainer applications with specialization, experience, certifications, and availability.
Activity Log: Displays application statuses (pending, approved, rejected) with details like rejection reasons.
Secure Authentication: Integrates Firebase Authentication for email/password and Google Sign-In.
Responsive UI: Modern, mobile-friendly design using Material Tailwind and Heroicons.
Real-time Data: Uses Tanstack Query for efficient API data fetching and caching.
Notifications: React Hot Toast for user-friendly success/error messages.


Tech Stack

Framework: React.js
Routing: React Router
State Management: Tanstack Query
Styling: Material Tailwind, Tailwind CSS
Icons: Heroicons
Notifications: React Hot Toast
HTTP Client: Axios
Authentication: Firebase Authentication


Prerequisites

Node.js (v16 or higher)
npm or Yarn
Firebase project with Authentication enabled (email/password and Google Sign-In)


Installation

Clone the Repository:git clone https://github.com/Programming-Hero-Web-Course4/b11a12-client-side-abedinalways.git
cd fitforge-frontend


Install Dependencies:npm install react react-dom react-router-dom @tanstack/react-query axios react-hot-toast @material-tailwind/react @heroicons/react


Set Up Firebase:
Create a Firebase project at console.firebase.google.com.
Enable Email/Password and Google Sign-In providers.
Add your Firebase config to src/Firebase/firebase.init.js:import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);




Set Up Environment Variables:
Create a .env file in the root directory:VITE_API_URL=http://localhost:3000


Ensure the VITE_API_URL points to your backend API.


Start the Development Server:npm run dev


Access the app at http://localhost:5173 (or the port shown in the console).




Usage

Sign Up / Log In:
Use the login page to sign in with email/password or Google.
The app exchanges Firebase tokens for a custom JWT stored in localStorage.


Apply as Trainer:
Navigate to /dashboard/member/apply-trainer.
Fill out the form with specialization, experience, certifications, bio, available days/times, and salary expectation.


View Activity Log:
Go to /dashboard/member/activity-log to see your application history.


Responsive Design:
Test the UI on different devices to ensure responsiveness.




Project Structure
fitforge-frontend/
├── public/               # Static assets
├── src/
│   ├── Components/       # Reusable React components
│   ├── Dashboard/        # Dashboard-related components (e.g., ApplyTrainerForm, ActivityLog)
│   ├── Firebase/         # Firebase configuration and initialization
│   ├── App.jsx           # Main app component
│   ├── index.jsx         # Entry point
│   └── ...               # Other components and utilities
├── .env                  # Environment variables
├── package.json          # Dependencies and scripts
└── README.md             # This file


Contributing
Contributions are welcome! To contribute:

Fork the repository.
Create a feature branch: git checkout -b feature/your-feature.
Commit changes: git commit -m "Add your feature".
Push to the branch: git push origin feature/your-feature.
Open a pull request with a clear description.



