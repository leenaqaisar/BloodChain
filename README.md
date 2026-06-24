# 🩸 BloodChain

<div align="center">

# Decentralized Hospital Network for Real-Time Blood Inventory & Emergency Response

A secure, scalable, and modern full-stack healthcare platform that centralizes blood inventory management, donor registration, hospital coordination, and emergency blood requests through a unified digital ecosystem.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma)
![Microsoft SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)

</div>

---

# 📑 Table of Contents

- 📖 Project Overview
- ❗ Problem Statement
- 🎯 Objectives
- ✨ Features
- 🏗️ System Architecture
- 🔄 System Workflow
- 💻 Tech Stack
- 📂 Project Structure
- 📸 Application Screenshots
- 🗄️ Database Design
- ⚙️ Installation
- 🚀 Getting Started
- 🔒 Security Features
- 🛣️ Future Roadmap
- 📚 Learning Outcomes
- 🎓 Academic Project
- 👥 Team
- 📬 Contact
- ⭐ Support

---

# 📖 Project Overview

BloodChain is a centralized blood bank management platform designed to improve communication and coordination between hospitals, blood donors, and a central blood bank.

The system provides a modern web-based solution for managing blood inventory, donor records, hospital registrations, and emergency blood requests through a single secure platform.

Instead of relying on manual paperwork and disconnected communication channels, BloodChain enables healthcare organizations to access real-time blood availability, process emergency requests efficiently, and maintain accurate donor and inventory records.

This project demonstrates practical implementation of modern full-stack web development concepts, database design principles, and scalable healthcare information systems.

---

# ❗ Problem Statement

Hospitals frequently face delays in obtaining blood during emergencies due to fragmented communication, outdated inventory records, and manual management processes.

Traditional blood bank systems often suffer from:

- Manual inventory management
- Delayed emergency response
- Lack of centralized donor information
- Poor coordination among hospitals
- Difficulty tracking blood availability
- Inefficient request processing

BloodChain addresses these challenges by providing a centralized platform that connects hospitals with a central blood bank, enabling faster communication, improved inventory visibility, and efficient emergency blood request management.

---

# 🎯 Project Objectives

The primary objectives of BloodChain are:

- 🩸 Centralize blood inventory management
- 🏥 Connect multiple hospitals through a unified platform
- 👥 Maintain a comprehensive donor database
- 🚑 Improve emergency blood request processing
- 📊 Provide real-time inventory monitoring
- 🔒 Ensure secure access using authentication and authorization
- 📈 Improve operational efficiency through digital record management

---

# ✨ Key Features

## 🏥 Hospital Management

- Hospital registration and authentication
- Hospital dashboard
- Hospital profile management
- Connected hospitals directory
- Hospital information management

---

## 🩸 Blood Inventory Management

- Real-time blood stock monitoring
- Blood group categorization
- Inventory updates
- Blood availability tracking
- Stock management dashboard

---

## 👥 Donor Management

- Donor registration
- Donor profile management
- Donation history
- Donor eligibility tracking
- Blood group management

---

## 🚨 Emergency Blood Requests

- Create emergency blood requests
- Track request status
- Request approval workflow
- Blood dispatch management
- Request history

---

## 📊 Dashboard & Analytics

- Central Blood Bank Dashboard
- Hospital Dashboard
- Inventory statistics
- Blood availability overview
- Request monitoring
- System-wide management interface

---# 🏗️ System Architecture

```text
                           ┌──────────────────────┐
                           │      Blood Donor     │
                           └──────────┬───────────┘
                                      │
                                      ▼
                          ┌────────────────────────┐
                          │  Central Blood Bank    │
                          └──────────┬─────────────┘
                                     │
        ┌────────────────────────────┼────────────────────────────┐
        ▼                            ▼                            ▼
┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
│ Blood Inventory │        │ Donor Database  │        │ Blood Requests  │
└────────┬────────┘        └────────┬────────┘        └────────┬────────┘
         │                          │                          │
         └──────────────────────────┼──────────────────────────┘
                                    ▼
                         ┌──────────────────────┐
                         │ Hospital Dashboard   │
                         └──────────┬───────────┘
                                    │
                                    ▼
                          Blood Approval & Dispatch
```

---

# 🔄 System Workflow

```text
                     Donor Registration
                            │
                            ▼
                     Blood Donation
                            │
                            ▼
                 Central Blood Bank
                            │
            Updates Blood Inventory
                            │
                            ▼
                  Blood Inventory Database
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
 Hospital Dashboard   Admin Dashboard    Blood Availability
        │
        ▼
Hospital Creates Blood Request
        │
        ▼
Central Blood Bank Reviews Request
        │
        ▼
Blood Approved & Dispatched
        │
        ▼
Hospital Receives Blood
```

---

# 💻 Tech Stack

| Category | Technologies |
|-----------|--------------|
| 🎨 **Frontend** | Next.js, React, TypeScript, CSS |
| ⚙️ **Backend** | Next.js API Routes |
| 🗄️ **Database** | Microsoft SQL Server |
| 🔗 **ORM** | Prisma ORM |
| 🔐 **Authentication** | Session-Based Authentication |
| 🛠️ **Development Tools** | Git, GitHub, Visual Studio Code |

---

# 📂 Project Structure

```text
BloodChain
│
├── 📁 app/                 # Application pages & routing
├── 📁 components/          # Reusable UI components
├── 📁 generated/           # Prisma generated client
├── 📁 lib/                 # Utility functions
├── 📁 prisma/              # Database schema & migrations
├── 📁 public/              # Static assets
├── 📁 screenshots/         # Project screenshots
│
├── package.json
├── tsconfig.json
├── prisma.config.ts
├── middleware.ts
└── README.md
```

---

# 🗄️ Database Design

BloodChain uses **Prisma ORM** with **Microsoft SQL Server** to provide a reliable and scalable relational database for healthcare management.

### Core Database Entities

- 🏥 Hospital
- 👤 User
- 🩸 Donor
- 💉 Donation
- 🧪 Blood Inventory
- 🚑 Blood Request

### Database Highlights

- Relational database architecture
- Prisma ORM for efficient database access
- Normalized schema to reduce redundancy
- Foreign key relationships for data integrity
- Scalable migration support
- Optimized CRUD operations

---

# 📸 Application Screenshots

The following screenshots demonstrate the major modules and functionality of the BloodChain system.

| Module | Description | Screenshot |
|--------|-------------|------------|
| 🏠 Home Page | Landing page of the application | [📷 View](screenshots/home.png) |
| 🔐 Login | Secure authentication for hospitals and administrators | [📷 View](screenshots/login.png) |
| 📊 Hospital Dashboard | View blood requests, statistics and hospital overview | [📷 View](screenshots/hospital-dashboard.png) |
| 🏥 Central Dashboard | Manage hospitals, inventory and blood requests | [📷 View](screenshots/admin-dashboard.png) |
| 👥 Donor Registry | View and manage registered donors | [📷 View](screenshots/donor-registry.png) |
| ➕ Add New Donor | Register a new blood donor | [📷 View](screenshots/add-donor.png) |
| 🩸 Blood Inventory | Track blood availability and stock levels | [📷 View](screenshots/inventory.png) |
| 🚨 Blood Requests | Process and manage hospital blood requests | [📷 View](screenshots/blood-requests.png) |
| 🌐 Connected Hospitals | View all hospitals connected to the network | [📷 View](screenshots/connected-hospitals.png) |
| 🗄️ Database Schema | Complete relational database design | [📷 View](screenshots/database-schema.png) |

> **Note:** Screenshots are provided separately to keep the README clean and improve page loading performance while allowing users to inspect each module individually.

---# ⚙️ Getting Started

# ⚙️ Getting Started

## Clone the Repository

```bash
git clone https://github.com/leenaqaisar/BloodChain.git
cd BloodChain
```

## Install Dependencies

```bash
npm install
```

## Run the Application

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

> **Note:** A valid database connection and environment variables are required to run the project locally.

# 🚀 Future Enhancements

- Mobile application support
- Email notifications
- SMS alerts
- Analytics dashboard
- AI-powered blood demand prediction
- Cloud deployment

---

# 🎓 Academic Project

This project was developed as part of the **Database Systems** course in the **BS Software Engineering** program at **COMSATS University Islamabad, Lahore Campus**.

It is maintained as part of my software engineering portfolio to showcase my skills in **full-stack web development**, **database design**, and **healthcare information systems**.

---

# 📬 Contact

**GitHub**

https://github.com/leenaqaisar

**LinkedIn**

https://linkedin.com/in/leenaqaisar

---

<div align="center">

### ⭐ If you found this project interesting, consider giving it a star!

Made with ❤️ using **Next.js**, **React**, **Prisma ORM**, and **Microsoft SQL Server**

</div>
