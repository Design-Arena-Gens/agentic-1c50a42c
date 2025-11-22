import { initiatives } from "@/lib/data";
import { SectionCard } from "./section-card";

const STATUS_BADGE: Record<string, string> = {
  "on-track": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "at-risk": "bg-amber-100 text-amber-700 border-amber-200",
  "off-track": "bg-rose-100 text-rose-700 border-rose-200",
};

const STATUS_LABEL: Record<string, string> = {
  "on-track": "On track",
  "at-risk": "At risk",
  "off-track": "Off track",
};

export function InitiativesBoard() {
  return (
    <SectionCard
      title="Execution radar"
      description="Prioritized initiatives with forecasted due windows and live status signals."
      action={
        <button className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50">
          Export focus deck
        </button>
      }
    >
      <ul className="space-y-4">
        {initiatives.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/60 p-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-base font-semibold text-zinc-900">{item.name}</h3>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wide ${STATUS_BADGE[item.status]}`}
                >
                  <span className="h-2 w-2 rounded-full bg-current opacity-75" />
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
              <p className="text-sm text-zinc-500">{item.summary}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-500">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  Owner · {item.owner}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-violet-500" />
                  Next milestone · {item.nextMilestone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Due in {item.dueInDays} days
                </span>
              </div>
            </div>
            <div className="flex w-full items-center gap-3 sm:w-auto sm:flex-col sm:items-end">
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white sm:w-36">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-zinc-600">
                {item.progress}% complete
              </span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
