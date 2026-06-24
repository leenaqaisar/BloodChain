"use client";

import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

interface Request {
  id: number;
  bloodType: string;
  quantity: number;
  urgencyLevel: string;
  status: string;

  hospital: {
    name: string;
  };
}

interface Hospital {
  id: number;
  name: string;
}

export default function RequestsPage() {
  const [requests, setRequests] =
    useState<Request[]>([]);

  const [filteredRequests, setFilteredRequests] =
    useState<Request[]>([]);

  const [hospitals, setHospitals] =
    useState<Hospital[]>([]);

  const [bloodType, setBloodType] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [urgencyLevel, setUrgencyLevel] =
    useState("Medium");

  const [hospitalId, setHospitalId] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("");

  const [urgencyFilter, setUrgencyFilter] =
    useState("");

  const [hospitalFilter, setHospitalFilter] =
    useState("");

  useEffect(() => {
    fetchRequests();
    fetchHospitals();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [
    requests,
    statusFilter,
    urgencyFilter,
    hospitalFilter,
  ]);

  // FETCH REQUESTS

  const fetchRequests =
    async () => {
      try {
        const response =
          await fetch(
            "/api/requests"
          );

        const data =
          await response.json();

        setRequests(
          data.requests || []
        );
      } catch (error) {
        toast.error(
          "Failed to load requests"
        );
      }
    };

  // FETCH HOSPITALS

  const fetchHospitals =
    async () => {
      try {
        const response =
          await fetch(
            "/api/hospitals/all"
          );

        const data =
          await response.json();

        const filteredHospitals =
          data.filter(
            (
              hospital: Hospital
            ) =>
              hospital.name.toLowerCase() !==
              "central blood bank"
          );

        setHospitals(
          filteredHospitals
        );
      } catch (error) {
        toast.error(
          "Failed to load hospitals"
        );
      }
    };

  // APPLY FILTERS

  const applyFilters =
    () => {
      let filtered =
        [...requests];

      if (statusFilter) {
        filtered =
          filtered.filter(
            (request) =>
              request.status ===
              statusFilter
          );
      }

      if (
        urgencyFilter
      ) {
        filtered =
          filtered.filter(
            (request) =>
              request.urgencyLevel ===
              urgencyFilter
          );
      }

      if (
        hospitalFilter
      ) {
        filtered =
          filtered.filter(
            (request) =>
              request
                .hospital
                ?.name ===
              hospitalFilter
          );
      }

      setFilteredRequests(
        filtered
      );
    };

  // SUBMIT REQUEST

  const submitRequest =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      try {
        const response =
          await fetch(
            "/api/requests",
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {
                  bloodType,
                  quantity,
                  urgencyLevel,
                  hospitalId,
                }
              ),
            }
          );

        const data =
          await response.json();

        if (data.success) {
          toast.success(
            data.message ||
              "Request submitted successfully"
          );

          setBloodType("");
          setQuantity("");
          setUrgencyLevel(
            "Medium"
          );
          setHospitalId("");

          fetchRequests();
        } else {
          toast.error(
            data.message ||
              "Failed to submit request"
          );
        }
      } catch (error) {
        toast.error(
          "Server error"
        );
      }
    };

  // APPROVE

  const approveRequest =
    async (
      id: number
    ) => {
      try {
        await fetch(
          "/api/requests/approve",
          {
            method:
              "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              {
                id,
              }
            ),
          }
        );

        toast.success(
          "Request approved"
        );

        fetchRequests();
      } catch (error) {
        toast.error(
          "Approval failed"
        );
      }
    };

  // REJECT

  const rejectRequest =
    async (
      id: number
    ) => {
      try {
        await fetch(
          "/api/requests/reject",
          {
            method:
              "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              {
                id,
              }
            ),
          }
        );

        toast.success(
          "Request rejected"
        );

        fetchRequests();
      } catch (error) {
        toast.error(
          "Rejection failed"
        );
      }
    };

  // FULFILL

  const fulfillRequest =
    async (
      id: number
    ) => {
      try {
        const response =
          await fetch(
            "/api/requests/fulfill",
            {
              method:
                "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {
                  id,
                }
              ),
            }
          );

        const data =
          await response.json();

        if (data.success) {
          toast.success(
            data.message
          );
        } else {
          toast.error(
            data.message
          );
        }

        fetchRequests();
      } catch (error) {
        toast.error(
          "Fulfillment failed"
        );
      }
    };

  // DELETE

  const deleteRequest =
    async (
      id: number
    ) => {
      const confirmDelete =
        confirm(
          "Delete this request?"
        );

      if (!confirmDelete)
        return;

      try {
        const response =
          await fetch(
            "/api/requests/delete",
            {
              method:
                "DELETE",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {
                  id,
                }
              ),
            }
          );

        const data =
          await response.json();

        if (data.success) {
          toast.success(
            data.message
          );
        } else {
          toast.error(
            data.message
          );
        }

        fetchRequests();
      } catch (error) {
        toast.error(
          "Delete failed"
        );
      }
    };

  // COLORS

  const getPriorityColor =
    (priority: string) => {
      if (
        priority ===
        "Critical"
      )
        return "red";

      if (
        priority ===
        "High"
      )
        return "#ff9800";

      if (
        priority ===
        "Medium"
      )
        return "#1976d2";

      return "green";
    };

  const getStatusColor =
    (status: string) => {
      if (
        status ===
        "Pending"
      )
        return "#ff9800";

      if (
        status ===
        "Approved"
      )
        return "#1976d2";

      if (
        status ===
        "Rejected"
      )
        return "red";

      return "green";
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
          marginBottom:
            "30px",
        }}
      >
        Emergency Blood
        Request Management
      </h1>

      {/* FILTERS */}

      <div
        style={{
          backgroundColor:
            "white",

          padding: "25px",

          borderRadius:
            "15px",

          marginBottom:
            "30px",

          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",

          gap: "20px",

          boxShadow:
            "0 0 10px rgba(0,0,0,0.08)",
        }}
      >
        <select
          value={
            statusFilter
          }
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
          style={inputStyle}
        >
          <option value="">
            All Statuses
          </option>

          <option>
            Pending
          </option>

          <option>
            Approved
          </option>

          <option>
            Rejected
          </option>

          <option>
            Fulfilled
          </option>
        </select>

        <select
          value={
            urgencyFilter
          }
          onChange={(e) =>
            setUrgencyFilter(
              e.target.value
            )
          }
          style={inputStyle}
        >
          <option value="">
            All Priorities
          </option>

          <option>
            Low
          </option>

          <option>
            Medium
          </option>

          <option>
            High
          </option>

          <option>
            Critical
          </option>
        </select>

        <select
          value={
            hospitalFilter
          }
          onChange={(e) =>
            setHospitalFilter(
              e.target.value
            )
          }
          style={inputStyle}
        >
          <option value="">
            All Hospitals
          </option>

          {hospitals.map(
            (hospital) => (
              <option
                key={
                  hospital.id
                }
              >
                {
                  hospital.name
                }
              </option>
            )
          )}
        </select>
      </div>

      {/* REQUEST FORM */}

      <form
        onSubmit={
          submitRequest
        }
        style={{
          backgroundColor:
            "white",

          padding: "35px",

          borderRadius:
            "20px",

          marginBottom:
            "35px",

          boxShadow:
            "0 0 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            color: "darkred",
            marginBottom:
              "25px",
          }}
        >
          Create Emergency Blood Request
        </h2>

        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",

            gap: "20px",
          }}
        >
          <select
            value={bloodType}
            onChange={(e) =>
              setBloodType(
                e.target.value
              )
            }
            required
            style={inputStyle}
          >
            <option value="">
              Select Blood Type
            </option>

            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input
            type="number"
            placeholder="Quantity (ml)"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                e.target.value
              )
            }
            required
            style={inputStyle}
          />

          <select
            value={
              urgencyLevel
            }
            onChange={(e) =>
              setUrgencyLevel(
                e.target.value
              )
            }
            style={inputStyle}
          >
            <option>
              Low
            </option>

            <option>
              Medium
            </option>

            <option>
              High
            </option>

            <option>
              Critical
            </option>
          </select>

          <select
            value={hospitalId}
            onChange={(e) =>
              setHospitalId(
                e.target.value
              )
            }
            required
            style={inputStyle}
          >
            <option value="">
              Requesting Hospital
            </option>

            {hospitals.map(
              (hospital) => (
                <option
                  key={
                    hospital.id
                  }
                  value={
                    hospital.id
                  }
                >
                  {
                    hospital.name
                  }
                </option>
              )
            )}
          </select>
        </div>

        <button
          type="submit"
          style={buttonStyle}
        >
          Submit Emergency Request
        </button>
      </form>

      {/* TABLE */}

      <table
        style={{
          width: "100%",
          borderCollapse:
            "collapse",
          backgroundColor:
            "white",
          borderRadius:
            "20px",
          overflow:
            "hidden",
          boxShadow:
            "0 0 10px rgba(0,0,0,0.08)",
        }}
      >
        <thead
          style={{
            backgroundColor:
              "darkred",
            color: "white",
          }}
        >
          <tr>
            <th style={thStyle}>
              Blood
            </th>

            <th style={thStyle}>
              Quantity
            </th>

            <th style={thStyle}>
              Priority
            </th>

            <th style={thStyle}>
              Hospital
            </th>

            <th style={thStyle}>
              Status
            </th>

            <th style={thStyle}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredRequests.map(
            (request) => (
              <tr
                key={request.id}
              >
                <td style={tdStyle}>
                  {
                    request.bloodType
                  }
                </td>

                <td style={tdStyle}>
                  {
                    request.quantity
                  } ml
                </td>

                <td style={tdStyle}>
                  <span
                    style={{
                      backgroundColor:
                        getPriorityColor(
                          request.urgencyLevel
                        ),
                      color:
                        "white",
                      padding:
                        "8px 18px",
                      borderRadius:
                        "20px",
                      fontWeight:
                        "bold",
                    }}
                  >
                    {
                      request.urgencyLevel
                    }
                  </span>
                </td>

                <td style={tdStyle}>
                  {
                    request
                      .hospital
                      ?.name
                  }
                </td>

                <td style={tdStyle}>
                  <span
                    style={{
                      backgroundColor:
                        getStatusColor(
                          request.status
                        ),
                      color:
                        "white",
                      padding:
                        "8px 18px",
                      borderRadius:
                        "20px",
                      fontWeight:
                        "bold",
                    }}
                  >
                    {
                      request.status
                    }
                  </span>
                </td>

                <td style={tdStyle}>
                  <div
                    style={{
                      display:
                        "flex",
                      gap: "8px",
                      flexWrap:
                        "wrap",
                    }}
                  >
                    <button
                      onClick={() =>
                        approveRequest(
                          request.id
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
                        rejectRequest(
                          request.id
                        )
                      }
                      style={
                        rejectButton
                      }
                    >
                      Reject
                    </button>

                    <button
                      onClick={() =>
                        fulfillRequest(
                          request.id
                        )
                      }
                      style={
                        fulfillButton
                      }
                    >
                      Fulfill
                    </button>

                    <button
                      onClick={() =>
                        deleteRequest(
                          request.id
                        )
                      }
                      style={
                        deleteButton
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border:
    "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  marginTop: "25px",
  backgroundColor:
    "darkred",
  color: "white",
  border: "none",
  padding: "15px 30px",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer",
};

const thStyle = {
  padding: "16px",
};

const tdStyle = {
  padding: "16px",
  borderBottom:
    "1px solid #ddd",
  textAlign:
    "center" as const,
};

const approveButton = {
  backgroundColor:
    "#1976d2",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
};

const rejectButton = {
  backgroundColor:
    "red",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
};

const fulfillButton = {
  backgroundColor:
    "green",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
};

const deleteButton = {
  backgroundColor:
    "#444",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
};