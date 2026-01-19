'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as z from 'zod';
import Link from 'next/link';

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setError('');
      loginSchema.parse({ email, password });

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/login`,
        { email, password },
        { withCredentials: true }
      );

      router.push('/Dashboard');
      router.refresh();
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        setError(error.issues[0].message);
      } else if (axios.isAxiosError(error)) {
        const msg = error.response?.data?.message;
        setError(Array.isArray(msg) ? msg[0] : msg || 'Error logging in. Please try again.');
      } else {
        setError('Error logging in. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7E6]">
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-xl w-full max-w-sm">
        <div className="text-center text-2xl font-bold mb-6">GrabGo Login</div>

        <InputField label="Email" onChange={(e) => setEmail(e.target.value)} />
        <InputField label="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="text-red-500 mb-4">{error}</p>}
        <Button label="Login" onClick={handleLogin} />

        <p className="text-sm text-center mt-4">
          Don&apos;t have an account?{' '}
          <Link href="Registration" className="text-orange-500 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
