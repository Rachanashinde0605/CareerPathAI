import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, getUserByEmail } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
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
      const response = await loginUser(user);
      const data = await response.text();

      if (data === "Login Successful") {
        try {
          const profile = await getUserByEmail(user.email);
          if (profile) {
            localStorage.setItem("careerpath_user", JSON.stringify(profile));
          }
        } catch {
          // Non-blocking fallback if profile fetch fails
        }
        navigate("/dashboard");
      } else {
        alert(data);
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
            className="w-full bg-blue-600 text-white p-3 rounded cursor-pointer"
            type="submit"
          >
            Login
          </button>
          <p className="mt-4 text-center">
            Don't have an account?
            <Link to="/register" className="text-blue-600 ml-1">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;