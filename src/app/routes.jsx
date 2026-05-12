import { createBrowserRouter, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Events from './pages/Events';
import Scanner from './pages/Scanner';
import Leaderboard from './pages/Leaderboard';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Feedback from './pages/Feedback';
import NotFound from './components/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/signup',
    element: <Signup />
  },
  {
    path: '/',
    element: <ProtectedRoute><Layout /></ProtectedRoute>,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'admin',
        element: <AdminDashboard />
      },
      {
        path: 'events',
        element: <Events />
      },
      {
        path: 'scanner',
        element: <Scanner />
      },
      {
        path: 'leaderboard',
        element: <Leaderboard />
      },
      {
        path: 'notifications',
        element: <Notifications />
      },
      {
        path: 'profile',
        element: <Profile />
      },
      {
        path: 'settings',
        element: <Settings />
      },
      {
        path: 'feedback',
        element: <Feedback />
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
]);