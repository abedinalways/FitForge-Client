import React, { useContext } from 'react';
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  Link,
} from 'react-router';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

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
import logo from '/generated-image.png'
import {
  UserCircleIcon,
  HomeIcon,
  NewspaperIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  PlusCircleIcon,
  CalendarIcon,
  UserIcon,
  BookOpenIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/solid';
import { AuthContext } from '../Context/AuthContext';
import { LogOut, Bell, Settings, Search } from 'lucide-react';
import ApplyTrainerForm from '../Dashboard/ComponentsOfDashboard/ApplyTrainerForm';

const DashboardLayout = () => {
  const { user, loading, isAdmin, isTrainer, isMember, signOutUser } =
    useContext(AuthContext);
  const navigate = useNavigate();

  // Fetch user info to ensure role is up-to-date
  const { isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      if (!token) throw new Error('No token found');
      const response = await axios.get('http://localhost:3000/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    },
    onSuccess: data => {
      if (data.role !== user?.role) {
        localStorage.setItem('user', JSON.stringify(data));
      }
    },
    onError: err => {
      console.error('User fetch error:', err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        toast.error('Unauthorized access. Please log in again.');
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('user');
        signOutUser();
        navigate('/login');
      }
    },
    enabled: !!user,
  });

  if (loading || userLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-2xl shadow-2xl">
          <div className="flex items-center space-x-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <div className="text-xl text-gray-700 font-medium">
              Loading Dashboard...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  // Sidebar navigation based on role
  const getNavLinks = () => {
    const baseLinks = [
      {
        path: '/dashboard/member/profile',
        label: 'Profile',
        icon: <UserIcon className="w-5 h-5" />,
        description: 'Manage your profile',
      },
    ];

    if (isAdmin) {
      return [
        ...baseLinks,
        {
          path: '/dashboard/admin/newsletter-subscribers',
          label: 'Newsletter Subscribers',
          icon: <NewspaperIcon className="w-5 h-5" />,
          description: 'Manage subscribers',
        },
        {
          path: '/dashboard/admin/all-trainers',
          label: 'All Trainers',
          icon: <UserGroupIcon className="w-5 h-5" />,
          description: 'View all trainers',
        },
        {
          path: '/dashboard/admin/applied-trainers',
          label: 'Applied Trainers',
          icon: <ClipboardDocumentListIcon className="w-5 h-5" />,
          description: 'Review applications',
        },
        {
          path: '/dashboard/admin/balance',
          label: 'Balance',
          icon: <CurrencyDollarIcon className="w-5 h-5" />,
          description: 'Financial overview',
        },
        {
          path: '/dashboard/admin/add-class',
          label: 'Add New Class',
          icon: <PlusCircleIcon className="w-5 h-5" />,
          description: 'Create new classes',
        },
        {
          path: '/dashboard/admin/add-forum',
          label: 'Add Forum Post',
          icon: <BookOpenIcon className="w-5 h-5" />,
          description: 'Create forum posts',
        },
      ];
    } else if (isTrainer) {
      return [
        ...baseLinks,
        {
          path: '/dashboard/trainer/manage-slots',
          label: 'Manage Slots',
          icon: <CalendarIcon className="w-5 h-5" />,
          description: 'Manage training slots',
        },
        {
          path: '/dashboard/trainer/add-slot',
          label: 'Add New Slot',
          icon: <PlusCircleIcon className="w-5 h-5" />,
          description: 'Create new slots',
        },
        {
          path: '/dashboard/trainer/add-forum',
          label: 'Add Forum Post',
          icon: <BookOpenIcon className="w-5 h-5" />,
          description: 'Create forum posts',
        },
      ];
    } else if (isMember) {
      return [
        ...baseLinks,
        {
          path: '/dashboard/member/activity-log',
          label: 'Activity Log',
          icon: <ChartBarIcon className="w-5 h-5" />,
          description: 'View your activities',
        },
        {
          path: '/dashboard/member/apply-trainer',
          label: 'Apply as Trainer',
          icon: <AcademicCapIcon className="w-5 h-5" />,
          description: 'Become a trainer',
        },
        {
          path: '/dashboard/member/booked-trainer',
          label: 'Booked Trainer',
          icon: <UserGroupIcon className="w-5 h-5" />,
          description: 'Your bookings',
        },
      ];
    }
    return baseLinks;
  };

  const handleLogout = () => {
    signOutUser();
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const getRoleColor = () => {
    if (isAdmin) return 'from-red-500 to-red-600';
    if (isTrainer) return 'from-green-500 to-green-600';
    return 'from-blue-500 to-blue-600';
  };

  const getRoleBadge = () => {
    if (isAdmin) return { text: 'Admin', color: 'bg-red-100 text-red-800' };
    if (isTrainer)
      return { text: 'Trainer', color: 'bg-green-100 text-green-800' };
    return { text: 'Member', color: 'bg-blue-100 text-blue-800' };
  };

  const roleBadge = getRoleBadge();

  return (
    <div className="min-h-screen bg-black text-lime-100 font-[Inter]">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg text-lime-100 md:mx-26 rounded-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  <img src={logo} />
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-lime-200 font-[sora]">FitForge</h1>
                <p className="text-sm text-gray-100">Dashboard</p>
              </div>
            </Link>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>

              {/* Settings */}
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-semibold text-gray-800">
                      {user?.displayName || user?.name || 'User'}
                    </p>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${roleBadge.color}`}
                    >
                      {roleBadge.text}
                    </span>
                  </div>
                  <p className="text-xs text-gray-100">{user?.email}</p>
                </div>
                <div className="relative">
                  <UserCircleIcon className="w-10 h-10 text-gray-100" />
                  <img src={user?.photoURL}/>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-200 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-72 bg-gray-800 shadow-2xl max-h-screen rounded-md text-white">
          <div className="p-6">
            <nav className="space-y-2">
              {getNavLinks().map(link => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `group flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 ${
                      isActive
                        ? `bg-gradient-to-r ${getRoleColor()} text-white shadow-lg transform scale-105`
                        : 'text-white hover:bg-lime-600 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`${
                          isActive
                            ? 'text-white'
                            : 'text-gray-400 group-hover:text-gray-200'
                        }`}
                      >
                        {link.icon}
                      </div>
                      <div className="flex-1">
                        <div
                          className={`font-medium ${
                            isActive ? 'text-white' : 'text-gray-200'
                          }`}
                        >
                          {link.label}
                        </div>
                        <div
                          className={`text-xs ${
                            isActive ? 'text-blue-100' : 'text-gray-200'
                          }`}
                        >
                          {link.description}
                        </div>
                      </div>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10">
          <div className="bg-gray-800 text-amber-800 p-6 rounded-2xl shadow-xl min-h-[calc(100vh-120px)] overflow-hidden">
            <Routes>
              {isAdmin && (
                <>
                  <Route
                    path="/admin/newsletter-subscribers"
                    element={<NewsletterSubscribers />}
                  />
                  <Route path="/admin/all-trainers" element={<AllTrainers />} />
                  <Route
                    path="/admin/applied-trainers"
                    element={<AppliedTrainers />}
                  />
                  <Route
                    path="/admin/applied-trainer/:id"
                    element={<AppliedTrainerDetails />}
                  />
                  <Route path="/admin/balance" element={<Balance />} />
                  <Route path="/admin/add-class" element={<AddClass />} />
                  <Route path="/admin/add-forum" element={<AddForum />} />
                </>
              )}
              {isTrainer && (
                <>
                  <Route
                    path="/trainer/manage-slots"
                    element={<ManageSlots />}
                  />
                  <Route path="/trainer/add-slot" element={<AddSlot />} />
                  <Route path="/trainer/add-forum" element={<AddForum />} />
                </>
              )}
              {isMember && (
                <>
                  <Route
                    path="/member/activity-log"
                    element={<ActivityLog />}
                  />
                  <Route
                    path="/member/apply-trainer"
                    element={<ApplyTrainerForm/>}
                  />
                  <Route path="/member/profile" element={<Profile />} />
                  <Route
                    path="/member/booked-trainer"
                    element={<BookedTrainer />}
                  />
                </>
              )}
              <Route path="/member/profile" element={<Profile />} />
              <Route
                path="*"
                element={
                  <Navigate
                    to={
                      isAdmin
                        ? '/dashboard/admin/newsletter-subscribers'
                        : isTrainer
                        ? '/dashboard/trainer/manage-slots'
                        : '/dashboard/member/activity-log'
                    }
                    replace
                  />
                }
              />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
