import * as React from 'react';
import { cn } from '@/utils/cn';

type FieldProps = {
  children: React.ReactNode;
  className?: string;
  label: string;
  error?: string;
};

export function Field({ children, className, error, label }: FieldProps) {
  return (
    <label className={cn('field flex flex-col gap-2', className)}>
      <span className="font-mono text-xs tracking-wide text-faint">
        {label}
      </span>
      {children}
      {error && <p className="text-sm text-terra">{error}</p>}
    </label>
  );
}
