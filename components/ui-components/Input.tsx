// components/ui/Input.tsx
'use client'

import { forwardRef, type InputHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type InputVariant = 'filled' | 'outline' | 'underline'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  variant?: InputVariant
  label?: string
  error?: string
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  containerClassName?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = 'outline',
      label,
      error,
      fullWidth = true,
      leftIcon,
      rightIcon,
      containerClassName,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseContainer = clsx(
      'flex flex-col gap-1.5',
      fullWidth && 'w-full',
      containerClassName
    )

    const baseInput = clsx(
      'w-full rounded-xl font-medium transition-all duration-200 py-4 px-4',
      disabled && 'opacity-60 cursor-not-allowed',
      leftIcon && 'pl-11',   // کمی بیشتر فضا برای آیکون در RTL
      rightIcon && 'pr-11'
    )

    const variants = {
      filled: clsx(
        // Light
        'bg-gray-100 text-gray-900 border border-gray-300',
        'placeholder:text-gray-500',
        'focus:bg-white focus:border-blue-500 focus:ring-blue-400/30',
        // Dark
        'dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600',
        'dark:placeholder:text-gray-500',
        'dark:focus:bg-gray-700 dark:focus:border-blue-400 dark:focus:ring-blue-500/30',
        // Error (مشترک برای light/dark)
        error && [
          'border-red-500 focus:border-red-500 focus:ring-red-400/30',
          'dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-500/30'
        ]
      ),

      outline: clsx(
        // Light
        'bg-transparent border border-gray-300 text-gray-900',
        'placeholder:text-gray-500',
        'focus:border-blue-500 focus:ring-blue-400/30',
        // Dark
        'dark:border-gray-600 dark:text-gray-100',
        'dark:placeholder:text-gray-500',
        'dark:focus:border-blue-400 dark:focus:ring-blue-500/30',
        // Error
        error && [
          'border-red-500 focus:border-red-500 focus:ring-red-400/30',
          'dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-500/30'
        ]
      ),

      underline: clsx(
        // Light
        'bg-transparent border-b border-gray-400 text-gray-900 rounded-none',
        'placeholder:text-gray-500',
        'focus:border-blue-500 focus:ring-0',
        // Dark
        'dark:border-gray-600 dark:text-gray-100',
        'dark:placeholder:text-gray-500',
        'dark:focus:border-blue-400',
        // Error
        error && [
          'border-red-500 focus:border-red-500',
          'dark:border-red-500 dark:focus:border-red-400'
        ]
      ),
    }

    return (
      <div className={baseContainer}>
        {label && (
          <label
            className={clsx(
              'text-sm font-medium',
              'text-gray-700 dark:text-gray-300'
            )}
          >
            {label}
            {props.required && (
              <span className="text-red-500 dark:text-red-400 ml-1">*</span>
            )}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div
              className={clsx(
                'absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none',
                'text-gray-500 dark:text-gray-400'
              )}
            >
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            className={clsx(baseInput, variants[variant], className)}
            disabled={disabled}
            {...props}
          />

          {rightIcon && (
            <div
              className={clsx(
                'absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none',
                'text-gray-500 dark:text-gray-400'
              )}
            >
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input