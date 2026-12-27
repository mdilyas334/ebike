import { Link } from 'react-router-dom';
import { Bike, BarChart3, FileCheck2, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { firebaseUser, isAdmin } = useAuth();
  return (
    <div className="space-y-10">
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 text-white rounded-2xl p-8 sm:p-12 shadow-sm">
        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-medium mb-4">
          <ShieldCheck size={14} /> Independent Applicant Support Platform
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
          Punjab E-Bike Tracking &amp; Community
        </h1>
        <p className="mt-3 text-lg text-brand-50">
          Track Progress. Share Evidence. Raise Your Voice.
        </p>
        <p className="mt-4 text-brand-100 max-w-2xl text-sm sm:text-base">
          Register with email, record your reported application stage, upload private supporting evidence, compare anonymized district statistics, and connect with the community.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {firebaseUser ? (
            <Link to={isAdmin ? '/admin' : '/dashboard'} className="inline-flex items-center gap-2 bg-white text-brand-800 px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-50">
              Open {isAdmin ? 'Admin Dashboard' : 'My Dashboard'} <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-brand-800 px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-50">
                Create Applicant Account <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 border border-white/50 px-5 py-2.5 rounded-lg font-medium hover:bg-white/10">
                Sign In
              </Link>
            </>
          )}
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/50 px-5 py-2.5 rounded-lg font-medium hover:bg-white/10">
            <MessageCircle size={16} /> Join WhatsApp Group
          </a>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Bike, title: '10-Stage Tracking', desc: 'Follow reported application progress with timestamped history.' },
          { icon: FileCheck2, title: 'Private Evidence', desc: 'Upload screenshots to private Drive storage for admin review.' },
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

      <section className="card bg-brand-50 border-brand-100">
        <h2 className="text-lg font-bold text-brand-900">How your data is handled</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-semibold text-brand-800">Private by default</div>
            <p className="text-slate-600 mt-1">Name, email, WhatsApp number, address, application number and evidence are visible only to you and the platform admin.</p>
          </div>
          <div>
            <div className="font-semibold text-brand-800">Public statistics are anonymized</div>
            <p className="text-slate-600 mt-1">Only aggregate counts are published — never personal details or searchable application numbers.</p>
          </div>
          <div>
            <div className="font-semibold text-brand-800">Clear evidence labels</div>
            <p className="text-slate-600 mt-1">Information is labelled Self-reported, Screenshot-supported or Admin-verified. Admin verification is not government verification.</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/statistics" className="btn-primary">View Community Statistics</Link>
          <Link to="/how-it-works" className="btn-secondary">How It Works</Link>
        </div>
      </section>
    </div>
  );
}