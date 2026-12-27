import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', whatsapp: '', password: '', confirm: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  function up(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (form.password.length < 6) return setErr('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setErr('Passwords do not match.');
    setBusy(true);
    try {
      await signUp(form.email.trim(), form.password, form.fullName.trim(), form.whatsapp.trim());
      navigate('/dashboard');
    } catch (ex) {
      setErr(friendlyError(ex));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold text-brand-900">Create Applicant Account</h1>
      <p className="text-sm text-slate-600 mt-1">One account per applicant. One application number per account.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-md">{err}</div>}
        <div>
          <label className="label">Full name</label>
          <input className="input" required value={form.fullName} onChange={(e) => up('fullName', e.target.value)} />
        </div>
        <div>
          <label className="label">Email address</label>
          <input className="input" type="email" required value={form.email} onChange={(e) => up('email', e.target.value)} />
        </div>
        <div>
          <label className="label">WhatsApp number</label>
          <input className="input" type="tel" value={form.whatsapp} onChange={(e) => up('whatsapp', e.target.value)} placeholder="03xx-xxxxxxx" />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" required value={form.password} onChange={(e) => up('password', e.target.value)} />
        </div>
        <div>
          <label className="label">Confirm password</label>
          <input className="input" type="password" required value={form.confirm} onChange={(e) => up('confirm', e.target.value)} />
        </div>
        <button disabled={busy} className="btn-primary w-full" type="submit">
          <UserPlus size={16} /> {busy ? 'Creating account…' : 'Register'}
        </button>
        <p className="text-sm text-slate-600 text-center">
          Already registered? <Link to="/login" className="text-brand-700 hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

function friendlyError(e) {
  const c = e?.code || '';
  const map = {
    'auth/email-already-in-use': 'This email is already registered. Try signing in.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password is too weak (min 6 characters).'
  };
  return map[c] || e.message || 'Registration failed';
}