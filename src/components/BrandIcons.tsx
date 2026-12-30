import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Custom thin-line dual-tone SVG icons matching the SenCare reference aesthetic
 * using Donate Meal's Forest Green (#34622b) and Warm Orange (#e66e00) palette.
 */
export function MealBowlIcon({ className, size = 44 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 14c0-2.2 1.8-2.8 1.8-5M24 13c0-2.4 1.8-3 1.8-5.5M31 14c0-2.2 1.8-2.8 1.8-5"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8 22h32c0 8.8-7.2 15-16 15S8 30.8 8 22Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13 22c2-3.2 5.4-5 11-5s9 1.8 11 5"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 40h16M19 37h10"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ElderCareIcon({ className, size = 44 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 27s-9.5-5.6-9.5-12.2a5.5 5.5 0 0 1 9.5-3.8 5.5 5.5 0 0 1 9.5 3.8C33.5 21.4 24 27 24 27Z"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7 33h11l4.5 2.5h9a3 3 0 0 1 0 6H20l-6-3H7v-5.5Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 33v5.5M20 35.5h5"
        stroke="#34622b"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20.5 18.5h7M24 15v7"
        stroke="#e66e00"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChildrenNutritionIcon({ className, size = 44 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="14"
        r="6"
        stroke="#34622b"
        strokeWidth="1.8"
      />
      <path
        d="M12 37c0-6.6 5.4-12 12-12s12 5.4 12 12"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M18 39h12M24 28v5M21.5 30.5h5"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M10 18c2.2 0 4-1.8 4-4M38 18c-2.2 0-4-1.8-4-4"
        stroke="#e66e00"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RationKitIcon({ className, size = 46 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 17h24l2 23H10l2-23Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 17v-3a6 6 0 0 1 12 0v3"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24 24c-2.6 1.8-3.5 4.4-3.5 6.5a3.5 3.5 0 0 0 7 0c0-2.1-.9-4.7-3.5-6.5Z"
        stroke="#e66e00"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 34h16"
        stroke="#34622b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FoodVanIcon({ className, size = 46 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 16h24v18H6V16ZM30 22h8l4 6v6H30V22Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="35" r="3.5" stroke="#e66e00" strokeWidth="1.8" />
      <circle cx="35" cy="35" r="3.5" stroke="#e66e00" strokeWidth="1.8" />
      <path
        d="M14 25h8M18 21v8"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 11h8"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FestivalMealIcon({ className, size = 46 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 32c3-11 11-18 29-18-1 14-8 23-22 23-3 0-5.4-2-7-5Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 33c7-6 15-11 26-18"
        stroke="#e66e00"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="20" cy="23" r="2.2" fill="#e66e00" opacity="0.8" />
      <circle cx="27" cy="28" r="2" fill="#34622b" opacity="0.7" />
      <path
        d="M16 10l1 2.5L19.5 13l-2.5 1-1 2.5-1-2.5L12.5 13l2.5-.5 1-2.5Z"
        stroke="#e66e00"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReliefBoxIcon({ className, size = 46 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 8l14 7.5v17L24 40 10 32.5v-17L24 8Z"
        stroke="#34622b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M10 15.5 24 23l14-7.5M24 23v17"
        stroke="#34622b"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M17 11.7 31 19.2"
        stroke="#e66e00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14.5 26.5h5M17 24v5"
        stroke="#e66e00"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
