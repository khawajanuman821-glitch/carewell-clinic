import Link from "next/link";

function DoctorCard({ name, specialty, emoji }: { name: string; specialty: string; emoji: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 text-center shadow-md">
      <div className="text-5xl">{emoji}</div>
      <h3 className="mt-3 text-lg font-bold text-slate-800">{name}</h3>
      <p className="text-sm text-teal-600">{specialty}</p>
    </div>
  );
}

const doctors = [
  { name: "Dr. Ayesha Khan", specialty: "General Physician", emoji: "👩‍⚕️" },
  { name: "Dr. Bilal Ahmed", specialty: "Child Specialist", emoji: "👨‍⚕️" },
  { name: "Dr. Sara Malik", specialty: "Dentist", emoji: "🦷" },
];

const services = ["General Checkup", "Child Care", "Dental Care", "Lab Tests"];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-teal-600 px-6 py-24 text-center text-white">
        <h1 className="text-4xl font-bold md:text-6xl">CareWell Clinic</h1>
        <p className="mt-4 text-lg md:text-xl">Caring for your family, every day.</p>
        <Link href="/book" className="inline-block mt-8 rounded-full bg-white px-8 py-3 font-bold text-teal-700 hover:bg-teal-50">
          Book an Appointment
        </Link>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-800">Our Services</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((service) => (
            <div key={service} className="rounded-xl bg-white p-5 text-center font-semibold text-slate-700 shadow">
              {service}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-center text-3xl font-bold text-slate-800">Our Doctors</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} name={doctor.name} specialty={doctor.specialty} emoji={doctor.emoji} />
          ))}
        </div>
      </section>
    </main>
  );
}