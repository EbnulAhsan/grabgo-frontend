'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as z from 'zod';

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter'),
  phoneNumber: z
    .string()
    .min(10, 'Phone number is too short')
    .regex(/^\d+$/, 'Phone number must contain only numbers'),
  gender: z.enum(['male', 'female'], { message: 'Gender is required' }),
});

export default function Register() {
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | ''>('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    try {
      setError('');

      registerSchema.parse({
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        gender,
      });
      //console.log("API:", process.env.NEXT_PUBLIC_API_ENDPOINT);

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/customers/register`,
        {
          fullName: `${firstName} ${lastName}`.trim(), // backend accepts fullName
          email,
          password,
          phoneNumber,
          gender,
        },
        { withCredentials: true }
      );

      router.push('/Login');
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        setError(error.issues[0].message);
      } else if (axios.isAxiosError(error)) {
        const msg = error.response?.data?.message;
        setError(Array.isArray(msg) ? msg[0] : msg || 'Error registering. Please try again.');
      } else {
        setError('Error registering. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7E6] px-4">
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="text-center text-2xl font-bold mb-6">GrabGo Register</div>

        <InputField label="First Name" onChange={(e) => setFirstName(e.target.value)} />
        <InputField label="Last Name" onChange={(e) => setLastName(e.target.value)} />
        <InputField label="Email" onChange={(e) => setEmail(e.target.value)} />
        <InputField label="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
        <InputField label="Phone Number" onChange={(e) => setPhoneNumber(e.target.value)} />

        {/* gender is REQUIRED by backend */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Gender</label>
          <div className="flex gap-4 mt-2">
            <label className="flex items-center gap-2">
              <input type="radio" name="gender" value="male" onChange={(e) => setGender(e.target.value as 'male')} />
              Male
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="gender" value="female" onChange={(e) => setGender(e.target.value as 'female')} />
              Female
            </label>
          </div>
        </div>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        <Button label="Register" onClick={handleRegister} />
      </div>
    </div>
  );
}