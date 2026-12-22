// Small, scalable illustrations of each project's core interaction.
export function ProjectArt({ id }: { id: string }) {
  return (
    <div className={"art " + id} aria-hidden="true">
      <svg
        viewBox="0 0 320 180"
        fill="none"
        stroke="#20201e"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {id === "cloud-platform" ? (
          <>
            <path d="M68 120H252M160 68V120" strokeDasharray="5 6" />
            <circle cx="160" cy="120" r="6" fill="#fff" />
            <path
              fill="#20201e"
              transform="translate(3 6)"
              d="M123 79a21 21 0 0 1 0-42 33 33 0 0 1 63 5 19 19 0 1 1 6 37Z"
            />
            <path
              fill="#fffaf0"
              d="M123 79a21 21 0 0 1 0-42 33 33 0 0 1 63 5 19 19 0 1 1 6 37Z"
            />
            <path d="M157 64V36m-12 12 12-12 12 12" />
            {[38, 210].map((x) => (
              <g key={x} transform={"translate(" + x + " 95)"}>
                <rect
                  x="4"
                  y="5"
                  width="72"
                  height="53"
                  rx="6"
                  fill="#20201e"
                />
                {[0, 28].map((y) => (
                  <g key={y} transform={"translate(0 " + y + ")"}>
                    <rect width="72" height="25" rx="5" fill="#fffaf0" />
                    <circle cx="13" cy="12" r="4" fill="#ffba42" />
                    <path d="M44 12h16" />
                  </g>
                ))}
              </g>
            ))}
          </>
        ) : id === "api-testing" ? (
          <g transform="rotate(-6 160 90)">
            <rect
              x="69"
              y="34"
              width="195"
              height="124"
              fill="#20201e"
              rx="11"
            />
            <rect
              x="62"
              y="27"
              width="195"
              height="124"
              fill="#fffaf0"
              rx="11"
            />
            <path
              d="M62 54h195M79 41h1m9 0h1m9 0h1M121 83l-22 18 22 18m47-36 22 18-22 18m-14-48-19 60"
              strokeWidth="5"
            />
            <rect
              x="192"
              y="91"
              width="95"
              height="40"
              rx="20"
              fill="#c4f2c7"
            />
            <text
              x="239"
              y="117"
              textAnchor="middle"
              fill="#20201e"
              stroke="none"
              fontFamily="monospace"
              fontSize="18"
              fontWeight="bold"
            >
              200 OK
            </text>
          </g>
        ) : (
          <>
            <path fill="#20201e" d="M57 45h203v105H57z" />
            <path
              fill="#fffaf0"
              d="M160 47q-39-21-98-11v102q56-9 98 12 42-21 98-12V36q-59-10-98 11Z"
            />
            <path d="M160 47v103" />
            {[60, 76, 92, 108].map((y) => (
              <path key={y} d={"M82 " + y + "q28 -2 56 6m46 0q28 -8 54 -6"} />
            ))}
            <rect
              x="102"
              y="62"
              width="116"
              height="63"
              rx="31"
              fill="#20201e"
            />
            {[8, 19, 34, 23, 43, 28, 13, 22, 7].map((h, i) => (
              <path
                key={i}
                stroke="#fffaf0"
                strokeWidth="4"
                d={"M" + (120 + i * 10) + " " + (94 - h / 2) + "v" + h}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
