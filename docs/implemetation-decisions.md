# Implementation Decisions


## 1. Layered Architecture

The backend follows:

Controller
    |
Service
    |
Repository
    |
Database


Reason:

- Separation of concerns
- Easier maintenance
- Business logic remains independent


---

## 2. Employee Hierarchy Design

Used self-referencing employee model:
managerId -> Employee

Reason:

Supports:

- Managers with multiple employees
- Direct reporting
- Future hierarchy expansion


---

## 3. Feedback Storage

Feedback parameters are stored as embedded documents.

Reason:

A feedback submission always contains the fixed five parameters together.


---

## 4. Repository Pattern

Database operations are separated into repositories.

Reason:

- Keeps services independent from database implementation
- Improves code organization


---

## 5. Role Based Access

Roles are stored in employee documents.

Current roles:

- EMPLOYEE
- HR


