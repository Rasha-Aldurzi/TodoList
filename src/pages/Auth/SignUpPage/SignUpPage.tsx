import { useState } from 'react';
import { Link } from 'react-router-dom';
import './SignupPage.css';

function SignupIllustration() {
  return (
    <svg
      className="signup-illustration"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="100" cy="182" rx="62" ry="8" fill="#5b21b6" opacity=".35" />

      <rect x="60" y="34" width="80" height="116" rx="14" fill="#efe9fb" />
      <rect x="72" y="48" width="30" height="8" rx="4" fill="#7c3aed" />

      <circle cx="118" cy="96" r="18" fill="#c4a8f5" />
      <path
        d="M109 96l6 6 11-12"
        stroke="#6d28d9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect x="72" y="126" width="56" height="6" rx="3" fill="#cfc4e6" />
      <rect x="72" y="138" width="36" height="6" rx="3" fill="#cfc4e6" />

      <g transform="rotate(-9 45 100)">
        <rect x="18" y="70" width="48" height="62" rx="10" fill="#e4dbf7" />
        <rect x="26" y="80" width="20" height="6" rx="3" fill="#8b5cf6" />
      </g>

      <g transform="rotate(9 157 112)">
        <rect x="134" y="80" width="48" height="62" rx="10" fill="#e4dbf7" />
        <rect x="142" y="90" width="20" height="6" rx="3" fill="#8b5cf6" />
      </g>
    </svg>
  );
}

function SignupPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const isEmailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const passwordRules = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const passwordStrength = passwordRules.filter(Boolean).length;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setEmailTouched(true);

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !isEmailValid ||
      passwordStrength < 3
    ) {
      return;
    }

    // Registration will be connected to the backend later.
  };

  return (
    <main className="signup-page">

      {/* Logo */}
      <Link to="/" className="signup-logo">
        <span className="signup-logo-icon">✓</span>
        TodoList
      </Link>

      {/* Illustration */}
      <div className="signup-illustration-wrapper">
        <SignupIllustration />
      </div>

      {/* Signup Card */}
      <section className="signup-card">

        <h1>Create your account</h1>

        <p className="signup-subtitle">
          Free to start. No credit card needed.
        </p>

        <button type="button" className="signup-google-button">
          <span className="google-icon">G</span>
          Continue with Google
        </button>

        <div className="signup-divider">
          <span></span>
          or
          <span></span>
        </div>

        <form onSubmit={handleSubmit}>

          {/* First name and Last name */}
          <div className="signup-name-row">

            <div className="signup-field">
              <label htmlFor="firstName">First name</label>

              <input
                id="firstName"
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="lastName">Last name</label>

              <input
                id="lastName"
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>

          </div>

          {/* Email */}
          <div className="signup-field">

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              className={
                emailTouched && !isEmailValid
                  ? 'input-error'
                  : emailTouched && email
                    ? 'input-valid'
                    : ''
              }
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              required
            />

            {emailTouched && !isEmailValid && (
              <span className="signup-error">
                Enter a valid email address.
              </span>
            )}

          </div>

          {/* Password */}
          <div className="signup-field">

            <label htmlFor="password">Password</label>

            <div className="signup-password-wrapper">

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

            {/* Password strength */}
            <div className="signup-strength">

              {passwordRules.map((isValid, index) => (
                <span
                  key={index}
                  className={isValid ? 'strength-active' : ''}
                />
              ))}

            </div>

            <p className="signup-password-hint">
              {passwordStrength === 4
                ? 'Strong password.'
                : passwordStrength >= 3
                  ? 'Strong. Add a symbol to make it stronger.'
                  : 'Use at least 8 characters, uppercase, number and symbol.'}
            </p>

          </div>

          <button type="submit" className="signup-submit-button">
            Create account
          </button>

        </form>

        {/* Login link */}
        <p className="signup-login-text">
          Already have an account?{' '}
          <Link to="/login">Log in</Link>
        </p>

      </section>

      {/* Footer */}
      <footer className="signup-footer">
        By continuing, you agree to our{' '}
        <a href="#">Terms of Service</a>
        {' '}and{' '}
        <a href="#">Privacy Policy</a>.
      </footer>

    </main>
  );
}

export default SignupPage;