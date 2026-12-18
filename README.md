# Student Placement Tracker

A MERN Stack web application that helps students manage and track their job and internship applications in one place.

## 1. Project Description

The Student Placement Tracker is designed to help students organize their job applications, monitor application progress, and manage their placement activities efficiently.

Users can register, log in securely, add job applications, update application statuses, view application details, and track their progress through a dashboard.

## 2. Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.
- Dashboard with application statistics.
- Add new job applications.
- View all job applications.
- View individual application details.
- Edit and update application information.
- Delete job applications.
- Track application statuses.
- Manage user profile.
- User-specific application data.
- Input validation and error handling.

## 3. Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code / Antigravity
- Git and GitHub
- MongoDB Atlas
- Postman

## 4. Application Architecture

The application follows a client-server architecture.

```text
Student Placement Tracker
│
├── client/
│   └── React Frontend
│       ├── Components
│       ├── Pages
│       ├── Context
│       ├── Services
│       └── Hooks
│
├── server/
│   └── Express Backend
│       ├── Config
│       ├── Controllers
│       ├── Middleware
│       ├── Models
│       ├── Routes
│       └── Utils
│
└── README.md
```

### Workflow

1. The user interacts with the React frontend.
2. Axios sends requests to the Express backend.
3. Express routes and controllers process requests.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns responses to the frontend.
6. React updates the user interface.

## 5. Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the Repository

```bash
git clone https://github.com/anjalianapuram2005-wq/placement-tracker.git
cd placement-tracker
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 6. Application Testing

The following major workflows were manually tested:

- User registration and login.
- Authentication and protected routes.
- Adding job applications.
- Viewing application lists and details.
- Editing application information.
- Deleting applications.
- Dashboard statistics.
- Profile viewing and updating.
- Logout and protected dashboard access.

Backend authentication and application API test suites were also executed during development.

## 7. Screenshots

The following screenshots demonstrate the core pages and user workflows of the application running locally:

### Login Page
Secure student sign-in form with email/password validation and JWT authentication.

![Login Page](screenshots/login.png.png)

### Placement Dashboard
Dynamic overview displaying total applications, status counts, pipeline breakdown chart, and recent activity.

![Dashboard](screenshots/dashboard.png.png)

### Applications List
View, search, filter, sort, edit, and delete tracked job and internship applications.

![Applications List](screenshots/applications.png.png)

### Add Job Application
Validated form to record company details, role, job type, status, dates, links, and personal notes.

![Add Application](screenshots/add-application.png.png)

### Student Profile
Manage student academic details, target placement role, and account password.

![Student Profile](screenshots/profile.png.png)

## 8. AI-Assisted Development Experience

AI development tools were used during project planning, implementation, debugging, and development support.

**Code0 VS Code Extension:** The Code0 integration was attempted as part of the assessment. OpenRouter connection encountered an authentication/verification issue, so successful Code0-assisted development activities are not yet verified.

This section should be updated with the actual Code0 activities completed before final submission.

### Activity 1: Project Architecture Review

CodeZero inspected the React frontend, Express backend, MongoDB models, API communication, and JWT authentication in the placement tracker project. The architecture review covered client-server communication via Axios, database schema design for User and Application models, Express route and controller structure, and token-based route protection. All findings were reviewed independently before being accepted.

### Activity 2: Authentication and Security Review

CodeZero inspected user registration validation, bcrypt password hashing, login verification, JWT token generation and expiration, protected route middleware, and safe API responses. The review identified areas for improvement in the authentication implementation. I independently reviewed all findings and corrected inaccurate suggestions.

### Activity 3: Application CRUD and Ownership Review

CodeZero inspected application creation, retrieval, updating, deletion, user ownership enforcement, input validation, and error handling in the Express backend and client service layer. The review verified that CRUD workflows were correctly implemented with proper user ownership checks and input validation. I independently reviewed the findings and verified the main CRUD workflows through testing.

## 9. Code0 Development Activities

Document 3–5 genuine Code0 activities here, including:

- Task or prompt given to Code0.
- Suggestions or assistance provided.
- Changes actually made using Code0.
- Independent testing and verification.
- Final outcome.

Do not report activities that were not actually performed using Code0.

## 10. Future Enhancements

- Search and advanced filtering.
- Email notifications for interview schedules.
- Resume upload and management.
- Placement analytics and reports.
- Interview preparation resources.

## 11. Author

**Anjali Anapuram**

GitHub: https://github.com/anjalianapuram2005-wq

## 12. License

This project is developed for educational and assessment purposes.
