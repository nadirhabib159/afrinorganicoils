'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('afrin');
  const [password, setPassword] = useState('afrin123@#');
  const [error, setError] = useState('');

  // Force strict LTR direction for Admin Login!
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'afrin' && password === 'afrin123@#') {
      localStorage.setItem('sulemani_admin_session', 'authenticated');
      router.push('/admin');
    } else {
      setError('Invalid username or password credentials.');
    }
  };

  return (
    <div dir="ltr" lang="en" className="bg-[#F8FAFC] min-h-screen flex items-center justify-center p-4 font-sans notranslate" translate="no">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-xl space-y-6 border border-slate-200">
        
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center pt-2">
            <img 
              src="/afrin-logo-transparent.png" 
              alt="Afrin Organic Oils" 
              className="h-14 w-auto object-contain" 
            />
          </div>
          <h1 className="text-xl font-serif font-extrabold text-[#0F172A] mt-1">
            Admin Control Suite
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Afrin Organic Oils Storefront & Inventory Management
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-bold text-center border border-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Username or Email</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-3 py-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3.5 rounded-xl font-serif font-bold text-sm shadow-md shadow-blue-500/15 transition-all cursor-pointer"
          >
            Login to Admin Dashboard
          </button>
        </form>

        <div className="pt-2 text-center text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Afrin Organic Oils (SMC-Pvt Ltd) • Okara</span>
        </div>

      </div>
    </div>
  );
}
