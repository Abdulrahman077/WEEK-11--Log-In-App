
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock user credentials
const mockUser = {
  email: "admin@nexora.com",
  password: "123456",
};

// Test route
app.get("/", (req, res) => {
  res.send("NEXORA Backend is Running!");
});

// Login API
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  if (
    email === mockUser.email &&
    password === mockUser.password
  ) {
    return res.status(200).json({
      success: true,
      message: "Login successful!",
      user: {
        email: mockUser.email,
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});