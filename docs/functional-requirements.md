# Functional Requirements

## 1. Multi Company Support

- The system supports multiple companies using a single application.
- Each company has isolated employees and feedback data.
- Employees and feedback records belong to exactly one company.

---

## 2. Employee Management

- The system maintains employee records.
- Each employee belongs to one company.
- Employees can report to another employee through manager hierarchy.
- The system supports:
  - Manager with multiple direct reports.
  - Employees without a reporting manager.
  - Multiple hierarchy levels.

---

## 3. Feedback Management

- Managers can provide monthly feedback for their direct reports.
- Feedback consists of exactly 5 fixed parameters:

  - Ownership
  - Communication
  - Quality of Work
  - Teamwork
  - Problem Solving

- Each parameter contains:
  - Score
  - Explanation/comment

---

## 4. Employee Feedback History

- Employees can view their previous feedback.
- Feedback history is displayed month-wise.
- Employees can view scores and comments for each parameter.

---

## 5. HR Tracking

- HR users can monitor pending feedback submissions.
- HR can select a manager and month.
- System shows employees who have not received feedback for that period.

---

## 6. Authentication

- Users can login using email and password.
- Access is based on user role.
- Supported roles:
  - Employee
  - HR