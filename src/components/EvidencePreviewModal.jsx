import { X, ExternalLink, FileText, Image as ImageIcon, ShieldAlert } from 'lucide-react';
import EvidenceBadge from './EvidenceBadge';

export default function EvidencePreviewModal({ evidence, onClose }) {
  if (!evidence) return null;

  const driveId = evidence.drive_file_id;
  const previewUrl = driveId
    ? `https://drive.google.com/file/d/${driveId}/preview`
    : null;
  const isPdf = (evidence.file_name || '').toLowerCase().endsWith('.pdf');

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 p-4 border-b">
          <div className="flex items-center gap-2 min-w-0">
            {isPdf ? (
              <FileText size={18} className="text-brand-700 shrink-0" />
            ) : (
              <ImageIcon size={18} className="text-brand-700 shrink-0" />
            )}
            <div className="min-w-0">
              <div className="font-semibold text-slate-900 text-sm truncate">
                {evidence.file_name}
              </div>
              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                {evidence.uploaded_at && (
                  <span>{new Date(evidence.uploaded_at).toLocaleString()}</span>
                )}
                {evidence.classification && (
                  <EvidenceBadge classification={evidence.classification} />
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {evidence.url && (
              <a
                href={evidence.url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-xs"
              >
                <ExternalLink size={13} /> Open in Drive
              </a>
            )}
            <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 min-h-[420px] flex items-center justify-center">
          {previewUrl ? (
            <iframe
              src={previewUrl}
              title={evidence.file_name}
              className="w-full h-[65vh] border-0"
              allow="autoplay"
            />
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              Preview is not available for this file. Use &quot;Open in Drive&quot; instead.
            </div>
          )}
        </div>

        <div className="p-3 bg-amber-50 border-t border-amber-200 text-xs text-amber-900 flex items-start gap-2">
          <ShieldAlert size={14} className="shrink-0 mt-0.5" />
          <span>
            Private evidence preview. If the file does not load inside the frame, make sure you are signed into the authorized Google account in this browser, or click &quot;Open in Drive&quot;.
          </span>
        </div>
      </div>
    </div>
  );
}
