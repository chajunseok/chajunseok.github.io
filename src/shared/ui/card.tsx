import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

/** 테두리만 있는 평평한 카드. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('border-border bg-card rounded-lg border', className)} {...props} />;
}
