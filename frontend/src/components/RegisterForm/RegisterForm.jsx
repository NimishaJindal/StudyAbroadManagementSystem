import "./RegisterForm.css";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import { registerUser } from "../../services/authService";

import { FaHome } from "react-icons/fa";

function RegisterForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {

      alert("Passwords do not match");

      return;

    }

    try {

      const userData = {

        name: formData.name,

        email: formData.email,

        password: formData.password,

      };

      const data =
        await registerUser(
          userData
        );

      console.log(data);

      alert(
        "Registration Successful"
      );

      /* CLEAR FORM */

      setFormData({

        name: "",

        email: "",

        password: "",

        confirmPassword: "",

      });

      /* REDIRECT */

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert(

        error.response?.data
          ?.message ||

        "Registration Failed"

      );

    }

  };

  return (

    <div className="register-container">

      <div className="register-card">

        <h1>
          Create Account
        </h1>

        <p>
          Start your study abroad journey today
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter your full name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Create password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Confirm password"
            name="confirmPassword"
            value={
              formData.confirmPassword
            }
            onChange={handleChange}
          />

          <button type="submit">

            Register

          </button>

        </form>

        <div className="login-text">

          Already have an account?

          <Link to="/login">

            <span>
              {" "}
              Login
            </span>

          </Link>

        </div>

      </div>

    </div>

  );

}

export default RegisterForm;









