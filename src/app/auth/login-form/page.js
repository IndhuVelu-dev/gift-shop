'use client';
import React, { useState } from 'react';
import { auth } from '../../../lib/firbase'; // adjust path if needed
import { signInWithEmailAndPassword } from "firebase/auth";
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useRouter } from 'next/navigation';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      router.push('/');

      // Email verification check
      if (!user.emailVerified) {
        setSnackbar({
          open: true,
          message: "Please verify your email before logging in ❌",
          severity: "error"
        });
        return;
      }

      console.log("Logged in:", user);

      // ✅ Show success snackbar
      setSnackbar({
        open: true,
        message: "Login successful ✅",
        severity: "success"
      });

      // Clear inputs
      setEmail('');
      setPassword('');

    } catch (err) {
      //  Show error snackbar
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error"
      });
    }
  };

  const handleClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--theme-background-alt)]">
      <div className="w-full max-w-md p-8 bg-[var(--theme-background)] rounded-2xl shadow-lg shadow-[var(--theme-shadow)]">
        <h2 className="text-2xl font-bold text-center text-[var(--theme-primary-dark)] mb-6">
          Log In
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-light)] mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-[var(--theme-border)] rounded-lg 
                         focus:ring-2 focus:ring-[var(--theme-primary)] focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-light)] mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-[var(--theme-border)] rounded-lg 
                         focus:ring-2 focus:ring-[var(--theme-primary)] focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[var(--theme-primary)] text-white py-2 rounded-lg 
                       hover:bg-[var(--theme-primary-dark)] transition duration-200 font-semibold"
          >
            Log In
          </button>
        </form>

        {/* Bottom Link */}
        <p className="text-center text-sm text-[var(--theme-text-light)] mt-6">
          Don’t have an account?{' '}
          <a href="/signup" className="text-[var(--theme-accent)] hover:underline">
            Sign Up
          </a>
        </p>
      </div>

      {/* ✅ Snackbar Component */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default Login;
