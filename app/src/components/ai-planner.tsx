import { SectionCard } from "./section-card";

const PLAYBOOKS = [
  {
    id: "ai-1",
    title: "Resolve mobile beta regression",
    impact: "High",
    effort: "Medium",
    narrative:
      "Spin up a cross-timezone pairing window, patch notifications, and broadcast beta guidance within 12 hours.",
    steps: [
      "Kick off a focused debug window with Yun + Mateo at 15:00 UTC.",
      "Clone crash reports into shared sandbox and attach logs to MOBILE-467.",
      "Draft customer comms via #mobile-beta with rollback instructions.",
    ],
  },
  {
    id: "ai-2",
    title: "Prep Q3 launch story",
    impact: "Medium",
    effort: "Low",
    narrative:
      "Curate the executive read-out with live metric pulls and decision log excerpts for the Aug 14 sync.",
    steps: [
      "Auto-assemble slides using the Launch Playbook segments.",
      "Highlight AI coverage expansion (+12%) with supporting anecdotes.",
      "Flag outstanding risks with owners and mitigation actions.",
    ],
  },
];

export function AIPlanner() {
  return (
    <SectionCard
      title="Agentic planner"
      description="AI-generated playbooks synthesizing the highest leverage moves this cycle."
      action={
        <button className="rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow hover:from-indigo-600 hover:to-sky-600">
          Generate new plan
        </button>
      }
    >
      <div className="space-y-3">
        {PLAYBOOKS.map((play) => (
          <article
            key={play.id}
            className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-zinc-900">{play.title}</h3>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-600">
                  Impact {play.impact}
                </span>
                <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sky-600">
                  Effort {play.effort}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-zinc-600">{play.narrative}</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              {play.steps.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 rounded-2xl border border-white/60 bg-white/60 p-3"
                >
                  <span className="mt-[6px] h-2 w-2 rounded-full bg-indigo-400" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
