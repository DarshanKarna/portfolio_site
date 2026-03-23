'use client'

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  className?: string
}

export default function ShimmerButton({
  children = 'Shimmer',
  className,
  ...props
}: ShimmerButtonProps) {
  return (
    <>
      <style>{`
        @keyframes shimmer2 { 
          0% { background-position: 0% 0%; } 
          100% { background-position: -200% 0%; } 
        }
      `}</style>
      <button
        className={cn(
          'inline-flex h-12 animate-[shimmer2_2s_infinite_linear] items-center justify-center rounded-full border border-slate-200 bg-[linear-gradient(110deg,#fff,45%,#f1f1f1,55%,#fff)] bg-[length:200%_100%] px-6 font-medium text-slate-600 transition-colors focus:ring-slate-700 focus:ring-offset-2 focus:ring-offset-slate-400 focus:outline-none focus-visible:ring-2 dark:border-slate-800 dark:bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] dark:text-slate-400 dark:focus:ring-slate-300',
          className
        )}
        {...props}
      >
        {children}
      </button>
    </>
  )
}
