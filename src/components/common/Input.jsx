import React from 'react';

export const Input = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder = '',
    error = '',
    required = false,
    className = ''
}) => {
    return (
        <div className="flex flex-col gap-1.5 mb-4">
            {label && (
                <label className="text-sm font-semibold text-brand-black">
                    {label} {required && <span className="text-brand-teal">*</span>}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className={`px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal transition-all duration-200 ${className}`}
            />
            {error && <span className="text-xs text-brand-muted">{error}</span>}
        </div>
    );
};

export default Input;
