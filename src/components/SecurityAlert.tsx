import { Info, X } from 'lucide-react';
import { useState } from 'react';

export function SecurityAlert() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#2a2a2a] rounded-2xl p-4 flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-600/50 flex items-center justify-center">
        <Info className="w-6 h-6 text-gray-300" />
      </div>

      <div className="flex-1 space-y-1">
        <h3 className="text-white">Security Check: Tap to verify password.</h3>
        <p className="text-sm text-teal-400">
          Your password is required in case of device theft, loss, or app
          uninstallation.
        </p>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        className="flex-shrink-0 text-teal-400 hover:text-teal-300"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
