# Student Team Members Management Application

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for managing student team members. Add members, view the member list, and see detailed profiles — all with a professional dark-themed UI.

---

## 🚀 Tech Stack

| Layer     | Technology             |
|-----------|------------------------|
| Frontend  | React.js, React Router, Axios |
| Backend   | Node.js, Express.js    |
| Database  | MongoDB (Mongoose ODM) |
| Styling   | Custom CSS (Dark Theme)|

---

## 📁 Project Structure

```
FSD_activity/
├── backend/
│   ├── models/
│   │   └── Member.js          # Mongoose schema
│   ├── routes/
│   │   └── memberRoutes.js    # API routes
│   ├── server.js              # Express server
│   ├── .env                   # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js      # Navigation bar
│   │   ├── pages/
│   │   │   ├── Home.js        # Home page
│   │   │   ├── AddMember.js   # Add member form
│   │   │   ├── ViewMembers.js # Members list
│   │   │   └── MemberDetails.js # Member profile
│   │   ├── App.js             # Main app with routing
│   │   └── App.css            # Dark theme styles
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ How to Run

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone <repository-url>
cd FSD_activity
```

### 2. Start the Backend
```bash
cd backend
npm install
node server.js
```
The server runs on **http://localhost:5000**

### 3. Start the Frontend
```bash
cd frontend
npm install
npm start
```
The app opens at **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | Endpoint            | Description             |
|--------|---------------------|-------------------------|
| GET    | `/api/members`      | Fetch all members       |
| GET    | `/api/members/:id`  | Fetch a single member   |
| POST   | `/api/members`      | Add a new member        |

### POST `/api/members` — Request Body
```json
{
  "name": "John Doe",
  "role": "Frontend Developer",
  "email": "john@example.com"
}
```

---

## 🗂️ Frontend Routes

| Route          | Page            |
|----------------|-----------------|
| `/`            | Home            |
| `/add`         | Add Member      |
| `/view`        | View Members    |
| `/member/:id`  | Member Details  |

---

## 📦 Member Schema

```javascript
{
  name:  { type: String, required: true },
  role:  { type: String, required: true },
  email: { type: String, required: true },
  image: { type: String, optional },
  timestamps: true
}
```

---

## ✅ Features

- Add new team members with validation
- View all members in a responsive card grid
- View detailed member profiles
- Professional dark-themed UI with animations
- Responsive design for mobile and desktop
- CORS-enabled API
- MongoDB integration with Mongoose

---

## 📝 Notes

- Ensure MongoDB is running before starting the backend
- Use MongoDB Compass to verify data at `mongodb://localhost:27017/student-team-db`
- Image upload is optional
