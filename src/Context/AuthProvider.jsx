import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';
import toast from 'react-hot-toast';

const API_URL = 'https://fitforge-sage.vercel.app';

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [jwtToken, setJwtToken] = useState(null);
  const [loading, setLoading] = useState(true);

  //Fetch latest user info from backend `/me`
  const fetchUserInfo = async token => {
    try {
      const res = await fetch(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch user info');

      const data = await res.json();
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
    } catch (err) {
      console.error(err.message);
      toast.error('Session expired, please login again');
      handleLogout(); // Force logout if token invalid
    }
  };

  // ✅ Save JWT & Fetch user
  const saveTokenAndFetchUser = async token => {
    setJwtToken(token);
    localStorage.setItem('jwtToken', token);
    await fetchUserInfo(token);
  };

  // ✅ Load from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      setJwtToken(token);
      setUser(JSON.parse(storedUser));
      fetchUserInfo(token); // refresh role from backend
    }
    setLoading(false);
  }, []);

  // ✅ Firebase Auth observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async firebaseUser => {
      if (firebaseUser) {
        try {
          const idToken = await firebaseUser.getIdToken();
          const res = await fetch(`${API_URL}/auth/firebase`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken }),
          });

          const data = await res.json();
          if (!res.ok)
            throw new Error(data.error || 'Failed to exchange Firebase token');

          await saveTokenAndFetchUser(data.token);
          toast.success(`Welcome, ${data.user.name || data.user.email}!`);
        } catch (error) {
          console.error('Firebase login error:', error.message);
          toast.error(error.message);
          handleLogout();
        }
      } else {
        handleLogout();
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Create user with email/password
  const createUser = async (email, password) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const idToken = await userCredential.user.getIdToken();

      const res = await fetch(`${API_URL}/auth/firebase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      await saveTokenAndFetchUser(data.token);
      toast.success('Account created successfully!');
    } catch (err) {
      console.error(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Sign in with email/password
  const signInUser = async (email, password) => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const idToken = await userCredential.user.getIdToken();

      const res = await fetch(`${API_URL}/auth/firebase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      await saveTokenAndFetchUser(data.token);
      toast.success(`Welcome back, ${data.user.name || data.user.email}!`);
    } catch (err) {
      console.error(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Google Sign-In
  const googleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const idToken = await userCredential.user.getIdToken();

      const res = await fetch(`${API_URL}/auth/firebase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Google sign-in failed');

      await saveTokenAndFetchUser(data.token);
      toast.success(`Welcome, ${data.user.name || data.user.email}!`);
    } catch (err) {
      console.error(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Logout
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setJwtToken(null);
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('user');
  };

  // ✅ Role helpers
  const role = user?.role;
  const isAdmin = role === 'admin';
  const isTrainer = role === 'trainer';
  const isMember = role === 'member';

  const userInfo = {
    loading,
    user,
    jwtToken,
    role,
    isAdmin,
    isTrainer,
    isMember,
    createUser,
    signInUser,
    googleSignIn,
    signOutUser: handleLogout,
  };

  return (
    <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
