import React from 'react';
import './kit-components.css';

export interface KaspiSwitchProps {
  checked: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  label?: string;
}

export const KaspiSwitch: React.FC<KaspiSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  label,
}) => (
  <label className={`kui-switch-wrap ${disabled ? 'is-disabled' : ''}`}>
    {label && <span className="kui-switch-label">{label}</span>}
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={`kui-switch ${checked ? 'is-on' : ''}`}
      onClick={() => onChange?.(!checked)}
    >
      <span className="kui-switch__thumb" />
    </button>
  </label>
);
