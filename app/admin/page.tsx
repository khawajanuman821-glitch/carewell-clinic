"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

type Appointment = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  doctor: string;
  date: string;
};

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadAppointments();
  }, [session]);

  async function loadAppointments() {
    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .order("date", { ascending: true });
    if (error) setError(error.message);
    else setAppointments(data ?? []);
  }

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("Wrong email or password.");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setAppointments([]);
  }

  if (loading) {
    return <main className="p-10 text-center text-slate-500">Loading...</main>;
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-sm rounded-2xl bg-white p-8 shadow-md">
          <h1 className="text-2xl font-bold text-slate-800">🔐 Admin Login</h1>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input required type="email" placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border p-3" />
            <input required type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border p-3" />
            <button className="w-full rounded-full bg-teal-600 py-3 font-bold text-white hover:bg-teal-700">
              Log in
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>
          <Link href="/" className="mt-6 block text-center text-sm text-teal-600">← Back to website</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-800">📋 Appointments</h1>
          <div className="flex gap-3">
            <button onClick={loadAppointments} className="rounded-full border px-4 py-2 text-sm">Refresh</button>
            <button onClick={handleLogout} className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white">Log out</button>
          </div>
        </div>

        {error && <p className="mt-4 text-red-600">{error}</p>}

        {appointments.length === 0 ? (
          <p className="mt-10 text-center text-slate-500">No appointments yet.</p>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow">
            <table className="w-full text-left text-sm">
              <thead className="bg-teal-600 text-white">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Patient</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Doctor</th>
                  <th className="p-4">Requested on</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.id} className="border-b last:border-0">
                    <td className="p-4 font-semibold">{a.date}</td>
                    <td className="p-4">{a.name}</td>
                    <td className="p-4">{a.phone}</td>
                    <td className="p-4">{a.doctor}</td>
                    <td className="p-4 text-slate-500">{new Date(a.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}