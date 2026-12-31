import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3, FileCheck2, MessageCircle, ShieldCheck, ArrowRight,
  Megaphone, AlertTriangle, RefreshCw, Users, CheckCircle2, Clock
} from 'lucide-react';
import EBikeLogo from '../components/EBikeLogo';
import { WHATSAPP_LINK } from '../lib/constants';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { apiCall } from '../lib/api';
import StatCard from '../components/StatCard';

export default function Home() {
  const { firebaseUser, isAdmin } = useAuth();
  const { whatsapp_link } = useSettings();
  const waLink = whatsapp_link || WHATSAPP_LINK;

  const [stats, setStats] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadPreview() {
    setLoading(true);
    setError('');
    try {
      const [s, anns] = await Promise.all([
        apiCall('publicStats', { district: '' }),
        apiCall('listAnnouncements')
      ]);
      setStats(s);
      setAnnouncements((anns || []).slice(0, 3));
    } catch (e) {
      setError(e.message || 'Unable to load community preview.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPreview(); }, []);

  return (
    <div className="space-y-12 animate-fade-up">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-brand-950 text-white p-8 sm:p-12 lg:p-14 shadow-card">
        {/* soft radial glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3.5 py-1.5 text-xs font-semibold text-brand-100">
            <ShieldCheck size={14} className="text-brand-300" />
            Independent Applicant Community · Phase 2 Update
          </div>

          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Punjab E-Bike Applicants —{' '}
            <span className="text-brand-300">One Community, One Platform</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-brand-100/90 leading-relaxed">
            Track your reported application progress, share supporting evidence, compare district
            statistics, and connect with other applicants.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {firebaseUser ? (
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-900 shadow-sm hover:bg-brand-50 transition-colors"
              >
                Open {isAdmin ? 'Admin Dashboard' : 'My Dashboard'} <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-900 shadow-sm hover:bg-brand-50 transition-colors"
                >
                  Register Now <ArrowRight size={16} />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Login
                </Link>
              </>
            )}
            <Link
              to="/statistics"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <BarChart3 size={16} /> View Community Statistics
            </Link>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MessageCircle size={16} /> Join WhatsApp Group
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-brand-200/80">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={13} /> Private by default</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={13} /> Anonymized public stats</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={13} /> Clear evidence labels</span>
          </div>
        </div>
      </section>

      {/* LIVE STATS PREVIEW */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-700">Live from the community</div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">Community statistics preview</h2>
            <p className="text-sm text-slate-500 mt-1">
              Anonymized totals from applicant submissions. Self-reported unless labelled otherwise.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={loadPreview} className="btn-secondary text-xs" type="button">
              <RefreshCw size={13} /> Refresh
            </button>
            <Link to="/statistics" className="btn-primary text-xs">
              Full Statistics <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {loading && !stats ? (
          <div className="card text-center py-10 text-slate-500 text-sm">Loading live statistics…</div>
        ) : error ? (
          <div className="card text-red-600 text-sm">{error}</div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard label="Total Registered" value={stats?.total ?? 0} sub="Community-reported" icon={Users} />
              <StatCard label="Selected" value={stats?.selected ?? 0} sub="Self-reported" icon={CheckCircle2} />
              <StatCard label="Waiting List" value={stats?.waiting ?? 0} sub="Self-reported" accent="amber" icon={Clock} />
              <StatCard label="SMS Received" value={stats?.sms_received ?? 0} sub="Self-reported" icon={MessageCircle} />
              <StatCard label="No BOP SMS" value={stats?.sms_not_received ?? 0} sub="Self-reported" accent="amber" icon={Megaphone} />
              <StatCard label="Selected Without SMS" value={stats?.selected_without_sms ?? 0} sub="Key indicator" accent="red" icon={AlertTriangle} />
            </div>
            {stats?.total === 0 ? (
              <div className="card border-brand-200 bg-brand-50 text-sm text-slate-700">
                No community submissions yet. Register and submit your application to help build the first community statistics.
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                {stats?.generated_at
                  ? `Last updated: ${new Date(stats.generated_at).toLocaleString()}`
                  : 'Community-reported data.'}{' '}
                · No personal details or searchable application numbers are shown publicly.
              </div>
            )}
          </>
        )}
      </section>

      {/* FEATURE BENTO */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
               {[
          { icon: EBikeLogo, title: '10-Stage Tracking', desc: 'Timestamped reported progress with append-only history.' },
          { icon: FileCheck2, title: 'Private Evidence', desc: 'Upload screenshots or PDFs to private storage for review.' },
          { icon: BarChart3, title: 'District Statistics', desc: 'Compare anonymized application and SMS data.' },
          { icon: MessageCircle, title: 'Community', desc: 'Join the WhatsApp group for applicant updates.' }
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card-interactive group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 flex items-center justify-center mb-4 ring-1 ring-brand-200/70 transition-transform group-hover:scale-105">
              <Icon size={20} />
            </div>
            <h3 className="font-bold text-slate-900">{title}</h3>
            <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-700">Updates</div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">Latest announcements</h2>
          </div>
          <Link to="/announcements" className="btn-secondary text-xs">
            View all <ArrowRight size={13} />
          </Link>
        </div>

        {loading && announcements.length === 0 ? (
          <div className="card text-center py-8 text-slate-500 text-sm">Loading announcements…</div>
        ) : announcements.length === 0 ? (
          <div className="card text-center py-10 text-slate-500 text-sm">No announcements yet.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {announcements.map((a) => (
              <article key={a.id} className="card-interactive flex flex-col">
                <div className="flex items-center gap-2 text-brand-700 mb-3">
                  <span className="p-1.5 rounded-lg bg-brand-50 ring-1 ring-brand-200/70"><Megaphone size={14} /></span>
                  <span className="text-[11px] font-bold uppercase tracking-wider">Announcement</span>
                </div>
                <h3 className="font-bold text-slate-900 leading-snug">{a.title}</h3>
                <div className="text-xs text-slate-400 mt-1">
                  {a.created_at ? new Date(a.created_at).toLocaleString() : ''}
                </div>
                <p className="mt-2.5 text-sm text-slate-600 whitespace-pre-wrap line-clamp-4 flex-1 leading-relaxed">
                  {a.body}
                </p>
                <Link to="/announcements" className="mt-4 text-xs font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
                  Read more <ArrowRight size={12} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* WHATSAPP CARD */}
      <section className="relative overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 to-emerald-50 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="bg-brand-700 text-white p-3 rounded-2xl shadow-sm shrink-0">
              <MessageCircle size={22} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-brand-950">Join the applicant WhatsApp community</h2>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                Share updates and discuss general inquiries with other applicants. Joining is voluntary; your phone number may be visible to other members depending on WhatsApp settings.
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link to="/whatsapp" className="btn-secondary text-xs">Details</Link>
            <a href={waLink} target="_blank" rel="noreferrer" className="btn-primary text-xs">Join Group</a>
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section className="card">
        <h2 className="text-xl font-extrabold tracking-tight text-slate-900">How your data is handled</h2>
        <div className="mt-5 grid md:grid-cols-3 gap-5 text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
            <div className="font-bold text-brand-800">Private by default</div>
            <p className="text-slate-600 mt-1.5 leading-relaxed">
              Name, email, WhatsApp number, address, application number and evidence are visible only to you and the platform admin.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
            <div className="font-bold text-brand-800">Anonymized public stats</div>
            <p className="text-slate-600 mt-1.5 leading-relaxed">
              Only aggregate counts are published — never personal details or searchable application numbers.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
            <div className="font-bold text-brand-800">Clear evidence labels</div>
            <p className="text-slate-600 mt-1.5 leading-relaxed">
              Labelled Self-reported, Screenshot-supported or Admin-verified. Admin verification is not government verification.
            </p>
          </div>
        </div>
        <div className="mt-5 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex gap-2">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>
            This is an independent applicant community platform and is not affiliated with the Punjab Government or Bank of Punjab.
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link to="/statistics" className="btn-primary">View Community Statistics</Link>
          <Link to="/how-it-works" className="btn-secondary">How It Works</Link>
          <Link to="/privacy" className="btn-secondary">Privacy Policy</Link>
          <Link to="/terms" className="btn-secondary">Terms &amp; Conditions</Link>
        </div>
      </section>
    </div>
  );
}
