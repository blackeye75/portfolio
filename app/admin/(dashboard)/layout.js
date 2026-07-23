import AdminNav from "@/components/admin/admin-nav";

export const metadata = { title: "Admin — Dashboard" };

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#07070c] lg:flex">
      <AdminNav />
      <main className="flex-1 px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
