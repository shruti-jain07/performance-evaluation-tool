# Database Design

Database:
MongoDB
# Company Collection
Purpose:
Stores company information.

Fields:

| Field | Type |
|---|---|
| name | String |
| createdAt | Date |
| updatedAt | Date |


---

# Employee Collection

Purpose:
Stores employee information and hierarchy.

Fields:

| Field | Type |
|---|---|
| companyId | ObjectId |
| managerId | ObjectId |
| name | String |
| email | String |
| password | String |
| designation | String |
| role | Enum |


Relationships:

Employee belongs to Company.

Employee can reference another Employee as manager.


Example:


Priya
 |
 - Employee 1
 - Employee 2


---

# Feedback Collection

Purpose:
Stores monthly performance feedback.


Fields:

| Field | Type |
|---|---|
| companyId | ObjectId |
| managerId | ObjectId |
| employeeId | ObjectId |
| month | String |
| parameters | Array |


Parameter Object:

{
 parameter,
 score,
 comment
}


Relationships:

Manager gives feedback to Employee.

Feedback belongs to Company.