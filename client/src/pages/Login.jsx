import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import API_URL from "../api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email,
          password,
        }
      );

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      // Tell Navbar that login happened
      window.dispatchEvent(new Event("authChange"));

      // Save User Details
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert(response.data.message);

      // Redirect to Home Page
      navigate("/");

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <>
      <Navbar />

      <section className="login-page">

        <div className="login-card">

          <h1>Welcome Back</h1>

          <p>
            Login to continue exploring beautiful handmade creations.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="login-options">

              <label>

                <input type="checkbox" />

                Remember Me

              </label>

              <span className="forgot-password">
                Forgot Password?
              </span>

            </div>

            <button type="submit">
              Login
            </button>

          </form>

          <div className="signup-link">

            Don't have an account?

            <Link to="/signup">Create Account</Link>

          </div>

        </div>

      </section>
    </>
  );
}

export default Login;
