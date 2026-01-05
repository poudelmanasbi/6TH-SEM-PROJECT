import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration attempt for:", user); // Debug line
    if (!user.name || !user.email || !user.password) {
        alert("Please fill in all fields!");
        return;
    }

    // Get the existing users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Current users:", users); // Debug line

    // Check if a user with this email already exists
    if (users.find(u => u.email === user.email)) {
      alert("A user with this email already exists!");
      return;
    }

    // Add the new user to the array
    users.push(user);
    // Save the updated array back to localStorage
    localStorage.setItem("users", JSON.stringify(users));
    console.log("User saved. New users list:", users); // Debug line

    alert("Registration successful! You can now login.");
    // Clear the form
    setUser({ name: "", email: "", password: "" });
    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-4">📝 Register</h2>
        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 border rounded mb-3"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 border rounded mb-3"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded mb-3"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}