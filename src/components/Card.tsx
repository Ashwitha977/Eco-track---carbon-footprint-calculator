import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-surface-container-lowest rounded-xl border border-outline-variant soft-shadow ${className}`}>
      {children}
    </div>
  );
}
