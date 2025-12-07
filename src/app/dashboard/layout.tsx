'use client';

import { useRouter } from 'next/navigation';
import { getToken, logoutUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import React, { useEffect } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = getToken();

  useEffect(() => {
    if (!token) {
      router.push('/login');
    }
  }, [token, router]);

  if (!token) {
    return null;
  }

  function handleLogout() {
    logoutUser();
    router.push('/login');
  }

  return (
    <div
      className="relative flex flex-col items-center min-h-screen 
                 bg-[#2c1b12] text-white overflow-hidden p-6
                 bg-[url('/coffee.jpg')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 w-full max-w-7xl">
        <header className="flex justify-between items-center py-4 px-0 mb-8">
          <h1 className="text-3xl font-extrabold text-[#fdfcf8]">positions</h1>
          
          <Button
            className="bg-[#a5815a] hover:bg-[#8e6b48] text-white
                       font-semibold shadow-md rounded-md transition-colors"
            onClick={handleLogout}
          >
            Log Out
          </Button>
        </header>

        <main className="flex justify-center w-full">{children}</main>
      </div>
    </div>
  );
}
