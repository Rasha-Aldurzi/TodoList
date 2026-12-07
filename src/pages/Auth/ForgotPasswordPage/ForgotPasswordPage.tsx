import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ForgotPasswordPage.css';

function ForgotPasswordIllustration() {
  return (
    <svg
      className="forgot-illustration"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse
        cx="100"
        cy="182"
        rx="62"
        ry="8"
        fill="#5b21b6"
        opacity=".35"
      />

      <rect
        x="60"
        y="34"
        width="80"
        height="116"
        rx="14"
        fill="#efe9fb"
      />

      <rect
        x="72"
        y="48"
        width="30"
        height="8"
        rx="4"
        fill="#7c3aed"
      />

      <circle cx="118" cy="96" r="18" fill="#c4a8f5" />

      <path
        d="M109 96l6 6 11-12"
        stroke="#6d28d9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect
        x="72"
        y="126"
        width="56"
        height="6"
        rx="3"
        fill="#cfc4e6"
      />

      <rect
        x="72"
        y="138"
        width="36"
        height="6"
        rx="3"
        fill="#cfc4e6"
      />

      <g transform="rotate(-9 45 100)">
        <rect
          x="18"
          y="70"
          width="48"
          height="62"
          rx="10"
          fill="#e4dbf7"
        />

        <rect
          x="26"
          y="80"
          width="20"
          height="6"
          rx="3"
          fill="#8b5cf6"
        />
      </g>

      <g transform="rotate(9 157 112)">
        <rect
          x="134"
          y="80"
          width="48"
          height="62"
          rx="10"
          fill="#e4dbf7"
        />

        <rect
          x="142"
          y="90"
          width="20"
          height="6"
          rx="3"
          fill="#8b5cf6"
        />
      </g>
    </svg>
  );
}

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    // Password reset will be connected to the backend later.
  };

  return (
    <main className="forgot-page">

      {/* Logo */}
      <Link to="/" className="forgot-logo">
        <span className="forgot-logo-icon">✓</span>
        TodoList
      </Link>

      {/* Illustration */}
      <div className="forgot-illustration-wrapper">
        <ForgotPasswordIllustration />
      </div>

      {/* Forgot Password Card */}
      <section className="forgot-card">

        <h1>Forgot your password?</h1>

        <p className="forgot-subtitle">
          Enter the email linked to your account and we’ll send you a
          link to reset it.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="forgot-field">

            <label htmlFor="forgot-email">
              Email address
            </label>

            <input
              id="forgot-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              required
            />

          </div>

          {/* Submit */}
          <button type="submit" className="forgot-submit">
            Send reset link
          </button>

          {submitted && (
            <p className="forgot-success" role="status">
              Reset link request submitted successfully.
            </p>
          )}

        </form>

        {/* Back to Login */}
        <Link to="/login" className="forgot-back">
          <span aria-hidden="true">←</span>
          Back to login
        </Link>

      </section>

      {/* Terms */}
      <footer className="forgot-terms">
        By continuing, you agree to our
        <a href="#"> Terms of Service </a>
        and
        <a href="#"> Privacy Policy</a>.
      </footer>

    </main>
  );
}
export default ForgotPasswordPage;