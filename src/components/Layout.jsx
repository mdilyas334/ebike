import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, ShieldCheck, MessageCircle } from 'lucide-react';
import EBikeLogo from './EBikeLogo';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { WHATSAPP_LINK } from '../lib/constants';

export default function Layout({ children }) {
  const { firebaseUser, isAdmin, logout } = useAuth();
  const { whatsapp_link } = useSettings();
  const waLink = whatsapp_link || WHATSAPP_LINK;
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const linkCls = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
      isActive ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top disclaimer strip */}
      <div className="bg-brand-950 text-brand-100 text-[11px] sm:text-xs">
        <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-brand-300" />
            Independent applicant-support platform — not affiliated with Punjab Government or Bank of Punjab
          </span>
          <div className="flex items-center gap-3">
            <Link to="/whatsapp" className="hover:text-white transition-colors">WhatsApp</Link>
            <span className="opacity-40">·</span>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </div>

      {/* Sticky glass header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
                        <div className="bg-gradient-to-br from-brand-600 to-brand-800 text-white p-2 rounded-xl shadow-sm">
              <EBikeLogo size={20} />
            </div>
            
            <div className="leading-tight">
              <div className="font-extrabold text-slate-900 text-sm sm:text-[15px] tracking-tight">
                Punjab E-Bike <span className="text-brand-700">Community</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-widest text-slate-400 hidden sm:block">
                Track · Evidence · Voice
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" className={linkCls} end>Home</NavLink>
            <NavLink to="/statistics" className={linkCls}>Statistics</NavLink>
            <NavLink to="/how-it-works" className={linkCls}>How It Works</NavLink>
            <NavLink to="/announcements" className={linkCls}>Announcements</NavLink>
            <NavLink to="/reports" className={linkCls}>Reports</NavLink>
            {firebaseUser ? (
              <>
                {isAdmin && <NavLink to="/admin" className={linkCls}>Admin</NavLink>}
                <NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink>
                <button
                  onClick={handleLogout}
                  className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkCls}>Login</NavLink>
                <Link to="/register" className="ml-2 btn-primary">Register</Link>
              </>
            )}
          </nav>

          <button
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-3 space-y-1">
            <NavLink to="/" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Home</NavLink>
            <NavLink to="/statistics" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Statistics</NavLink>
            <NavLink to="/how-it-works" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">How It Works</NavLink>
            <NavLink to="/announcements" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Announcements</NavLink>
            <NavLink to="/reports" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Reports</NavLink>
            <NavLink to="/whatsapp" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Join WhatsApp Group</NavLink>
            <NavLink to="/privacy" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Privacy Policy</NavLink>
            <NavLink to="/terms" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Terms &amp; Conditions</NavLink>
            {firebaseUser ? (
              <>
                {isAdmin && (
                  <NavLink to="/admin" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-brand-800 bg-brand-50">
                    Admin Dashboard
                  </NavLink>
                )}
                <NavLink to="/dashboard" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-brand-800 bg-brand-50">
                  My Dashboard
                </NavLink>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50">
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100">Login</NavLink>
                <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-700 text-center">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">{children}</main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
                            <div className="bg-brand-700 text-white p-1.5 rounded-lg"><EBikeLogo size={16} /></div>
              <span className="font-extrabold text-slate-900">Punjab E-Bike Community</span>
            </div>
            <p className="text-slate-500 max-w-md leading-relaxed">
              An independent applicant-support initiative for the Punjab Student E-Bike Scheme.
              Personal data and evidence stay private; only anonymized aggregate statistics are published.
            </p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Platform</div>
            <div className="space-y-2">
              <Link to="/statistics" className="block text-slate-600 hover:text-brand-700">Statistics</Link>
              <Link to="/how-it-works" className="block text-slate-600 hover:text-brand-700">How It Works</Link>
              <Link to="/reports" className="block text-slate-600 hover:text-brand-700">Reports &amp; Petitions</Link>
              <Link to="/announcements" className="block text-slate-600 hover:text-brand-700">Announcements</Link>
            </div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Legal</div>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-slate-600 hover:text-brand-700">Privacy Policy</Link>
              <Link to="/terms" className="block text-slate-600 hover:text-brand-700">Terms &amp; Conditions</Link>
              <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-600 hover:text-brand-700">
                <MessageCircle size={14} /> WhatsApp Community
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200/70 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Punjab E-Bike Tracking &amp; Community · Independent initiative · Not affiliated with Punjab Government or Bank of Punjab
        </div>
      </footer>
    </div>
  );
}
