'use client';

import {useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

type Citation = {
  file: string;
  fileId: string;
  page: number;
  paragraph: number;
  citation: string;
};

export function InlineCitations({
                                  items,
                                  offset,
                                }: {
  items: Citation[];
  offset: number;
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const refs = useRef<Array<HTMLElement | null>>([]);
  const popupRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (hoverIndex !== null) {
      const el = refs.current[hoverIndex];
      if (el) {
        const rect = el.getBoundingClientRect();

        let left = rect.left + window.scrollX;
        const popupWidth = 320;
        const margin = 16;

        if (left + popupWidth > window.innerWidth - margin) {
          left = window.innerWidth - popupWidth - margin;
        }

        console.log("rect", rect, "hoverIndex", hoverIndex);

        setPos({top: rect.bottom + window.scrollY, left});
      }
    }
  }, [hoverIndex]);

  return (
    <span className="inline-flex items-baseline">
      {items.map((c, i) => {
        const index = offset + i + 1;
        return (
          <sup
            key={index}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`text-blue-500 cursor-pointer ${i < items.length - 1 ? 'mr-1' : 'mr-1 after:content-[" "]'}`}
            onMouseEnter={() => {
              console.log("enter", i);
              setHoverIndex(i);
            }}
            onMouseLeave={() => {
              console.log("leave", i);
              setHoverIndex(null);
            }}
          >
            [{index}]
            {hoverIndex === i && pos &&
              createPortal(
                <div
                  ref={popupRef}
                  className="fixed w-80 bg-white text-black shadow-lg border rounded p-2 z-[9999]"
                  style={{top: pos.top + 4, left: pos.left}}
                >
                  <p className="text-sm italic mb-1">"{String(c.citation)}"</p>
                  <p className="text-xs text-gray-600">
                    File: {c.file}, Page {c.page}, ¶{c.paragraph}
                  </p>
                </div>,
                document.body
              )
            }
          </sup>
        );
      })}
    </span>
  );
}
