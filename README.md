# CarePulse — Doctor Appointment App

CarePulse is a full-stack appointment booking application for patients. Patients can create an account, manage their profile, explore medical services, book visits, and view their appointment history. The React client communicates with a REST API backed by MongoDB.

## Features

- **Signup and login** with client-side form validation, password handling, and toast/alert feedback.
- **Patient profile** with a hamburger sidebar, avatar upload, editable patient details panel, and logout.
- **Appointment booking** with doctor type, date, time, comments, and an optional report upload.
- **My Appointments** page with an appointment-year sort/filter dropdown.
- **Services** page populated from the API.
- **Home page** with a highlights carousel and FAQ accordion.
- Responsive layouts for desktop and smaller screens.
- Client tests built with **Vitest** and **React Testing Library**.

## Tech stack

| Area | Technologies |
| --- | --- |
| Client | React, React Router, Redux, Redux Thunk, React Icons, Tailwind CSS, Vite |
| Client tests | Vitest, React Testing Library, jsdom |
| Server | Node.js, Express |
| Data | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Uploads and configuration | Multer, dotenv |

## Project structure

```text
doctor-appointment-app/
├── client/
│   ├── public/                 # Static public assets
│   └── src/
│       ├── assets/             # Images and bundled assets
│       ├── components/         # Shared UI (header, sidebar, cards, FAQ, banner)
│       ├── pages/              # Home, auth, profile, services, appointments
│       ├── redux/              # Store, reducers, actions, and API helpers
│       └── tests/              # React Testing Library tests and setup
└── server/
    ├── config/                 # MongoDB connection
    ├── controllers/            # Authentication, appointments, and services
    ├── middleware/             # JWT authentication and file uploads
    ├── models/                 # Mongoose schemas
    ├── routes/                 # Express API routes
    ├── uploads/                # Uploaded avatars and reports
    └── server.js               # Express app and API entry point
```

The client and server have separate `package.json` files; install and run dependencies from each directory.

## Environment variables

Create `server/.env`:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/carepulse
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

`MONGO_URI` can point to a local MongoDB instance or a MongoDB Atlas connection string. Keep `JWT_SECRET` private and use a strong random value outside local development.

Create `client/.env`:

```dotenv
VITE_API_URL=http://localhost:5000/api
VITE_SERVER_URL=http://localhost:5000
```

Both client variables are optional in the source: the API URL defaults to `/api`, and the server URL is inferred from it. Set them as above for local development because the Vite dev server does not proxy API requests. `VITE_` variables are included in the client build and must not contain secrets.

## Local setup and running

Prerequisites: Node.js/npm and a reachable MongoDB instance.

1. Start MongoDB locally, or prepare a MongoDB Atlas URI.
2. In a terminal, install and start the API:

   ```sh
   cd server
   npm install
   # Create server/.env using the values above.
   npm run dev
   ```

   The API listens on `http://localhost:5000` by default. `npm start` starts it without the nodemon watcher.

3. In a second terminal, install and start the client:

   ```sh
   cd client
   npm install
   # Create client/.env using the values above.
   npm run dev
   ```

4. Open the local URL printed by Vite (typically `http://localhost:5173`). Check that the API is reachable at `http://localhost:5000/api/health`.

### Client checks

Run these commands from `client/`:

```sh
npm test        # Run Vitest and React Testing Library tests
npm run build   # Create the production build in client/dist/
npm run lint    # Run Oxlint
```

## API reference

The API base path is `/api`. Protected endpoints require an `Authorization: Bearer <token>` header. Signup and login return a JWT and a user object; the token is valid for seven days.

| Method | Endpoint | Auth | Request |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | No body. Returns `{ "status": "ok" }`. |
| `POST` | `/api/auth/signup` | No | JSON: `name`, `email`, `phone`, `password`. |
| `POST` | `/api/auth/login` | No | JSON: `email`, `password`. |
| `GET` | `/api/auth/profile` | Yes | No body. Returns the current patient profile. |
| `PUT` | `/api/auth/profile` | Yes | `multipart/form-data`: profile fields (`name`, `email`, `phone`, `age`, `gender`, `bloodGroup`, `address`) and optional file field `avatar`. |
| `GET` | `/api/services` | No | No body. Returns `{ "services": [...] }`. |
| `POST` | `/api/appointments` | Yes | `multipart/form-data`: `doctorType`, `appointmentDate`, `appointmentTime`, optional `comments`, and optional file field `report`. |
| `GET` | `/api/appointments` | Yes | Optional `year` query parameter, e.g. `/api/appointments?year=2026`. Returns `{ "appointments": [...] }`. |

Uploaded files are served from `/uploads/<filename>`. The server accepts JPG/JPEG, PNG, WEBP, and PDF uploads up to 5 MB. Invalid file types or oversized uploads return an error response.
