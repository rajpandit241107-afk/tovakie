import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const [email, setEmail] = useState('aarav.sharma@student.edu');
  const [password, setPassword] = useState('password123');
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    login({ email: email.trim() });
    showToast('Welcome back! Redirecting to your Student Studio.', 'success');
    navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Student Login"
      subtitle="Sign in to track internship applications and continue your courses."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-semibold text-[#22201E]">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#C84B31]">{errors.email}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-sm font-semibold text-[#22201E]">
              Password
            </label>
            <Link to="/forgot-password" className="text-xs font-semibold text-[#C84B31] hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPwd ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 pr-10 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPwd((p) => !p)}
              className="absolute right-3 top-2.5 text-[#5C574F] hover:text-[#22201E] cursor-pointer"
              aria-label="Toggle password visibility"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-[#C84B31]">{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-[#F6F1E7] shadow-sm hover:bg-[#C84B31] transition-colors cursor-pointer"
        >
          Sign In
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-center text-xs text-[#5C574F] pt-2">
          New to Tovakie?{' '}
          <Link to="/register" className="font-semibold text-[#1B365D] hover:underline">
            Create a student account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    register({ name: name.trim(), email: email.trim(), college: college.trim() });
    showToast('Account created! Welcome to Tovakie.', 'success');
    navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Student Registration"
      subtitle="Create your free account to apply for internships and earn certificates."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="reg-name" className="block text-sm font-semibold text-[#22201E]">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rohan Verma"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-[#C84B31]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="reg-email" className="block text-sm font-semibold text-[#22201E]">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rohan@university.edu"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#C84B31]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="reg-college" className="block text-sm font-semibold text-[#22201E]">
            College / University <span className="font-normal text-[#5C574F]">(Optional)</span>
          </label>
          <input
            id="reg-college"
            type="text"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            placeholder="NIT Surathkal · B.Tech"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="reg-password" className="block text-sm font-semibold text-[#22201E]">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
          {errors.password && <p className="mt-1 text-xs text-[#C84B31]">{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-[#F6F1E7] shadow-sm hover:bg-[#C84B31] transition-colors cursor-pointer"
        >
          Create Free Account
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-center text-xs text-[#5C574F] pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#1B365D] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
    showToast('Password reset link sent to your email.', 'success');
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your registered email and we will send you a password reset link."
    >
      {sent ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg border border-[#4A6B53]/40 bg-[#4A6B53]/12 p-4 text-sm text-[#22201E]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4A6B53]" />
            <div>
              <p className="font-semibold">Reset Link Sent!</p>
              <p className="mt-1 text-xs text-[#5C574F]">
                We&apos;ve sent instructions to <span className="font-semibold text-[#22201E]">{email}</span>.
              </p>
            </div>
          </div>
          <Link
            to="/reset-password"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31]"
          >
            Continue to Reset Password
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="fp-email" className="block text-sm font-semibold text-[#22201E]">
              Registered Email
            </label>
            <input
              id="fp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@university.edu"
              className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
            />
            {error && <p className="mt-1 text-xs text-[#C84B31]">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
          >
            Send Reset Link
          </button>

          <p className="text-center text-xs text-[#5C574F]">
            Remembered it?{' '}
            <Link to="/login" className="font-semibold text-[#1B365D] hover:underline">
              Back to Login
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    showToast('Password updated successfully! Please sign in.', 'success');
    navigate('/login');
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Choose a strong new password for your Tovakie student account."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="rp-pass" className="block text-sm font-semibold text-[#22201E]">
            New Password
          </label>
          <input
            id="rp-pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="rp-confirm" className="block text-sm font-semibold text-[#22201E]">
            Confirm Password
          </label>
          <input
            id="rp-confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
            className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
          />
          {error && <p className="mt-1 text-xs text-[#C84B31]">{error}</p>}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4A6B53] px-5 py-3 text-sm font-semibold text-[#F6F1E7] hover:bg-[#3c5944] cursor-pointer"
        >
          <KeyRound className="h-4 w-4" />
          Update Password
        </button>
      </form>
    </AuthLayout>
  );
}
