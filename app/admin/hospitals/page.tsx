"use client";

import {
  useEffect,
  useState,
} from "react";

import Sidebar from "@/components/Sidebar";

export default function HospitalsPage() {
  const [hospitals, setHospitals] =
    useState<any[]>([]);

  const [name, setName] =
    useState("");

  const [city, setCity] =
    useState("");

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals =
    async () => {
      const response =
        await fetch(
          "/api/hospitals/all"
        );

      const data =
        await response.json();

      setHospitals(data);
    };

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      const response =
        await fetch(
          "/api/hospitals",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              name,
              city,
            }),
          }
        );

      if (response.ok) {
        alert(
          "Hospital Registered Successfully"
        );

        setName("");
        setCity("");

        fetchHospitals();
      } else {
        alert(
          "Failed To Register Hospital"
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
          padding: "40px",
          backgroundColor:
            "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            textAlign:
              "center",
            color:
              "darkred",
            marginBottom:
              "40px",
          }}
        >
          Connected Hospitals
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          style={{
            backgroundColor:
              "white",
            padding: "30px",
            borderRadius:
              "15px",
            maxWidth:
              "500px",
            margin:
              "0 auto 50px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Hospital Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) =>
              setCity(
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
            Register Hospital
          </button>
        </form>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {hospitals.map(
            (hospital) => (
              <div
                key={
                  hospital.id
                }
                style={{
                  backgroundColor:
                    "white",
                  padding:
                    "25px",
                  borderRadius:
                    "12px",
                  boxShadow:
                    "0 0 10px rgba(0,0,0,0.1)",
                }}
              >
                <h2
                  style={{
                    color:
                      "darkred",
                  }}
                >
                  {
                    hospital.name
                  }
                </h2>

                <p>
                  📍{" "}
                  {
                    hospital.city
                  }
                </p>

                <p
                  style={{
                    color:
                      "gray",
                    marginTop:
                      "10px",
                  }}
                >
                  Connected To Central
                  Blood Network
                </p>
              </div>
            )
          )}
        </div>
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