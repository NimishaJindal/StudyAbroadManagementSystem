import Navbar from "../../components/Navbar/Navbar";
import LoginForm from "../../components/LoginForm/LoginForm";

import "./Login.css";

function Login() {
  return (
    <div className="login-page">
      <Navbar />

      <LoginForm />
    </div>
  );
}

export default Login;