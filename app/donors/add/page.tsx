"use client";

import {
  useState,
  useEffect,
} from "react";

import {
  useRouter,
} from "next/navigation";

import Sidebar from "@/components/Sidebar";

export default function AddDonorPage() {
  const router =
    useRouter();

  const [fullName,
    setFullName] =
    useState("");

  const [email,
    setEmail] =
    useState("");

  const [bloodGroup,
    setBloodGroup] =
    useState("");

  const [phoneNumber,
    setPhoneNumber] =
    useState("");

  const [city, setCity] =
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
  }, []);

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      const response =
        await fetch(
          "/api/donors",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              fullName,
              email,
              bloodGroup,
              phoneNumber,
              city,
            }),
          }
        );

      if (response.ok) {
        alert(
          "Donor Registered Successfully"
        );

        setFullName("");
        setEmail("");
        setBloodGroup("");
        setPhoneNumber("");
        setCity("");
      } else {
        alert(
          "Failed To Register Donor"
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
            marginBottom: "35px",
          }}
        >
          Donor Registration
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          style={{
            backgroundColor:
              "white",
            padding: "35px",
            borderRadius:
              "15px",
            maxWidth:
              "600px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          />

          <select
            value={bloodGroup}
            onChange={(e) =>
              setBloodGroup(
                e.target
                  .value
              )
            }
            required
            style={inputStyle}
          >
            <option value="">
              Select Blood
              Group
            </option>

            <option value="A+">
              A+
            </option>

            <option value="A-">
              A-
            </option>

            <option value="B+">
              B+
            </option>

            <option value="B-">
              B-
            </option>

            <option value="AB+">
              AB+
            </option>

            <option value="AB-">
              AB-
            </option>

            <option value="O+">
              O+
            </option>

            <option value="O-">
              O-
            </option>
          </select>

          <input
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) =>
              setPhoneNumber(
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
            Register Donor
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