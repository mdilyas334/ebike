import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bike, Menu, X, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WHATSAPP_LINK } from '../lib/constants';

export default function Layout({ children }) {
  const { firebaseUser, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const linkCls = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? 'bg-brand-100 text-brand-800' : 'text-slate-700 hover:bg-slate-100'
    }`;

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-brand-900 text-brand-50 text-xs">
        <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} /> Independent applicant-support platform — not an official Punjab Government or Bank of Punjab website
          </span>
          <div className="flex items-center gap-3">
            <Link to="/whatsapp" className="underline hover:text-white">WhatsApp</Link>
            <Link to="/privacy" className="underline hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>

      <header className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="bg-brand-700 text-white p-2 rounded-lg">
              <Bike size={20} />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-brand-900 text-sm sm:text-base">Punjab E-Bike Tracking &amp; Community</div>
              <div className="text-[11px] text-slate-500 hidden sm:block">Track Progress · Share Evidence · Raise Your Voice</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={linkCls} end>Home</NavLink>
            <NavLink to="/statistics" className={linkCls}>Statistics</NavLink>
            <NavLink to="/how-it-works" className={linkCls}>How It Works</NavLink>
            <NavLink to="/announcements" className={linkCls}>Announcements</NavLink>
            <NavLink to="/reports" className={linkCls}>Reports</NavLink>
            <NavLink to="/whatsapp" className={linkCls}>WhatsApp</NavLink>
            {firebaseUser ? (
              <>
                {isAdmin && <NavLink to="/admin" className={linkCls}>Admin</NavLink>}
                <NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink>
                <button
                  onClick={handleLogout}
                  className="ml-1 inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkCls}>Login</NavLink>
                <Link to="/register" className="ml-1 btn-primary">Register</Link>
              </>
            )}
          </nav>

          <button
            className="md:hidden p-2 text-slate-700"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t bg-white px-4 py-3 space-y-1">
            <NavLink to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Home</NavLink>
            <NavLink to="/statistics" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Statistics</NavLink>
            <NavLink to="/how-it-works" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">How It Works</NavLink>
            <NavLink to="/announcements" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Announcements</NavLink>
            <NavLink to="/reports" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Reports</NavLink>
            <NavLink to="/whatsapp" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Join WhatsApp Group</NavLink>
            <NavLink to="/privacy" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Privacy Policy</NavLink>
            <NavLink to="/terms" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Terms &amp; Conditions</NavLink>
            {firebaseUser ? (
              <>
                {isAdmin && (
                  <NavLink
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-brand-800 bg-brand-50"
                  >
                    Admin Dashboard
                  </NavLink>
                )}
                <NavLink
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-brand-800 bg-brand-50"
                >
                  My Dashboard
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-100">Login</NavLink>
                <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-sm font-medium text-white bg-brand-700 text-center">Register</Link>
              </>
            )}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">{children}</main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-bold text-brand-900 mb-2">Punjab E-Bike Tracking &amp; Community</div>
            <p className="text-slate-600">
              An independent community platform for Punjab E-Bike Scheme applicants. Personal data and evidence remain private; only anonymized statistics are public.
            </p>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Quick Links</div>
            <div className="space-y-1">
              <Link to="/statistics" className="block text-slate-600 hover:text-brand-700">Community Statistics</Link>
              <Link to="/how-it-works" className="block text-slate-600 hover:text-brand-700">How It Works</Link>
              <Link to="/reports" className="block text-slate-600 hover:text-brand-700">Reports &amp; Petitions</Link>
              <Link to="/announcements" className="block text-slate-600 hover:text-brand-700">Announcements</Link>
              <Link to="/whatsapp" className="block text-slate-600 hover:text-brand-700">Join WhatsApp Group</Link>
            </div>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Legal &amp; Disclaimers</div>
            <div className="space-y-1 mb-3">
              <Link to="/privacy" className="block text-slate-600 hover:text-brand-700">Privacy Policy</Link>
              <Link to="/terms" className="block text-slate-600 hover:text-brand-700">Terms &amp; Conditions</Link>
            </div>
            <ul className="space-y-1 text-slate-600 text-xs">
              <li>• Not an official Punjab Government or Bank of Punjab website.</li>
              <li>• Statistics are self-reported unless labelled admin-verified.</li>
              <li>• Admin verification is not government verification.</li>
            </ul>
          </div>
        </div>
        <div className="border-t py-3 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Punjab E-Bike Tracking &amp; Community. Independent applicant support initiative. Not affiliated with the Punjab Government or Bank of Punjab.
        </div>
      </footer>
    </div>
  );
}
