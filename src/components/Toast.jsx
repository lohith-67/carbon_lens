import { useEffect } from 'react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed right-4 top-4 z-30 rounded-lg border border-primary bg-surface px-4 py-3 font-semibold text-text shadow-glow">
      ✅ {message}
    </div>
  );
}
