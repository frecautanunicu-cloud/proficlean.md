import { Sidebar } from "@/components/admin/Sidebar";
import { Topbar } from "@/components/admin/Topbar";
import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Fixed Left */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col pl-64">
        {/* Topbar - Fixed Top */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 mt-16 p-6">
          {children}
        </main>
      </div>

      {/* Notifications Toaster */}
      <Toaster position="bottom-right" />
    </div>
  );
}
