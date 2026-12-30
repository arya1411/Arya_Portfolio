import type { PropsWithChildren } from 'react'

export function Panel({
  children,
  className = '',
}: PropsWithChildren<{ className?: string }>) {
  return <div className={`panel ${className}`}>{children}</div>
}
