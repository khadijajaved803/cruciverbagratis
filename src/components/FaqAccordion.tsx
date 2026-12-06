import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../lib/articleFaq';

interface FaqAccordionProps {
  items: FaqItem[];
  /** The id the article's FAQ heading had, so #faq anchors keep working. */
  sectionId?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, sectionId = 'faq' }) => {
  const [open, setOpen] = useState(0);

  if (items.length === 0) return null;

  return (
    <section aria-label="Domande frequenti" id={sectionId} className="mt-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Domande frequenti</h2>
      <div className="mt-4 space-y-3">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className={`rounded-xl border bg-surface transition ${
                isOpen ? 'border-accent/40 shadow-sm' : 'border-ink/15'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left"
              >
                <span
                  className={`font-display text-[17px] font-semibold leading-snug ${
                    isOpen ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {it.q}
                </span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                    isOpen ? 'rotate-45 bg-accent text-white' : 'bg-raised text-ink-2'
                  }`}
                >
                  <Plus size={17} />
                </span>
              </button>
              {isOpen && (
                <div
                  className="article-content px-5 pb-5 text-[15px] leading-relaxed text-ink-2"
                  dangerouslySetInnerHTML={{ __html: it.a }}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
