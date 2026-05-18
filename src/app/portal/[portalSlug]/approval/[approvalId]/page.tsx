import { ApprovalPortalPage } from "@/components/portal/PortalPage";

export default async function Page({ params }: { params: Promise<{ approvalId: string }> }) {
  const { approvalId } = await params;
  return <ApprovalPortalPage approvalId={approvalId} />;
}
