import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../../components/FooterAuth/Footer";
import Header from "../../components/HeaderAuth/Header";
import logo from "../../assets/logo.png";
import googleLogo from "../../assets/google-logo.png"; // Import the Google logo
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Import the eye icons
import "./Login.css";
import { useGoogleLogin } from "@react-oauth/google";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sending login request with:", { email, password });
    const response = await fetch("http://127.0.0.1:8080/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      
      const content = await response.json();
      console.log("Received login response:", content.data); // Debugging
      localStorage.setItem("user", JSON.stringify(content));
      console.log(content.cookie);
      setCookies("Authorization", content.cookie);
      if (content.data.role == "Listener") navigate("/home");
      if (content.data.role == "Admin") navigate("/admin_page");
      if (content.data.role == "Artist") navigate("/home");
    
      navigate("/home");
    } else {
      console.log("Invalid credentials");
    }
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/forgot-password");
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log(tokenResponse);
      navigate("/home");
    },
  });

  return (
    <>
      <Header />
      <div className="login-container">
        <div className="login-box">
          <img src={logo} alt="Logo" className="login-logo" />
          <h2>Login to NJotify</h2>
          <button className="google-button" onClick={() => login()}>
            <img src={googleLogo} alt="Google Logo" />
            Continue with Google
          </button>
          <form onSubmit={handleLogin} style={{ width: "100%" }}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span
                  className="password-toggle-icon"
                  onClick={toggleShowPassword}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
            <button type="submit" className="login-button">
              Log in
            </button>
            <a
              href="#"
              className="forgot-password"
              onClick={handleForgotPassword}
            >
              Forgot your password?
            </a>
          </form>
          <div className="sign-up">
            <p>
              Don't have an account?{" "}
              <Link to="/register">Sign up for NJotify</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;

function setCookies(arg0: string, cookie: any) {
  throw new Error("Function not implemented.");
}
