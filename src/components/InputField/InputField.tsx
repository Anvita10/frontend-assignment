import React, { useState } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean; // ✅ added
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean; // ✅ added
}

const sizeClasses = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-base",
  lg: "px-5 py-3 text-lg",
};

const variantClasses = {
  filled:
    "bg-gray-100 border border-gray-200 focus:bg-white dark:bg-gray-800 dark:border-gray-700 dark:focus:bg-gray-900",
  outlined:
    "border border-gray-300 focus:border-blue-500 dark:border-gray-600 dark:focus:border-blue-400",
  ghost:
    "border-b border-gray-300 rounded-none focus:border-blue-500 dark:border-gray-600 dark:focus:border-blue-400",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="w-full flex flex-col space-y-1">
      {label && (
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={`w-full rounded-lg border shadow-sm transition
            ${sizeClasses[size]}
            ${variantClasses[variant]}
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            placeholder-gray-400 dark:placeholder-gray-500
            ${disabled ? "bg-gray-100 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400" : ""}
            ${invalid ? "border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500" : ""}`}
        />

        {/* Loading spinner */}
        {loading && (
          <div className="absolute right-3 animate-spin border-2 border-gray-400 border-t-blue-500 rounded-full w-4 h-4"></div>
        )}

        {/* Clear button */}
        {clearable && value && !loading && (
          <button
            type="button"
            onClick={() =>
              onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)
            }
            className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition text-lg"
          >
            ❌
          </button>
        )}

        {/* Password toggle */}
        {type === "password" && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-10 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {invalid && errorMessage ? (
        <p className="text-xs text-red-500 mt-1">{errorMessage}</p>
      ) : (
        helperText && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{helperText}</p>
      )}
    </div>
  );
};
