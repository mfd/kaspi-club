import React from 'react';
import './kit-components.css';

export interface KaspiListRowProps {
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: 'default' | 'green' | 'red' | 'blue';
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  showChevron?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

export const KaspiListRow: React.FC<KaspiListRowProps> = ({
  title,
  subtitle,
  value,
  valueTone = 'default',
  leading,
  trailing,
  showChevron = false,
  divider = true,
  onClick,
}) => {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`kui-list-row ${divider ? 'has-divider' : ''} ${onClick ? 'is-clickable' : ''}`}
    >
      {leading && <div className="kui-list-row__lead">{leading}</div>}
      <div className="kui-list-row__body">
        <div className="kui-list-row__title">{title}</div>
        {subtitle && <div className="kui-list-row__sub">{subtitle}</div>}
      </div>
      <div className="kui-list-row__tail">
        {value && <span className={`kui-list-row__val tone-${valueTone}`}>{value}</span>}
        {trailing}
        {showChevron && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="kui-chevron">
            <path d="M9 18l6-6-6-6" />
          </svg>
        )}
      </div>
    </Tag>
  );
};
