import { cookies } from "next/headers";
import { setCookieOnReq } from "@/shared/lib/utils";
import { getUserApi } from "@/features/auth/services/auth.service";
import AdminDashboard from "./admin-dashboard";
import UserDashboard from "./user-dashboard";

export default async function DashboardWrapper() {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const user = await getUserApi({ options });

  return (
    <div className="space-y-10 relative">
      {user ? (
        user.roles === "general_manager" || user.roles === "business_manager" ? (
          <AdminDashboard />
        ) : (
          <UserDashboard />
        )
      ) : null}
    </div>
  );
}
