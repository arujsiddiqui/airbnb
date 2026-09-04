import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Login.css";
import itsYouAgain from "../../assets/hello-cat2.gif";

import { auth } from "../../firebase";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const navigate = useNavigate();

  const handleForgotPassword = async () => {
    const resetEmail = email.trim();

    if (!resetEmail) {
      toast.error("Enter your email address first.");
      return;
    }

    try {
      setResetLoading(true);
      await sendPasswordResetEmail(auth, resetEmail);
      toast.success("Password reset email sent. Check your inbox.");
    } catch (error) {
      if (error.code === "auth/invalid-email") {
        toast.error("Please enter a valid email.");
      } else if (error.code === "auth/user-not-found") {
        toast.error("No account found with this email.");
      } else {
        toast.error("Unable to send the reset email. Please try again.");
      }
    } finally {
      setResetLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      console.log(userCredential.user);

    toast.success("Login Successful!");

      setEmail("");
      setPassword("");

      navigate("/");

    } catch (error) {

      if (error.code === "auth/user-not-found") {
        toast.error("No account found with this email.");
      } else if (error.code === "auth/wrong-password") {
        toast.error("Incorrect password.");
      } else if (error.code === "auth/invalid-credential") {
        toast.error("Invalid email or password.");
      } else if (error.code === "auth/invalid-email") {
        toast.error("Please enter a valid email.");
      } else {
       toast.error(error.message);
      }

    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <div className="login-image">
          <img src={itsYouAgain} alt="It's You Again Cat" />
        </div>

        <div className="login-form">

          <h1>Welcome Back</h1>

          <p>
            Login to continue your Airbnb journey.
          </p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

                      <div className="password-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            type="button"
            className="forgot-password"
            onClick={handleForgotPassword}
            disabled={resetLoading}
          >
            {resetLoading ? "Sending reset email..." : "Forgot password?"}
          </button>

            <button type="submit">
              Login
            </button>

          </form>

          <p className="signup-text">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;