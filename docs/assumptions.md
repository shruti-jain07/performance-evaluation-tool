# Assumptions

## 1. HR Access

The requirement states that HR needs to monitor pending feedback.

Assumption:

- HR can select a manager and month to check pending feedback.
- HR does not directly submit feedback.

---

## 2. Manager Hierarchy

The employee-manager relationship is represented using self-reference.

Example:

Employee.managerId → Another Employee

This supports:

- Direct managers
- Multiple hierarchy levels

---

## 3. Feedback Frequency

Feedback is monthly.

The system identifies feedback periods using:

YYYY-MM format

Example:

2026-07

---

## 4. Authentication

Authentication is implemented using email/password with JWT.

---

## 5. Employee Roles

Only two roles are required:

- EMPLOYEE
- HR

Managers are represented as employees with reporting relationships.