/* Animated SVG art for the homepage. Pure markup (SMIL animations), no hooks. */

/* ───────── Hero decorations (animated SVG) ───────── */

export function TerminalCard() {
  const lines = [
    { t: "$ deploy --env prod", c: "text-[#ff7a5c]" },
    { t: "Building artifacts...", c: "text-white/45" },
    { t: "✓ 10,000+ users live", c: "text-green-400" },
    { t: "latency ↓ 28%", c: "text-white/35" },
  ];
  return (
    <div className="rounded-xl bg-[#1a1a1a] border border-white/10 shadow-2xl w-52 font-mono text-[10px] overflow-hidden">
      <div className="bg-[#252525] px-3 py-2 flex gap-1.5 items-center">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-auto text-white/25 text-[8px]">zsh</span>
      </div>
      <div className="p-3 space-y-1.5">
        {lines.map((l, i) => (
          <div key={i} className={`type-line ${l.c}`} style={{ animationDelay: `${1.2 + i * 0.8}s` }}>
            {l.t}
          </div>
        ))}
        <div className="type-line caret text-white/40" style={{ animationDelay: "4.4s" }}>$</div>
      </div>
    </div>
  );
}

export function KafkaNodes() {
  const flows = [
    "M31,30 L61,55", "M31,80 L61,55", "M89,50 L119,30", "M89,60 L119,80",
  ];
  return (
    <svg width="170" height="120" viewBox="0 0 150 110" fill="none">
      <circle cx="20" cy="30" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="20" cy="80" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="75" cy="55" r="14" fill="#E63620" fillOpacity="0.12" stroke="#E63620" strokeWidth="1.5">
        <animate attributeName="r" values="14;16;14" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="130" cy="30" r="11" className="stroke-ink/40" strokeWidth="1" />
      <circle cx="130" cy="80" r="11" className="stroke-ink/40" strokeWidth="1" />
      {flows.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#E63620" strokeWidth="1" strokeOpacity="0.4" />
          <circle r="2.5" fill="#E63620">
            <animateMotion dur="1.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
      <text x="63" y="58" fill="#E63620" fontSize="6.5" fontFamily="monospace">KAFKA</text>
      <text x="15" y="32" className="fill-ink/50" fontSize="6" fontFamily="monospace">P0</text>
      <text x="15" y="82" className="fill-ink/50" fontSize="6" fontFamily="monospace">P1</text>
    </svg>
  );
}

export function CodeCard() {
  const rows: [string, string][] = [
    ["regions", '["IN","EMEA","APAC"]'],
    ["users", "10_000"],
    ["loki", "true"],
  ];
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-white/10 px-4 py-3 font-mono text-[10px] shadow-2xl w-48">
      <div className="text-white/30 mb-1.5">{"// observability.ts"}</div>
      <div className="type-line" style={{ animationDelay: "1.6s" }}>
        <span className="text-purple-400">const</span> <span className="text-sky-300">platform</span>{" "}
        <span className="text-white/40">=</span> <span className="text-[#ff7a5c]">{"{"}</span>
      </div>
      {rows.map(([k, v], i) => (
        <div key={k} className="ml-3 type-line" style={{ animationDelay: `${2.3 + i * 0.6}s` }}>
          <span className="text-green-300">{k}</span>
          <span className="text-white/40">: </span>
          <span className="text-yellow-300">{v}</span>
        </div>
      ))}
      <div className="type-line caret text-[#ff7a5c]" style={{ animationDelay: "4.2s" }}>{"}"}</div>
    </div>
  );
}

export function NeuralNet() {
  const inputs = [20, 50, 80];
  const hidden = [12, 38, 63, 88];
  const outputs = [35, 65];
  return (
    <svg width="150" height="115" viewBox="0 0 130 100" fill="none">
      {inputs.map((a) =>
        hidden.map((b) => (
          <path key={`${a}-${b}`} d={`M22,${a} L58,${b}`} className="stroke-ink/15" strokeWidth="0.6" />
        ))
      )}
      {hidden.map((a) =>
        outputs.map((b) => (
          <path key={`${a}-${b}`} d={`M72,${a} L107,${b}`} stroke="#E63620" strokeOpacity="0.3" strokeWidth="0.6" />
        ))
      )}
      {[["M22,50 L58,38", 0], ["M72,38 L107,35", 0.9], ["M22,20 L58,63", 0.5], ["M72,63 L107,65", 1.4]].map(([d, b]) => (
        <circle key={d as string} r="2" fill="#E63620">
          <animateMotion dur="0.9s" begin={`${b}s`} repeatCount="indefinite" path={d as string} />
        </circle>
      ))}
      {inputs.map((y) => <circle key={y} cx="15" cy={y} r="7" className="fill-paper stroke-ink/40" strokeWidth="0.8" />)}
      {hidden.map((y, i) => (
        <circle key={y} cx="65" cy={y} r="7" className="fill-paper" stroke="#E63620" strokeWidth="1.3">
          <animate attributeName="fill-opacity" values="1;0.3;1" dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {outputs.map((y) => <circle key={y} cx="115" cy={y} r="8" fill="#E63620" fillOpacity="0.2" stroke="#E63620" strokeWidth="1.3" />)}
      <text x="47" y="99" className="fill-ink/50" fontSize="6" fontFamily="monospace">ViT · CNN</text>
    </svg>
  );
}

/* ───────── Project visuals (animated SVG) ───────── */

export function ScanVisual() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
      <defs>
        <radialGradient id="scanGlow">
          <stop offset="0%" stopColor="#E63620" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E63620" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E63620" stopOpacity="0" />
          <stop offset="100%" stopColor="#E63620" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="150" r="140" fill="url(#scanGlow)" />
      {[140, 100, 70, 49, 31, 17].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={i === 1 ? "#E63620" : "rgba(255,255,255,0.09)"} strokeWidth={i === 1 ? 1.5 : 1} />
      ))}
      <g>
        <path d="M200,150 L200,10 A140,140 0 0 1 321,80 Z" fill="url(#sweepGrad)" />
        <animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="4s" repeatCount="indefinite" />
      </g>
      <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(230,54,32,0.15)" />
      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(230,54,32,0.15)" />
      <circle cx="252" cy="108" r="5" fill="#E63620">
        <animate attributeName="opacity" values="0;0;1;0.2" keyTimes="0;0.1;0.15;1" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="252" cy="108" r="5" fill="none" stroke="#E63620">
        <animate attributeName="r" values="5;22" dur="4s" begin="0.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="4s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="150" r="6" fill="#E63620">
        <animate attributeName="r" values="5;8;5" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <text x="22" y="38" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">CT SCAN · ViT + CNN</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">NODULE DETECTED · conf 0.94</text>
      <text x="22" y="268" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="monospace">PyTorch · Mixed Precision · GPU</text>
    </svg>
  );
}

function wavePoints(amp: number, phase: number) {
  return Array.from({ length: 161 }, (_, i) => {
    const x = i * 5;
    const y = 140 + amp * Math.sin((2 * Math.PI * x) / 200 + phase) + amp * 0.45 * Math.sin((2 * Math.PI * x) / 100 + phase * 2);
    return `${x},${y.toFixed(1)}`;
  }).join(" ");
}

export function WaveVisual() {
  const emotions = ["HAPPY", "ANGRY", "NEUTRAL", "SAD", "SURPRISE"];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
      <g>
        <polyline points={wavePoints(22, 1)} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 4" />
        <animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur="9s" repeatCount="indefinite" />
      </g>
      <g>
        <polyline points={wavePoints(38, 0)} fill="none" stroke="#E63620" strokeWidth="2.2" />
        <animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur="5s" repeatCount="indefinite" />
      </g>
      <line x1="300" y1="70" x2="300" y2="210" stroke="rgba(255,255,255,0.25)" strokeDasharray="2 3" />
      <circle cx="300" cy="140" r="4" fill="#E63620">
        <animate attributeName="cy" values="140;104;160;120;175;140" dur="2.5s" repeatCount="indefinite" />
      </circle>
      {emotions.map((e, i) => (
        <g key={e}>
          <text x={18 + i * 76} y={250} fill="#E63620" fontSize="9" fontFamily="monospace" opacity="0.25">
            {e}
            <animate attributeName="opacity" values="0.25;1;0.25;0.25" keyTimes="0;0.1;0.2;1" dur="5s" begin={`${i}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}
      <text x="22" y="38" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">REAL-TIME · SUB-SECOND LATENCY</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">77% ACC · 10K+ SAMPLES</text>
    </svg>
  );
}

export function AIVisual() {
  const words = [
    ["summarize", 70, 70], ["extract", 300, 60], ["classify", 330, 160],
    ["distill", 60, 170], ["analyze", 120, 240], ["simplify", 270, 245],
    ["condense", 190, 40], ["refine", 330, 215],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
      {words.map(([w, x, y], i) => (
        <g key={w}>
          <line x1={x} y1={y - 4} x2="200" y2="150" stroke="#E63620" strokeOpacity="0.35" strokeDasharray="3 5">
            <animate attributeName="stroke-dashoffset" values="16;0" dur="1s" repeatCount="indefinite" />
          </line>
          <text x={x} y={y} textAnchor="middle" fill="white" fontSize={i === 0 ? 16 : 11} fontFamily="monospace" opacity="0.3">
            {w}
            <animate attributeName="opacity" values="0.2;1;0.2" dur="4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}
      <g>
        <circle cx="200" cy="150" r="42" fill="none" stroke="#E63620" strokeOpacity="0.5" strokeDasharray="4 6" />
        <animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="12s" repeatCount="indefinite" />
      </g>
      <circle cx="200" cy="150" r="10" fill="none" stroke="#E63620">
        <animate attributeName="r" values="10;40" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="150" r="9" fill="#E63620" />
      <text x="22" y="268" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Next.js · OpenAI API · NLP · MongoDB</text>
    </svg>
  );
}

export function SatelliteVisual() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
      {Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 12 }, (_, col) => {
          const seed = (row * 7 + col * 13) % 11;
          const land = seed % 3 === 0;
          return (
            <rect
              key={`${row}-${col}`}
              x={col * 34 + 2}
              y={row * 34 + 2}
              width="32"
              height="32"
              fill={land ? "rgb(90,140,95)" : "white"}
              opacity={0.04 + (seed / 11) * 0.08}
            >
              {seed === 4 && (
                <animate attributeName="fill" values="white;#E63620;white" dur="3s" begin={`${(row + col) * 0.3}s`} repeatCount="indefinite" />
              )}
            </rect>
          );
        })
      )}
      <rect x={4 * 34 + 2} y={3 * 34 + 2} width="32" height="32" fill="#E63620" fillOpacity="0.55" stroke="#E63620">
        <animate attributeName="fill-opacity" values="0.55;0.15;0.55" dur="1.5s" repeatCount="indefinite" />
      </rect>
      <g>
        <rect x="0" y="0" width="400" height="2" fill="#E63620" opacity="0.8" />
        <rect x="0" y="-30" width="400" height="30" fill="#E63620" opacity="0.08" />
        <animateTransform attributeName="transform" type="translate" values="0 0;0 300;0 0" dur="6s" repeatCount="indefinite" />
      </g>
      <text x="22" y="38" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="monospace">SATELLITE IMAGERY · GEE</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">TensorFlow · PyTorch · GDAL</text>
    </svg>
  );
}

export function BrowserVisual() {
  const cards = [0, 1, 2];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
      <rect x="40" y="40" width="320" height="220" rx="8" fill="#161616" stroke="rgba(255,255,255,0.12)" />
      <rect x="40" y="40" width="320" height="22" rx="8" fill="#202020" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={54 + i * 11} cy="51" r="3" fill={["#ff5f57", "#febc2e", "#28c840"][i]} />
      ))}
      <rect x="110" y="45" width="180" height="12" rx="6" fill="rgba(255,255,255,0.06)" />
      <text x="200" y="54" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="monospace">hritisha.dev</text>

      <rect x="60" y="80" height="16" rx="2" fill="#E63620" width="0">
        <animate attributeName="width" values="0;150;150;0" keyTimes="0;0.25;0.85;1" dur="6s" repeatCount="indefinite" />
      </rect>
      <rect x="60" y="102" height="16" rx="2" fill="rgba(255,255,255,0.85)" width="0">
        <animate attributeName="width" values="0;0;110;110;0" keyTimes="0;0.1;0.35;0.85;1" dur="6s" repeatCount="indefinite" />
      </rect>
      <rect x="60" y="126" width="200" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
      <rect x="60" y="134" width="160" height="4" rx="2" fill="rgba(255,255,255,0.1)" />

      {cards.map((i) => (
        <rect key={i} x={60 + i * 96} y="160" width="84" height="74" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${0.3 + i * 0.08};${0.4 + i * 0.08};0.85;1`} dur="6s" repeatCount="indefinite" />
        </rect>
      ))}
      <rect x="252" y="76" width="88" height="70" rx="4" fill="none" stroke="#E63620" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="296" cy="111" r="14" fill="#E63620" fillOpacity="0.15" stroke="#E63620">
        <animate attributeName="r" values="12;16;12" dur="2s" repeatCount="indefinite" />
      </circle>

      <g>
        <path d="M0,0 L0,14 L4,10 L8,17 L10,16 L6,9 L11,9 Z" fill="white" stroke="#111" strokeWidth="0.8" />
        <animateMotion dur="6s" repeatCount="indefinite" path="M300,230 C260,180 200,200 150,190 S100,110 296,111 L296,111" />
      </g>
      <text x="22" y="285" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Next.js · Tailwind · Framer Motion</text>
    </svg>
  );
}

/** Kafka → Loki → Grafana flow for the toolkit bento. Theme-aware via currentColor. */
export function PipelineVisual() {
  const producers = [
    { y: 40, label: "trades" },
    { y: 100, label: "telemetry" },
    { y: 160, label: "apps" },
  ];
  const lanes = [70, 100, 130];
  return (
    <svg viewBox="0 0 420 200" className="w-full h-full text-ink" fill="none">
      {producers.map((p, i) => (
        <g key={p.label}>
          <rect x="6" y={p.y - 13} width="74" height="26" rx="13" stroke="currentColor" strokeOpacity="0.3" />
          <text x="43" y={p.y + 3.5} textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="9" fontFamily="monospace">{p.label}</text>
          <path d={`M80,${p.y} C120,${p.y} 120,${lanes[i]} 150,${lanes[i]}`} stroke="currentColor" strokeOpacity="0.2" />
          <circle r="3" fill="#E63620">
            <animateMotion dur="1.4s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M80,${p.y} C120,${p.y} 120,${lanes[i]} 150,${lanes[i]}`} />
          </circle>
        </g>
      ))}

      <rect x="150" y="52" width="110" height="96" rx="10" fill="#E63620" fillOpacity="0.08" stroke="#E63620" strokeWidth="1.4" />
      <text x="205" y="45" textAnchor="middle" fill="#E63620" fontSize="9" fontFamily="monospace" letterSpacing="2">KAFKA TOPIC</text>
      {lanes.map((y, i) => (
        <g key={y}>
          <line x1="160" y1={y} x2="250" y2={y} stroke="#E63620" strokeOpacity="0.25" strokeDasharray="2 4" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={164 + k * 21} y={y - 5} width="15" height="10" rx="2" fill="#E63620" fillOpacity="0.15">
              <animate attributeName="fill-opacity" values="0.12;0.7;0.12" dur="1.6s" begin={`${k * 0.2 + i * 0.3}s`} repeatCount="indefinite" />
            </rect>
          ))}
          <text x="153" y={y + 3} fill="#E63620" fontSize="6" fontFamily="monospace" opacity="0.7">P{i}</text>
        </g>
      ))}

      <path d="M260,100 C290,100 290,70 320,70" stroke="currentColor" strokeOpacity="0.2" />
      <path d="M260,100 C290,100 290,140 320,140" stroke="currentColor" strokeOpacity="0.2" />
      {["M260,100 C290,100 290,70 320,70", "M260,100 C290,100 290,140 320,140"].map((d, i) => (
        <circle key={d} r="3" fill="currentColor">
          <animateMotion dur="1.2s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
      <rect x="320" y="55" width="94" height="30" rx="6" stroke="currentColor" strokeOpacity="0.35" />
      <text x="367" y="74" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">loki</text>
      <rect x="320" y="125" width="94" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.35" />
      <text x="367" y="144" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">grafana</text>
      <polyline points="328,150 340,146 350,148 360,141 372,143 384,136 404,138" stroke="#E63620" strokeWidth="1.2" fill="none" opacity="0.8" />
    </svg>
  );
}
