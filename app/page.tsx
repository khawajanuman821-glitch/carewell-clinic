import Link from "next/link";

const services = [
  { icon: "🩺", title: "General Checkup", text: "Complete health checkups for adults and seniors." },
  { icon: "🧸", title: "Child Care", text: "Gentle care for babies, kids and teenagers." },
  { icon: "🦷", title: "Dental Care", text: "Cleaning, fillings and healthy smiles." },
  { icon: "🧪", title: "Lab Tests", text: "Blood tests and reports, fast and accurate." },
];

const reasons = [
  { icon: "⏱️", title: "Short waiting times", text: "Book online and skip the long queue." },
  { icon: "👨‍⚕️", title: "Qualified doctors", text: "A caring team of experienced specialists." },
  { icon: "💬", title: "Easy to reach", text: "Call or WhatsApp us any day of the week." },
  { icon: "💳", title: "Fair prices", text: "Clear fees with no hidden charges." },
];

const doctors = [
  { initials: "AK", name: "Dr. Ayesha Khan", specialty: "General Physician", color: "bg-teal-100 text-teal-700" },
  { initials: "BA", name: "Dr. Bilal Ahmed", specialty: "Child Specialist", color: "bg-sky-100 text-sky-700" },
  { initials: "SM", name: "Dr. Sara Malik", specialty: "Dentist", color: "bg-violet-100 text-violet-700" },
];

function SectionTitle({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-teal-600">{tag}</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">{title}</h2>
      <p className="mt-3 text-slate-600">{text}</p>
    </div>
  );
}

function DoctorCard({ initials, name, specialty, color }: { initials: string; name: string; specialty: string; color: string }) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold ${color}`}>
        {initials}
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{name}</h3>
      <p className="text-sm font-medium text-teal-600">{specialty}</p>
      <Link href="/book" className="mt-5 inline-block rounded-full border border-teal-600 px-5 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50">
        Book with {name.split(" ")[1]}
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-slate-50 text-slate-800">
      <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">✚</span>
            CareWell
          </Link>
          <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-teal-600">Services</a>
            <a href="#doctors" className="hover:text-teal-600">Doctors</a>
            <a href="#contact" className="hover:text-teal-600">Contact</a>
          </div>
          <Link href="/book" className="rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700">
            Book Now
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full bg-teal-100 px-4 py-1 text-sm font-semibold text-teal-700">
            Open 7 days a week · Lahore
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Caring for your <span className="text-teal-600">family&apos;s health</span>, every day.
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Friendly doctors, modern equipment and easy online booking. Get the care you need without the long wait.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/book" className="rounded-full bg-teal-600 px-8 py-4 font-bold text-white shadow-lg shadow-teal-600/30 hover:bg-teal-700">
              Book an Appointment
            </Link>
            <a href="tel:03001234567" className="rounded-full border-2 border-slate-300 px-8 py-4 font-bold text-slate-700 hover:border-teal-600 hover:text-teal-700">
              📞 Call Us
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
            <div><p className="text-2xl font-bold text-slate-900">3</p><p className="text-sm text-slate-500">Specialists</p></div>
            <div><p className="text-2xl font-bold text-slate-900">4</p><p className="text-sm text-slate-500">Services</p></div>
            <div><p className="text-2xl font-bold text-slate-900">7 days</p><p className="text-sm text-slate-500">Open weekly</p></div>
          </div>
        </div>

        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/7789616/pexels-photo-7789616.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Clean, modern examination room at the clinic"
            className="h-[420px] w-full rounded-3xl object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-2xl">📅</span>
            <div>
              <p className="font-bold text-slate-900">Book online</p>
              <p className="text-sm text-slate-500">Takes less than a minute</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle tag="Our services" title="Care for every member of your family" text="From routine checkups to lab tests, everything you need in one place." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-3xl bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-teal-50 hover:shadow-md">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">{s.icon}</div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle tag="Why CareWell" title="Healthcare that puts you first" text="We keep things simple, friendly and on time." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-2xl">{r.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-900">{r.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle tag="Our team" title="Meet our doctors" text="Experienced, caring and here to listen." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {doctors.map((d) => (
              <DoctorCard key={d.name} {...d} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-14 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold md:text-4xl">Need to see a doctor?</h2>
          <p className="mx-auto mt-3 max-w-xl text-teal-50">Book your appointment online in under a minute. We will call you to confirm your time.</p>
          <Link href="/book" className="mt-8 inline-block rounded-full bg-white px-10 py-4 font-bold text-teal-700 hover:bg-teal-50">
            Book an Appointment
          </Link>
        </div>
      </section>

      <footer id="contact" className="bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-xl font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600">✚</span>
              CareWell Clinic
            </p>
            <p className="mt-4 text-sm">Caring for your family, every day.</p>
          </div>
          <div className="text-sm">
            <p className="font-bold text-white">Contact</p>
            <p className="mt-3">📍 Main Boulevard, Lahore</p>
            <p className="mt-2">📞 0300 1234567</p>
          </div>
          <div className="text-sm">
            <p className="font-bold text-white">Opening hours</p>
            <p className="mt-3">Mon – Sat: 9:00 AM – 9:00 PM</p>
            <p className="mt-2">Sunday: 10:00 AM – 4:00 PM</p>
          </div>
        </div>
        <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
          © 2026 CareWell Clinic · Demo website built by Khawaja Numan · Photo from Pexels
        </div>
      </footer>
    </main>
  );
}