import { PortalPage } from "@/components/portal/PortalPage";

export default async function Page({ params }: { params: Promise<{ portalSlug: string }> }) {
  const { portalSlug } = await params;
  return <PortalPage portalSlug={portalSlug} />;
}
