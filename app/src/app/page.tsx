import { AIPlanner } from "@/components/ai-planner";
import { DashboardHeader } from "@/components/dashboard-header";
import { InitiativesBoard } from "@/components/initiatives-board";
import { IntegrationStream } from "@/components/integration-stream";
import { KnowledgeBase } from "@/components/knowledge-base";
import { MetricsGrid } from "@/components/metrics-grid";
import { RiskFeed } from "@/components/risk-feed";
import { SprintTimeline } from "@/components/sprint-timeline";
import { TeamPanel } from "@/components/team-panel";

export default function Home() {
  return (
    <main className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <DashboardHeader />
        <MetricsGrid />

        <div className="grid gap-6 xl:grid-cols-[1.75fr_1fr]">
          <div className="space-y-6">
            <InitiativesBoard />
            <IntegrationStream />
          </div>
          <div className="space-y-6">
            <SprintTimeline />
            <TeamPanel />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <KnowledgeBase />
          <RiskFeed />
        </div>

        <AIPlanner />
      </div>
    </main>
  );
}
