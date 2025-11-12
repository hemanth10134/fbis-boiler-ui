import React, { useState } from 'react';
import { UserIcon } from './icons/UserIcon';
import { LockIcon } from './icons/LockIcon';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [userId, setUserId] = useState('demo');
  const [password, setPassword] = useState('password'); // Pre-filled for demo

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userId && password) {
        onLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 font-sans p-4">
      <div className="w-full max-w-4xl flex bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Panel */}
        <div className="w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12 flex-col justify-between hidden md:flex relative">
          <div className="z-10 relative">
            <h1 className="text-4xl font-bold mb-3 tracking-tight">FBIS Portal</h1>
            <p className="text-blue-100 text-lg">Government of Karnataka</p>
          </div>
          <div className="z-10 relative">
            <p className="text-sm font-light text-blue-200">Streamlining industrial safety and compliance through digital innovation.</p>
          </div>
          {/* Abstract shapes for decoration */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 opacity-20 rounded-full -translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-indigo-500 opacity-20 rounded-full translate-x-1/4 translate-y-1/4"></div>
        </div>
        
        {/* Right Panel - Login Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="flex items-center space-x-4 mb-8">
             <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Logo_of_Karnataka.svg/80px-Logo_of_Karnataka.svg.png" 
                alt="Karnataka Logo" 
                className="h-14"
              />
            <div>
              <h2 className="text-3xl font-bold text-slate-800">Login</h2>
              <p className="text-slate-500">Access your FBIS dashboard</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-slate-700 font-medium mb-2" htmlFor="userId">
                User ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <UserIcon />
                </div>
                <input
                    id="userId"
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="border border-slate-300 rounded-lg w-full py-3 px-4 pl-10 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 bg-slate-50"
                    required
                />
              </div>
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-slate-700 font-medium" htmlFor="password">
                        Password
                    </label>
                     <a href="#" className="text-sm text-blue-600 hover:underline font-medium">
                        Forgot Password?
                    </a>
                </div>
              <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <LockIcon />
                </div>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="border border-slate-300 rounded-lg w-full py-3 px-4 pl-10 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 bg-slate-50"
                    required
                />
              </div>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 transform hover:scale-105 shadow-lg"
              >
                LOGIN
              </button>
            </div>
            <p className="text-center text-sm text-slate-500">
                Don't have an account? <a href="#" className="text-blue-600 font-semibold hover:underline">Sign up</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;