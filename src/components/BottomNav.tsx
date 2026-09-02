import { useEffect, useState } from 'react';
import { Home, LayoutGrid, Tag, SlidersHorizontal, LucideIcon } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  target?: string;
  action?: boolean;
}

const items: NavItem[] = [
  { id: 'top', label: 'Home', icon: Home, target: 'top' },
  { id: 'diensten', label: 'Diensten', icon: LayoutGrid, target: 'diensten' },
  { id: 'pakketten', label: 'Pakketten', icon: Tag, target: 'pakketten' },
  { id: 'settings', label: 'Instellingen', icon: SlidersHorizontal, action: true },
];

export default function BottomNav({ onOpenSettings }: { onOpenSettings: () => void }) {
  const [active, setActive] = useState('top');

  useEffect(() => {
    const ids = items.filter((i) => i.target).map((i) => i.target!);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handle = (item: NavItem) => {
    if (item.action) {
      onOpenSettings();
      return;
    }
    document.getElementById(item.target!)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-800 bg-ink-900/90 backdrop-blur-xl">
      <div className="mx-auto grid max-w-md grid-cols-4">
        {items.map((item) => {
          const isActive = !item.action && active === item.target;
          return (
            <button
              key={item.id}
              onClick={() => handle(item)}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                isActive ? 'text-brand-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'drop-shadow-[0_0_8px_rgba(52,224,138,0.6)]' : ''}`} />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
