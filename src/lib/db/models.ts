export type ClientStatus = "active" | "paused" | "at_risk" | "churned" | "prospect";
export type ClientHealth = "excellent" | "stable" | "watch" | "at_risk" | "critical";
export type DeliverableStage =
  | "intake"
  | "scoped"
  | "in_progress"
  | "waiting_on_client"
  | "needs_approval"
  | "delivered"
  | "reported"
  | "paid_closed"
  | "archived";
export type ApprovalStatus = "draft" | "requested" | "approved" | "changes_requested" | "expired" | "cancelled";

export type Organization = {
  id: string;
  name: string;
  plan: "free" | "pro" | "agency" | "enterprise";
  createdAt: string;
};

export type Client = {
  id: string;
  organizationId: string;
  name: string;
  status: ClientStatus;
  health: ClientHealth;
  industry: string;
  website?: string;
  contactName: string;
  billingEmail: string;
  monthlyRetainer: number;
  notes: string;
  portalSlug: string;
  portalEnabled: boolean;
  createdAt: string;
};

export type Deliverable = {
  id: string;
  organizationId: string;
  clientId: string;
  title: string;
  description: string;
  stage: DeliverableStage;
  priority: "low" | "medium" | "high" | "urgent";
  dueDate: string;
  valueEstimate: number;
  internalNotes: string;
  clientSummary: string;
  createdAt: string;
};

export type EvidenceItem = {
  id: string;
  organizationId: string;
  clientId: string;
  deliverableId?: string;
  type: "github_commit" | "github_pr" | "netlify_deploy" | "task" | "document" | "screenshot" | "note" | "invoice" | "manual";
  label: string;
  url?: string;
  summary: string;
  internalOnly: boolean;
  createdAt: string;
};

export type ApprovalRequest = {
  id: string;
  organizationId: string;
  clientId: string;
  deliverableId?: string;
  title: string;
  description: string;
  requestedFrom: string;
  status: ApprovalStatus;
  dueDate: string;
  clientComment?: string;
  createdAt: string;
};

export type Report = {
  id: string;
  organizationId: string;
  clientId: string;
  title: string;
  period: string;
  status: "draft" | "published" | "archived";
  executiveSummary: string;
  sections: { heading: string; body: string }[];
  createdAt: string;
};

export type WorkspaceState = {
  organization: Organization;
  clients: Client[];
  deliverables: Deliverable[];
  evidence: EvidenceItem[];
  approvals: ApprovalRequest[];
  reports: Report[];
};
