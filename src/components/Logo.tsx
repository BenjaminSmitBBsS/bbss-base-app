export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-grape-500 font-extrabold text-ink-950 shadow-[0_6px_20px_-6px_rgba(31,200,115,0.7)]">
        B
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">
        BB<span className="text-brand-400">s</span>
      </span>
    </span>
  );
}
