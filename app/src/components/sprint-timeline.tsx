import { sprints } from "@/lib/data";
import { SectionCard } from "./section-card";

export function SprintTimeline() {
  return (
    <SectionCard
      title="Sprint flight plan"
      description="Rolling 3 sprint view with confidence signals and focus pillars."
      action={
        <button className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-black">
          Open retro workspace
        </button>
      }
    >
      <ol className="space-y-4">
        {sprints.map((sprint) => (
          <li
            key={sprint.id}
            className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-zinc-900">{sprint.name}</h3>
                <p className="text-sm text-zinc-500">{sprint.goal}</p>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
                <span className="rounded-full border border-zinc-200 px-3 py-1">
                  {sprint.start} → {sprint.end}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1">
                  Confidence
                  <span className="relative inline-flex h-2 w-12 items-center rounded-full bg-zinc-200">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-500 to-emerald-400"
                      style={{ width: `${sprint.confidence * 100}%` }}
                    />
                  </span>
                  {Math.round(sprint.confidence * 100)}%
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-zinc-600">
              {sprint.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-violet-600"
                >
                  {area}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}
