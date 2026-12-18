import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface CrystalTabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface CrystalTabsProps {
  tabs: CrystalTabItem[];
  defaultTabId?: string;
  ariaLabel: string;
}

export function CrystalTabs({ tabs, defaultTabId, ariaLabel }: CrystalTabsProps) {
  const baseId = useId();
  const [activeId, setActiveId] = useState<string>(defaultTabId ?? tabs[0]?.id ?? '');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    const target = tabs[nextIdx];
    if (target) {
      setActiveId(target.id);
      buttonRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label={ariaLabel} className="crystal-tabs__list">
        {tabs.map((tab, idx) => {
          const isSelected = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className="crystal-tabs__tab"
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`${baseId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          tabIndex={0}
          className="crystal-tabs__panel"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
