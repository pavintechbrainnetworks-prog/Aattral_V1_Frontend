import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import logo from '../../assets/attrallogo1.png'
import google from "../../assets/google.png";
import apple from "../../assets/apple.png";
import facebook from "../../assets/facebook.png";
import "./Signinpage.css";
import { Link } from "react-router-dom";
import api, { API_BASE_URL, getAuthToken } from "../../services/api";

export const Signinpage = () => {
  const [expanded, setExpanded] = useState(false);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slowLoading, setSlowLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(null);
  const navigate = useNavigate();

  const handleOAuthLogin = (provider) => {
    setApiError("");
    setOauthLoading(provider);
    window.location.href = `${API_BASE_URL}/auth/${provider}`;
  };

  // Redirect to /home if already logged in, and pre-warm backend
  useEffect(() => {
    if (getAuthToken()) {
      navigate("/home", { replace: true });
      return;
    }
    api.get("/health").catch(() => {});
  }, [navigate]);

  const handleClick = () => {
    setExpanded(!expanded);
  };

  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setApiError("");
    setLoading(true);
    setSlowLoading(false);
    const slowTimer = setTimeout(() => setSlowLoading(true), 3000);
    try {
      const res = await api.post("/auth/login", {
        email: data.email,
        password: data.password,
      });
      const { token, user } = res.data.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/home", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      const isTimeout = err.code === "ECONNABORTED";
      const msg = isTimeout
        ? "Server took too long to respond (waking up). Please click Sign in again."
        : err.response?.data?.message ||
          err.message ||
          "Login failed. Please try again.";
      setApiError(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      clearTimeout(slowTimer);
      setSlowLoading(false);
      setLoading(false);
    }
  };

  return (
    <div className="signinpage-wrapper">
      <div className="Signinpage">
        <img className="signin-attral" src={logo} alt="attral" />
        <a
          href="https://techbrainnetworks.com/"
          className="signin-Poweredby"
        >
          Powered by{" "}
          <span className="signin-techbrain">Techbrain Networks</span>
        </a>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className={`signin-container ${expanded ? "expanded" : ""}`}
      >
        <h1 className="signin-title">Sign in</h1>

        {/* Email */}
        <div className="signin-input-box">
          <label htmlFor="signin-email" className="sr-only">Email Address</label>
          <input
            id="signin-email"
            className="signin-input"
            type="email"
            placeholder="Enter your email ID"
            autoComplete="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className="error-msg" role="alert">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="signin-input-box">
          <label htmlFor="signin-password" className="sr-only">Password</label>
          <input
            id="signin-password"
            className="signin-input"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />
          {errors.password && (
            <p className="error-msg" role="alert">{errors.password.message}</p>
          )}
        </div>

        <a className="forgot-password" href="/password-assistance">
          forgot password?
        </a>

        <button className="signin-button" type="submit" disabled={loading}>
          {loading
            ? slowLoading
              ? "Waking server & signing in…"
              : "Signing in…"
            : "Sign in"}
        </button>
        {apiError && (
          <p className="error-msg" role="alert">{apiError}</p>
        )}

        <p className="or-signup">or sign up with</p>

        {/* Social Icons */}
        <div className="signin-social-icon">
          <button
            type="button"
            className="social-icon-btn"
            onClick={() => handleOAuthLogin("google")}
            disabled={loading || !!oauthLoading}
            aria-label="Continue with Google"
            title="Continue with Google"
          >
            <img src={google} alt="Google" />
          </button>

          <a href="https://account.apple.com/" aria-label="Sign in with Apple" title="Apple">
            <img src={apple} alt="Apple" />
          </a>

          <button
            type="button"
            className="social-icon-btn"
            onClick={() => handleOAuthLogin("facebook")}
            disabled={loading || !!oauthLoading}
            aria-label="Continue with Facebook"
            title="Continue with Facebook"
          >
            <img src={facebook} alt="Facebook" />
          </button>
        </div>

        <span className="no-account">
          Don't have an account?{" "}
          <Link to="/sign-up" className="signin" onClick={handleClick}>
            {expanded ? "Close" : "Sign up"}
          </Link>
        </span>
      </form>
    </div>
  );
};

export default Signinpage;
