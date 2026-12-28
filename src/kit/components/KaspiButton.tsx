import React from 'react';
import './kit-components.css';

export type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'lg' | 'md' | 'sm';

export interface KaspiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  subtitle?: string;
}

export const KaspiButton: React.FC<KaspiButtonProps> = ({
  variant = 'primary',
  size = 'lg',
  fullWidth = true,
  loading = false,
  subtitle,
  children,
  disabled,
  className = '',
  ...rest
}) => {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={[
        'kui-btn',
        `kui-btn--${variant}`,
        `kui-btn--${size}`,
        fullWidth ? 'kui-btn--full' : '',
        loading ? 'kui-btn--loading' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <span className="kui-btn__label">{loading ? 'Обрабатываем…' : children}</span>
      {subtitle && !loading && <span className="kui-btn__sub">{subtitle}</span>}
    </button>
  );
};
