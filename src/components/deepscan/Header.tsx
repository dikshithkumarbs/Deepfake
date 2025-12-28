import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useRef } from 'react';
import { toast } from 'sonner';
import { activateFallback, deactivateFallback, isFallbackActive } from '@/lib/fallback-config';

export function Header() {
  const [tapCount, setTapCount] = useState(0);
  const tapTimerRef = useRef<NodeJS.Timeout>();

  const handleLogoClick = () => {
    // Clear previous timer
    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current);
    }

    const newCount = tapCount + 1;
    setTapCount(newCount);

    if (newCount === 2) {
      // Double tap detected!
      const isActive = isFallbackActive();

      if (isActive) {
        deactivateFallback();
        toast.success('🔄 Switched to primary API', {
          description: 'Reload page to take effect'
        });
      } else {
        activateFallback();
        toast.success('🔧 Fallback API activated!', {
          description: 'Reload page to use backup server',
          action: {
            label: 'Reload Now',
            onClick: () => window.location.reload()
          }
        });
      }

      setTapCount(0);
    } else {
      // Reset counter after 500ms
      tapTimerRef.current = setTimeout(() => {
        setTapCount(0);
      }, 500);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link
            to="/"
            className="mr-6 flex items-center space-x-2 cursor-pointer select-none"
            onClick={handleLogoClick}
          >
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              DeepScan
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
