'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Simple validation
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSuccess('Registration successful! Please check your email to verify your account.');
    setLoading(false);
    
    // Optionally redirect after a few seconds or let them click login
    // setTimeout(() => router.push('/login'), 3000);
  };

  const handleGoogleSignup = async () => {
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-6 h-6 bg-black rounded-sm"></div>
          <h1 className="text-xl font-semibold text-gray-800">Manoshanti</h1>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold text-gray-800">
          Create an account ✨
        </h2>
        <p className="text-gray-500 text-sm mt-2 mb-6">
          Join us to make your Mental Health easy
        </p>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-left">
            {error}
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm text-left">
            {success}
          </div>
        )}

        {/* Google Button */}
        <button
          type="button"
          disabled={loading}
          className="w-full border rounded-lg py-2 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleGoogleSignup}
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-sm font-medium text-gray-700">
            Sign up with Google
          </span>
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-300" />
          <span className="text-gray-400 text-sm">or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              placeholder="name@work-email.com"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters.</p>
          </div>

          <button
            type="submit"
            disabled={loading || !!success}
            className="w-full bg-indigo-400 hover:bg-indigo-500 text-white py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Creating account...' : 'Sign up with email'}
          </button>
        </form>

        {/* Login */}
        <p className="text-sm text-gray-500 mt-5">
          Already have an account?{' '}
          <button
            onClick={() => router.push('/login')}
            className="text-indigo-500 hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
