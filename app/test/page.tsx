// pages/dashboard.tsx
"use client";
import { supabase } from '../lib/supabase';
import { useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error || !data?.session) {
        console.log('No session found');
      } else {
        setUser(data.session.user);
      }
    };

    getSession();
  }, []);

  if (!user) {
    return <p>Loading...</p>;
  }

  return <div>Welcome, {user.email}</div>;
}