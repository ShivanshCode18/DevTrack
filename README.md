# DevTrack — Developer Task Management Platform

DevTrack is a MERN-stack task management application designed to help developers organize their work, track task progress, and manage priorities through a simple dashboard.

It provides task creation, editing, deletion, status tracking, priority management, and search/filter functionality, with task data persisted in MongoDB.

## Features

- **Task management:** Create, view, update, and delete tasks.
- **Task statuses:** Todo, In Progress, In Review, and Completed.
- **Priority levels:** Low, Medium, High, and Critical.
- **Task details:** Add descriptions, assignees, and due dates.
- **Dashboard statistics:** View total tasks and counts by status.
- **Search:** Find tasks using their titles and descriptions.
- **Filters:** Filter tasks by status and priority.
- **Responsive interface:** Dashboard layout adapts to different screen sizes.
- **Data persistence:** Store tasks in MongoDB through Mongoose.
- **Validation and error handling:** Validate task data and handle API errors.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, JavaScript |
| Styling | CSS |
| Icons | Lucide React |
| API communication | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Development tools | Git, GitHub, CodeZero |

## Project Structure

```text
DevTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── taskApi.js
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   └── server.js
│   └── package.json
│
├── package.json
└── README.md
```

## Architecture

DevTrack follows a client-server architecture.

1. **React frontend:** Displays the dashboard, task forms, task lists, statistics, and filters.
2. **Axios service layer:** Sends HTTP requests from the frontend to the backend API.
3. **Express backend:** Handles API routes, request validation, and task operations.
4. **Mongoose model:** Defines the task schema and communicates with MongoDB.
5. **MongoDB:** Persists task records between application sessions.

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- MongoDB Atlas account or a locally running MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ShivanshCode18/DevTrack.git
cd DevTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own Atlas connection URI or local MongoDB URI.

For example, a local MongoDB connection can use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
```

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 3. Configure the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

The frontend uses this default API URL:

`http://localhost:5000/api`

If you need a different backend URL, create a `.env` file inside `client`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

`http://localhost:5173`

Keep both the backend and frontend running while using the application.

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| GET | `/tasks` | Retrieve tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

The task listing endpoint supports optional query parameters:

- `q` — Search task titles and descriptions.
- `status` — Filter by task status.
- `priority` — Filter by priority.

### Task Validation

The task model enforces:

- Title is required, trimmed, and between 3 and 100 characters.
- Description supports up to 1,000 characters.
- Status must be one of the four supported values.
- Priority must be one of the four supported values.
- Status defaults to `Todo`.
- Priority defaults to `Medium`.
- Creation and update timestamps are maintained by Mongoose.

## Verification and Testing

The application was manually tested during development.

Verified workflows included:

- Backend health endpoint.
- Retrieving tasks from the API.
- Creating a task and confirming MongoDB persistence.
- Updating task status and priority.
- Deleting a task and confirming its removal.
- Loading the dashboard.
- Creating and editing tasks through the UI.
- Refreshing the page and checking persisted tasks.
- Searching and filtering tasks.
- Deleting tasks and verifying dashboard statistics update.

### Available scripts

**Frontend** (run from `client/`):

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

**Backend** (run from `server/`):

```bash
npm start
npm run dev
```

## AI-Assisted Development with CodeZero

CodeZero was used as a development assistant during the implementation of DevTrack. Its suggestions and generated changes were reviewed and independently verified before being accepted.

### Development Activity 1 — Mongoose Task Model

- **Task:** Design and implement the Task schema.
- **CodeZero contribution:** Assisted with defining schema fields, required constraints, string limits, enums, defaults, and timestamps.
- **Independent verification:** Reviewed the generated model and checked validation behavior, trimming, defaults, and schema constraints.
- **Outcome:** Created a structured Mongoose model for task records.

### Development Activity 2 — Express Server and MongoDB Connection

- **Task:** Set up the backend application and database connection.
- **CodeZero contribution:** Assisted with the MongoDB connection configuration and Express server initialization.
- **Independent verification:** Checked JavaScript syntax, tested the MongoDB connection, and verified the backend health endpoint.
- **Outcome:** Established a working Express backend connected to MongoDB Atlas.

### Development Activity 3 — Task CRUD APIs

- **Task:** Implement backend endpoints for task management.
- **CodeZero contribution:** Assisted with controllers, routes, input validation, filtering, search, and error handling.
- **Independent verification:** Reviewed the implementation and manually tested create, read, update, and delete operations using HTTP requests.
- **Outcome:** Implemented and verified the task management API.

### Development Activity 4 — React Dashboard

- **Task:** Build the frontend dashboard and connect it to the backend.
- **CodeZero contribution:** Assisted with the dashboard, reusable task components, form handling, API service layer, search, filters, and responsive styling.
- **Independent verification:** Reviewed the generated code, ran frontend build and lint checks, and tested the main workflows through the browser.
- **Outcome:** Delivered a working React interface integrated with the Express API and MongoDB.

### Reflection on AI-Assisted Development

CodeZero helped accelerate implementation and provided useful assistance with structuring components, creating backend functionality, and connecting the frontend to the API.

However, generated code was not accepted blindly. I reviewed the implementation, checked the API behavior, tested database persistence, and verified the main user workflows independently. This helped me understand the application beyond simply generating code.

## Current Limitations and Future Improvements

The current version focuses on the core task management workflow.

Potential future improvements include:

- User authentication and authorization.
- Multiple projects and collaborative workspaces.
- Team-based task assignment.
- Pagination for larger task collections.
- Automated backend and frontend test suites.
- Deployment with production environment configuration.

## Repository

GitHub: https://github.com/ShivanshCode18/DevTrack

---

**Developed as part of the Frigga Cloud Labs SDE Internship Assignment.**