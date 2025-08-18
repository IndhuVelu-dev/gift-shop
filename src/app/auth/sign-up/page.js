'use client';
import React, { useState } from 'react';
import { auth } from '../../../lib/firbase'; // adjust path if needed
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      // Create user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Send verification email
      await sendEmailVerification(user);

      // Show success snackbar
      setSnackbar({
        open: true,
        message: "Signup successful ✅ Check your email to verify your account",
        severity: "success"
      });

      // Clear form
      setEmail('');
      setPassword('');
      setRole('user');

      // Redirect to login after short delay
      setTimeout(() => {
        router.push('/login-form');
      }, 1500);

    } catch (err) {
      // Handle errors like duplicate email
      let errorMessage = err.message;
      if (err.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already in use. Please log in.';
      } else if (err.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      } else if (err.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters.';
      }

      setSnackbar({
        open: true,
        message: errorMessage,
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
          Create an Account
        </h2>

        <form onSubmit={handleSignUp} className="space-y-5">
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

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-light)] mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="w-full px-4 py-2 border border-[var(--theme-border)] rounded-lg 
                         bg-[var(--theme-background)] focus:ring-2 focus:ring-[var(--theme-primary)] focus:outline-none"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[var(--theme-primary)] text-white py-2 rounded-lg 
                       hover:bg-[var(--theme-primary-dark)] transition duration-200 font-semibold"
          >
            Sign Up
          </button>
        </form>

        {/* Already have an account */}
        <p className="text-center text-sm text-[var(--theme-text-light)] mt-6">
          Already have an account?{' '}
          <Link href="/login-form" className="text-[var(--theme-accent)] hover:underline">
            Log In
          </Link>
        </p>
      </div>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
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

export default SignUp;
