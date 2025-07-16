import React, { useContext, useState } from 'react';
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
import { Menu, X } from 'lucide-react';
import { House } from 'lucide-react';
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
import logo from '/generated-image.png';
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
import { Helmet } from 'react-helmet-async';

const DashboardLayout = () => {
  const { user, loading, isAdmin, isTrainer, isMember, signOutUser } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  // Fetch user info to ensure role is up-to-date
  const { isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const token = localStorage.getItem('jwtToken');
      if (!token) throw new Error('No token found');
      const response = await axios.get('https://fitforge-sage.vercel.app/me', {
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
          label: 'Newsletter',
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
          label: 'Applications',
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
          label: 'Add Class',
          icon: <PlusCircleIcon className="w-5 h-5" />,
          description: 'Create new classes',
        },
        {
          path: '/dashboard/admin/add-forum',
          label: 'Add Post',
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
          label: 'Add Slot',
          icon: <PlusCircleIcon className="w-5 h-5" />,
          description: 'Create new slots',
        },
        {
          path: '/dashboard/trainer/add-forum',
          label: 'Add Post',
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
    <>
      <Helmet>
        <title>Dashboard||FitForge</title>
      </Helmet>
      <div className="min-h-screen bg-black text-lime-100 font-[Inter]">
        {/* Mobile Header */}
        <header className="bg-gray-800 shadow-lg text-lime-100 md:mx-26 rounded-b-2xl md:rounded-2xl md:mt-0 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <button
                  className="md:hidden p-1 text-gray-200"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                  {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <Link to="/" className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      <img src={logo} className="w-8 h-8" alt="FitForge Logo" />
                    </span>
                  </div>
                  <div>
                    <h1 className="text-xl md:text-2xl font-bold text-lime-200 font-[sora]">
                      FitForge
                    </h1>
                    <p className="text-xs md:text-sm text-gray-100">
                      Dashboard
                    </p>
                  </div>
                </Link>
                <Link to="/">
                  {' '}
                  <House />
                </Link>
              </div>

              {/* Desktop Search */}
              <div className="hidden md:block relative flex-1 max-w-md mx-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Mobile Search Toggle */}
              <button
                className="md:hidden p-2 text-gray-200"
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              >
                <Search size={20} />
              </button>

              {/* Mobile Search Bar */}
              {isMobileSearchOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-gray-800 p-3 shadow-lg">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      autoFocus
                    />
                    <button
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      onClick={() => setIsMobileSearchOpen(false)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              )}

              <div className="hidden md:flex items-center space-x-4">
                {/* Notifications */}
                <button className="relative p-2 text-gray-200 hover:text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>

                {/* Settings */}
                <button className="p-2 text-gray-200 hover:text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 pl-4 border-l border-gray-600">
                  <div className="text-right hidden md:block">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-semibold text-gray-200">
                        {user?.displayName || user?.name || 'User'}
                      </p>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${roleBadge.color}`}
                      >
                        {roleBadge.text}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300">{user?.email}</p>
                  </div>
                  <div className="relative">
                    <UserCircleIcon className="w-8 h-8 text-gray-200" />
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-200 hover:text-red-500 hover:bg-gray-700 rounded-lg transition-colors hidden md:block"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Profile Icon */}
              <div className="md:hidden flex items-center space-x-2">
                <button className="p-1 text-gray-200">
                  <Bell className="w-5 h-5" />
                </button>
                <div className="relative">
                  <UserCircleIcon className="w-8 h-8 text-gray-200" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex max-w-7xl mx-auto">
          {/* Sidebar - Mobile Overlay */}
          <div
            className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity md:hidden ${
              isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsSidebarOpen(false)}
          ></div>

          {/* Sidebar */}
          <aside
            className={`w-72 bg-gray-800 shadow-2xl h-screen fixed md:sticky md:top-0 z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="p-4 md:p-6 h-full flex flex-col">
              <div className="mb-6 flex items-center justify-between md:hidden">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                    <img src={logo} className="w-8 h-8" alt="FitForge Logo" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-lime-200">
                      FitForge
                    </h1>
                    <p className="text-xs text-gray-100">Dashboard</p>
                  </div>
                </div>
                <button
                  className="p-1 text-gray-200"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="space-y-2 flex-1 overflow-y-auto">
                {getNavLinks().map(link => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `group flex items-center space-x-3 p-3 md:p-4 rounded-xl transition-all duration-200 ${
                        isActive
                          ? `bg-gradient-to-r ${getRoleColor()} text-white shadow-lg`
                          : 'text-white hover:bg-lime-600 hover:text-white'
                      }`
                    }
                    onClick={() => setIsSidebarOpen(false)}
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

              {/* Mobile User Info */}
              <div className="mt-auto pt-4 border-t border-gray-700 md:hidden">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <UserCircleIcon className="w-10 h-10 text-gray-200" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-semibold text-gray-200">
                        {user?.displayName || user?.name || 'User'}
                      </p>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${roleBadge.color}`}
                      >
                        {roleBadge.text}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 truncate">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-200 hover:text-red-500"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 md:p-6 md:ml-0 text-orange-900">
            <div className="bg-gray-800 p-4 md:p-6 rounded-2xl shadow-xl min-h-[calc(100vh-120px)]">
              <Routes>
                {isAdmin && (
                  <>
                    <Route
                      path="/admin/newsletter-subscribers"
                      element={<NewsletterSubscribers />}
                    />
                    <Route
                      path="/admin/all-trainers"
                      element={<AllTrainers />}
                    />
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
                      element={<ApplyTrainerForm />}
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
    </>
  );
};

export default DashboardLayout;
