import type { ReactNode } from 'react';
import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from '@floating-ui/react';
import { useState } from 'react';

import Icon from '../ui/icon.tsx';

export default function TableActions({
  children,
  classes = 'h-14 p-4',
  dataTestId,
  floatingWrapperClasses = 'flex w-48 flex-col rounded-md border border-secondary-200 bg-white py-2 text-sm font-medium shadow-sm z-1',
  showActionsIconName,
  showActionsIconPath,
}: Readonly<{
  children: React.ReactNode
  classes?: string
  dataTestId?: string
  floatingWrapperClasses?: string
  showActionsIconName?: string
  showActionsIconPath?: string
}>) {
  const [actionsVisible, setActionsVisible] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open: actionsVisible,
    onOpenChange: setActionsVisible,
    middleware: [
      flip(),
      shift(),
    ],
    placement: 'bottom-start',
    whileElementsMounted: autoUpdate,
  });
  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss, role]);
  return (
    <div className={classes}>
      <div ref={refs.setReference} {...getReferenceProps()} className="cursor-pointer" data-testid={`table-actions-${dataTestId}`}>
        <div>
          <Icon name={showActionsIconName || 'heroicons:ellipsis-vertical-16-solid'} path={showActionsIconPath} className="h-5 w-5" />
        </div>
      </div>
      {actionsVisible && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div className={floatingWrapperClasses} ref={refs.setFloating} style={floatingStyles} {...getFloatingProps()}>
              {children}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </div>
  );
}

type TableActionVariant = 'error' | 'success' | 'warning' | 'default';
export function TableActionEntry({
  content,
  errorClasses = 'cursor-pointer px-4 py-2 text-error-900 hover:bg-error-100',
  defaultClasses = 'cursor-pointer px-4 py-2 text-secondary-900 hover:bg-primary-100',
  variant = 'default',
  dataTestId,
  onClick,
}: Readonly<{
  content: string | ReactNode
  errorClasses?: string
  defaultClasses?: string
  variant?: TableActionVariant
  dataTestId?: string
  onClick: () => void
}>) {
  switch (variant) {
    case 'error':
      return (
        <span onClick={onClick} data-testid={`table-action-entry-${dataTestId}`} className={errorClasses}>
          {content}
        </span>
      );
    default:
      return (
        <span onClick={onClick} data-testid={`table-action-entry-${dataTestId}`} className={defaultClasses}>
          {content}
        </span>
      );
  }
}
