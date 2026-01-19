'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  id?: string;
  email?: string;
  fullName?: string;
  phoneNumber?: string;
  gender?: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/me`,
          {
            withCredentials: true,
            headers: { 'Cache-Control': 'no-cache' },
            params: { t: Date.now()
            }
          }
        );

        setUser(res.data.user);
        setLoading(false);
      } catch {
        router.push('/Login');
      }
    };

    load();
  }, [router]);

  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-[#FFF7E6] px-4">
      <div className="max-w-3xl mx-auto pt-10">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <div className="mt-6 space-y-2 text-gray-800">
            <p>Email: {user?.email ?? 'N/A'}</p>
            <p>Full Name: {user?.fullName ?? 'N/A'}</p>
            <p>Phone: {user?.phoneNumber ?? 'N/A'}</p>
            <p>Gender: {user?.gender ?? 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
