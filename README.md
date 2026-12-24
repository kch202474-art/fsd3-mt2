**Backend Deployment Link:** [https://fsd3-mt2-2-y51n.onrender.com](https://fsd3-mt2-2-y51n.onrender.com)

**Frontend Deployment Link:** [https://fsd3-mt2-1-ogqf.onrender.com](https://fsd3-mt2-1-ogqf.onrender.com)

# Campus Event Registration System

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

## Features

### 1. Event Management
- Add a new campus event (`Workshop`, `Seminar`, `Hackathon`, `Competition`)
- View all available events with live registration seat counts
- Search events by title
- Delete an existing event (removes linked registrations automatically)

### 2. Student Registration
- Register a student for any available event
- Mandatory validation for all fields and email format
- Validates that the selected event exists
- Prevents duplicate registration by the same student (`rollNumber`) for the same event
- Prevents exceeding an event's `maxParticipants` limit
- View all registered students along with their selected event details
- Filter registrations by event or search by student name, roll number, email, department, or event title

### 3. Dashboard
- Displays total events, total registrations, total capacity, and category breakdown
- Shows upcoming events and recent registrations

---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Database Details

- **Database Name:** `CampusEventDB`
- **Collections:**
  - `events` (with `timestamps: true`)
  - `registrations` (with `timestamps: true` and unique index on `{ eventId, rollNumber }`)

---

## REST API Endpoints

### Event APIs
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/events` | Add a new event |
| `GET` | `/api/events` | Get all events (supports optional `?search=<title>`) |
| `DELETE` | `/api/events/:id` | Delete an event |

### Student Registration APIs
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/registrations` | Register a student for an event |
| `GET` | `/api/registrations` | Get all registrations with populated event details |

### Utility Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API status and endpoints |
| `GET` | `/api/health` | Health check |

---

## Local Setup & Execution

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas connection string)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusEventDB?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
# or
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` with your backend URL and student details (displayed in the footer of every page):
```env
VITE_API_URL=http://localhost:5000/api
VITE_STUDENT_NAME=Your Name
VITE_STUDENT_ROLL_NUMBER=Your Roll Number
```

> You can also edit the fallback constants `STUDENT_NAME` and `STUDENT_ROLL_NUMBER` directly in `frontend/src/components/Footer.jsx`.

Start the frontend development server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` — your MongoDB Atlas connection string
  - `CLIENT_URL` — your deployed Render frontend URL

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` — your deployed Render backend URL + `/api` (e.g. `https://your-backend.onrender.com/api`)
  - `VITE_STUDENT_NAME` — your name
  - `VITE_STUDENT_ROLL_NUMBER` — your roll number

---

## Security Notes
- Never commit `node_modules/`, `.env` files, or database credentials to GitHub.
- Only `.env.example` placeholder files are tracked.
