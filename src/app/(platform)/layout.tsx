import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProtectedRoute } from "@/features/auth/route-guards";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}
