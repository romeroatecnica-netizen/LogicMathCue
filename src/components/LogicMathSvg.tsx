import type { SvgDiagramSpec } from '../types/game';

interface LogicMathSvgProps {
  spec: SvgDiagramSpec;
  title: string;
  currentStep: number;
  totalSteps: number;
  streak: number;
  resultsHistory: boolean[];
}

export function LogicMathSvg({
  spec,
  title,
  currentStep,
  totalSteps,
  streak,
  resultsHistory,
}: LogicMathSvgProps) {
  return (
    <figure className="w-full rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 select-none">
      <figcaption className="flex items-center justify-between gap-4 mb-3 text-xs font-medium text-slate-500">
        <span>{title}</span>
        <span className="tabular-nums text-slate-600">
          {currentStep + 1} / {totalSteps}
        </span>
      </figcaption>

      <div dir="ltr" className="w-full flex justify-center">
        <svg
          viewBox="0 0 640 164"
          className="w-full max-w-[640px] h-auto"
          role="img"
          aria-label={title}
        >
          {/* Subtle grid backdrop */}
          <rect x="0" y="0" width="640" height="164" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

          {spec.kind === 'pipeline' && (
            <g>
              <rect x="28" y="34" width="104" height="54" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="80" y="67" textAnchor="middle" fill="#1E40AF" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {spec.start}
              </text>

              {spec.steps.map((step, i) => {
                const x = 166 + i * 114;
                return (
                  <g key={i}>
                    <line x1={x - 32} y1="61" x2={x - 6} y2="61" stroke="#94A3B8" strokeWidth="2" />
                    <polygon points={`${x - 6},56 ${x + 2},61 ${x - 6},66`} fill="#94A3B8" />
                    <rect x={x + 4} y="38" width="84" height="46" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                    <text x={x + 46} y="66" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      {step}
                    </text>
                  </g>
                );
              })}

              <line x1="504" y1="61" x2="528" y2="61" stroke="#059669" strokeWidth="2" />
              <polygon points="528,56 536,61 528,66" fill="#059669" />
              <rect x="538" y="34" width="74" height="54" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <text x="575" y="68" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {spec.resultLabel}
              </text>
            </g>
          )}

          {spec.kind === 'equation_balance' && (
            <g>
              <rect x="86" y="34" width="124" height="54" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="148" y="67" textAnchor="middle" fill="#1E40AF" fontSize="20" fontWeight="700">
                {spec.leftTerms[0]}
              </text>

              <text x="244" y="68" textAnchor="middle" fill="#475569" fontSize="22" fontWeight="700">
                {spec.operator}
              </text>

              <rect x="278" y="34" width="124" height="54" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="340" y="67" textAnchor="middle" fill="#1E40AF" fontSize="20" fontWeight="700">
                {spec.leftTerms[1]}
              </text>

              <text x="434" y="68" textAnchor="middle" fill="#475569" fontSize="22" fontWeight="700">
                =
              </text>

              <rect x="466" y="34" width="90" height="54" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <text x="511" y="68" textAnchor="middle" fill="#D97706" fontSize="22" fontWeight="700">
                {spec.rightValue}
              </text>
            </g>
          )}

          {spec.kind === 'proportion_bars' && (
            <g>
              <text x="40" y="45" fill="#475569" fontSize="13" fontWeight="600">
                {spec.topLabel}
              </text>
              <rect x="116" y="25" width="410" height="28" rx="6" fill="#E2E8F0" />
              <rect x="116" y="25" width="410" height="28" rx="6" fill="#1E40AF" />
              <text x="542" y="44" fill="#0F172A" fontSize="15" fontWeight="700">
                {spec.topValue}
              </text>

              <text x="40" y="92" fill="#475569" fontSize="13" fontWeight="600">
                {spec.bottomLabel}
              </text>
              <rect x="116" y="72" width="410" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
              <rect
                x="116"
                y="72"
                width={Math.max(24, Math.round((410 * Math.min(100, spec.ratioPercent)) / 100))}
                height="28"
                rx="6"
                fill="#059669"
              />
              <text x="542" y="91" fill="#059669" fontSize="16" fontWeight="700">
                {spec.bottomValue}
              </text>
            </g>
          )}

          {spec.kind === 'area_model' && (
            <g>
              <text x="195" y="28" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">
                {spec.widthA}
              </text>
              <text x="345" y="28" textAnchor="middle" fill="#D97706" fontSize="14" fontWeight="700">
                {spec.widthB}
              </text>
              <text x="78" y="72" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700">
                {spec.heightLabel} ×
              </text>
              <rect x="110" y="36" width="170" height="60" rx="6" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="195" y="71" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="600">
                {spec.heightLabel} × {spec.widthA}
              </text>
              <rect x="284" y="36" width="122" height="60" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <text x="345" y="71" textAnchor="middle" fill="#D97706" fontSize="14" fontWeight="600">
                {spec.heightLabel} × {spec.widthB}
              </text>
              <rect x="434" y="42" width="110" height="48" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <text x="489" y="71" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700">
                {spec.subLabel}
              </text>
            </g>
          )}

          {spec.kind === 'sequence_nodes' && (
            <g>
              {spec.nodes.map((node, idx) => {
                const count = spec.nodes.length;
                const spacing = Math.min(96, Math.floor(540 / Math.max(1, count)));
                const startX = 320 - ((count - 1) * spacing) / 2;
                const cx = startX + idx * spacing;
                const isLast = node === '?';
                return (
                  <g key={idx}>
                    {idx > 0 && (
                      <line
                        x1={cx - spacing + 26}
                        y1="58"
                        x2={cx - 26}
                        y2="58"
                        stroke="#CBD5E1"
                        strokeWidth="2"
                      />
                    )}
                    <rect
                      x={cx - 26}
                      y="34"
                      width="52"
                      height="48"
                      rx="8"
                      fill={isLast ? '#FFFBEB' : '#EFF6FF'}
                      stroke={isLast ? '#D97706' : '#1E40AF'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y="64"
                      textAnchor="middle"
                      fill={isLast ? '#D97706' : '#1E40AF'}
                      fontSize="16"
                      fontWeight="700"
                    >
                      {node}
                    </text>
                  </g>
                );
              })}
              {spec.ruleHint && (
                <text x="320" y="102" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="600">
                  {spec.ruleHint}
                </text>
              )}
            </g>
          )}

          {spec.kind === 'symbol_balance' && (
            <g>
              <rect x="44" y="24" width="230" height="36" rx="7" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
              <text x="159" y="47" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="700">
                {spec.row1}
              </text>
              <rect x="44" y="68" width="230" height="36" rx="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              <text x="159" y="91" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700">
                {spec.row2}
              </text>
              <line x1="296" y1="62" x2="348" y2="62" stroke="#94A3B8" strokeWidth="2" />
              <polygon points="348,57 356,62 348,67" fill="#94A3B8" />
              <rect x="372" y="36" width="220" height="54" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <text x="482" y="69" textAnchor="middle" fill="#D97706" fontSize="18" fontWeight="700">
                {spec.target}
              </text>
            </g>
          )}

          {spec.kind === 'number_matrix' && (
            <g>
              {spec.rows.map((row, rIdx) =>
                row.map((cell, cIdx) => {
                  const x = 188 + cIdx * 90;
                  const y = 14 + rIdx * 31;
                  const isMissing = cell === '?';
                  return (
                    <g key={`${rIdx}-${cIdx}`}>
                      <rect
                        x={x}
                        y={y}
                        width="82"
                        height="26"
                        rx="5"
                        fill={isMissing ? '#FFFBEB' : cIdx === 2 ? '#EFF6FF' : '#F8FAFC'}
                        stroke={isMissing ? '#D97706' : '#CBD5E1'}
                        strokeWidth="1.2"
                      />
                      <text
                        x={x + 41}
                        y={y + 18}
                        textAnchor="middle"
                        fill={isMissing ? '#D97706' : cIdx === 2 ? '#1E40AF' : '#0F172A'}
                        fontSize="14"
                        fontWeight="700"
                      >
                        {cell}
                      </text>
                    </g>
                  );
                })
              )}
            </g>
          )}

          {spec.kind === 'order_track' && (
            <g>
              <line x1="80" y1="58" x2="560" y2="58" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
              {Array.from({ length: spec.slots }, (_, idx) => {
                const cx = 110 + idx * 140;
                return (
                  <g key={idx}>
                    <circle cx={cx} cy="58" r="18" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
                    <text x={cx} y="63" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">
                      #{idx + 1}
                    </text>
                  </g>
                );
              })}
              <text x="320" y="98" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="600">
                {spec.clueLabel}
              </text>
            </g>
          )}

          {spec.kind === 'venn_sets' && (
            <g>
              <circle cx="255" cy="58" r="42" fill="#EFF6FF" fillOpacity="0.75" stroke="#1E40AF" strokeWidth="1.5" />
              <circle cx="385" cy="58" r="42" fill="#ECFDF5" fillOpacity="0.75" stroke="#059669" strokeWidth="1.5" />
              <text x="200" y="54" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="700">
                {spec.labelA}
              </text>
              <text x="200" y="72" textAnchor="middle" fill="#475569" fontSize="11">
                {spec.countA}
              </text>
              <text x="440" y="54" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">
                {spec.labelB}
              </text>
              <text x="440" y="72" textAnchor="middle" fill="#475569" fontSize="11">
                {spec.countB}
              </text>
              <text x="320" y="63" textAnchor="middle" fill="#D97706" fontSize="13" fontWeight="700">
                {spec.overlap}
              </text>
            </g>
          )}

          {spec.kind === 'balance_scale' && (
            <g>
              <polygon points="320,88 304,106 336,106" fill="#475569" />
              <line x1="170" y1="64" x2="470" y2="64" stroke="#1E40AF" strokeWidth="3" strokeLinecap="round" />
              <line x1="320" y1="64" x2="320" y2="88" stroke="#475569" strokeWidth="2.5" />
              <rect x="120" y="30" width="110" height="28" rx="6" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="175" y="49" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="700">
                {spec.leftPan}
              </text>
              <rect x="410" y="30" width="110" height="28" rx="6" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="465" y="49" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="700">
                {spec.rightPan}
              </text>
              <text x="320" y="44" textAnchor="middle" fill="#D97706" fontSize="12" fontWeight="700">
                {spec.status}
              </text>
            </g>
          )}

          {spec.kind === 'geometry_shape' && spec.shape === 'clock' && (
            <g>
              <circle cx="240" cy="58" r="42" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2" />
              <line x1="240" y1="58" x2="240" y2="26" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="240" y1="58" x2="268" y2="68" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="240" cy="58" r="3" fill="#1E40AF" />
              <rect x="320" y="34" width="170" height="48" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="405" y="64" textAnchor="middle" fill="#1E40AF" fontSize="18" fontWeight="700">
                {spec.centerText} · ?°
              </text>
            </g>
          )}

          {spec.kind === 'geometry_shape' && spec.shape === 'polygon' && (
            <g>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const angle = (i * Math.PI) / 3 - Math.PI / 2;
                const cx = 240 + Math.cos(angle) * 38;
                const cy = 58 + Math.sin(angle) * 38;
                const nextAngle = (((i + 1) % 6) * Math.PI) / 3 - Math.PI / 2;
                const nx = 240 + Math.cos(nextAngle) * 38;
                const ny = 58 + Math.sin(nextAngle) * 38;
                return (
                  <g key={i}>
                    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#CBD5E1" strokeWidth="1.5" />
                    <line x1={cx} y1={cy} x2={240} y2={58} stroke="#E2E8F0" strokeWidth="1" />
                    <circle cx={cx} cy={cy} r="5" fill="#1E40AF" />
                  </g>
                );
              })}
              <rect x="320" y="34" width="190" height="48" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <text x="415" y="64" textAnchor="middle" fill="#D97706" fontSize="17" fontWeight="700">
                {spec.centerText}
              </text>
            </g>
          )}

          {spec.kind === 'geometry_shape' && spec.shape === 'grid' && (
            <g>
              <rect x="260" y="28" width="120" height="60" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
              <text x="320" y="63" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="700">
                {spec.centerText}
              </text>
              <text x="320" y="20" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
                {spec.labels[0]}
              </text>
              <text x="218" y="62" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
                {spec.labels[1]}
              </text>
              <text x="320" y="104" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
                {spec.labels[2]}
              </text>
              <text x="422" y="62" textAnchor="middle" fill="#D97706" fontSize="12" fontWeight="700">
                ?
              </text>
            </g>
          )}

          {/* Bottom Progress & Streak Bar inside LogicMathSvg */}
          <line x1="24" y1="122" x2="616" y2="122" stroke="#E2E8F0" strokeWidth="1" />
          <g>
            {Array.from({ length: totalSteps }, (_, idx) => {
              const barTotalWidth = 440;
              const gap = 6;
              const segW = (barTotalWidth - gap * (totalSteps - 1)) / totalSteps;
              const x = 24 + idx * (segW + gap);
              const pastResult = resultsHistory[idx];
              const isCurrent = idx === currentStep && pastResult === undefined;
              let fill = '#E2E8F0';
              if (pastResult === true) fill = '#059669';
              else if (pastResult === false) fill = '#DC2626';
              else if (isCurrent) fill = '#1E40AF';
              return <rect key={idx} x={x} y="136" width={segW} height="10" rx="5" fill={fill} />;
            })}
            <text x="616" y="146" textAnchor="end" fill={streak > 0 ? '#D97706' : '#64748B'} fontSize="12" fontWeight="700">
              {streak > 0 ? `Streak ×${streak}` : 'Streak 0'}
            </text>
          </g>
        </svg>
      </div>
    </figure>
  );
}
