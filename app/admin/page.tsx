"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    donors: 0,
    inventory: 0,
    pending: 0,
    fulfilled: 0,
    expired: 0,
    lowStock: 0,
  });

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          donors: data.totalDonors || 0,
          inventory: data.totalInventory || 0,
          pending: data.pendingRequests || 0,
          fulfilled: data.fulfilledRequests || 0,
          expired: data.expiredBlood || 0,
          lowStock: data.lowStock || 0,
        });
      })
      .catch(() => toast.error("Failed to load stats"));
  }, []);

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-red-800 mb-2">
          Central Blood Bank Dashboard
        </h1>
        <p className="text-gray-500 text-lg">
          Real-time monitoring and operational analytics platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <DashboardCard
          title="Total Donors"
          value={stats.donors}
          borderColor="border-blue-500"
          textColor="text-blue-600"
        />
        <DashboardCard
          title="Blood Units"
          value={stats.inventory}
          borderColor="border-green-500"
          textColor="text-green-600"
        />
        <DashboardCard
          title="Pending Requests"
          value={stats.pending}
          borderColor="border-orange-500"
          textColor="text-orange-600"
        />
        <DashboardCard
          title="Fulfilled Requests"
          value={stats.fulfilled}
          borderColor="border-purple-500"
          textColor="text-purple-600"
        />
        <DashboardCard
          title="Expired Blood"
          value={stats.expired}
          borderColor="border-red-500"
          textColor="text-red-600"
        />
        <DashboardCard
          title="Low Stock Alerts"
          value={stats.lowStock}
          borderColor="border-yellow-500"
          textColor="text-yellow-600"
        />
      </div>

      {(stats.lowStock > 0 || stats.expired > 0 || stats.pending > 0) && (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl text-yellow-800 shadow-sm">
          <h2 className="font-bold text-xl mb-3">Operational Alerts</h2>
          <ul className="list-disc pl-5 space-y-1">
            {stats.lowStock > 0 && (
              <li>
                {stats.lowStock} low stock blood units require monitoring.
              </li>
            )}
            {stats.pending > 0 && (
              <li>
                {stats.pending} pending hospital requests awaiting action.
              </li>
            )}
            {stats.expired > 0 && (
              <li>{stats.expired} expired blood units require disposal.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function DashboardCard({ title, value, borderColor, textColor }: any) {
  return (
    <div
      className={`bg-white p-8 rounded-2xl shadow-sm border-t-4 ${borderColor}`}
    >
      <h3 className="text-gray-500 mb-2 font-medium">{title}</h3>
      <h1 className={`text-5xl font-bold ${textColor}`}>{value}</h1>
    </div>
  );
}
