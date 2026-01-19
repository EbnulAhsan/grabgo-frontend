'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function MenuPage() {
  const router = useRouter();
  const [menu, setMenu] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/menu`);

        const list = Array.isArray(res.data) ? res.data : res.data?.data;
        setMenu(Array.isArray(list) ? list : []);
      } catch {
        alert('Failed to load menu');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) return <p className="p-6">Loading menu...</p>;

  return (
    <div className="min-h-screen bg-[#FFF7E6] p-8">
      <h1 className="text-2xl font-bold">Menu</h1>

      {menu.length === 0 ? (
        <p className="mt-3 text-gray-600">No menu items found.</p>
      ) : (
        menu.map((item: any) => (
          <div
            key={item.id}
            onClick={() => router.push(`/Menu/${item.id}`)}
            className="cursor-pointer bg-white p-4 rounded shadow mt-4 hover:bg-orange-50"
          >
            <h3 className="font-semibold">{item.name ?? item.title ?? 'Item'}</h3>
            <p>{item.price ?? ''}</p>
          </div>
        ))
      )}
    </div>
  );
}
