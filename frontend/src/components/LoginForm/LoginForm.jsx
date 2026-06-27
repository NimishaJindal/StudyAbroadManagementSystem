import "./LoginForm.css";

import { Link, useNavigate } from "react-router-dom";

import { useState } from "react";

import { loginUser } from "../../services/authService";

function LoginForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

const handleSubmit = async (e) => {

  e.preventDefault();

  /* ================= ADMIN LOGIN ================= */

  if (

    formData.email ===
      "admin@gmail.com" &&

    formData.password ===
      "admin123"

  ) {

    localStorage.setItem(
      "isAdmin",
      true
    );

    localStorage.setItem(
      "adminUser",

      JSON.stringify({
        name: "Admin",
        email: "admin@gmail.com",
      })
    );

    alert("Admin Login Successful");

    navigate("/admin");

    return;
  }

  /* ================= STUDENT LOGIN ================= */

  try {

    const data =
      await loginUser(formData);

    console.log(data);

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    alert("Login Successful");

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

    alert(

      error.response?.data?.message ||

      "Login Failed"

    );

  }

};

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <p>
          Login to continue your study abroad journey
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="forgot-password">
            Forgot Password?
          </div>

          <button type="submit">
            Login
          </button>

        </form>

        <div className="register-text">

          Don’t have an account?

          <Link to="/register">
            <span> Register</span>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default LoginForm;