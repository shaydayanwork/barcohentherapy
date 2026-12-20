import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { LocaleBundle } from '../types';

interface OfflineIndicatorProps {
  t: LocaleBundle;
}

export function OfflineIndicator({ t }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 inset-x-4 md:inset-x-auto md:end-6 z-50 flex items-center justify-center gap-2 rounded bg-[#29271f] text-[#f3ecdf] border border-[#5f5a4e] px-4 py-2.5 text-xs font-medium shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0 text-[#e7dfcf]" aria-hidden="true" />
      <span>{t.offlineLabel}</span>
    </div>
  );
}
