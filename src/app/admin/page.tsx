import { redirect } from "next/navigation";
import { Suspense } from "react";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { authConfigProblems, getSession } from "@/lib/auth";
import { indexNowConfigured } from "@/lib/indexnow";
import { leadAlertChannels } from "@/lib/notify";
import { translationEnabled } from "@/lib/translate";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <Suspense>
      <AdminDashboard
        username={session.username}
        setup={{
          alertChannels: leadAlertChannels(),
          translationEnabled: translationEnabled(),
          authProblems: authConfigProblems(),
          indexNowConfigured: indexNowConfigured(),
        }}
      />
    </Suspense>
  );
}
