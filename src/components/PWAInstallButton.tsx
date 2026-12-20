import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { LocaleBundle } from '../types';

interface PWAInstallButtonProps {
  t: LocaleBundle;
  variant?: 'menu' | 'footer';
}

export function PWAInstallButton({ t, variant = 'menu' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const className =
    variant === 'menu' ? 'install-menu-btn' : 'foot-link';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={className}>
        {t.installLabel}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowIOSGuide(true)}
        className={className}
      >
        {t.installIOSLabel}
      </button>

      {showIOSGuide && (
        <div
          className="ios-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={() => setShowIOSGuide(false)}
        >
          <div className="ios-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="ios-install-title" style={{ marginBottom: '0.75rem', fontSize: '22px' }}>
              {t.iosGuideTitle}
            </h3>
            <p style={{ fontSize: '15px', color: '#625d51' }}>{t.iosGuideStep1}</p>
            <p style={{ fontSize: '15px', color: '#625d51' }}>{t.iosGuideStep2}</p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="btn"
              style={{ width: '100%', marginTop: '0.75rem' }}
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
