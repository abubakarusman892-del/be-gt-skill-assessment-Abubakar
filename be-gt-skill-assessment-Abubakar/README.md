# Backend GT Skill Assessment - Abuakar Usman

## How to run

1. Go to task-2-api-implementation folder
2. Run in terminal:
   npm install
   node server.js

API is at http://localhost:3000

Always send header: x-user-id (example: 1 or 2)

## Example requests

Create task (POST /tasks):
{
"title": "Finish homework",
"priority": "high",
"assignedTo": 2,
"assignedBy": 1
}

Get tasks: GET /tasks

More in the code file.
