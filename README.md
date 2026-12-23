# Student Clubs and Attendance

## Assignment 2 — Web Technologies 2

- Student: Guldariya Urazaliyeva
- Student ID: 253072
- Group: SE-2521
- Variant: 20
- Topic: Student Clubs and Attendance

## Project Description

This project is a web application for managing student clubs
and calculating student attendance.

Users can create, view, edit, delete, search, filter and sort
student clubs. The application also includes an attendance
calculator and calculation history from Assignment 1.

## Technologies

- Node.js 24 LTS
- Express 5
- EJS
- HTML and CSS
- JSON file storage

## How to Run

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open http://localhost:3000 in your browser.

Run tests:

```bash
npm test
```

On Windows PowerShell, npm.cmd can be used instead of npm.

## Project Structure

- routes/ — application routes
- controllers/ — request and response handling
- services/ — business logic
- models/ — data repository
- middlewares/ — validation, logging and error handling
- views/ — EJS templates and partials
- public/ — CSS and static files
- lib/ — calculator and history storage
- data/ — JSON data
- screenshots/ — application screenshots

## Web Pages

| Method | URL | Description |
|---|---|---|
| GET | / | Home page |
| GET | /clubs | List of student clubs |
| GET | /clubs/new | Create club form |
| POST | /clubs | Create a club |
| GET | /clubs/:id | Club details |
| GET | /clubs/:id/edit | Edit club form |
| POST | /clubs/:id | Update a club |
| POST | /clubs/:id/delete | Delete a club |
| GET | /calculator | Attendance calculator |
| POST | /attendance/calculate | Calculate attendance |
| GET | /attendance/history | Calculation history |
| POST | /attendance/history/clear | Clear history |
| GET | /about | Student information |

## JSON API

| Method | URL | Description |
|---|---|---|
| GET | /api/clubs | Get all clubs |
| GET | /api/clubs/:id | Get club by ID |
| GET | /api/calculate | Calculate attendance |
| GET | /api/history | Get calculation history |
| DELETE | /api/history | Clear calculation history |

## Search, Filter and Sort

The application supports:

- q — search by club name
- category — filter by category
- sort — name or members
- order — asc or desc

Example:

`/api/clubs?q=club&category=Technology&sort=name&order=asc`

## Business Rule

Club names must be unique. If a user tries to create
a club with an existing name, the application returns
a 409 Conflict error.

The maximum number of club members must be between
1 and 100.

## Middleware

- Logger — logs HTTP method, URL, status and duration.
- Validation — checks user input.
- Load Item — finds a club by ID.
- Not Found — handles unknown routes.
- Error Handler — returns HTML or JSON error responses.

## Error Handling

- 400 — Bad Request
- 404 — Not Found
- 409 — Conflict
- 500 — Internal Server Error

## Attendance Calculator

The calculator uses total sessions, attended sessions
and excused absences to calculate attendance percentage,
student status and available absences.

## Security

User data is displayed using escaped EJS output.
This prevents HTML and JavaScript entered by users
from being executed as page content.

## Screenshots

Application screenshots are stored in the screenshots folder.

## Conclusion

During this assignment, I worked with Express, EJS,
CRUD operations, middleware and layered architecture.
I also integrated my attendance calculator from Assignment 1.
