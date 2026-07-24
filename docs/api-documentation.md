# API Documentation

Base URL:

```
http://localhost:5000/api
```

---

# Authentication APIs

## Login

Authenticates users and returns JWT token.

### Endpoint

```
POST /api/auth/login
```

### Request Body

```json
{
  "email": "priya@ashoka.com",
  "password": "password123"
}
```

### Response

```json
{
  "success": true,
  "token": "jwt_token",
  "employee": {
    "_id": "employee_id",
    "name": "Priya",
    "role": "EMPLOYEE"
  }
}
```

---

# Employee APIs



### Endpoint

---

## Get Employee By ID

Fetch employee details.

### Endpoint

```
GET /employees/:id
```

### Example

```
GET /employees/64abc123
```

---

## Get Company Employees

Fetch all employees belonging to a company.

### Endpoint

```
GET /employees/company/:companyId
```

### Example

```
GET /employees/company/64abc123
```

---

## Get Manager Team Members

Fetch direct reports of a manager.

### Endpoint

```
GET /employees/manager/:managerId
```

### Example

```
GET /employees/manager/64abc123
```

---

# Feedback APIs

## Submit Feedback

Manager submits monthly feedback for a direct report.

### Endpoint

```
POST /feedback
```

### Request Body

```json
{
  "companyId": "company_id",
  "managerId": "manager_id",
  "employeeId": "employee_id",
  "month": "2026-07",
  "parameters": [
    {
      "parameter": "Ownership",
      "score": 5,
      "comment": "Takes complete ownership of tasks"
    },
    {
      "parameter": "Communication",
      "score": 4,
      "comment": "Communicates clearly"
    },
    {
      "parameter": "Quality of Work",
      "score": 5,
      "comment": "Delivers quality work"
    },
    {
      "parameter": "Teamwork",
      "score": 4,
      "comment": "Works well with team"
    },
    {
      "parameter": "Problem Solving",
      "score": 5,
      "comment": "Solves problems effectively"
    }
  ]
}
```

### Business Validation

* Manager can only submit feedback for direct reports.
* Only one feedback submission is allowed per employee per month.
* Exactly five parameters are required.

---

## Get Employee Feedback History

Fetch previous feedback of an employee.

### Endpoint

```
GET /feedback/employee/:employeeId
```

### Example

```
GET /feedback/employee/64abc123
```

### Response

Returns all feedback records for the employee.

---

## Get Pending Feedback

Returns employees who have not received feedback for a selected month.

### Endpoint

```
GET /feedback/pending
```

### Query Parameters

| Parameter | Description         |
| --------- | ------------------- |
| managerId | Manager employee ID |
| month     | Feedback month      |

### Example

```
GET /feedback/pending?managerId=64abc123&month=2026-07
```

### Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "employee_id",
      "name": "Employee Name",
      "designation": "Developer"
    }
  ]
}
```
---
## Submit feedback


Returns all submitted feedback for a company.

### Endpoint

```
GET feedback/company/:companyId
```

---
## GET detail of a feedback

Returns complete details of a single feedback record.

### Endpoint

```
GET /feedback/:feedbackId
```

---
# Authentication

Protected routes require JWT token.

Send token in request header:

```
Authorization: Bearer <token>
```

---

# Error Response Format

All APIs follow:

```json
{
  "success": false,
  "message": "Error message"
}
```

---

# Status Codes

| Code | Meaning            |
| ---- | ------------------ |
| 200  | Successful request |
| 201  | Resource created   |
| 400  | Validation error   |
| 401  | Unauthorized       |
| 404  | Resource not found |
| 500  | Server error       |

```
```
