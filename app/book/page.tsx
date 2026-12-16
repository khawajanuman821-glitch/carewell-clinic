"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function BookPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [doctor, setDoctor] = useState("Dr. Ayesha Khan");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");

    const { error } = await supabase
      .from("appointments")
      .insert({ name, phone, doctor, date });

    if (error) {
      console.log(error);
      setStatus("error");
    } else {
      setStatus("sent");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-md">
        <Link href="/" className="text-sm text-teal-600">← Back to home</Link>
        <h1 className="mt-4 text-3xl font-bold text-slate-800">Book an Appointment</h1>

        {status === "sent" ? (
          <p className="mt-6 rounded-xl bg-teal-50 p-4 text-teal-800">
            Thank you, {name}! Your request to see {doctor} on {date} has been received. We will call you at {phone} to confirm.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input required placeholder="Your name" value={name}
              onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border p-3" />
            <input required type="tel" placeholder="Phone number" value={phone}
              onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border p-3" />
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full rounded-lg border p-3">
              <option>Dr. Ayesha Khan</option>
              <option>Dr. Bilal Ahmed</option>
              <option>Dr. Sara Malik</option>
            </select>
            <input required type="date" value={date}
              onChange={(e) => setDate(e.target.value)} className="w-full rounded-lg border p-3" />
            <button disabled={status === "saving"}
              className="w-full rounded-full bg-teal-600 py-3 font-bold text-white hover:bg-teal-700 disabled:opacity-60">
              {status === "saving" ? "Sending..." : "Request Appointment"}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-600">Sorry, something went wrong. Please try again or call us.</p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}