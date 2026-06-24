"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import Sidebar from "@/components/Sidebar";

interface Donor {
  id: number;
  fullName: string;
  email: string;
  bloodGroup: string;
  phoneNumber: string;
  city: string;
  lastDonationDate?: string;
}

export default function DonorsPage() {
  const router =
    useRouter();

  const [donors, setDonors] =
    useState<Donor[]>([]);

  const [search, setSearch] =
    useState("");

  const [bloodGroup,
    setBloodGroup] =
    useState("");

  useEffect(() => {
    const loggedIn =
      localStorage.getItem(
        "adminLoggedIn"
      );

    if (!loggedIn) {
      router.push(
        "/login"
      );

      return;
    }

    fetchDonors();
  }, []);

  const fetchDonors =
    async () => {
      const response =
        await fetch(
          "/api/donors/all"
        );

      const data =
        await response.json();

      setDonors(data);
    };

  const handleDelete =
    async (
      id: number
    ) => {
      const confirmDelete =
        confirm(
          "Are you sure you want to delete this donor?"
        );

      if (!confirmDelete)
        return;

      try {
        const response =
          await fetch(
            `/api/donors/${id}`,
            {
              method:
                "DELETE",
            }
          );

        if (response.ok) {
          setDonors(
            donors.filter(
              (
                donor
              ) =>
                donor.id !==
                id
            )
          );
        }
      } catch (error) {
        console.log(error);
      }
    };

  const filteredDonors =
    donors.filter(
      (donor) => {
        return (
          donor.fullName
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) &&
          donor.bloodGroup
            .toLowerCase()
            .includes(
              bloodGroup.toLowerCase()
            )
        );
      }
    );

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          padding: "40px",
          backgroundColor:
            "#f5f5f5",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "darkred",
            marginBottom: "30px",
          }}
        >
          Donor Management
          System
        </h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Filter by blood group"
            value={bloodGroup}
            onChange={(e) =>
              setBloodGroup(
                e.target.value
              )
            }
            style={inputStyle}
          />
        </div>

        <div
          style={{
            backgroundColor:
              "white",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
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
                  color:
                    "white",
                }}
              >
                <th style={thStyle}>
                  ID
                </th>

                <th style={thStyle}>
                  Name
                </th>

                <th style={thStyle}>
                  Email
                </th>

                <th style={thStyle}>
                  Blood Group
                </th>

                <th style={thStyle}>
                  Phone
                </th>

                <th style={thStyle}>
                  City
                </th>

                <th style={thStyle}>
                  Eligibility
                </th>

                <th style={thStyle}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredDonors.map(
                (
                  donor
                ) => (
                  <tr
                    key={
                      donor.id
                    }
                  >
                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        donor.id
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        donor.fullName
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        donor.email
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      <strong>
                        {
                          donor.bloodGroup
                        }
                      </strong>
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        donor.phoneNumber
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      {
                        donor.city
                      }
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      <EligibilityBadge />
                    </td>

                    <td
                      style={
                        tdStyle
                      }
                    >
                      <button
                        onClick={() =>
                          handleDelete(
                            donor.id
                          )
                        }
                        style={{
                          backgroundColor:
                            "#f44336",
                          color:
                            "white",
                          border:
                            "none",
                          padding:
                            "8px 12px",
                          borderRadius:
                            "5px",
                          cursor:
                            "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function EligibilityBadge() {
  return (
    <span
      style={{
        backgroundColor:
          "#4caf50",
        color: "white",
        padding:
          "6px 12px",
        borderRadius:
          "20px",
        fontWeight:
          "bold",
      }}
    >
      Eligible
    </span>
  );
}

const inputStyle = {
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border:
    "1px solid gray",
  backgroundColor:
    "white",
};

const thStyle = {
  border: "1px solid #ddd",
  padding: "14px",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "12px",
};