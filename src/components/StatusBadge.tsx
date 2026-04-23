interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const getStatusStyles = (status: string) => {
    const normalized = status.toUpperCase();

    switch (normalized) {
      case 'ACTIF':
      case 'CONFIRMEE':
      case 'TERMINE':
      case 'LIBRE':
        return 'bg-grass-neon/20 text-grass-neon border-grass-neon/30';

      case 'EN_ATTENTE':
      case 'PROGRAMME':
      case 'EN_COURS':
        return 'bg-stadium-blue/20 text-stadium-blue border-stadium-blue/30';

      case 'ANNULEE':
      case 'INACTIF':
      case 'SUSPENDU':
      case 'BLOQUE':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';

      case 'RESERVE':
      case 'NO_SHOW':
        return 'bg-ember-orange/20 text-ember-orange border-ember-orange/30';

      case 'MAINTENANCE':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';

      default:
        return 'bg-white/10 text-line-white border-white/20';
    }
  };

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ');
  };

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full
        text-xs font-mono font-bold tracking-wider
        border backdrop-blur-sm
        ${getStatusStyles(status)}
        ${className}
      `}
    >
      {formatStatus(status)}
    </span>
  );
}
