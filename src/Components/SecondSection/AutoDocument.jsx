import { useEffect, useState } from "react";
import {
  FileText,
  Wand2,
  ShieldCheck,
  Database,
  Send,
  RefreshCcw,
  Zap,
  CheckCircle,
  Layers,
} from "lucide-react";

/* ---------------- DATA ---------------- */

const STEPS = [
  {
    id: 1,
    title: "Input Validation",
    desc: "Validate client, document type, pricing & locale",
    icon: ShieldCheck,
    time: "Instant",
  },
  {
    id: 2,
    title: "Template Resolution",
    desc: "Select template by document type & industry",
    icon: Layers,
    time: "1s",
  },
  {
    id: 3,
    title: "AI Drafting",
    desc: "AI fills scope, timeline & intro sections only",
    icon: Wand2,
    time: "3s",
  },
  {
    id: 4,
    title: "PDF Generation",
    desc: "Branding, layout & export to PDF",
    icon: FileText,
    time: "2s",
  },
  {
    id: 5,
    title: "Storage & Sharing",
    desc: "Save, version & generate share link",
    icon: Database,
    time: "Done",
  },
];

/* ---------------- MAIN ---------------- */

export default function AutoDocument() {
  const [mounted, setMounted] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState([]);

  useEffect(() => {
    setMounted(true);

    STEPS.forEach((step, index) => {
      setTimeout(() => {
        setVisibleSteps((prev) => [...prev, step]);
      }, 700 + index * 600);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-inter overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ================= LEFT PANEL ================= */}
        <div
          className={`border-4 border-black bg-cyan-50 transition-all duration-700
          ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
        >
          {/* Header */}
          <div className="border-b-4 border-black p-4">
            <h2 className="text-xl font-bold">
              AI Document Generation Workflow
            </h2>

            <p className="text-sm text-gray-600 mt-2">
              Proposal • Quotation • Agreement
            </p>
          </div>

          {/* Steps */}
          <div className="p-4 space-y-4">
            {visibleSteps.length === 0 && (
              <p className="text-center text-gray-400 py-12">
                Initializing workflow…
              </p>
            )}

            {visibleSteps.map((step, index) => (
              <StepCard key={step.id} step={step} index={index} />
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
              AI Document Generation & Management
            </h2>

            <p className="text-cyan-600 font-semibold mb-4">
              Templates + AI Drafting + PDF + Storage
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Create proposals, quotations, and agreements in minutes.
              Eliminate manual document work while keeping full control
              over pricing, legal clauses, and structure.
            </p>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-4xl font-bold">
                  $99
                  <span className="text-lg text-gray-500 font-medium">/mo</span>
                </div>
                <p className="text-green-600 mt-1 font-medium">
                  ✓ Free document templates included
                </p>
              </div>

              <button className="border-2 border-black px-6 py-3 font-semibold flex items-center gap-2">
                <Send size={18} />
                Create Document
              </button>
            </div>
          </div>

          {/* WHAT IT DOES */}
          <InfoCard
            title="What It Does"
            icon={<Zap />}
            bg="bg-yellow-50"
            items={[
              "Generate proposals, quotes & agreements",
              "AI drafts scope & timeline sections only",
              "Automatic PDF creation with branding",
              "Centralized document storage & versioning",
            ]}
          />

          {/* KEY BENEFITS */}
          <InfoCard
            title="Key Benefits"
            icon={<CheckCircle />}
            bg="bg-cyan-50"
            items={[
              "Save hours on document creation",
              "Consistent & reusable templates",
              "No pricing or legal hallucinations",
              "Every document is reproducible",
            ]}
          />
        </div>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes stepEnter {
            from {
              opacity: 0;
              transform: translateX(-16px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function StepCard({ step, index }) {
  const Icon = step.icon;

  return (
    <div
      className="border-2 border-black bg-white p-4"
      style={{
        animation: `stepEnter 0.5s ease-out ${index * 0.15}s both`,
      }}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className="border-2 border-black p-2 bg-gray-100">
            <Icon size={18} />
          </div>

          <div>
            <p className="font-semibold">{step.title}</p>
            <p className="text-sm text-gray-600">{step.desc}</p>
          </div>
        </div>

        <span className="text-sm text-gray-500">{step.time}</span>
      </div>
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
