import { X } from 'lucide-react';
import { useState } from 'react';

export function NotificationCard() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-br from-teal-700 to-teal-600 rounded-2xl p-6 relative overflow-hidden">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 text-white/80 hover:text-white"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="flex items-start gap-4">
        <div className="flex-1 space-y-3">
          <p className="text-sm text-white/90">
            $MKR is migrating to $SKY, upgrade by Sept 18 to avoid penalties!
            Keep full value by swapping in Edge now.
          </p>
          <button className="px-6 py-2 rounded-full bg-teal-800/50 hover:bg-teal-800/70 transition-colors text-white">
            Learn More
          </button>
        </div>

        <div className="flex-shrink-0">
          <div className="w-16 h-16 relative">
            <div className="absolute inset-0 flex items-center justify-center text-4xl">
              📢
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
