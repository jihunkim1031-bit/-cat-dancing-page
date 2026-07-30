// 파츠별로 따로 움직일 수 있게 인라인 SVG로 그린 고양이
export default function CatSvg() {
  return (
    <svg
      className="cat"
      viewBox="0 0 200 230"
      role="img"
      aria-label="주황색 줄무늬 고양이"
    >
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffce8a" />
          <stop offset="100%" stopColor="#ef8b38" />
        </linearGradient>
        <linearGradient id="belly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3dd" />
          <stop offset="100%" stopColor="#ffdcae" />
        </linearGradient>
      </defs>

      <ellipse className="cat-shadow" cx="100" cy="218" rx="54" ry="9" />

      <g className="cat-tail-group">
        <path
          className="cat-tail"
          d="M140 172 C 178 168 190 138 178 114"
          fill="none"
          stroke="url(#fur)"
          strokeWidth="15"
          strokeLinecap="round"
        />
      </g>

      <g className="cat-legs">
        <rect
          className="cat-leg cat-leg--l"
          x="70"
          y="186"
          width="24"
          height="28"
          rx="12"
          fill="#e8802f"
        />
        <rect
          className="cat-leg cat-leg--r"
          x="106"
          y="186"
          width="24"
          height="28"
          rx="12"
          fill="#e8802f"
        />
      </g>

      <g className="cat-body-group">
        <ellipse cx="100" cy="160" rx="46" ry="49" fill="url(#fur)" />
        <ellipse cx="100" cy="172" rx="28" ry="33" fill="url(#belly)" />
        <rect
          className="cat-arm cat-arm--l"
          x="46"
          y="138"
          width="20"
          height="48"
          rx="10"
          fill="#f39a45"
        />
        <rect
          className="cat-arm cat-arm--r"
          x="134"
          y="138"
          width="20"
          height="48"
          rx="10"
          fill="#f39a45"
        />
      </g>

      <g className="cat-head-group">
        <path className="cat-ear cat-ear--l" d="M62 64 L52 18 L96 44 Z" fill="#ef8b38" />
        <path className="cat-ear cat-ear--r" d="M138 64 L148 18 L104 44 Z" fill="#ef8b38" />
        <path d="M66 58 L60 32 L88 46 Z" fill="#ffa8bd" />
        <path d="M134 58 L140 32 L112 46 Z" fill="#ffa8bd" />

        <circle cx="100" cy="90" r="47" fill="url(#fur)" />

        {/* 줄무늬 */}
        <path
          d="M88 52 q6 -9 12 -1 M100 51 q6 -9 12 -1 M76 60 q6 -9 12 -1"
          fill="none"
          stroke="#dd7526"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <ellipse cx="72" cy="104" rx="10" ry="6" fill="#ff8fa8" opacity="0.55" />
        <ellipse cx="128" cy="104" rx="10" ry="6" fill="#ff8fa8" opacity="0.55" />

        <g className="cat-eyes">
          <ellipse cx="83" cy="86" rx="7.5" ry="9.5" fill="#2c2545" />
          <ellipse cx="117" cy="86" rx="7.5" ry="9.5" fill="#2c2545" />
          <circle cx="80.5" cy="82.5" r="2.6" fill="#ffffff" />
          <circle cx="114.5" cy="82.5" r="2.6" fill="#ffffff" />
        </g>

        <path d="M94 99 L106 99 L100 106 Z" fill="#f4738f" />
        <path
          d="M100 106 q -8 9 -15 2 M100 106 q 8 9 15 2"
          fill="none"
          stroke="#8a4a22"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <path
          d="M56 96 L26 90 M56 104 L26 108 M144 96 L174 90 M144 104 L174 108"
          stroke="#ffe6c4"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  )
}
