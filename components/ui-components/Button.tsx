// components/ui/Button.tsx
'use client'

import { forwardRef, type ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'
import FadeLoader from './FadeLoader'

type ButtonVariant = 'filled' | 'outline' | 'text'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  children: ReactNode
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'filled',
      size = 'md',
      isLoading = false,
      disabled,
      fullWidth = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = clsx(
      'inline-flex items-center justify-center rounded-3xl text-xl font-bold transition-all duration-200',
      'disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      fullWidth && 'w-full'
    )

    const variants = {
      filled: clsx(
        // Light
        'bg-gray-800 text-gray-100 border border-gray-700',
        'hover:bg-gray-700 hover:border-gray-600',
        'active:bg-gray-900 active:border-gray-500',
        'shadow-sm',
        // Dark
        'dark:bg-gray-200 dark:text-gray-900 dark:border-gray-300',
        'dark:hover:bg-gray-300 dark:hover:border-gray-400',
        'dark:active:bg-gray-400 dark:active:border-gray-500',
        'dark:shadow-md'
      ),

      outline: clsx(
        // Light
        'border border-gray-400 text-gray-800 bg-transparent',
        'hover:bg-gray-100 hover:text-gray-900 hover:border-gray-500',
        'active:bg-gray-200 active:border-gray-600',
        // Dark
        'dark:border-gray-600 dark:text-gray-200',
        'dark:hover:bg-gray-800 dark:hover:text-gray-100 dark:hover:border-gray-500',
        'dark:active:bg-gray-700 dark:active:border-gray-400'
      ),

      text: clsx(
        // Light
        'bg-transparent text-gray-600',
        'hover:bg-gray-100 hover:text-gray-900',
        'active:bg-gray-200',
        'underline decoration-dotted underline-offset-4',
        // Dark
        'dark:text-gray-400',
        'dark:hover:bg-gray-800 dark:hover:text-gray-100',
        'dark:active:bg-gray-700'
      ),
    }

    const sizes = {
      sm: 'gap-1.5 px-4 py-2 text-[12px]',
      md: 'gap-2 px-6 py-3 text-base',
      lg: 'gap-2.5 px-8 py-4 text-lg',
    }

    return (
      <button
        ref={ref}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className={clsx(
                'animate-spin h-5 w-5 mr-3',
                variant === 'filled'
                  ? 'text-gray-300 dark:text-gray-700'
                  : 'text-gray-500 dark:text-gray-400'
              )}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-30"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-80"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z"
              />
            </svg>
            <FadeLoader />
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button