"use client";

import {
  useEffect,
  useState,
} from "react";

import Sidebar from "@/components/Sidebar";

export default function AddDonation() {
  const [donors, setDonors] =
    useState<any[]>([]);

  const [donorId, setDonorId] =
    useState("");

  const [volume, setVolume] =
    useState("");

  useEffect(() => {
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

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      const selectedDonor =
        donors.find(
          (d) =>
            d.id ===
            Number(donorId)
        );

      const expiryDate =
        new Date();

      expiryDate.setDate(
        expiryDate.getDate() +
          35
      );

      const response =
        await fetch(
          "/api/donations",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              donorId:
                Number(donorId),

              bloodType:
                selectedDonor.bloodGroup,

              volume:
                Number(volume),

              expiryDate,
            }),
          }
        );

      const data =
        await response.json();

      if (response.ok) {
        alert(
          "Donation recorded successfully"
        );

        setDonorId("");
        setVolume("");

        fetchDonors();
      } else {
        alert(
          data.message ||
            "Failed to record donation"
        );
      }
    };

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
          width: "100%",
          minHeight: "100vh",
          backgroundColor:
            "#f5f5f5",
          display: "flex",
          justifyContent:
            "center",
          alignItems: "center",
        }}
      >
        <form
          onSubmit={
            handleSubmit
          }
          style={{
            backgroundColor:
              "white",
            padding: "40px",
            borderRadius:
              "15px",
            width: "500px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              textAlign:
                "center",
              color:
                "darkred",
              marginBottom:
                "30px",
            }}
          >
            Record Blood
            Donation
          </h1>

          <select
            value={donorId}
            onChange={(e) =>
              setDonorId(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          >
            <option value="">
              Select Donor
            </option>

            {donors.map(
              (
                donor
              ) => (
                <option
                  key={
                    donor.id
                  }
                  value={
                    donor.id
                  }
                >
                  {
                    donor.fullName
                  }{" "}
                  (
                  {
                    donor.bloodGroup
                  }
                  )
                </option>
              )
            )}
          </select>

          <input
            type="number"
            placeholder="Volume (ml)"
            value={volume}
            onChange={(e) =>
              setVolume(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={
              buttonStyle
            }
          >
            Record Donation
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "8px",
  border:
    "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  backgroundColor:
    "darkred",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "18px",
  cursor: "pointer",
};