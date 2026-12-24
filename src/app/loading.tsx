export default function Loading() {
  return (
    <div
      className="m5c-loader-wrap"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="m5c-loader-stage" aria-hidden="true">
        <svg
          className="m5c-orbit-svg"
          viewBox="0 0 120 120"
          width="96"
          height="96"
          fill="none"
        >
          {/* Outer subtle ring */}
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke="rgba(17,17,17,0.08)"
            strokeWidth="1.5"
          />
          {/* Dashed rotating meridian */}
          <circle
            className="m5c-orbit-dash"
            cx="60"
            cy="60"
            r="34"
            stroke="rgba(234,27,64,0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          {/* Sweeping persimmon arc */}
          <circle
            className="m5c-orbit-arc"
            cx="60"
            cy="60"
            r="46"
            stroke="url(#m5cArcGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="92 200"
          />
          {/* Orbiting trade node */}
          <g className="m5c-orbit-node">
            <circle cx="60" cy="14" r="5" fill="#EA1B40" />
            <circle cx="60" cy="14" r="10" fill="rgba(234,27,64,0.18)" />
          </g>
          {/* Center diamond mark */}
          <rect
            className="m5c-orbit-core"
            x="51"
            y="51"
            width="18"
            height="18"
            rx="4"
            transform="rotate(45 60 60)"
            fill="#111111"
          />
          <circle cx="60" cy="60" r="3.5" fill="#FFFFFF" />
          <defs>
            <linearGradient id="m5cArcGrad" x1="0" y1="0" x2="120" y2="120">
              <stop offset="0%" stopColor="#EA1B40" />
              <stop offset="100%" stopColor="#FF7A94" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
        <div className="m5c-loader-route">
          <span>KR</span>
          <span className="m5c-loader-line" />
          <span>IN</span>
        </div>
      </div>
    </div>
  );
}
