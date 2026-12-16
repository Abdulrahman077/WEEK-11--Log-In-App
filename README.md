# NEXORA – Full Stack Login Application

NEXORA is a responsive full-stack login application developed using React, Node.js, and Express.js. It provides a user-friendly login interface with frontend validation, backend authentication, and automatic dashboard navigation.

## 🚀 Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- React Router DOM
- CSS3

### Backend
- Node.js
- Express.js
- CORS

## ✨ Features

- Responsive and modern login interface.
- Email format validation.
- Password length validation.
- Backend authentication using mock credentials.
- Frontend and backend integration using Axios.
- Error handling for invalid login credentials.
- Loading state during login requests.
- Automatic navigation to the Dashboard after successful login.

## 📁 Project Structure

```text
week-11-login-app/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Login.jsx
│   │
│   ├── pages/
│   │   └── Dashboard.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 🔐 Demo Login Credentials

Use the following credentials to test the application:

| Field | Value |
|---|---|
| Email | admin@nexora.com |
| Password | 123456 |

**Note:** This project uses static mock credentials. It does not use a database or production authentication system.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Abdulrahman077/WEEK-11--Log-In-App.git
```

### 2. Install Frontend Dependencies

```bash
cd WEEK-11--Log-In-App
npm install
```

### 3. Install Backend Dependencies

Open a second terminal:

```bash
cd backend
npm install
```

### 4. Start the Backend Server

From the backend folder:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Start the Frontend Server

From the main project folder:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🧪 Testing

The application supports the following test cases:

- Valid email and password – Login successful.
- Invalid password – Displays an error message.
- Empty email – Displays email validation.
- Invalid email format – Displays validation error.
- Short password – Displays password length validation.

## 👨‍💻 Developer

**Abdulrahman**

GitHub: [Abdulrahman077](https://github.com/Abdulrahman077)

## 📌 Project Information

**Project:** Week 11 – Login Page

**Application Name:** NEXORA

**Type:** Full Stack Web Application