"use client";

import { useEffect, useState } from "react";

interface DashboardData {
  totalDonors: number;
  totalInventory: number;
  pendingRequests: number;
  fulfilledRequests: number;
  expiredBlood: number;
  lowStock: number;
}

export default function DashboardPage() {
  const [data, setData] =
    useState<DashboardData>({
      totalDonors: 0,
      totalInventory: 0,
      pendingRequests: 0,
      fulfilledRequests: 0,
      expiredBlood: 0,
      lowStock: 0,
    });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard =
    async () => {
      const response =
        await fetch(
          "/api/dashboard"
        );

      const dashboardData =
        await response.json();

      setData(
        dashboardData
      );
    };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor:
          "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          color: "darkred",
          marginBottom: "35px",
        }}
      >
        Blood Network Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        <DashboardCard
          title="Total Donors"
          value={
            data.totalDonors
          }
          color="#4091ff"
        />

        <DashboardCard
          title="Blood Inventory"
          value={
            data.totalInventory
          }
          color="green"
        />

        <DashboardCard
          title="Pending Requests"
          value={
            data.pendingRequests
          }
          color="#ff9800"
        />

        <DashboardCard
          title="Fulfilled Requests"
          value={
            data.fulfilledRequests
          }
          color="purple"
        />

        <DashboardCard
          title="Expired Blood"
          value={
            data.expiredBlood
          }
          color="red"
        />

        <DashboardCard
          title="Low Stock Alerts"
          value={
            data.lowStock
          }
          color="darkred"
        />
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div
      style={{
        backgroundColor:
          "white",

        padding: "30px",

        borderRadius:
          "20px",

        boxShadow:
          "0 0 10px rgba(0,0,0,0.1)",

        borderTop:
          `8px solid ${color}`,
      }}
    >
      <h2
        style={{
          color: "#555",
          marginBottom:
            "15px",
        }}
      >
        {title}
      </h2>

      <h1
        style={{
          color,
          fontSize: "42px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}