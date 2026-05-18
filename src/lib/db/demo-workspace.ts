import type { WorkspaceState } from "./models";

const now = new Date().toISOString();

export const initialWorkspace: WorkspaceState = {
  organization: {
    id: "org_local_northstar",
    name: "Northstar Client Operations",
    plan: "free",
    createdAt: now,
  },
  clients: [
    {
      id: "client_atlas",
      organizationId: "org_local_northstar",
      name: "Atlas Dental Group",
      status: "active",
      health: "stable",
      industry: "Healthcare",
      website: "https://example.com",
      contactName: "Dana Atlas",
      billingEmail: "billing@atlas.example",
      monthlyRetainer: 2400,
      notes: "Primary client for onboarding proof. Replace this with your first real client after signup.",
      portalSlug: "atlas-dental-group",
      portalEnabled: true,
      createdAt: now,
    },
  ],
  deliverables: [
    {
      id: "deliv_001",
      organizationId: "org_local_northstar",
      clientId: "client_atlas",
      title: "Patient intake automation launch",
      description: "Ship a verified intake automation, confirm production deploy, and publish client proof.",
      stage: "needs_approval",
      priority: "high",
      dueDate: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
      valueEstimate: 1800,
      internalNotes: "Confirm final HIPAA-safe wording before portal publishing.",
      clientSummary: "The intake automation is deployed and ready for your approval.",
      createdAt: now,
    },
  ],
  evidence: [
    {
      id: "ev_001",
      organizationId: "org_local_northstar",
      clientId: "client_atlas",
      deliverableId: "deliv_001",
      type: "netlify_deploy",
      label: "Production deploy proof",
      url: "https://client-example.netlify.app",
      summary: "Latest production deploy passed smoke checks and is ready for client review.",
      internalOnly: false,
      createdAt: now,
    },
  ],
  approvals: [
    {
      id: "approval_001",
      organizationId: "org_local_northstar",
      clientId: "client_atlas",
      deliverableId: "deliv_001",
      title: "Approve intake automation release",
      description: "Please approve the production-ready intake automation so we can close this delivery cycle.",
      requestedFrom: "Dana Atlas",
      status: "requested",
      dueDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
      createdAt: now,
    },
  ],
  reports: [],
};
