'use client';

import {forwardRef} from 'react';
import {cn} from '@/lib/utils';
import {useDocumentSidebar} from './document-sidebar-context';

const SIDEBAR_WIDTH = '16rem';

export const DocumentSidebarPanel = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'>
>(({className, children, ...props}, ref) => {
  const {state} = useDocumentSidebar();

  return (
    <div
      ref={ref}
      data-side="right"
      data-state={state}
      className={cn(
        'fixed inset-y-0 right-0 z-20 h-svh w-(--sidebar-width) bg-sidebar text-sidebar-foreground border-l transition-[right,width] duration-200 ease-linear',
        state === 'collapsed' && 'right-[-16rem]',
        className
      )}
      style={
        {
          '--sidebar-width': SIDEBAR_WIDTH,
        } as React.CSSProperties
      }
      {...props}
    >
      <div className="flex h-full w-full flex-col">{children}</div>
    </div>
  );
});
DocumentSidebarPanel.displayName = 'DocumentSidebarPanel';
