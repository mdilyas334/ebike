import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bike, BarChart3, FileCheck2, MessageCircle, ShieldCheck, ArrowRight,
  Megaphone, AlertTriangle, RefreshCw, Users
} from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { apiCall } from '../lib/api';
import StatCard from '../components/StatCard';

export default function Home() {
  const { firebaseUser, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
const { whatsapp_link } = useSettings();
const waLink = whatsapp_link || WHATSAPP_LINK;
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
    <div className="space-y-10">
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 text-white rounded-2xl p-8 sm:p-12 shadow-sm">
        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-medium mb-4">
          <ShieldCheck size={14} /> Independent Applicant Community Platform
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
          Punjab E-Bike Applicants — One Community, One Platform
        </h1>
        <p className="mt-3 text-lg text-brand-50">
          Track Progress. Share Evidence. Raise Your Voice.
        </p>
        <p className="mt-4 text-brand-100 max-w-2xl text-sm sm:text-base">
          Track your reported application progress, share supporting evidence, compare district statistics, and connect with other applicants.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {firebaseUser ? (
            <Link
              to={isAdmin ? '/admin' : '/dashboard'}
              className="inline-flex items-center gap-2 bg-white text-brand-800 px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-50"
            >
              Open {isAdmin ? 'Admin Dashboard' : 'My Dashboard'} <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-brand-800 px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-50"
              >
                Register Now <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 border border-white/50 px-5 py-2.5 rounded-lg font-medium hover:bg-white/10"
              >
                Login
              </Link>
            </>
          )}
          <Link
            to="/statistics"
            className="inline-flex items-center gap-2 border border-white/50 px-5 py-2.5 rounded-lg font-medium hover:bg-white/10"
          >
            <BarChart3 size={16} /> View Community Statistics
          </Link>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/50 px-5 py-2.5 rounded-lg font-medium hover:bg-white/10"
          >
            <MessageCircle size={16} /> Join WhatsApp Group
          </a>
        </div>
      </section>
      <section className="card border-brand-200 bg-brand-50">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="bg-brand-700 text-white p-2 rounded-lg shrink-0">
              <Megaphone size={18} />
            </div>
            <div>
              <h2 className="font-bold text-brand-900">Phase 2 distribution update</h2>
              <p className="text-sm text-slate-600 mt-1">
                Distribution has started in Lahore (30 Dec 2026 – 7 Jan 2027). Other districts
                will follow in phases, with a target to complete province-wide distribution by
                April 2027. Selection is not final delivery — biometric and physical verification
                are mandatory.
              </p>
            </div>
          </div>
          <Link to="/announcements" className="btn-secondary text-xs shrink-0">
            Read full announcement
          </Link>
        </div>
      </section>
      {/* Live community statistics preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-brand-900">Community statistics preview</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Live anonymized totals from applicant submissions. Self-reported unless labelled otherwise.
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
          <div className="card text-center py-8 text-slate-500 text-sm">Loading live statistics…</div>
        ) : error ? (
          <div className="card text-red-600 text-sm">{error}</div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              <StatCard label="Total Registered Applicants" value={stats?.total ?? 0} sub="Community-reported" />
              <StatCard label="Selected Applicants" value={stats?.selected ?? 0} sub="Self-reported" />
              <StatCard label="Waiting List Applicants" value={stats?.waiting ?? 0} sub="Self-reported" accent="amber" />
              <StatCard label="BOP SMS Received" value={stats?.sms_received ?? 0} sub="Self-reported" />
              <StatCard label="BOP SMS Not Received" value={stats?.sms_not_received ?? 0} sub="Self-reported" accent="amber" />
              <StatCard label="Selected Without SMS" value={stats?.selected_without_sms ?? 0} sub="Key indicator" accent="red" />
            </div>
            {stats?.total === 0 ? (
              <div className="card bg-brand-50 border-brand-100 text-sm text-slate-700">
                No community submissions yet. Register and submit your application to help build the first community statistics.
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                {stats?.generated_at
                  ? `Last updated: ${new Date(stats.generated_at).toLocaleString()}`
                  : 'Community-reported data.'}
                {' '}No personal details or searchable application numbers are shown publicly.
              </div>
            )}
          </>
        )}
      </section>

      {/* Platform feature cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Bike, title: '10-Stage Tracking', desc: 'Follow reported application progress with timestamped append-only history.' },
          { icon: FileCheck2, title: 'Private Evidence', desc: 'Upload screenshots or documents to private storage for admin review.' },
          { icon: BarChart3, title: 'District Statistics', desc: 'Compare anonymized application and SMS data by district.' },
          { icon: MessageCircle, title: 'Community', desc: 'Join the WhatsApp group for applicant discussions and updates.' }
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card">
            <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
              <Icon size={20} />
            </div>
            <h3 className="font-semibold text-slate-800">{title}</h3>
            <p className="mt-1 text-sm text-slate-600">{desc}</p>
          </div>
        ))}
      </section>

      {/* Latest announcements */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-brand-900">Latest announcements</h2>
            <p className="text-sm text-slate-600 mt-0.5">Public updates published by the platform admin.</p>
          </div>
          <Link to="/announcements" className="btn-secondary text-xs">
            View all announcements <ArrowRight size={13} />
          </Link>
        </div>

        {loading && announcements.length === 0 ? (
          <div className="card text-center py-6 text-slate-500 text-sm">Loading announcements…</div>
        ) : announcements.length === 0 ? (
          <div className="card text-center py-8 text-slate-500 text-sm">No announcements yet.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {announcements.map((a) => (
              <article key={a.id} className="card flex flex-col">
                <div className="flex items-center gap-2 text-brand-700 mb-2">
                  <Megaphone size={16} />
                  <span className="text-xs font-medium uppercase tracking-wide">Announcement</span>
                </div>
                <h3 className="font-bold text-slate-900">{a.title}</h3>
                <div className="text-xs text-slate-500 mt-0.5">
                  {a.created_at ? new Date(a.created_at).toLocaleString() : ''}
                </div>
                <p className="mt-2 text-sm text-slate-600 whitespace-pre-wrap line-clamp-4 flex-1">
                  {a.body}
                </p>
                <Link to="/announcements" className="mt-3 text-xs font-medium text-brand-700 hover:underline">
                  Read more
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* WhatsApp invitation card */}
      <section className="card bg-brand-50 border-brand-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="bg-brand-700 text-white p-2.5 rounded-lg shrink-0">
              <MessageCircle size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">Join the applicant WhatsApp community</h2>
              <p className="text-sm text-slate-600 mt-1">
                Share updates and discuss general inquiries with other applicants. Joining is voluntary; your phone number may be visible to other group members depending on WhatsApp settings.
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link to="/whatsapp" className="btn-secondary text-xs">Details</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn-primary text-xs">
              Join Group
            </a>
          </div>
        </div>
      </section>

      {/* Privacy & independence notice */}
      <section className="card bg-white">
        <h2 className="text-lg font-bold text-brand-900">How your data is handled</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-semibold text-brand-800">Private by default</div>
            <p className="text-slate-600 mt-1">
              Name, email, WhatsApp number, address, application number and evidence are visible only to you and the platform admin.
            </p>
          </div>
          <div>
            <div className="font-semibold text-brand-800">Public statistics are anonymized</div>
            <p className="text-slate-600 mt-1">
              Only aggregate counts are published — never personal details or searchable application numbers.
            </p>
          </div>
          <div>
            <div className="font-semibold text-brand-800">Clear evidence labels</div>
            <p className="text-slate-600 mt-1">
              Information is labelled Self-reported, Screenshot-supported or Admin-verified. Admin verification is not government verification.
            </p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex gap-2">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>
            This is an independent applicant community platform and is not affiliated with the Punjab Government or Bank of Punjab.
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/statistics" className="btn-primary">View Community Statistics</Link>
          <Link to="/how-it-works" className="btn-secondary">How It Works</Link>
          <Link to="/privacy" className="btn-secondary">Privacy Policy</Link>
          <Link to="/terms" className="btn-secondary">Terms &amp; Conditions</Link>
        </div>
      </section>
    </div>
  );
}
