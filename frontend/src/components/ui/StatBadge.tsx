interface StatBadgeProps {
  value: number;
  label: string;
  icon?: React.ReactNode;
  color?: 'green' | 'blue' | 'orange' | 'purple' | 'default';
}

export const formatNumber = (n: number): string => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
};

const colorMap = {
  green:   'text-brand-green',
  blue:    'text-brand-accent',
  orange:  'text-brand-orange',
  purple:  'text-brand-purple',
  default: 'text-brand-text',
};

const StatBadge = ({ value, label, icon, color = 'default' }: StatBadgeProps) => (
  <div className="flex items-center gap-1 text-sm">
    {icon && <span className={colorMap[color]}>{icon}</span>}
    <span className={`font-semibold ${colorMap[color]}`}>{formatNumber(value)}</span>
    <span className="text-brand-muted">{label}</span>
  </div>
);

export default StatBadge;