import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authApi, setAuthToken, setAuthUser } from "../../services/api";
import logo from "../../assets/attrallogo1.png";
import "./OAuthCallback.css";

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const exchangedRef = useRef(false);

  useEffect(() => {
    if (exchangedRef.current) return;
    exchangedRef.current = true;

    const errParam = searchParams.get("error");
    if (errParam) {
      setError(errParam);
      return;
    }

    const code = searchParams.get("code");
    if (!code) {
      setError("Missing authentication code. Please try signing in again.");
      return;
    }

    (async () => {
      try {
        const res = await authApi.exchangeOAuthCode(code);
        const { token, user } = res.data?.data || {};
        if (!token || !user) {
          throw new Error("Invalid authentication response from server.");
        }
        setAuthToken(token);
        setAuthUser(user);
        navigate("/home", { replace: true });
      } catch (err) {
        const msg =
          err.response?.data?.message ||
          err.message ||
          "Social login failed. Please try again.";
        setError(Array.isArray(msg) ? msg.join(", ") : msg);
      }
    })();
  }, [searchParams, navigate]);

  return (
    <div className="oauth-callback-wrapper">
      <div className="oauth-callback-card">
        <img className="oauth-callback-logo" src={logo} alt="Aattral" />
        {error ? (
          <>
            <h2 className="oauth-callback-title">Sign in failed</h2>
            <p className="oauth-callback-error" role="alert">
              {error}
            </p>
            <button
              type="button"
              className="oauth-callback-btn"
              onClick={() => navigate("/sign-in", { replace: true })}
            >
              Back to Sign in
            </button>
          </>
        ) : (
          <>
            <div className="oauth-spinner" aria-hidden="true" />
            <h2 className="oauth-callback-title">Signing you in…</h2>
            <p className="oauth-callback-sub">
              Connecting your account to Aattral AI
            </p>
          </>
        )}
      </div>
    </div>
  );
}
