export interface KaspiCircumstances {
  slotConflict?: boolean;
  limitExhausted?: boolean;
  lowValue?: boolean;
  expiredSub?: boolean;
  repeatOrder?: boolean;
  dec29Summary?: boolean;
}

export interface KaspiEngineElements {
  viewport: HTMLElement;
  sheetBackdrop: HTMLElement;
  bottomSheet: HTMLElement;
  toast: HTMLElement;
  statusTime: HTMLElement;
  phoneScreen: HTMLElement;
}

export interface KaspiEngineCallbacks {
  onNavigate?: (screenId: string) => void;
  onStateChange?: (state: Record<string, unknown>) => void;
}

export interface KaspiEngineInstance {
  render: () => void;
  setScreen: (screenId: string, opts?: { sheet?: string | null }) => void;
  applyTheme: (theme: 'light' | 'dark') => void;
  applyCircumstances: (circ: KaspiCircumstances) => void;
  reset: (initialScreen?: string, initialSheet?: string | null) => void;
  destroy: () => void;
  getState: () => Record<string, unknown>;
}

export function createKaspiEngine(
  els: KaspiEngineElements,
  callbacks?: KaspiEngineCallbacks
): KaspiEngineInstance;
