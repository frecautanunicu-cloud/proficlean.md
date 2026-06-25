import { Sidebar } from '@/components/admin/Sidebar';
import { Topbar } from '@/components/admin/Topbar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - fixed width */}
      <Sidebar />

      {/* Main Content Area - fluid width, offset by sidebar width */}
      <div className="flex-1 flex flex-col ml-64 min-w-0">
        {/* Topbar - fixed height */}
        <Topbar />

        {/* Page Content - fills remaining height, offset by topbar height */}
        <main className="flex-1 mt-16 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
