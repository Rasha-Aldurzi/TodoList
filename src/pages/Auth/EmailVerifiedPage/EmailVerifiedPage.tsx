import { useNavigate } from 'react-router-dom';
import './EmailVerifiedPage.css';

function AuthIllustration({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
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
        opacity=".35"
      />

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

function SuccessIcon() {
  return (
    <div className="verified-icon">
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 12.5L10 17L19 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function EmailVerifiedPage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/onboarding');
  };

  return (
    <main className="verified-page">
      {/* Logo */}
      <div className="verified-logo">
        <span className="verified-logo-icon">✓</span>
        <span>TodoList</span>
      </div>

      {/* Illustration */}
      <div className="verified-illustration">
        <AuthIllustration size={380} />
      </div>

      {/* Success Card */}
      <section className="verified-card">
        <SuccessIcon />

        <h2>Email verified</h2>

        <p className="verified-description">
          Your account is ready. Let’s set up your workspace in a few quick
          steps.
        </p>

        <button
          type="button"
          className="verified-button"
          onClick={handleContinue}
        >
          Continue to setup
        </button>
      </section>

      {/* Footer */}
      <footer className="verified-footer">
        By continuing, you agree to our{' '}
        <a href="#">Terms of Service</a> and{' '}
        <a href="#">Privacy Policy</a>.
      </footer>
    </main>
  );
}

export default EmailVerifiedPage;