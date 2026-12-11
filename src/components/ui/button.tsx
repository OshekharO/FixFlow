import * as React from 'react';
import { cn } from '@/lib/utils';

export function Button({
  className,
  variant = 'default',
  size = 'md',
  disabled = false,
  asChild = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    default: 'bg-slate-900 text-white focus:ring-slate-900',
    primary: 'bg-primary-600 text-white focus:ring-primary-500',
    secondary: 'bg-slate-200 text-slate-900 focus:ring-slate-300',
    outline: 'border border-slate-200 bg-transparent text-slate-700 focus:ring-primary-500',
    ghost: 'bg-transparent text-slate-700 focus:ring-slate-200',
    danger: 'bg-error text-white focus:ring-error',
    success: 'bg-success text-white focus:ring-success',
  };
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2 text-sm',
    lg: 'h-12 px-6 text-base',
  };

  const Comp = asChild ? React.Fragment : 'button';

  return (
    <Comp
      {...(!asChild ? { className: cn(base, variants[variant], sizes[size], className), disabled } : {})}
      {...(asChild ? {} : props)}
    />
  );
}
