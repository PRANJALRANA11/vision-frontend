import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  GitPullRequestArrow,
  HelpCircle,
  Layers3,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Adding To Workflow Requirements | Vision AI",
  description:
    "Requirement discovery checklist for the undefined Adding To workflow.",
};

const knownFacts = [
  "The PRD source is session 1e765a93-6230-4130-af78-5bc47d04c321 for HEL-29 and GitHub issue #26.",
  'The only functional hint is an ambiguous reference to an "adding to" workflow.',
  "No user role, source object, destination object, success state, or constraints were confirmed.",
  "Implementation risk is high until the missing workflow contract is answered.",
];

const requirementAreas = [
  {
    title: "User And Trigger",
    icon: HelpCircle,
    accent: "text-cyan-700 bg-cyan-50 border-cyan-200",
    questions: [
      "Who starts the workflow and what role or permission do they need?",
      "Where does the action begin: landing page, dashboard, transcript, object detail, or another surface?",
      "Is the workflow manual, automatic, voice-driven, or triggered by an external event?",
    ],
  },
  {
    title: "Thing Being Added",
    icon: Layers3,
    accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
    questions: [
      "What object is added: transcript note, frame, device, user, task, workflow step, or another entity?",
      "Which fields are required before the item can be added?",
      "How should duplicates, partial records, and unsupported formats be handled?",
    ],
  },
  {
    title: "Destination",
    icon: GitPullRequestArrow,
    accent: "text-indigo-700 bg-indigo-50 border-indigo-200",
    questions: [
      "What collection, workflow, project, or record receives the added item?",
      "Can users choose an existing destination, create a new one, or both?",
      "Does insertion order matter, and can the item be moved after it is added?",
    ],
  },
  {
    title: "Feedback And Recovery",
    icon: ShieldCheck,
    accent: "text-amber-700 bg-amber-50 border-amber-200",
    questions: [
      "What confirmation should users see when the add succeeds?",
      "Can users undo, retry, or edit after a failed add?",
      "What audit trail, notification, or analytics event must be recorded?",
    ],
  },
];

const acceptanceCriteria = [
  "Product owner confirms the user, trigger, source object, destination object, and success state.",
  "Workflow diagram covers happy path, cancel path, validation errors, permission failures, and duplicate handling.",
  "UI requirements define empty, loading, submitting, success, error, and disabled states.",
  "Data contract defines required fields, validation rules, ownership, and persistence behavior.",
  "Security and accessibility requirements are explicit before implementation starts.",
  "Test plan includes unit coverage for validation rules and end-to-end coverage for the primary add flow.",
];

const nextSteps = [
  "Schedule a requirements review with product and engineering using the question bank below.",
  "Convert answered questions into a signed-off workflow contract.",
  "Split implementation into UI, data model/API, validation, analytics, and test tasks.",
];

export default function AddingToRequirementsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-8 md:py-12">
          <nav className="flex items-center justify-between gap-4 text-sm">
            <Link
              href="/"
              className="font-semibold text-slate-700 transition hover:text-slate-950"
            >
              Vision AI
            </Link>
            <a
              href="https://github.com/PRANJALRANA11/vision-frontend/issues/26"
              className="rounded-md border border-slate-300 px-3 py-2 font-medium text-slate-700 transition hover:border-slate-500 hover:text-slate-950"
            >
              GitHub #26
            </a>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
                <AlertTriangle className="h-4 w-4" />
                Needs clarification before build
              </div>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-slate-950 md:text-5xl">
                  Requirements for the Adding To workflow
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-700">
                  The current PRD does not define what is being added, where it
                  is added, who performs the action, or what success means. This
                  page captures the detailed questions and acceptance gates
                  needed before a reliable implementation can start.
                </p>
              </div>
            </div>

            <aside className="rounded-md border border-slate-200 bg-slate-100 p-5">
              <div className="mb-4 flex items-center gap-2 font-semibold">
                <ClipboardList className="h-5 w-5 text-slate-700" />
                Known From PRD
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                {knownFacts.map((fact) => (
                  <li key={fact} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">Question Bank</h2>
          <p className="max-w-3xl text-slate-600">
            These questions are the minimum discovery set for turning the vague
            request into an implementable workflow.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {requirementAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.title}
                className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold ${area.accent}`}
                >
                  <Icon className="h-4 w-4" />
                  {area.title}
                </div>
                <ul className="space-y-3 text-sm leading-6 text-slate-700">
                  {area.questions.map((question) => (
                    <li key={question} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-semibold">Acceptance Gates</h2>
            <div className="space-y-3">
              {acceptanceCriteria.map((criterion) => (
                <div
                  key={criterion}
                  className="flex gap-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{criterion}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-semibold">Next Product Steps</h2>
            <ol className="space-y-3">
              {nextSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-900 text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
