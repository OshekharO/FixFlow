import * as React from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  className,
  status,
  variant = 'default',
  ...props
}: {
  status?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'slate';
} & React.HTMLAttributes<HTMLSpanElement>) {
  const effective = status ?? variant;
  const variants: Record<string, string> = {
    default: 'bg-slate-100 text-slate-700 border border-slate-200',
    primary: 'bg-primary-100 text-primary-700 border border-primary-200',
    success: 'bg-green-100 text-green-700 border border-green-200',
    warning: 'bg-amber-100 text-amber-700 border border-amber-200',
    error: 'bg-red-100 text-red-700 border border-red-200',
    slate: 'bg-slate-200 text-slate-800 border border-slate-300',
  };
  const style = variants[effective] ?? variants.default;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        variants[effective],
        className,
      )}
      {...props}
    />
  );
}
