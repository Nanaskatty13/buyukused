// frontend/src/pages/ForgotPassword.jsx

import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaPlaneDeparture } from "react-icons/fa";

// ============================================================
// API CONFIG
// ============================================================

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://buyukused.onrender.com"
).replace(/\/+$/, "");

console.log("🔗 Forgot Password API_URL:", API_URL);

// ============================================================
// VIDEO SOURCE — same as Login
// ============================================================
// File lives at:  frontend/public/assets/videos/knherovideo.mp4
// Vite serves /public at root → browser URL is /assets/videos/knherovideo.mp4
const LOGIN_VIDEO_SRC = "/assets/videos/knherovideo.mp4";
const LOGIN_VIDEO_POSTER = "/assets/logo/hero.png"; // fallback frame

// ============================================================
// FORGOT PASSWORD PAGE
// ============================================================

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const videoRef = useRef(null);

  // ------------------------------------------------------------
  // Ensure muted autoplay works across browsers (same as Login)
  // ------------------------------------------------------------
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // React sometimes fails to apply muted attribute on first render.
    v.muted = true;
    v.defaultMuted = true;

    const tryPlay = () => {
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          /* autoplay blocked – poster/fallback will show */
        });
      }
    };

    tryPlay();

    // Retry once the file can actually play (iOS low-power mode, etc.)
    const onCanPlay = () => tryPlay();
    v.addEventListener("canplay", onCanPlay);

    return () => {
      v.removeEventListener("canplay", onCanPlay);
    };
  }, []);

  // ==========================================================
  // SUBMIT
  // ==========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    // --------------------------------------------------------
    // Validate email
    // --------------------------------------------------------

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      console.log(
        "📧 Sending password reset request..."
      );

      const response = await axios.post(
        `${API_URL}/api/password/forgot`,
        {
          email: normalizedEmail,
        },
        {
          timeout: 60000,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      console.log(
        "✅ Password reset response:",
        response.data
      );

      if (response.data?.success === false) {
        setError(
          response.data?.message ||
            "Unable to process your request."
        );

        return;
      }

      setSuccess(
        response.data?.message ||
          "If that email exists, a password reset link has been sent."
      );

      setEmail("");
    } catch (err) {
      console.error(
        "❌ Forgot password error:",
        err
      );

      if (
        err.code === "ECONNABORTED" ||
        err.code === "ETIMEDOUT"
      ) {
        setError(
          "The server took too long to respond. Please try again in a moment."
        );

        return;
      }

      if (err.response) {
        console.error(
          "❌ Backend response:",
          err.response.data
        );

        setError(
          err.response.data?.message ||
            `Request failed with status ${err.response.status}.`
        );

        return;
      }

      if (
        err.message === "Network Error" ||
        !err.response
      ) {
        setError(
          "Unable to connect to the server. Please check your internet connection and try again."
        );

        return;
      }

      setError(
        "Unable to process your request. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <>
      <style>{`

        /* ======================================================
           STICKY FULL-VIEWPORT — NO PAGE SCROLLBAR
        ====================================================== */

        html,
        body {
          overflow: hidden !important;
          height: 100% !important;
        }

        /* ======================================================
           FORGOT WRAPPER — cinematic video background
        ====================================================== */

        .forgot-wrapper,
        .forgot-wrapper * {
          box-sizing: border-box;
        }

        .forgot-wrapper {
          position: fixed;
          inset: 0;

          width: 100%;
          height: 100vh;
          height: 100dvh;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 16px;

          overflow: hidden;

          /* Fallback background (visible until video paints) */
          background:
            radial-gradient(
              circle at center,
              #0b1220 0%,
              #020617 100%
            );

          overscroll-behavior: none;

          touch-action: manipulation;

          isolation: isolate;
        }

        /* ======================================================
           CINEMATIC VIDEO BACKGROUND
        ====================================================== */

        .forgot-video-bg {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;

          object-fit: cover;
          object-position: center;

          z-index: 0;

          pointer-events: none;

          /* Slow cinematic drift */
          animation: forgot-video-drift 32s ease-in-out infinite;

          will-change: transform;
        }

        @keyframes forgot-video-drift {
          0% {
            transform: scale(1.06) translate3d(0, 0, 0);
          }
          50% {
            transform: scale(1.12) translate3d(-1.2%, -1.2%, 0);
          }
          100% {
            transform: scale(1.06) translate3d(0, 0, 0);
          }
        }

        /* Dark vignette so the card always reads clearly */

        .forgot-video-overlay {
          position: absolute;
          inset: 0;

          z-index: 1;

          pointer-events: none;

          background:
            radial-gradient(
              ellipse at center,
              rgba(0, 0, 0, 0.25) 0%,
              rgba(0, 0, 0, 0.7) 60%,
              rgba(0, 0, 0, 0.9) 100%
            );
        }

        /* White grid overlay — sits above video, below card */

        .forgot-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;

          background-image:
            linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);

          background-size: 44px 44px;

          pointer-events: none;

          mask-image:
            radial-gradient(ellipse at center, black 25%, transparent 75%);
          -webkit-mask-image:
            radial-gradient(ellipse at center, black 25%, transparent 75%);

          z-index: 1;
        }

        /* ======================================================
           FLYING TAKEOVER PLANE — flies across repeatedly
        ====================================================== */

        .flying-plane {
          position: absolute;
          z-index: 2;
          pointer-events: none;

          font-size: 56px;
          line-height: 1;

          color: rgba(255, 255, 255, 0.72);

          filter:
            drop-shadow(0 0 18px rgba(255, 255, 255, 0.55))
            drop-shadow(0 0 42px rgba(255, 255, 255, 0.25));

          animation:
            fly-across 14s linear infinite;

          will-change: transform, opacity;
        }

        @keyframes fly-across {
          0% {
            transform: translate(-180px, calc(100vh + 120px));
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          92% {
            opacity: 1;
          }
          100% {
            transform: translate(calc(100vw + 180px), -120px);
            opacity: 0;
          }
        }

        /* ======================================================
           FORGOT CARD — dark glass
        ====================================================== */

        .forgot-card {
          position: relative;
          z-index: 3;

          width: 100%;
          max-width: 400px;

          max-height: calc(100dvh - 32px);

          padding: 22px 22px;

          overflow-y: auto;
          overflow-x: hidden;

          background: linear-gradient(
            155deg,
            rgba(15, 23, 42, 0.55) 0%,
            rgba(2, 6, 23, 0.75) 100%
          );

          backdrop-filter: blur(32px) saturate(140%);
          -webkit-backdrop-filter: blur(32px) saturate(140%);

          border: 1px solid rgba(255, 255, 255, 0.1);

          border-radius: 20px;

          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.08),
            inset 0 0 0 1px rgba(255, 255, 255, 0.02),
            0 24px 80px rgba(0, 0, 0, 0.55);

          color: #f8fafc;

          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .forgot-card::-webkit-scrollbar {
          display: none;
        }

        /* ======================================================
           TITLE — frosted pill
        ====================================================== */

        .forgot-card h2 {
          display: table;
          margin: 10px auto 12px;

          padding: 8px 22px;

          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 9999px;

          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);

          color: rgba(255, 255, 255, 0.9);

          font-size: 16px;
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-align: center;

          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.05),
            0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .forgot-card .subtitle {
          margin: 0 0 16px;

          font-size: 12.5px;

          line-height: 1.4;

          text-align: center;

          color: rgba(255, 255, 255, 0.5);

          font-weight: 700;

          letter-spacing: 0.02em;
        }

        /* ======================================================
           MESSAGES — dark glass banners
        ====================================================== */

        .forgot-message {
          width: 100%;
          box-sizing: border-box;

          padding: 9px 12px;

          border-radius: 10px;

          margin-bottom: 12px;

          font-size: 12.5px;
          line-height: 1.45;

          overflow-wrap: anywhere;

          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .forgot-success {
          background: rgba(34, 197, 94, 0.12);
          color: #86efac;
          border: 1px solid rgba(34, 197, 94, 0.3);
        }

        .forgot-error {
          background: rgba(220, 38, 38, 0.12);
          color: #fca5a5;
          border: 1px solid rgba(220, 38, 38, 0.3);
        }

        /* ======================================================
           FORM
        ====================================================== */

        .form-group {
          width: 100%;
          margin-bottom: 10px;
        }

        .form-group label {
          display: block;

          margin-bottom: 4px;

          font-size: 11px;

          line-height: 1.2;

          font-weight: 700;

          text-transform: uppercase;

          letter-spacing: 0.08em;

          color: rgba(255, 255, 255, 0.6);
        }

        .form-group input {
          display: block;

          width: 100%;

          min-width: 0;

          padding: 9px 13px;

          border:
            1px solid
            rgba(255, 255, 255, 0.1);

          border-radius: 10px;

          background:
            rgba(255, 255, 255, 0.04);

          color: #f8fafc;

          font-family: inherit;

          font-size: 16px;

          line-height: 1.35;

          outline: none;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease,
            filter 0.2s ease;

          -webkit-appearance: none;
          appearance: none;
        }

        .form-group input::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }

        .form-group input:focus {
          border-color:
            rgba(255, 255, 255, 0.4);

          background:
            rgba(255, 255, 255, 0.06);

          box-shadow:
            0 0 0 3px rgba(255, 255, 255, 0.08),
            0 0 24px rgba(255, 255, 255, 0.08);
        }

        .form-group input:disabled {
          opacity: 0.65;

          cursor: not-allowed;
        }

        /* ======================================================
           SEND BUTTON — transparent glass, matches Login
        ====================================================== */

        .forgot-submit {
          width: 100%;

          min-height: 52px;

          padding: 14px 24px;

          margin: 4px 0 0;

          background: transparent;

          color: #ffffff;

          border: 1px solid rgba(255, 255, 255, 0.28);

          border-radius: 12px;

          font-family: inherit;

          font-size: 15px;

          font-weight: 800;

          letter-spacing: 0.1em;

          text-transform: uppercase;

          cursor: pointer;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          transition:
            transform 0.15s ease,
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease,
            opacity 0.2s ease;

          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.08),
            0 2px 12px rgba(0, 0, 0, 0.25);

          touch-action: manipulation;

          -webkit-tap-highlight-color: transparent;

          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        .forgot-submit:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.06);

          border-color: rgba(255, 255, 255, 0.55);

          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.12),
            0 0 24px rgba(255, 255, 255, 0.12),
            0 4px 16px rgba(0, 0, 0, 0.3);

          transform: translateY(-1px);
        }

        .forgot-submit:active:not(:disabled) {
          transform: translateY(0) scale(0.99);

          background: rgba(255, 255, 255, 0.09);

          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.1),
            0 1px 6px rgba(0, 0, 0, 0.3);
        }

        .forgot-submit:disabled {
          opacity: 0.55;

          cursor: not-allowed;

          background: transparent;

          border-color: rgba(255, 255, 255, 0.15);
        }

        /* ======================================================
           BACK LINK — frosted pill
        ====================================================== */

        .forgot-back {
          width: 100%;

          text-align: center;

          margin-top: 14px;

          font-size: 12px;

          line-height: 1.4;

          color: rgba(255, 255, 255, 0.5);
        }

        .forgot-back a {
          display: inline-flex;
          align-items: center;
          gap: 6px;

          padding: 6px 14px;

          background: rgba(255, 255, 255, 0.03);

          border: 1px solid rgba(255, 255, 255, 0.08);

          border-radius: 9999px;

          color: rgba(255, 255, 255, 0.65);

          font-size: 12px;
          font-weight: 600;

          letter-spacing: 0.02em;

          text-decoration: none;

          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease;

          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);

          -webkit-tap-highlight-color: transparent;
        }

        .forgot-back a:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.28);
          color: #ffffff;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
        }

        /* ======================================================
           TABLET
        ====================================================== */

        @media (max-width: 768px) {
          .forgot-wrapper {
            padding: 12px;
          }

          .forgot-card {
            max-width: 420px;
            max-height: calc(100dvh - 24px);
          }

          .flying-plane {
            font-size: 44px;
          }
        }

        /* ======================================================
           MOBILE
        ====================================================== */

        @media (max-width: 480px) {
          .forgot-wrapper {
            padding: 8px;
            align-items: center;
          }

          .forgot-card {
            width: 100%;
            max-width: 400px;
            max-height: calc(100dvh - 16px);
            padding: 16px 14px;
            border-radius: 16px;
          }

          .forgot-card h2 {
            font-size: 14px;
            padding: 6px 16px;
            margin: 10px auto 10px;
          }

          .forgot-card .subtitle {
            font-size: 11.5px;
            margin-bottom: 12px;
          }

          .flying-plane {
            font-size: 36px;
          }

          .form-group {
            margin-bottom: 8px;
          }

          .form-group label {
            font-size: 10.5px;
            margin-bottom: 3px;
          }

          .form-group input {
            font-size: 16px !important;
            min-height: 42px;
            padding: 8px 11px;
            border-radius: 8px;
          }

          .forgot-message {
            padding: 8px 10px;
            margin-bottom: 10px;
            font-size: 11.5px;
            border-radius: 8px;
          }

          .forgot-submit {
            min-height: 48px;
            padding: 12px 20px;
            font-size: 14px;
            border-radius: 10px;
            letter-spacing: 0.08em;
          }

          .forgot-back {
            margin-top: 12px;
            font-size: 11px;
          }

          .forgot-back a {
            font-size: 11px;
            padding: 5px 12px;
          }
        }

        /* ======================================================
           VERY SMALL PHONES
        ====================================================== */

        @media (max-width: 360px) {
          .forgot-wrapper {
            padding: 6px;
          }

          .forgot-card {
            padding: 14px 11px;
            border-radius: 14px;
            max-height: calc(100dvh - 12px);
          }

          .forgot-card h2 {
            font-size: 13px;
            padding: 5px 14px;
            margin: 8px auto 8px;
          }

          .forgot-card .subtitle {
            font-size: 11px;
            margin-bottom: 10px;
          }

          .flying-plane {
            font-size: 28px;
          }

          .form-group {
            margin-bottom: 6px;
          }

          .form-group label {
            font-size: 10px;
          }

          .form-group input {
            min-height: 40px;
            font-size: 16px !important;
            padding: 7px 10px;
          }

          .forgot-submit {
            min-height: 44px;
            padding: 10px 16px;
            font-size: 13px;
            border-radius: 9px;
          }

          .forgot-back {
            font-size: 10px;
          }

          .forgot-back a {
            font-size: 10.5px;
            padding: 4px 10px;
          }
        }

        /* ======================================================
           LANDSCAPE MOBILE
        ====================================================== */

        @media (max-height: 500px)
          and (orientation: landscape) {

          .forgot-wrapper {
            align-items: center;
            padding: 8px;
          }

          .forgot-card {
            max-width: 500px;
            max-height: calc(100dvh - 16px);
            padding: 12px 16px;
            border-radius: 14px;
          }

          .forgot-card h2 {
            font-size: 13px;
            padding: 5px 14px;
            margin: 6px auto 8px;
          }

          .forgot-card .subtitle {
            margin-bottom: 6px;
            font-size: 11px;
          }

          .form-group {
            margin-bottom: 5px;
          }

          .form-group input {
            min-height: 36px;
            padding: 6px 10px;
          }

          .forgot-submit {
            min-height: 40px;
            padding: 9px 16px;
            font-size: 13px;
            margin-top: 4px;
          }

          .flying-plane {
            font-size: 32px;
          }
        }

        /* ======================================================
           REDUCE MOTION — hide video & plane, freeze animations
        ====================================================== */

        @media (prefers-reduced-motion: reduce) {
          .form-group input,
          .forgot-submit,
          .forgot-back a {
            transition: none;
          }

          .flying-plane {
            animation: none;
            display: none;
          }

          .forgot-video-bg {
            animation: none;
            display: none;
          }
        }

      `}</style>

      <div className="forgot-wrapper">

        {/* ====================================================
            CINEMATIC VIDEO BACKGROUND (same as Login)
        ==================================================== */}

        <video
          ref={videoRef}
          className="forgot-video-bg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={LOGIN_VIDEO_POSTER}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src={LOGIN_VIDEO_SRC} type="video/mp4" />
        </video>

        {/* Dark vignette overlay for readability */}
        <div className="forgot-video-overlay" aria-hidden="true" />

        {/* ====================================================
            FLYING TAKEOVER PLANE — flies across repeatedly
        ==================================================== */}

        <div
          className="flying-plane"
          aria-hidden="true"
          title=""
        >
          <FaPlaneDeparture />
        </div>

        <div className="forgot-card">

          {/* ==================================================
              HEADER
          ================================================== */}

          <h2>
            Forgot Password?
          </h2>

          <p className="subtitle">
            Enter the email address associated with
            your account and we'll send you a password
            reset link.
          </p>

          {/* ==================================================
              SUCCESS MESSAGE
          ================================================== */}

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="forgot-message forgot-success"
            >
              {success}
            </div>
          )}

          {/* ==================================================
              ERROR MESSAGE
          ================================================== */}

          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="forgot-message forgot-error"
            >
              {error}
            </div>
          )}

          {/* ==================================================
              FORM
          ================================================== */}

          <form
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-group">

              <label htmlFor="forgot-password-email">
                Email Address
              </label>

              <input
                id="forgot-password-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="your@email.com"
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                disabled={loading}
              />

            </div>

            {/* ==================================================
                SEND BUTTON
            ================================================== */}

            <button
              type="submit"
              disabled={loading}
              className="forgot-submit"
              aria-label={
                loading
                  ? "Sending reset link"
                  : "Send reset link"
              }
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          {/* ==================================================
              BACK TO LOGIN
          ================================================== */}

          <div className="forgot-back">
            <Link to="/login">
              ← Back to Login
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default ForgotPassword;