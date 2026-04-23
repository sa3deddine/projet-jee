interface LiveBadgeProps {
  text?: string;
  className?: string;
}

export function LiveBadge({ text = 'EN DIRECT', className = '' }: LiveBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="w-2 h-2 bg-grass-neon rounded-full animate-pulse-slow" />
        <div className="absolute inset-0 w-2 h-2 bg-grass-neon rounded-full animate-ping" />
      </div>
      <span className="text-grass-neon font-mono text-xs font-bold tracking-wider">
        {text}
      </span>
    </div>
  );
}
