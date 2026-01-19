import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Bell,
  RefreshCcw,
  Users,
  CheckCircle,
} from "lucide-react";

export default function Appointment() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-inter">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ================= LEFT PANEL ================= */}
        <div
          className={`border-4 border-black bg-cyan-50 transition-all duration-700
          ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
        >
          {/* Header */}
          <div className="border-b-4 border-black p-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calendar /> Appointment Scheduling Engine
            </h2>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <StatCard label="Bookings Today" value="3" />
              <StatCard label="No-Shows Prevented" value="2" success />
            </div>
          </div>

          {/* Timeline */}
          <div className="p-5 space-y-4 text-sm">
            {[
              "Client selects service & time",
              "Slot validated with buffers",
              "Calendar event created",
              "Confirmation sent instantly",
              "Automated reminders fired",
            ].map((step, i) => (
              <div
                key={i}
                className="border-2 border-black bg-white p-3 flex items-center gap-3"
              >
                <CheckCircle className="text-green-600" size={18} />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT PANEL ================= */}
        <div
          className={`space-y-6 transition-all duration-700
          ${mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
        >
          {/* INFO CARD */}
          <div className="border-4 border-black bg-white p-6 relative">
            <RefreshCcw className="absolute top-6 right-6 w-8 h-8 text-cyan-600" />

            <h2 className="text-2xl font-bold mb-2">
              Appointment, Scheduling & Reminders
            </h2>

            <p className="text-cyan-600 font-semibold mb-4">
              Bookings that just work — no setup pain
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Let clients book themselves using a public link. Automatically
              validate availability, sync calendars, send confirmations, and
              prevent no-shows with smart reminders.
            </p>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-4xl font-bold">
                  $79
                  <span className="text-lg text-gray-500 font-medium">/mo</span>
                </div>
                <p className="text-green-600 mt-1 font-medium">
                  ✓ No-show reduction built-in
                </p>
              </div>

              <button className="border-2 border-black px-6 py-3 font-semibold flex items-center gap-2">
                <Calendar size={18} />
                Create Booking
              </button>
            </div>
          </div>

          {/* FEATURES */}
          <InfoCard
            title="Core Capabilities"
            icon={<Clock />}
            bg="bg-yellow-50"
            items={[
              "Public booking link",
              "Timezone-safe scheduling",
              "Buffer & conflict handling",
              "Calendar auto-sync",
            ]}
          />

          <InfoCard
            title="Automation & Control"
            icon={<Bell />}
            bg="bg-cyan-50"
            items={[
              "24h & 2h reminders",
              "No-show escalation",
              "Reschedule & cancel links",
              "Post-appointment triggers",
            ]}
          />

          <div className="border-4 border-black bg-white p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Users /> Ideal For
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Consultants",
                "Coaches",
                "Agencies",
                "Service businesses",
              ].map((item) => (
                <span
                  key={item}
                  className="border-2 border-black px-4 py-2 font-medium bg-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= HELPERS ================= */

function StatCard({ label, value, success }) {
  return (
    <div className="border-2 border-black p-3 bg-white">
      <p className="text-sm text-gray-600">{label}</p>
      <p className={`text-2xl font-bold ${success ? "text-green-600" : ""}`}>
        {value}
      </p>
    </div>
  );
}

function InfoCard({ title, icon, items, bg }) {
  return (
    <div className={`border-4 border-black p-6 ${bg}`}>
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        {icon} {title}
      </h3>

      <ul className="space-y-2 text-gray-700">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span>▶</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
