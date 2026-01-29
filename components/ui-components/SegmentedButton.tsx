// components/SegmentedButton.tsx
"use client";

import { useState } from "react";

type Option = {
  label: string;
  value: string;
};

type SegmentedButtonProps = {
  options: Option[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export default function SegmentedButton({
  options,
  defaultValue,
  onChange,
  className = "",
}: SegmentedButtonProps) {
  const [selected, setSelected] = useState(defaultValue || options[0]?.value);

  const handleClick = (value: string) => {
    setSelected(value);
    onChange?.(value);
  };

  return (
    <div
      className={`
        inline-flex rounded-full 
        border border-gray-300 dark:border-gray-700
        bg-gray-100 dark:bg-gray-800 
        p-1 gap-1
        shadow-sm
        ${className}
      `}
    >
      {options.map((option) => {
        const isActive = selected === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => handleClick(option.value)}
            className={`
              px-5 py-2.5 text-base font-medium rounded-full 
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-offset-2 
              focus:ring-blue-500 dark:focus:ring-blue-400
              cursor-pointer
              ${
                isActive
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-md font-semibold"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200/70 dark:hover:bg-gray-700/70 active:bg-gray-300 dark:active:bg-gray-600"
              }
            `}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}