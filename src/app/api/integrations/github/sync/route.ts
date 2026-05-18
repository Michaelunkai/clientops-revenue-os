import { jsonSuccess } from "@/lib/api/response";

export function POST() {
  return jsonSuccess({
    provider: "github",
    synced: false,
    reason: "GitHub credential gate is implemented. Add OAuth credentials or a secure token workflow to sync repositories, PRs, commits, and issues.",
  });
}
