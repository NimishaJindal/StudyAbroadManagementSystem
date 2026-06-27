import Navbar from "../../components/Navbar/Navbar";
import RegisterForm from "../../components/RegisterForm/RegisterForm";

import "./Register.css";

function Register() {
  return (
    <div className="register-page">
      <Navbar />

      <RegisterForm />
    </div>
  );
}

export default Register;