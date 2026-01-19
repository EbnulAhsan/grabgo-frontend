'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Order = {
  id: number;
  orderNumber: string;
  totalAmount: number;
  createdAt: string;
};

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/orders`,
          { withCredentials: true }
        );

        setOrders(res.data?.data ?? []);
        setLoading(false);
      } catch (e) {
        router.push('/Login');
      }
    };

    load();
  }, [router]);

  if (loading) return <div className="p-6">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-[#FFF7E6] px-4">
      <div className="max-w-3xl mx-auto pt-10">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6">
          <h1 className="text-2xl font-bold">My Orders</h1>

          {orders.length === 0 ? (
            <p className="mt-4">No orders found.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="bg-white rounded-xl p-4 shadow">
                  <p><b>Order:</b> {o.orderNumber}</p>
                  <p><b>Total:</b> {o.totalAmount}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(o.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
