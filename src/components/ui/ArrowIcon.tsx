export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-block shrink-0 text-xl leading-none ${className}`}>
      ↗
    </span>
  );
}

