"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/login");
  };

  const menuItems = [
    { label: "Dashboard", href: "/admin" },
    { label: "Donors", href: "/admin/donors" },
    { label: "Hospitals", href: "/admin/hospitals" },
    { label: "Record Donation", href: "/admin/donations/add" },
    { label: "Inventory", href: "/admin/inventory" },
    { label: "Requests", href: "/admin/requests" },
  ];

  return (
    <div className="w-64 h-screen bg-red-900 text-white fixed left-0 top-0 p-8 flex flex-col shadow-2xl z-50">
      <h2 className="text-2xl font-bold mb-10 tracking-wide text-center">
        Blood Network
      </h2>

      <div className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const active =
            pathname === item.href ||
            (pathname.startsWith(item.href) && item.href !== "/admin");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${active ? "bg-red-700 shadow-inner" : "hover:bg-red-800"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <button
        onClick={logout}
        className="mt-auto p-4 bg-red-700 hover:bg-red-600 rounded-lg font-bold transition shadow-lg"
      >
        Logout
      </button>
    </div>
  );
}
