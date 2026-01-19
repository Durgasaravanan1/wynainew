import { useEffect, useState } from "react";
import {
  FileText,
  CreditCard,
  Clock,
  Bell,
  CheckCircle,
  Zap,
  ArrowRight,
} from "lucide-react";

export default function AIInvoice() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="ai-invoice"
      className="max-w-7xl mx-auto px-6 py-16 font-inter"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* ================= LEFT : WORKFLOW PREVIEW ================= */}
        <div
          className={`border-4 border-black bg-cyan-50 transition-all duration-700
          ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
        >
          <div className="border-b-4 border-black p-4">
            <h2 className="text-xl font-bold">
              AI Invoicing & Payment Flow
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              From quote → invoice → paid (automated)
            </p>
          </div>

          <div className="p-6 space-y-4">

            <Step
              icon={<FileText />}
              title="Invoice Generated"
              desc="Auto-created from proposal or form input"
            />

            <Arrow />

            <Step
              icon={<CreditCard />}
              title="Payment Link Attached"
              desc="Secure payment link generated instantly"
            />

            <Arrow />

            <Step
              icon={<Bell />}
              title="Smart Reminders"
              desc="Before & after due date reminders"
            />

            <Arrow />

            <Step
              icon={<CheckCircle />}
              title="Marked as Paid"
              desc="Auto-sync or manual override"
              success
            />
          </div>
        </div>

        {/* ================= RIGHT : INFO ================= */}
        <div
          className={`space-y-6 transition-all duration-700
          ${mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}
        >
          {/* INFO CARD */}
          <div className="border-4 border-black bg-white p-6 relative">
            <Zap className="absolute top-6 right-6 w-8 h-8 text-cyan-600" />

            <h2 className="text-2xl font-bold mb-2">
              AI Invoicing, Payments & Follow-Up
            </h2>

            <p className="text-cyan-600 font-semibold mb-4">
              Never Miss a Payment Again
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              Automatically generate invoices, attach payment links, track
              status, and send reminders — without spreadsheets, accounting
              tools, or manual chasing.
            </p>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-4xl font-bold">
                  $99
                  <span className="text-lg text-gray-500 font-medium">/mo</span>
                </div>
                <p className="text-green-600 mt-1 font-medium">
                  ✓ Includes reminders & payments
                </p>
              </div>

              <button className="border-2 border-black px-6 py-3 font-semibold">
                Start Free Trial
              </button>
            </div>
          </div>

          {/* WHAT IT AUTOMATES */}
          <InfoCard
            title="What It Automates"
            items={[
              "Invoice generation from quotes or forms",
              "Payment link creation",
              "Invoice PDF branding & storage",
              "Automated reminder scheduling",
            ]}
          />

          {/* IDEAL FOR */}
          <InfoCard
            title="Ideal For"
            items={[
              "Freelancers & consultants",
              "Agencies & service businesses",
              "Solopreneurs",
              "SMBs without accounting teams",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ================= SUB COMPONENTS ================= */

function Step({ icon, title, desc, success }) {
  return (
    <div
      className={`border-2 border-black p-4 bg-white flex gap-4 items-start
      ${success ? "bg-green-50" : ""}`}
    >
      <div className="border-2 border-black p-2 bg-gray-100">
        {icon}
      </div>

      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center">
      <Clock className="text-gray-400" />
    </div>
  );
}

function InfoCard({ title, items }) {
  return (
    <div className="border-4 border-black bg-yellow-50 p-6">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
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
