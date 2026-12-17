import { useEffect, useState } from 'react';

const SESSION_KEY = 'cybercell-boot-seen';


export function BootPreloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [step, setStep] = useState(1);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const t1 = window.setTimeout(() => setStep(2), 650);
    const t2 = window.setTimeout(() => setStep(3), 1350);
    const t3 = window.setTimeout(() => setStep(4), 2050);
    const t4 = window.setTimeout(dismiss, 2900);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  if (!visible) return null;

  const pct = step === 1 ? 28 : step === 2 ? 56 : step === 3 ? 84 : 100;

  return (
    <div
      className="boot-overlay"
      onClick={dismiss}
      role="button"
      tabIndex={0}
      aria-label="Skip boot sequence"
    >
      <div className="boot-grid-bg" aria-hidden="true" />
      <div className="boot-window" onClick={(e) => e.stopPropagation()}>
        <div className="boot-bar">
          <div className="boot-dots" aria-hidden="true">
            <span style={{ background: '#e08a6d' }} />
            <span style={{ background: '#e6c86e' }} />
            <span style={{ background: '#7cffb2' }} />
          </div>
          <span>cybercell_bcet :: init</span>
        </div>
        <div className="boot-body" onClick={dismiss}>
          <div className="boot-line-cyan">&gt; initializing cybercell_bcet node...</div>
          {step >= 2 ? <div>&gt; mounting /dev/defense ... ok</div> : null}
          {step >= 3 ? <div>&gt; verifying campus_id: bcet.durgapur ... ok</div> : null}
          {step >= 4 ? (
            <div className="boot-line-ok">&gt; access granted — welcome, defender</div>
          ) : null}
          <div className="boot-progress-track">
            <div className="boot-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="boot-skip">[ CLICK ANYWHERE OR PRESS ESC TO SKIP ]</div>
        </div>
      </div>
    </div>
  );
}
