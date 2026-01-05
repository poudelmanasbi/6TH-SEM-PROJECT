import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login attempt with:", loginData); // Debug line

    // 1. Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Users in storage:", users); // Debug line

    // 2. Find a user with matching email AND password
    const user = users.find(
      (u) => u.email === loginData.email && u.password === loginData.password
    );

    console.log("Found user:", user); // Debug line

    if (user) {
      // 3. Save the logged-in user info
      localStorage.setItem("currentUser", JSON.stringify(user));
      console.log("Login successful! User saved."); // Debug line
      alert("Login successful!");
      navigate("/dashboard");
    } else {
      console.log("Login failed: Invalid credentials or user not found."); // Debug line
      alert("Invalid credentials! Please check your email and password.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-4">🔑 Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded mb-3"
          value={loginData.email}
          onChange={(e) =>
            setLoginData({ ...loginData, email: e.target.value })
          }
          required // Added 'required' attribute
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded mb-3"
          value={loginData.password}
          onChange={(e) =>
            setLoginData({ ...loginData, password: e.target.value })
          }
          required // Added 'required' attribute
        />
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}