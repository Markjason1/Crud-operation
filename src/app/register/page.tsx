'use client';

import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { API_BASE } from '@/lib/config';

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [cpNumber, setCpNumber] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!username || !password || !cpNumber)
      return setError('Please fill in all fields.');

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, cp_number: cpNumber }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message);

      router.push('/login');
    } catch {
      setError('An unexpected error occurred.');
    }
  }

  return (
    <div className="relative flex items-center justify-center h-screen bg-[url('/coffee.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/60" />

      <Card className="relative z-10 w-full max-w-sm p-8 rounded-lg bg-[#fdfcf8] shadow-xl shadow-[#4a2c16]/70 text-[#3b2a1c]">
        <CardContent>
          <p className="text-sm font-medium mb-1 text-center text-[#a5815a]">
            Get Started
          </p>

          <h1 className="text-3xl font-extrabold mb-6 text-center">
            Join the Cafe
          </h1>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="text-[#3b2a1c] placeholder:text-[#a5815a]"
            />

            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="text-[#3b2a1c] placeholder:text-[#a5815a]"
            />

            <Input
              type="tel"
              placeholder="Contact Number (e.g. 09123456789)"
              value={cpNumber}
              onChange={(e) => setCpNumber(e.target.value)}
              className="text-[#3b2a1c] placeholder:text-[#a5815a]"
            />

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button className="w-full bg-[#a5815a] hover:bg-[#8e6b48] text-white text-lg font-semibold shadow-lg">
              Sign Me Up
            </Button>
          </form>

          <Button
            variant="link"
            className="mt-4 w-full text-[#a5815a] hover:text-[#8e6b48]"
            onClick={() => router.push('/login')}
          >
            Already Caffeinated? Back to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
