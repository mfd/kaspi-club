import React from 'react';
import './kit-components.css';

export interface KaspiCheckboxProps {
  checked: boolean;
  onChange?: (next: boolean) => void;
  label: string;
  sublabel?: string;
  disabled?: boolean;
}

export const KaspiCheckbox: React.FC<KaspiCheckboxProps> = ({
  checked,
  onChange,
  label,
  sublabel,
  disabled = false,
}) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    disabled={disabled}
    className={`kui-checkbox ${checked ? 'is-checked' : ''}`}
    onClick={() => onChange?.(!checked)}
  >
    <span className="kui-checkbox__box" aria-hidden="true">
      {checked && (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      )}
    </span>
    <span className="kui-checkbox__text">
      <span className="kui-checkbox__label">{label}</span>
      {sublabel && <span className="kui-checkbox__sub">{sublabel}</span>}
    </span>
  </button>
);
