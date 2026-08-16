import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser(user);

      if (response.ok) {
        alert("Registration Successful!");
        navigate("/");
      } else {
        alert("Registration Failed!");
      }
    } catch {
      alert("Error connecting to server. Please check your connection.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">
          CareerPath AI
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            className="w-full border p-3 rounded mb-4"
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <input
            className="w-full border p-3 rounded mb-4"
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            className="w-full border p-3 rounded mb-4"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button
            className="w-full bg-green-600 text-white p-3 rounded cursor-pointer"
            type="submit"
          >
            Register
          </button>
          <p className="mt-4 text-center">
            Already have an account?
            <Link to="/" className="text-blue-600 ml-1">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;