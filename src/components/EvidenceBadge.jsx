import { EVIDENCE_LABELS } from '../lib/constants';

export default function EvidenceBadge({ classification }) {
  const info = EVIDENCE_LABELS[classification] || { label: classification, cls: 'badge-slate' };
  return <span className={info.cls}>{info.label}</span>;
}