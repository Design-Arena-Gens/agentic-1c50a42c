import { knowledgeDocs } from "@/lib/data";
import { SectionCard } from "./section-card";

const DOC_BADGE: Record<string, { label: string; classes: string }> = {
  spec: { label: "Product spec", classes: "bg-violet-100 text-violet-700 border-violet-200" },
  retro: { label: "Retro", classes: "bg-amber-100 text-amber-700 border-amber-200" },
  decision: {
    label: "Decision",
    classes: "bg-sky-100 text-sky-700 border-sky-200",
  },
  playbook: {
    label: "Playbook",
    classes: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
};

export function KnowledgeBase() {
  return (
    <SectionCard
      title="Knowledge hub"
      description="The most referenced artefacts feeding weekly planning and alignment."
      action={
        <button className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50">
          Sync with Notion
        </button>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        {knowledgeDocs.map((doc) => {
          const badge = DOC_BADGE[doc.type];
          return (
            <article
              key={doc.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm"
            >
              <div className="space-y-2">
                <span
                  className={`inline-flex w-max items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${badge.classes}`}
                >
                  {badge.label}
                </span>
                <h3 className="text-sm font-semibold text-zinc-900">{doc.title}</h3>
                <p className="text-sm text-zinc-500">{doc.summary}</p>
              </div>
              <footer className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                <span>Owner · {doc.owner}</span>
                <a
                  href={doc.link}
                  className="font-semibold text-zinc-700 transition hover:text-zinc-900"
                >
                  Open →
                </a>
              </footer>
            </article>
          );
        })}
      </div>
    </SectionCard>
  );
}
