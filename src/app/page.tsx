'use client';
import { useEffect, useState } from 'react';
//import { createClient } from '@supabase/supabase-js';
import { SessionsCard } from '@/components/SessionsCard';
//import { Dashboard } from '@/components/Dashboard';
import { supabase } from '@/lib/supabaseClient';




export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function loadData() {
      const { data: fetchedData } = await supabase.from('sessions').select('*');
      setData(fetchedData);
    }
    loadData();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-200 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-start justify-start bg-white dark:bg-black p-12 gap-6">
        {/* Overskrift */}
        <h1 className="font-semibold text-cyan-900 text-4xl mb-4">Sessions Planner</h1>
        {/* Kortet (tabellen) lige under overskriften */}
        <SessionsCard sessions={data || []} />

        {/* <Dashboard sessions={data || []} /> */}
        {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
      </main>
    </div>
  );
}
