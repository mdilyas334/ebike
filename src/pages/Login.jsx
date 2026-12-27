import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      navigate('/dashboard');
    } catch (ex) {
      setErr(friendlyError(ex));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold text-brand-900">Sign In</h1>
      <p className="text-sm text-slate-600 mt-1">Access your applicant dashboard.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-md">{err}</div>}
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <button disabled={busy} className="btn-primary w-full" type="submit">
          <LogIn size={16} /> {busy ? 'Signing in…' : 'Sign In'}
        </button>
        <div className="flex justify-between text-sm pt-1">
          <Link to="/forgot-password" className="text-brand-700 hover:underline">Forgot password?</Link>
          <Link to="/register" className="text-brand-700 hover:underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}

function friendlyError(e) {
  const c = e?.code || '';
  const map = {
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/too-many-requests': 'Too many attempts. Try again later.',
    'auth/invalid-email': 'Invalid email address.'
  };
  return map[c] || e.message || 'Sign in failed';
}