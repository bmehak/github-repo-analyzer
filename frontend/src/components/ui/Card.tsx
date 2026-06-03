interface CardProps {
  title?: string;
  titleIcon?: React.ReactNode;  
  badge?: React.ReactNode;      
  children: React.ReactNode;
  className?: string;
}

const Card = ({ title, titleIcon, badge, children, className = '' }: CardProps) => {
  return (
    <div className={`card ${className}`}>
      {}
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-brand-text uppercase tracking-wider">
            {titleIcon}
            {title}
          </h2>
          {badge && <div>{badge}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;