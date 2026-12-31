// Custom electric-bike icon: bicycle silhouette + lightning bolt.
// Uses currentColor so it inherits text color; pass `size` to scale.
export default function EBikeLogo({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* rear wheel */}
      <circle cx="5.5" cy="17.5" r="3.4" />
      {/* front wheel */}
      <circle cx="18.5" cy="17.5" r="3.4" />
      {/* frame: rear hub → seat → head → front hub */}
      <path d="M5.5 17.5 L9 7.5 L15 7.5 L18.5 17.5" />
      {/* seat + seat post */}
      <path d="M9 7.5 L8 5 L10.5 5" />
      {/* handlebar */}
      <path d="M15 7.5 L17 7.5 L18 9.2" />
      {/* lightning bolt (electric motor) */}
      <path d="M12.4 11 L11 13.6 H13.4 L12 16.2" strokeWidth={strokeWidth - 0.4} />
    </svg>
  );
}
