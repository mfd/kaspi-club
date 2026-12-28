import React from 'react';
import { KaspiButton } from './KaspiButton';
import './kit-components.css';

export interface KaspiBottomSheetProps {
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel?: string;
  destructive?: boolean;
  onPrimary?: () => void;
  onSecondary?: () => void;
  children?: React.ReactNode;
}

export const KaspiBottomSheet: React.FC<KaspiBottomSheetProps> = ({
  title,
  description,
  primaryLabel,
  secondaryLabel,
  destructive = false,
  onPrimary,
  onSecondary,
  children,
}) => (
  <div className="kui-sheet" role="dialog" aria-modal="true">
    <div className="kui-sheet__handle" aria-hidden="true" />
    <h3 className="kui-sheet__title">{title}</h3>
    <p className="kui-sheet__desc">{description}</p>
    {children && <div className="kui-sheet__body">{children}</div>}
    <div className="kui-sheet__actions">
      <KaspiButton variant={destructive ? 'destructive' : 'primary'} onClick={onPrimary}>
        {primaryLabel}
      </KaspiButton>
      {secondaryLabel && (
        <KaspiButton variant="ghost" onClick={onSecondary}>
          {secondaryLabel}
        </KaspiButton>
      )}
    </div>
  </div>
);
