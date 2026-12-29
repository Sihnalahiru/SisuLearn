import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Play, RotateCcw } from 'lucide-react';

type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR';

function computeGate(gate: GateType, a: 0 | 1, b: 0 | 1): 0 | 1 {
  switch (gate) {
    case 'AND':
      return a && b ? 1 : 0;
    case 'OR':
      return a || b ? 1 : 0;
    case 'NOT':
      return a ? 0 : 1;
    case 'NAND':
      return a && b ? 0 : 1;
    case 'NOR':
      return a || b ? 0 : 1;
  }
}

const TRACE_STEPS = [
  { line: '1. x = 4', state: 'x = 4, sum = 0', noteSi: 'x විචල්‍යයට 4 පවරයි.' },
  { line: '2. sum = 0', state: 'x = 4, sum = 0', noteSi: 'ආරම්භක එකතුව බිංදුවයි.' },
  { line: '3. sum = sum + x', state: 'x = 4, sum = 4', noteSi: '0 + 4 = 4 ලෙස sum යාවත්කාලීන වේ.' },
  { line: '4. x = x * 2', state: 'x = 8, sum = 4', noteSi: '4 × 2 = 8 ලෙස x දෙගුණ වේ.' },
  { line: '5. PRINT sum + x', state: 'Output: 12', noteSi: '4 + 8 = 12 තිරයේ දිස්වේ! ✓' },
];

export function IctLogicLab() {
  const [decInput, setDecInput] = useState('25');
  const [gate, setGate] = useState<GateType>('AND');
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);
  const [traceIdx, setTraceIdx] = useState(0);

  const parsedDec = useMemo(() => {
    const n = parseInt(decInput, 10);
    if (Number.isNaN(n) || n < 0) return 0;
    return Math.min(255, n);
  }, [decInput]);

  const divisionSteps = useMemo(() => {
    if (parsedDec === 0) return [{ q: 0, r: 0, n: 0 }];
    const rows: { n: number; q: number; r: number }[] = [];
    let cur = parsedDec;
    while (cur > 0) {
      rows.push({ n: cur, q: Math.floor(cur / 2), r: cur % 2 });
      cur = Math.floor(cur / 2);
    }
    return rows;
  }, [parsedDec]);

  const output = computeGate(gate, inputA, inputB);

  return (
    <div className="space-y-5">
      {/* Live Number System Converter */}
      <section className="rounded-3xl glass-panel p-5 space-y-4">
        <div>
          <p className="text-[11px] font-medium text-cyan-600 dark:text-cyan-400">
            ICT Sandbox · Number Systems
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            සංඛ්‍යා පද්ධති පරිවර්තකය (0–255)
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300 shrink-0">
            Decimal (₁₀):
          </label>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={255}
            value={decInput}
            onChange={(e) => setDecInput(e.target.value)}
            className="min-h-[44px] flex-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 text-base font-mono font-bold tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/25 p-3">
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Binary (₂)</div>
            <div className="mt-1 text-sm font-mono font-bold text-cyan-600 dark:text-cyan-300 tabular-nums break-all">
              {parsedDec.toString(2)}
            </div>
          </div>
          <div className="rounded-2xl bg-violet-500/10 border border-violet-500/25 p-3">
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Octal (₈)</div>
            <div className="mt-1 text-sm font-mono font-bold text-violet-600 dark:text-violet-300 tabular-nums">
              {parsedDec.toString(8)}
            </div>
          </div>
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 p-3">
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Hex (₁₆)</div>
            <div className="mt-1 text-sm font-mono font-bold text-amber-600 dark:text-amber-300 tabular-nums">
              {parsedDec.toString(16).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Step-by-step division breakdown */}
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 p-3.5 space-y-1.5">
          <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            පියවරෙන් පියවර 2න් බෙදීම (Bottom-Up → Binary)
          </p>
          <div className="grid sm:grid-cols-2 gap-1.5 text-xs font-mono tabular-nums">
            {divisionSteps.map((row, idx) => (
              <div key={idx} className="flex justify-between rounded-lg bg-white/80 dark:bg-slate-800/80 px-2.5 py-1.5">
                <span>
                  {row.n} ÷ 2 = {row.q}
                </span>
                <span className="font-bold text-cyan-600 dark:text-cyan-400">R: {row.r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Logic Gates Simulator */}
      <section className="rounded-3xl glass-panel p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-emerald-500" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            තර්ක ද්වාර සිමියුලේටරය (Logic Gates)
          </h3>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {(['AND', 'OR', 'NOT', 'NAND', 'NOR'] as GateType[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGate(g)}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap cursor-pointer ${
                gate === g
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-around gap-3 py-4 rounded-2xl bg-slate-100/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
          {/* Input Switches */}
          <div className="flex flex-col gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setInputA((a) => (a ? 0 : 1))}
              className={`h-14 w-20 rounded-2xl font-mono text-lg font-bold tabular-nums border transition-colors cursor-pointer ${
                inputA
                  ? 'bg-sky-500 border-sky-400 text-white shadow-lg shadow-sky-500/30'
                  : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              A: {inputA}
            </motion.button>

            {gate !== 'NOT' && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setInputB((b) => (b ? 0 : 1))}
                className={`h-14 w-20 rounded-2xl font-mono text-lg font-bold tabular-nums border transition-colors cursor-pointer ${
                  inputB
                    ? 'bg-sky-500 border-sky-400 text-white shadow-lg shadow-sky-500/30'
                    : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                B: {inputB}
              </motion.button>
            )}
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-4 py-3 text-center">
            <div className="text-[10px] text-slate-400">GATE</div>
            <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">
              {gate}
            </div>
          </div>

          {/* Glowing Output LED */}
          <div className="text-center">
            <motion.div
              animate={{
                scale: output ? 1.08 : 1,
              }}
              className={`h-16 w-16 rounded-full border-4 flex items-center justify-center font-mono text-xl font-bold tabular-nums mx-auto transition-all ${
                output
                  ? 'bg-emerald-400 border-emerald-200 text-slate-950 shadow-[0_0_28px_rgba(52,211,153,0.75)]'
                  : 'bg-slate-300 dark:bg-slate-800 border-slate-400 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              {output}
            </motion.div>
            <div className="mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
              {output ? 'LED ON (1)' : 'LED OFF (0)'}
            </div>
          </div>
        </div>
      </section>

      {/* Simple Flowchart / Code Tracer */}
      <section className="rounded-3xl glass-panel p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Flowchart / Variable Tracer
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTraceIdx(0)}
              className="touch-target rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center px-3 cursor-pointer"
              aria-label="Reset tracer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTraceIdx((i) => Math.min(TRACE_STEPS.length - 1, i + 1))}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500 text-white px-4 text-xs font-semibold cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Next Line</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5 font-mono text-xs">
          {TRACE_STEPS.map((st, idx) => (
            <div
              key={st.line}
              className={`rounded-xl px-3 py-2 flex items-center justify-between gap-2 transition-colors ${
                idx === traceIdx
                  ? 'bg-sky-500/20 border border-sky-500/50 text-slate-900 dark:text-white font-semibold'
                  : idx < traceIdx
                    ? 'bg-slate-100/70 dark:bg-slate-800/50 text-slate-500'
                    : 'text-slate-400'
              }`}
            >
              <span>{st.line}</span>
              <span className="text-[11px]">{idx <= traceIdx ? st.state : '—'}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          {TRACE_STEPS[traceIdx].noteSi}
        </p>
      </section>
    </div>
  );
}
