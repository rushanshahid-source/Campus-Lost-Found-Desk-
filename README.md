# Campus Lost & Found Desk

A modern GUI-based item tracking and claim management system for university campuses, built as a mini-thesis project for COMP-231L Database Systems Lab.

![Project Status](https://img.shields.io/badge/status-active-success)
![Tech Stack](https://img.shields.io/badge/tech-React%20%7C%20TypeScript%20%7C%20Tailwind%20CSS-blue)
![Database](https://img.shields.io/badge/database-MySQL%208.0-orange)

## 🎯 Project Overview

The Campus Lost & Found Desk replaces informal paper registers and WhatsApp groups with a structured, database-backed system that:

- **Centralizes** all lost and found item records
- **Matches** lost reports to found items automatically by category, location, and date
- **Prioritizes** valuable items (ID cards, laptops) in the claim queue
- **Enforces** fair FIFO (First-In-First-Out) claim processing
- **Tracks** every status change with automatic audit logging

## ✨ Features

### Core Functionality
- 📦 **Found Items Management** - Log and track items handed in at the desk
- 📝 **Lost Reports** - Students file reports for lost items
- 🔄 **Smart Matching** - System matches lost reports with found items
- 📋 **Claims Queue** - FIFO queue with priority handling for valuable items
- 🌐 **Public Board** - View unclaimed items (public-facing)
- 🔍 **Search & Filter** - Find items by category, location, date
- 📊 **Audit Log** - Automatic tracking of all claim status changes

### Technical Features
- 🔐 Role-based access control (Admin, Operator, Student)
- 💾 MySQL 8.0 normalized database (7 tables, 3NF)
- 🔒 ACID-compliant transactions for claim approvals
- ⚡ Database triggers for automatic audit logging
- 🎨 Modern, responsive UI with smooth animations

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS 4** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Vite** for build tooling

### Backend (Planned)
- **MySQL 8.0** database
- **MySQL Connector/Python** for connectivity
- **Python Tkinter** GUI (desktop version)

## 📊 Database Schema

The system uses a normalized 7-table schema:

```
Users (PK: user_id)
├── Categories (PK: category_id)
├── Locations (PK: location_id)
├── Found_Items (PK: item_id, FK: category_id, location_id, logged_by)
├── Lost_Reports (PK: report_id, FK: user_id, category_id, location_id)
├── Claim_Requests (PK: claim_id, FK: item_id, user_id, approved_by)
└── Audit_Log (PK: log_id, FK: claim_id, changed_by)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- MySQL 8.0 (for backend integration)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/campus-lost-found-desk.git
cd campus-lost-found-desk
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

## 📖 Usage

### Demo Accounts
- **Admin**: `tauseeq@paf-iast.edu.pk` (any password)
- **Operator**: `rushaan@paf-iast.edu.pk` (any password)
- **Student**: `sarim@paf-iast.edu.pk` (any password)

### Key Workflows

#### Logging a Found Item
1. Login as Admin or Operator
2. Navigate to "Found Items"
3. Click "Log Found Item"
4. Fill in item details (title, category, location, description)
5. Submit - item appears on Public Board

#### Filing a Lost Report
1. Login as any user
2. Navigate to "Lost Reports"
3. Click "File Lost Report"
4. Select category and location where item was lost
5. Add description and submit

#### Processing Claims
1. Navigate to "Claims Queue"
2. View pending claims sorted by priority
3. Review claim details
4. Approve or reject (Admin/Operator only)
5. Audit log automatically updates

## 📋 Lab Concept Mapping

This project implements all COMP-231L lab topics:

| Lab # | Topic | Implementation |
|-------|-------|----------------|
| 1 | MySQL Installation | MySQL Server 8.0 as database engine |
| 2 | ERD Design | 7-table relational schema with PKs and FKs |
| 3 | DDL | CREATE TABLE, ALTER, CHECK constraints |
| 4 | DML | INSERT, UPDATE, DELETE operations |
| 5 | DCL & TCL | GRANT/REVOKE roles, COMMIT/ROLLBACK transactions |
| 6 | Built-in Functions | DATEDIFF(), CONCAT(), COUNT() |
| 7 | Filtering & Sorting | WHERE, ORDER BY, BETWEEN |
| 8 | Joins & Set Operators | INNER JOIN, UNION for public board |
| 9 | Relational Algebra | Selection, projection, joins |
| 10 | Views & Triggers | v_public_board view, AFTER UPDATE trigger |

## 📁 Project Structure

```
campus-lost-found-desk/
├── src/
│   ├── components/
│   │   └── Sidebar.tsx          # Navigation sidebar
│   ├── context/
│   │   └── AuthContext.tsx      # Authentication context
│   ├── data/
│   │   └── mockData.ts          # Mock database data
│   ├── pages/
│   │   ├── Login.tsx            # Login page
│   │   ├── Dashboard.tsx        # Dashboard overview
│   │   ├── FoundItems.tsx       # Found items management
│   │   ├── LostReports.tsx      # Lost reports management
│   │   ├── ClaimsQueue.tsx      # Claims queue with FIFO
│   │   ├── PublicBoard.tsx      # Public unclaimed items
│   │   ├── SearchMatch.tsx      # Search and matching
│   │   └── AuditLog.tsx         # Audit log viewer
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── vite.config.js               # Vite config
└── README.md                    # This file
```

## 🎓 Team

| Member | Role | Responsibilities |
|--------|------|------------------|
| Muhammad Tauseeq Azhar | GUI Developer (Lead) | Frontend design, database connectivity |
| Rushaan Shahid | Backend / DB Admin | ERD, DDL/DML, views, triggers |
| Sarim Nadeem | QA & Documentation | Testing, user manual, final report |

## 📄 License

This project is developed as part of COMP-231L Database Systems Lab at Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology.

## 📞 Contact

- **Supervisors**: Ms. Anum Hafeez & Ms. Faiza Bukhari
- **Department**: School of Computing Sciences
- **University**: Pak-Austria Fachhochschule: IAST
- **Submitted**: December 23, 2026

---

**Built with ❤️ for PAF-IAST Campus**
