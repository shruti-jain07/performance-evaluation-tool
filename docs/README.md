# Performance Evaluation Tool

A multi-company performance evaluation system where managers provide monthly feedback to employees across fixed evaluation parameters. HR users can monitor pending feedback submissions, and employees can view their feedback history.

---

# Features

## Multi-Company Support

* Supports multiple companies using a single application.
* Company data remains isolated.
* Employees and feedback records belong to a specific company.

## Employee Management

* Employee hierarchy using manager relationships.
* Supports:

  * Managers with multiple direct reports.
  * Employees without managers.
  * Direct reporting structures.

## Feedback Management

Managers can submit monthly feedback for their direct reports.

Each feedback contains exactly 5 parameters:

1. Ownership
2. Communication
3. Quality of Work
4. Teamwork
5. Problem Solving

Each parameter includes:

* Score (1-5)
* Explanation/comment

## Employee Feedback History

Employees can:

* View their profile.
* View previous feedback submissions.
* See scores and comments for each evaluation parameter.

## HR Pending Feedback Tracking

HR users can:

* Select a manager.
* Select a month.
* View employees who have not received feedback for that period.

---

# Tech Stack

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

## Frontend

* React
* Vite
* Tailwind CSS
* shadcn/ui
* Axios

---

# Project Structure

```
performance-evaluation-tool/

├── backend/
│
│   ├── src/
        ├──config/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── seed.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── package.json
│
├── frontend/
│
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── api/
        ├── layouts/
│   │   └── hooks/
│   │
│   └── package.json
│
├── docs/
│
└── README.md
```

---

# Architecture

The backend follows a layered architecture:

```
Controller Layer
        |
        |
Service Layer
        |
        |
Repository Layer
        |
        |
MongoDB Database
```

## Controller Layer

Responsible for:

* Receiving requests.
* Returning responses.

## Service Layer

Responsible for:

* Business logic.
* Validation.
* Workflow handling.

## Repository Layer

Responsible for:

* Database operations.
* Keeping database logic separated.

---

# Database Design

## Company

Stores company information.

Fields:

```
name
createdAt
updatedAt
```

---

## Employee

Stores employee information and hierarchy.

Fields:

```
companyId
managerId
name
email
password
designation
role
```

`managerId` creates employee hierarchy.

Example:

```
Founder
   |
   |-- Employee 1
   |-- Employee 2
   |-- Employee 3
```

---

## Feedback

Stores monthly employee feedback.

Fields:

```
companyId
managerId
employeeId
month
parameters[]
```

Parameter structure:

```
{
  parameter,
  score,
  comment
}
```

---

# Setup Instructions

## Prerequisites

Install:

* Node.js
* MongoDB

---
## Clone Repository

Clone the repository:

```bash

git clone https://github.com/shruti-jain07/performance-evaluation-tool.git

```
---
# Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Seed Demo Data

The project includes seed data for testing different company scenarios.

Run:

```bash
node src/seed.js
```

Seed data creates:

## Ashoka Textiles

* HR user
* Managers
* Employees

## Bright Path Consulting

* Founder
* Direct reporting employees

---

# Demo Credentials

All demo users use:

```
Password:
password123
```

---

## Ashoka Textiles

### HR

```
Email:
kavita@ashoka.com

Role:
HR
```

Use this account to:

* Select managers.
* Check pending feedback submissions.

---

### Manager

```
Email:
priya@ashoka.com

Role:
EMPLOYEE
```

Use this account to:

* View direct reports.
* Submit employee feedback.

---

### Employee

```
Email:
employee1@ashoka.com

Role:
EMPLOYEE
```

Use this account to:

* View submitted feedback history.

---

## Bright Path Consulting

### Founder

```
Email:
founder@brightpath.com

Role:
EMPLOYEE
```

Use this account to:

* Manage direct reports.
* Submit feedback directly to employees.

---

# Application Flow

## Manager Feedback Flow

```
Manager Login

        ↓

View Team Members

        ↓

Select Employee

        ↓

Submit Monthly Feedback

        ↓

Feedback Stored
```

---

## Employee Flow

```
Employee Login

        ↓

View Profile

        ↓

View Feedback History
```

---

## HR Flow

```
HR Login

        ↓

Select Manager

        ↓

Select Month

        ↓

View Pending Feedback
```

---

# API Documentation

Detailed API documentation is available in:

```
docs/api-documentation.md
```

---

# Assignment Scenarios Covered

## Scenario 1: Multiple Companies

Supported through:

* Company collection.
* companyId references.

---

## Scenario 2: Manager With Multiple Reports

Supported through:

```
Employee.managerId
```

Example:

```
Priya
 |
 +-- Employee 1
 +-- Employee 2
```

---

## Scenario 3: Founder Direct Reports

Supported through the same hierarchy.

Example:

```
Founder
 |
 +-- Employee 1
 +-- Employee 2
 ...
 +-- Employee 8
```

No additional manager layer is required.

---

## Scenario 4: Monthly Feedback Tracking

Supported through:

```
Feedback.month
```

HR can identify employees who have not received feedback for a selected month.

---

# Documentation

Additional documentation:

```
docs/

├── functional-requirements.md
├── business-rules.md
├── assumptions.md
├── database-design.md
└── implementation-decisions.md
```

---

# Notes

* Passwords are stored securely and are never returned in API responses.
* Company data is isolated using company references.
* Feedback submission is restricted to direct reporting relationships.
