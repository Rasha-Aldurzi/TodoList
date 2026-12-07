import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './ResetPasswordPage.css';

function ResetPasswordPage() {
  // Password fields
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Show / Hide password
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation states
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Password validation rules
  const passwordRules = [
    {
      label: 'At least 8 characters',
      isValid: password.length >= 8,
    },
    {
      label: 'One uppercase letter',
      isValid: /[A-Z]/.test(password),
    },
    {
      label: 'One number',
      isValid: /\d/.test(password),
    },
    {
      label: 'One special character',
      isValid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  // Calculate password strength
  const passwordStrength = passwordRules.filter(
    (rule) => rule.isValid
  ).length;

  // Check if passwords match
  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  // Check if the form is valid
  const isFormValid =
    passwordStrength === 4 && passwordsMatch;

  // Handle form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setConfirmTouched(true);

    if (!isFormValid) {
      return;
    }

    setSubmitted(true);

    // Password reset will be connected to the backend later.
  };

  return (
    <main className="reset-page">

      {/* Logo */}
      <Link to="/" className="reset-logo">
        <span className="reset-logo-icon">✓</span>
        TodoList
      </Link>

      {/* Illustration */}
      <div className="reset-illustration-wrapper">
        <svg
          className="reset-illustration"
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
          </g>
        </svg>
      </div>

      {/* Reset Password Card */}
      <section className="reset-card">

        <h1>Set a new password</h1>

        <p className="reset-subtitle">
          Create a new password for your account.
        </p>

        <form onSubmit={handleSubmit}>

          {/* New Password */}
          <div className="reset-field">
            <label htmlFor="new-password">
              New password
            </label>

            <div className="reset-password-wrapper">

              <input
                id="new-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSubmitted(false);
                }}
                required
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? 'Hide password' : 'Show password'
                }
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

            {/* Password Strength */}
            <div className="reset-strength">

              {passwordRules.map((rule, index) => (
                <span
                  key={index}
                  className={rule.isValid ? 'strength-active' : ''}
                />
              ))}

            </div>

            {/* Password Requirements */}
            <ul className="reset-requirements">

              {passwordRules.map((rule) => (
                <li
                  key={rule.label}
                  className={rule.isValid ? 'requirement-valid' : ''}
                >
                  <span>
                    {rule.isValid ? '✓' : '○'}
                  </span>

                  {rule.label}
                </li>
              ))}

            </ul>

          </div>

          {/* Confirm Password */}
          <div className="reset-field">

            <label htmlFor="confirm-password">
              Confirm password
            </label>

            <div className="reset-password-wrapper">

              <input
                id="confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setConfirmTouched(true)}
                required
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? 'Hide password'
                    : 'Show password'
                }
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>

            </div>

            {confirmTouched &&
              confirmPassword.length > 0 &&
              !passwordsMatch && (
                <p className="reset-error">
                  Passwords do not match.
                </p>
              )}

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="reset-submit"
            disabled={!isFormValid}
          >
            Reset Password
          </button>

          {submitted && (
            <p className="reset-success" role="status">
              Your password has been reset successfully.
            </p>
          )}

        </form>

        {/* Back to Login */}
        <Link to="/login" className="reset-back">
          <span aria-hidden="true">←</span>
          Back to login
        </Link>

      </section>

      {/* Footer */}
      <footer className="reset-terms">
        By continuing, you agree to our
        <a href="#"> Terms of Service </a>
        and
        <a href="#"> Privacy Policy</a>.
      </footer>

    </main>
  );
}

export default ResetPasswordPage;