'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function MenuDetailsPage() {
  const { id } = useParams(); // dynamic value
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    const fetchItem = async () => {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/menu/${id}`
      );
      setItem(res.data?.data ?? res.data);
    };

    fetchItem();
  }, [id]);

  if (!item) return <p className="p-6">Loading item...</p>;

  return (
    <div className="min-h-screen bg-[#FFF7E6] p-8">
      <h1 className="text-2xl font-bold">{item.name}</h1>
      <p className="mt-2">Price: {item.price}</p>
      <p className="mt-2 text-gray-600">{item.description}</p>
    </div>
  );
}
