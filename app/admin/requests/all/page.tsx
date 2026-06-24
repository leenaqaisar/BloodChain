"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AllRequests() {
  const [requests, setRequests] =
    useState<any[]>([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests =
    async () => {
      const response =
        await fetch(
          "/api/requests/all"
        );

      const data =
        await response.json();

      setRequests(data);
    };

  const updateStatus = async (
    id: number,
    status: string
  ) => {
    try {
      await fetch(
        `/api/requests/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchRequests();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "darkred",
          marginBottom: "30px",
        }}
      >
        Blood Requests
      </h1>

      <table
        style={{
          width: "100%",
          borderCollapse:
            "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor:
                "darkred",
              color: "white",
            }}
          >
            <th style={thStyle}>ID</th>
            <th style={thStyle}>
              Blood Type
            </th>
            <th style={thStyle}>
              Quantity
            </th>
            <th style={thStyle}>
              Urgency
            </th>
            <th style={thStyle}>
              Status
            </th>
            <th style={thStyle}>
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td style={tdStyle}>
                {req.id}
              </td>

              <td style={tdStyle}>
                {req.bloodType}
              </td>

              <td style={tdStyle}>
                {req.quantity}
              </td>

              <td style={tdStyle}>
                {req.urgencyLevel}
              </td>

              <td style={tdStyle}>
                {req.status}
              </td>

              <td style={tdStyle}>
                <button
                  onClick={() =>
                    updateStatus(
                      req.id,
                      "Approved"
                    )
                  }
                  style={
                    approveButton
                  }
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      req.id,
                      "Rejected"
                    )
                  }
                  style={
                    rejectButton
                  }
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  padding: "15px",
  border: "1px solid #ddd",
};

const tdStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center" as const,
};

const approveButton = {
  backgroundColor: "green",
  color: "white",
  border: "none",
  padding: "8px 12px",
  marginRight: "10px",
  borderRadius: "5px",
  cursor: "pointer",
};

const rejectButton = {
  backgroundColor: "red",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "5px",
  cursor: "pointer",
};