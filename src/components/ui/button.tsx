import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'soft';
  size?: 'sm' | 'default' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center whitespace-nowrap font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 select-none';

    const variants = {
      primary: 'bg-primary text-surface hover:bg-primary/90 font-bold shadow-sm',
      secondary: 'bg-sandstone text-black hover:bg-sandstone/80 font-semibold',
      outline:
        'border border-solid border-border bg-surface text-black hover:bg-[#F4F6F4]',
      ghost: 'text-black hover:bg-[#EDF1EC]',
      danger:
        'border border-solid border-danger bg-surface text-danger hover:bg-danger/10 font-bold',
      soft: 'bg-primary-soft text-primary hover:bg-primary-soft/80 font-semibold',
    };

    const sizes = {
      sm: 'h-[36px] px-3 text-xs rounded-sm',
      default: 'h-[44px] px-4 text-sm rounded-sm',
      lg: 'h-[52px] px-6 text-base rounded-[11px]',
      icon: 'size-[40px] rounded-sm',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };

