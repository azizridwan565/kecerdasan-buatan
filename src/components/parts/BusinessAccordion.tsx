"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "@/components/parts/Icons";
import type { BusinessLine } from "@/data/business";
import { cn } from "@/lib/cn";

interface BusinessAccordionProps {
  items: BusinessLine[];
}

/** Akordeon lini bisnis: paling banyak satu baris terbuka pada satu waktu. */
export default function BusinessAccordion({ items }: BusinessAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    let target: number | null = null;
    if (event.key === "ArrowDown") target = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp") target = index === 0 ? last : index - 1;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = last;
    if (target === null) return;
    event.preventDefault();
    triggers.current[target]?.focus();
  };

  return (
    <div className="mt-8 border-t border-line lg:mt-9">
      {items.map((item, index) => {
        const open = openId === item.id;
        const triggerId = `bisnis-${item.id}`;
        const panelId = `bisnis-${item.id}-isi`;

        return (
          <div key={item.id} className="border-b border-line">
            <h3>
              <button
                ref={(node) => {
                  triggers.current[index] = node;
                }}
                id={triggerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                onKeyDown={(event) => moveFocus(event, index)}
                className="group flex w-full items-center gap-4 py-6 text-left sm:px-4 lg:py-7"
              >
                <span className="w-6 shrink-0 text-[11px] font-semibold tracking-[0.12em] text-lilac/75 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 font-serif text-lg font-semibold leading-snug transition-colors duration-200 sm:text-xl",
                    open ? "text-mist" : "text-mist/90 group-hover:text-mist",
                  )}
                >
                  {item.title}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-lilac transition-transform duration-300 ease-soft",
                    open && "rotate-180",
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-soft",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="grid gap-6 pb-8 pl-10 sm:pl-14 sm:pr-4 lg:grid-cols-[minmax(0,1fr)_338px] lg:gap-10">
                  <p className="max-w-[540px] text-[15px] leading-[1.65] text-lilac">{item.description}</p>
                  <dl className="self-start border-l border-line pl-5">
                    <dt className="text-xs text-lilac/85">{item.factLabel}</dt>
                    <dd className="mt-1.5 text-sm font-semibold leading-snug text-mist">{item.factValue}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
