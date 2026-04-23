import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-sans font-medium text-line-white mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded
            bg-turf-dark text-line-white
            border border-white/10
            focus:border-grass-neon focus:ring-2 focus:ring-grass-neon/20
            focus:outline-none
            transition-all duration-200
            placeholder:text-gray-500
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-ember-orange' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm text-ember-orange font-sans">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
