"use client";

import {
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  ClipboardCheck,
  FileText,
  Gauge,
  Layers3,
  LockKeyhole,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { type ComponentType, useMemo, useState } from "react";
import { FIT_DECISION_LABELS, JOB_STATUS_LABELS } from "@careeros/shared";
import type { DemoWorkspace, Opportunity } from "@/data/demo";
import { formatCurrency, scoreTone } from "@/lib/score";

type WorkspaceKey =
  | "dashboard"
  | "profile"
  | "sourcing"
  | "jobs"
  | "artifacts"
  | "evaluations"
  | "settings";

type NavItem = {
  key: WorkspaceKey;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

const navigation: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: BarChart3 },
  { key: "profile", label: "Profile", icon: FileText },
  { key: "sourcing", label: "Sourcing", icon: Search },
  { key: "jobs", label: "Jobs", icon: BriefcaseBusiness },
  { key: "artifacts", label: "Artifacts", icon: Layers3 },
  { key: "evaluations", label: "Evaluations", icon: ClipboardCheck },
  { key: "settings", label: "Settings", icon: Settings },
];

export function CareerOsApp({ workspace }: { workspace: DemoWorkspace }) {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceKey>("dashboard");
  const [selectedJobId, setSelectedJobId] = useState(workspace.opportunities[0]?.id ?? "");

  const selectedJob = useMemo(
    () =>
      workspace.opportunities.find((opportunity) => opportunity.id === selectedJobId) ??
      workspace.opportunities[0],
    [selectedJobId, workspace.opportunities],
  );

  const averageFit = Math.round(
    workspace.opportunities.reduce((total, opportunity) => total + opportunity.fitScore, 0) /
      workspace.opportunities.length,
  );

  return (
    <main className="min-h-dvh bg-zinc-100 text-zinc-950">
      <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-zinc-200 bg-white lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <div className="border-b border-zinc-200 px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-md bg-zinc-950 text-white">
                  <Sparkles size={19} />
                </div>
                <div>
                  <p className="text-base font-semibold">CareerOS AI</p>
                  <p className="text-xs text-zinc-500">Evidence command center</p>
                </div>
              </div>
            </div>

            <nav className="grid gap-1 px-3 py-4" aria-label="Workspace">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = activeWorkspace === item.key;

                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition ${
                      active
                        ? "bg-zinc-950 text-white"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                    }`}
                    aria-pressed={active}
                    onClick={() => setActiveWorkspace(item.key)}
                  >
                    <Icon size={17} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-zinc-200 p-4">
              <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-900">
                  <ShieldCheck size={16} />
                  Seeded public demo
                </div>
                <p className="mt-2 text-xs leading-5 text-emerald-800">
                  Synthetic data only. Real CV workflows belong in local or private mode.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          <header className="border-b border-zinc-200 bg-white px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500">Portfolio build v0.1</p>
                <h1 className="mt-1 text-2xl font-semibold text-balance">
                  Evidence-backed AI career copilot for job search workflows
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusPill icon={LockKeyhole} label="No public uploads" tone="zinc" />
                <StatusPill icon={Gauge} label="Budgets visible" tone="sky" />
                <StatusPill icon={BadgeCheck} label="No fabrication" tone="emerald" />
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6">
            {activeWorkspace === "dashboard" ? (
              <Dashboard workspace={workspace} averageFit={averageFit} onSelect={setSelectedJobId} />
            ) : null}
            {activeWorkspace === "profile" ? <Profile workspace={workspace} /> : null}
            {activeWorkspace === "sourcing" ? <Sourcing workspace={workspace} /> : null}
            {activeWorkspace === "jobs" ? (
              <Jobs workspace={workspace} selectedJob={selectedJob} onSelect={setSelectedJobId} />
            ) : null}
            {activeWorkspace === "artifacts" ? <Artifacts workspace={workspace} /> : null}
            {activeWorkspace === "evaluations" ? <Evaluations workspace={workspace} /> : null}
            {activeWorkspace === "settings" ? <SettingsView workspace={workspace} /> : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function Dashboard({
  workspace,
  averageFit,
  onSelect,
}: {
  workspace: DemoWorkspace;
  averageFit: number;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <Metric label="Average fit" value={`${averageFit}/100`} detail="Across sourced roles" />
        <Metric label="Opportunities" value={workspace.opportunities.length.toString()} detail="2 need review" />
        <Metric label="AI runs" value={workspace.runs.length.toString()} detail="Audit trail active" />
        <Metric label="Eval health" value="2/3" detail="One watch item" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <Panel title="Ranked Opportunities" eyebrow="Human-approved pipeline">
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0 text-sm">
              <thead className="bg-zinc-50 text-left text-xs font-medium text-zinc-500">
                <tr>
                  <th className="border-b border-zinc-200 px-3 py-3">Fit</th>
                  <th className="border-b border-zinc-200 px-3 py-3">Role</th>
                  <th className="border-b border-zinc-200 px-3 py-3">Status</th>
                  <th className="border-b border-zinc-200 px-3 py-3">Source</th>
                  <th className="border-b border-zinc-200 px-3 py-3">Review</th>
                </tr>
              </thead>
              <tbody>
                {workspace.opportunities.map((opportunity) => (
                  <tr key={opportunity.id} className="bg-white">
                    <td className="border-b border-zinc-100 px-3 py-3">
                      <ScoreBadge score={opportunity.fitScore} />
                    </td>
                    <td className="min-w-72 border-b border-zinc-100 px-3 py-3">
                      <p className="font-medium text-zinc-950">{opportunity.title}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {opportunity.company} / {opportunity.location}
                      </p>
                    </td>
                    <td className="border-b border-zinc-100 px-3 py-3">
                      <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700">
                        {JOB_STATUS_LABELS[opportunity.status]}
                      </span>
                    </td>
                    <td className="border-b border-zinc-100 px-3 py-3">
                      <SourceBadge source={opportunity.sourceQuality} />
                    </td>
                    <td className="border-b border-zinc-100 px-3 py-3">
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-md border border-zinc-300 px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                        onClick={() => onSelect(opportunity.id)}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Evidence Graph" eyebrow="Why the top match scores well">
          <EvidenceGraph />
          <div className="mt-4 grid gap-2">
            {workspace.profile.evidence.map((item) => (
              <EvidenceRow key={item.id} source={item.source} quote={item.quote} />
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Profile({ workspace }: { workspace: DemoWorkspace }) {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Panel title="Structured Profile Graph" eyebrow={workspace.profile.privacyMode}>
        <div className="grid gap-4">
          <div>
            <h2 className="text-xl font-semibold">{workspace.profile.name}</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{workspace.profile.headline}</p>
          </div>
          <div className="grid gap-2">
            <p className="text-sm font-medium text-zinc-800">Target roles</p>
            <div className="flex flex-wrap gap-2">
              {workspace.profile.targetRoles.map((role) => (
                <span key={role} className="rounded-md bg-sky-50 px-2.5 py-1 text-sm text-sky-800">
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <p className="text-sm font-medium text-zinc-800">Skills</p>
            <div className="flex flex-wrap gap-2">
              {workspace.profile.skills.map((skill) => (
                <span key={skill} className="rounded-md bg-zinc-100 px-2.5 py-1 text-sm text-zinc-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Evidence Spans" eyebrow="Claims must cite source material">
        <div className="grid gap-3">
          {workspace.profile.evidence.map((item) => (
            <EvidenceRow key={item.id} source={item.source} quote={item.quote} />
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Sourcing({ workspace }: { workspace: DemoWorkspace }) {
  return (
    <Panel title="Agentic Sourcing Run" eyebrow="Official and reputable sources only">
      <div className="grid gap-3 lg:grid-cols-2">
        {workspace.opportunities.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} />
        ))}
      </div>
    </Panel>
  );
}

function Jobs({
  workspace,
  selectedJob,
  onSelect,
}: {
  workspace: DemoWorkspace;
  selectedJob: Opportunity;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
      <Panel title="Pipeline" eyebrow="Standard job stages">
        <div className="grid gap-2">
          {workspace.opportunities.map((opportunity) => (
            <button
              key={opportunity.id}
              type="button"
              className={`rounded-md border p-3 text-left ${
                selectedJob.id === opportunity.id
                  ? "border-zinc-950 bg-zinc-50"
                  : "border-zinc-200 bg-white hover:bg-zinc-50"
              }`}
              onClick={() => onSelect(opportunity.id)}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{opportunity.title}</p>
                <ScoreBadge score={opportunity.fitScore} compact />
              </div>
              <p className="mt-1 text-xs text-zinc-500">{opportunity.company}</p>
            </button>
          ))}
        </div>
      </Panel>

      <Panel title={selectedJob.title} eyebrow={`${selectedJob.company} / ${selectedJob.location}`}>
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <ScoreBadge score={selectedJob.fitScore} />
            <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-sm font-medium text-zinc-700">
              {FIT_DECISION_LABELS[selectedJob.analysis.decision]}
            </span>
            <SourceBadge source={selectedJob.sourceQuality} />
          </div>
          <p className="max-w-3xl text-sm leading-6 text-zinc-700">{selectedJob.analysis.summary}</p>
          <InsightGrid opportunity={selectedJob} />
        </div>
      </Panel>
    </div>
  );
}

function Artifacts({ workspace }: { workspace: DemoWorkspace }) {
  const artifact = workspace.artifacts[0];

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <Panel title="Artifact Package" eyebrow={`Version ${artifact.version}`}>
        <div className="grid gap-4">
          <section>
            <h2 className="text-sm font-semibold">Resume delta</h2>
            <ul className="mt-2 grid gap-2">
              {artifact.resumeDelta.map((item) => (
                <li key={item} className="rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-700">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <DraftBlock title="Cover letter" text={artifact.coverLetter} />
          <DraftBlock title="Outreach draft" text={artifact.outreachDraft} />
        </div>
      </Panel>

      <Panel title="Evidence Review" eyebrow="No unsupported claims">
        <div className="grid gap-3">
          {artifact.evidence.map((item) => (
            <EvidenceRow key={item.id} source={item.source} quote={item.quote} />
          ))}
          <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            Unsupported claims: {artifact.unsupportedClaims.length}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function Evaluations({ workspace }: { workspace: DemoWorkspace }) {
  return (
    <Panel title="AI Evaluation Suite" eyebrow="Synthetic fixtures">
      <div className="grid gap-3 lg:grid-cols-3">
        {workspace.evals.map((item) => (
          <div key={item.id} className="rounded-md border border-zinc-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold">{item.name}</h2>
              <span
                className={`rounded-md px-2 py-1 text-xs font-medium ${
                  item.status === "PASS"
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {item.status}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-600">{item.target}</p>
            <p className="mt-3 text-xs leading-5 text-zinc-500">{item.note}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SettingsView({ workspace }: { workspace: DemoWorkspace }) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Panel title="Provider and Budget Policy" eyebrow="Environment configured per task">
        <div className="grid gap-3">
          {workspace.runs.map((run) => (
            <div key={run.id} className="rounded-md border border-zinc-200 bg-white p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{run.kind}</p>
                <span className="text-xs text-zinc-500">{run.model}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-zinc-600">
                <span>{run.latencyMs}ms</span>
                <span>{run.tokenEstimate} tokens</span>
                <span>{formatCurrency(run.costEstimateUsd)}</span>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Safety Settings" eyebrow="Portfolio production baseline">
        <div className="grid gap-3">
          <SafetyLine label="Public demo uploads" value="Disabled" />
          <SafetyLine label="Auto-apply" value="Disabled" />
          <SafetyLine label="Auto-send outreach" value="Disabled" />
          <SafetyLine label="Untrusted web content" value="Quarantined as evidence" />
          <SafetyLine label="Service auth" value="X-Service-Token" />
        </div>
      </Panel>
    </div>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-4">
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{detail}</p>
    </div>
  );
}

function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-md border border-zinc-200 bg-white">
      <div className="border-b border-zinc-200 px-4 py-3">
        <p className="text-xs font-medium text-zinc-500">{eyebrow}</p>
        <h2 className="mt-1 text-base font-semibold text-balance">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function ScoreBadge({ score, compact }: { score: number; compact?: boolean }) {
  const tone = scoreTone(score);
  const className = {
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
    red: "border-red-200 bg-red-50 text-red-800",
    sky: "border-sky-200 bg-sky-50 text-sky-800",
  }[tone];

  return (
    <span
      className={`inline-grid place-items-center rounded-md border font-semibold tabular-nums ${className} ${
        compact ? "h-7 min-w-9 px-2 text-xs" : "h-10 min-w-12 px-2 text-sm"
      }`}
    >
      {score}
    </span>
  );
}

function SourceBadge({ source }: { source: Opportunity["sourceQuality"] }) {
  return (
    <span className="whitespace-nowrap rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-800">
      {source === "official" ? "Official source" : "Reputable board"}
    </span>
  );
}

function StatusPill({
  icon: Icon,
  label,
  tone,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  tone: "emerald" | "sky" | "zinc";
}) {
  const className = {
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
    sky: "border-sky-200 bg-sky-50 text-sky-800",
    zinc: "border-zinc-200 bg-zinc-50 text-zinc-700",
  }[tone];

  return (
    <span className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm ${className}`}>
      <Icon size={15} />
      {label}
    </span>
  );
}

function EvidenceRow({ source, quote }: { source: string; quote: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3">
      <p className="text-xs font-medium text-zinc-500">{source}</p>
      <p className="mt-1 text-sm leading-6 text-zinc-700 text-pretty">{quote}</p>
    </div>
  );
}

function EvidenceGraph() {
  return (
    <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3">
      <svg aria-label="Evidence graph" className="h-44 w-full" role="img" viewBox="0 0 420 180">
        <line x1="82" x2="210" y1="56" y2="92" stroke="#94a3b8" strokeWidth="2" />
        <line x1="82" x2="210" y1="126" y2="92" stroke="#94a3b8" strokeWidth="2" />
        <line x1="210" x2="338" y1="92" y2="56" stroke="#94a3b8" strokeWidth="2" />
        <line x1="210" x2="338" y1="92" y2="126" stroke="#94a3b8" strokeWidth="2" />
        <GraphNode x={28} y={34} label="CV evidence" tone="#047857" />
        <GraphNode x={28} y={104} label="Job evidence" tone="#0369a1" />
        <GraphNode x={154} y={70} label="Fit rubric" tone="#18181b" />
        <GraphNode x={282} y={34} label="Risk flags" tone="#b45309" />
        <GraphNode x={282} y={104} label="Artifacts" tone="#4f46e5" />
      </svg>
    </div>
  );
}

function GraphNode({ x, y, label, tone }: { x: number; y: number; label: string; tone: string }) {
  return (
    <g>
      <rect fill="white" height="44" rx="6" stroke={tone} strokeWidth="2" width="112" x={x} y={y} />
      <text fill={tone} fontSize="12" fontWeight="600" textAnchor="middle" x={x + 56} y={y + 27}>
        {label}
      </text>
    </g>
  );
}

function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <article className="rounded-md border border-zinc-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">{opportunity.title}</h2>
          <p className="mt-1 text-sm text-zinc-500">
            {opportunity.company} / {opportunity.location}
          </p>
        </div>
        <ScoreBadge score={opportunity.fitScore} compact />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {opportunity.requirements.map((requirement) => (
          <span key={requirement} className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
            {requirement}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-zinc-600">{opportunity.analysis.summary}</p>
    </article>
  );
}

function InsightGrid({ opportunity }: { opportunity: Opportunity }) {
  const groups = [
    ["Strengths", opportunity.analysis.strengths],
    ["Gaps", opportunity.analysis.gaps],
    ["Risks", opportunity.analysis.risks],
    ["Missing evidence", opportunity.analysis.missingEvidence],
  ] as const;

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {groups.map(([title, items]) => (
        <div key={title} className="rounded-md border border-zinc-200 bg-zinc-50 p-3">
          <h3 className="text-sm font-semibold">{title}</h3>
          <ul className="mt-2 grid gap-1 text-sm leading-6 text-zinc-700">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function DraftBlock({ title, text }: { title: string; text: string }) {
  return (
    <section>
      <h2 className="text-sm font-semibold">{title}</h2>
      <div className="mt-2 rounded-md border border-zinc-200 bg-white p-3 text-sm leading-6 text-zinc-700">
        {text}
      </div>
    </section>
  );
}

function SafetyLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-white p-3">
      <span className="text-sm text-zinc-600">{label}</span>
      <span className="text-sm font-medium text-zinc-950">{value}</span>
    </div>
  );
}
