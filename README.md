# Attendance Calculator

## Assignment 1 - Server-Side Fundamentals

Student: Urazaliyeva Guldariya
Student ID: 253072
Variant: 20
Domain: Student Clubs and Attendance

## Description

This project is a simple attendance calculator.
It calculates the attendance percentage and
shows the student's eligibility status.

The application also saves calculation history
in a JSON file.

## Technologies

- Node.js
- JavaScript
- HTML
- CSS
- JSON
- Postman

## How to run

Install the project:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start the server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | Server port |

## Input Fields

- Total sessions
- Attended sessions
- Excused absences

## Attendance Status

- 75% and above: Eligible
- From 70% to below 75%: At risk
- Below 70%: Not eligible

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Main calculator page |
| POST | /calculate | Calculate attendance |
| GET | /history | Calculation history page |
| GET | /about | About the project |
| GET | /api/calculate | Calculate and return JSON |
| GET | /api/history | Get calculation history |
| DELETE | /api/history | Clear calculation history |

## HTTP Status Codes

- 200 - Successful request
- 204 - No content
- 400 - Invalid input
- 404 - Route not found
- 405 - Method not allowed
- 413 - Request body is too large
- 500 - Internal server error

## Testing

The project contains 7 automated calculator tests.
I also tested the application using Postman.

## Decisions

I used the built-in Node.js HTTP module without
Express. I separated calculation, validation and
storage into different modules to make the code
easier to understand. I used a JSON file to save
calculation history. Server-side validation
helps prevent incorrect input.

## Screenshots

### Main Page

![Main Page](screenshots/form.png)

### Calculation Result

![Result](screenshots/result.png)

### Validation Error

![Error](screenshots/error400.png)

### Postman

![Postman](screenshots/postman.png)

### Concurrent Requests

![Concurrent Requests](screenshots/concurrent.png)

### Concurrent Requests History

![History](screenshots/concurrent_history1.png)