import { Link } from 'react-router-dom';
import './LoginPage.css';

function LoginPage() {
  return (
    <main className="login-page">

      {/* Logo */}
      <div className="login-logo">
        <span className="login-logo-icon">✓</span>
        TodoList
      </div>

      {/* Illustration */}
      <div className="login-illustration">
        <svg
          width="380"
          height="380"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse
            cx="100"
            cy="182"
            rx="62"
            ry="8"
            fill="#5b21b6"
            opacity="0.35"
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

          <circle
            cx="118"
            cy="96"
            r="18"
            fill="#c4a8f5"
          />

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
      </div>

      {/* Login Card */}
      <section className="login-card">

        <h2>Welcome back</h2>

        <p className="login-subtitle">
          Log in to pick up where you left off.
        </p>

        {/* Google Login */}
        <button className="google-button" type="button">
          <span className="google-icon">G</span>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="login-divider">
          <span></span>
          or
          <span></span>
        </div>

        {/* Email */}
        <div className="login-field">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
          />
        </div>

        {/* Password */}
        <div className="login-field">

          <div className="login-label-row">
            <label htmlFor="password">Password</label>

            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          <div className="password-input">
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
            />

            <span className="password-eye">◉</span>
          </div>

        </div>

        {/* Remember Me */}
        <label className="remember-me">
          <input type="checkbox" defaultChecked />
          Keep me logged in
        </label>

        {/* Submit */}
        <button className="login-submit" type="button">
          Log in
        </button>
        {/* Sign Up Link */}
        <p className="login-footer">
          New to TodoList?
          <Link to="/signup">Create an account</Link>
        </p>

      </section>

      {/* Terms */}
      <div className="login-terms">
        By continuing, you agree to our
        <a href="#"> Terms of Service </a>
        and
        <a href="#"> Privacy Policy</a>.
      </div>

    </main>
  );
}

export default LoginPage;