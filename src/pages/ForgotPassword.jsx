import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail } from 'lucide-react';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setMsg(''); setErr('');
    setBusy(true);
    try {
      await resetPassword(email.trim());
      setMsg('Password reset email sent. Check your inbox.');
    } catch (ex) {
      setErr(ex.message || 'Unable to send reset email');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold text-brand-900">Reset Password</h1>
      <p className="text-sm text-slate-600 mt-1">We will email you a secure link to reset your password.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {msg && <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-md">{msg}</div>}
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-md">{err}</div>}
        <div>
          <label className="label">Email address</label>
          <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <button disabled={busy} className="btn-primary w-full" type="submit">
          <Mail size={16} /> {busy ? 'Sending…' : 'Send reset email'}
        </button>
        <p className="text-sm text-center">
          <Link to="/login" className="text-brand-700 hover:underline">Back to sign in</Link>
        </p>
      </form>
    </div>
  );
}