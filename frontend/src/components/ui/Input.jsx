import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import clsx from "clsx";

const Input = forwardRef(
  ({ label, type = "text", error, icon: Icon, className, onFocus, onBlur, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState(false);
    const isPassword = type === "password";

    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-medium text-ink-700">
            {label}
          </label>
        )}

        <div
          className={clsx(
            "flex items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-colors duration-200",
            focused ? "border-ink-400" : "border-ink-200 hover:border-ink-300",
            error && "border-danger/60",
            className
          )}
        >
          {Icon && (
            <Icon
              size={18}
              className={clsx(
                "shrink-0 transition-colors",
                focused ? "text-ink-600" : "text-ink-400"
              )}
            />
          )}

          <input
            ref={ref}
            type={isPassword ? (showPassword ? "text" : "password") : type}
            className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-400"
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="shrink-0 text-ink-400 transition hover:text-ink-700"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
