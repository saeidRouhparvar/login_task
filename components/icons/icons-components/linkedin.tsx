import React from "react";

interface LinkedinProps {
  w?: number;
  h?: number;
  color?: string;
}

export const Linkedin: React.FC<LinkedinProps> = ({ w = 28, h = 28, color = "#497D00" }) => {
  return (
    <svg width={w} height={h} viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
      <rect width="72" height="72" fill={color} />
      <path d="M17.5 55.5H26.5V27H17.5V55.5ZM22 21.5C19.5 21.5 17.5 19.5 17.5 17C17.5 14.5 19.5 12.5 22 12.5C24.5 12.5 26.5 14.5 26.5 17C26.5 19.5 24.5 21.5 22 21.5ZM54.5 55.5H63.5V39C63.5 33 61 30 56 30C50 30 47 34 47 41V55.5H38V27H47V32C48.5 29 53 26 59 26C66 26 70 30 70 38V55.5H54.5Z" fill="white" />
    </svg>
  );
};
