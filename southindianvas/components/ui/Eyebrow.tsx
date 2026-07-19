export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow flex items-center justify-center gap-3 text-gold-soft mb-4">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
      {children}
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyanx" />
    </div>
  );
}
