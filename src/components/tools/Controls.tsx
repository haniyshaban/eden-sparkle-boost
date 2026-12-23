import { useId, type CSSProperties, type ReactNode } from "react";

export const Slider = ({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
  deep = false,
}: {
  label: string;
  value: number;
  /** How the value reads, for example "£120" */
  display: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  deep?: boolean;
}) => {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="leading-snug">
          {label}
        </label>
        <output htmlFor={id} className="whitespace-nowrap text-2xl font-light tabular-nums tracking-tight">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`bead mt-1 ${deep ? "bead-deep" : ""}`}
        style={{ "--at": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      />
    </div>
  );
};

/** One question with a few answers, only one of which can be picked */
export const Question = ({
  number,
  text,
  options,
  value,
  onChange,
  short = false,
}: {
  number: number;
  text: string;
  options: string[];
  value: number | undefined;
  onChange: (index: number) => void;
  /** Answers are one or two words, so they fit side by side on a phone */
  short?: boolean;
}) => {
  const name = useId();
  return (
    <fieldset className="border-t border-ink/20 py-6">
      <legend className="float-left mb-4 w-full text-lg font-medium leading-snug">
        <span className="mr-2 text-sage">{number}.</span>
        {text}
      </legend>
      <div className={`clear-left grid gap-2 ${short ? "grid-cols-3" : "sm:grid-cols-3"}`}>
        {options.map((o, i) => (
          <label key={o} className={`choice text-[15px] ${short ? "!gap-2 !px-3 sm:!px-4" : ""}`}>
            <input type="radio" name={name} checked={value === i} onChange={() => onChange(i)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

/** Half-circle dial, 0 to 100 */
export const Dial = ({ score, label }: { score: number; label: string }) => {
  const length = Math.PI * 80;
  return (
    <svg viewBox="0 0 200 112" className="w-full max-w-[17rem]" role="img" aria-label={`${label}: ${score} out of 100`}>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="hsl(var(--on-deep) / 0.18)" strokeWidth="14" />
      <path
        d="M20 100 A80 80 0 0 1 180 100"
        fill="none"
        stroke="hsl(var(--signal))"
        strokeWidth="14"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - score / 100)}
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.22, 0.8, 0.24, 1)" }}
      />
      <text x="100" y="98" textAnchor="middle" fontSize="52" fontWeight="300" letterSpacing="-2" fill="hsl(var(--on-deep))">
        {score}
      </text>
    </svg>
  );
};

export const Answer = ({ children }: { children: ReactNode }) => (
  <div className="rounded-[2rem] bg-deep p-6 text-on-deep sm:p-8" aria-live="polite">
    {children}
  </div>
);

/** Shown only on paper: what this is, when it was done and where to redo it */
export const PrintHeading = ({ title }: { title: string }) => (
  <p className="print-only mb-4 text-sm">
    {title}, {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Eden Labs, edenlabs.app/tools
  </p>
);

export const PrintAnswers = ({ rows }: { rows: [string, string][] }) => (
  <div className="print-only mt-6">
    <p className="font-medium">Your answers</p>
    <ul className="mt-2 text-sm">
      {rows.map(([q, a]) => (
        <li key={q} className="flex justify-between gap-6 border-t py-1.5">
          <span>{q}</span>
          <span className="whitespace-nowrap font-medium">{a}</span>
        </li>
      ))}
    </ul>
  </div>
);
