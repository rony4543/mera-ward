import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | 'default'
    | 'primary-soft'
    | 'warning'
    | 'danger'
    | 'sandstone'
    | 'outline'
    | 'terracotta';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const base =
    'inline-flex items-center rounded-pill px-[10px] py-[5px] text-[12px] font-sans font-semibold transition-colors';

  const variants = {
    default: 'bg-primary text-surface',
    'primary-soft': 'bg-primary-soft text-primary',
    warning: 'bg-[#FFF2DE] text-[#9A650B]',
    danger: 'bg-[#FCEBE8] text-danger',
    sandstone: 'bg-sandstone text-[#5F4A24]',
    outline: 'border border-solid border-border text-black bg-surface',
    terracotta: 'bg-[#F8EAE4] text-terracotta',
  };

  return <div className={cn(base, variants[variant], className)} {...props} />;
}

export { Badge };

