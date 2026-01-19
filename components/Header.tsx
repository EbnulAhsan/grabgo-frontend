'use client';

import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';
import { useEffect, useState, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/me`,
        {
          withCredentials: true,
          headers: { 'Cache-Control': 'no-store', Pragma: 'no-cache' },
          params: { t: Date.now() },
        }
      );
      setLoggedIn(true);
    } catch {
      setLoggedIn(false);
    }
  }, []);

  // re-check auth on every route change (login/logout redirects)
  useEffect(() => {
    if (!mounted) return;
    checkAuth();
  }, [mounted, pathname, checkAuth]);

  if (!mounted) return null;

  const handleLogout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/logout`,
        {},
        { withCredentials: true }
      );
    } catch (e) {
      console.log(e);
    } finally {
      setLoggedIn(false);
      router.push('/Login');
      router.refresh();
    }
  };

  return (
    <header className="w-full bg-neutral-900 flex justify-between px-8 py-6">
      <Link href="/" className="flex items-center gap-2">
        {/* <Image src="/goodfood.jpg" alt="logo" width={40} height={40} /> */}
        <span className="text-white font-bold hover:text-orange-500 transition">GrabGo</span>
      </Link>

      <div className="flex gap-6 items-center text-white">
        <Link href="/" className="font-medium hover:text-orange-500 transition">
          Home
        </Link>

        {!loggedIn ? (
          <>
            <Link href="/Login" className="font-medium hover:text-orange-500 transition">
              Login
            </Link>
            <Link href="/Registration" className="font-medium hover:text-orange-500 transition">
              Registration
            </Link>
          </>
        ) : (
          <>
            <Link href="/Dashboard" className="font-medium hover:text-orange-500 transition">
              Dashboard
            </Link>
            <button onClick={handleLogout} className="font-medium hover:text-orange-500 transition">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
