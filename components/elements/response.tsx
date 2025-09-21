'use client';

import {type ComponentProps, memo, useEffect, useRef, useState} from 'react';
import {Streamdown} from 'streamdown';
import {InlineCitations} from '@/components/elements/citation-list';

type ResponseProps = ComponentProps<typeof Streamdown>;

export const Response = memo(
  ({className, ...props}: ResponseProps) => {
    const counterRef = useRef(0);

    const nextOffset = () => {
      counterRef.current += 1;
      return counterRef.current;
    };

    useEffect(() => {
      counterRef.current = 0;
    }, [props.children]);

    return (
      <Streamdown
        {...props}
        components={{
          code: ({className, children}) => {
            const [citations, setCitations] = useState<any[] | null>(null);
            const [offset, setOffset] = useState<number | null>(null);

            useEffect(() => {
              const text = String(children).trim();

              if (text.includes('type="citations"')) {
                try {
                  const start = text.indexOf('[');
                  const end = text.lastIndexOf(']') + 1;

                  let jsonStr = text.slice(start, end);
                  jsonStr = jsonStr.replace(/]+$/, ']');

                  const data = JSON.parse(jsonStr);
                  setCitations(data);

                  if (offset === null) {
                    setOffset(nextOffset());
                  }
                } catch {
                }
              }
            }, [children]);

            if (citations && offset !== null) {
              return <InlineCitations items={citations} offset={offset - 1}/>;
            }

            if (String(children).includes('type="citations"')) {
              return <span/>;
            }

            return <code className={className}>{children}</code>;
          },
        }}
      />
    );
  },
  (prevProps, nextProps) => prevProps.children === nextProps.children,
);

Response.displayName = 'Response';
