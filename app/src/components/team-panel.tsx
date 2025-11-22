import { teamMembers } from "@/lib/data";
import { SectionCard } from "./section-card";

function availabilityColor(value: number) {
  if (value >= 0.75) return "bg-emerald-100 text-emerald-700 border-emerald-200";
  if (value >= 0.5) return "bg-sky-100 text-sky-700 border-sky-200";
  return "bg-amber-100 text-amber-700 border-amber-200";
}

export function TeamPanel() {
  return (
    <SectionCard
      title="Global operating team"
      description="Who is steering which workstreams and where the focus capacity lives this week."
    >
      <ul className="space-y-3">
        {teamMembers.map((member) => (
          <li
            key={member.id}
            className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="text-sm font-semibold text-zinc-900">{member.name}</h3>
              <p className="text-xs uppercase tracking-wide text-zinc-400">
                {member.role}
              </p>
            </div>
            <div className="flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Availability {(member.availability * 100).toFixed(0)}%
              </span>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${availabilityColor(member.availability)}`}
              >
                Focus lanes: {member.focus.join(" · ")}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                {member.timezone}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
