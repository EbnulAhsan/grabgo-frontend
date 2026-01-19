'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/me`,
          { withCredentials: true }
        );

        setMe(res.data.user || res.data.data || res.data);
        setLoading(false);
      } catch {
        router.push('/Login');
      }
    };

    load();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7E6] p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold">
          Welcome {me?.fullName}
        </h1>

        <p className="text-gray-600 mt-1">
          Email: {me?.email}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
  <button
    onClick={() => router.push('/Menu')}
    className="border p-4 rounded hover:bg-orange-50 transition text-left"
  >
    <h3 className="font-semibold">Browse Menu</h3>
    <p className="text-sm text-gray-600">
      View food items and order
    </p>
  </button>

  <button
    onClick={() => router.push('/Orders')}
    className="border p-4 rounded hover:bg-orange-50 transition text-left"
  >
    <h3 className="font-semibold">My Orders</h3>
    <p className="text-sm text-gray-600">
      See your past orders
    </p>
  </button>

  <button
    onClick={() => router.push('/Profile')}
    className="border p-4 rounded hover:bg-orange-50 transition text-left"
  >
    <h3 className="font-semibold">Profile</h3>
    <p className="text-sm text-gray-600">
      Update your profile
    </p>
  </button>
        </div>
      </div>
    </div>
  );
}
