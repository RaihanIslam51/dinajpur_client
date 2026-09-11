import React from 'react';

export const Button = ({
    children,
    onClick,
    variant = 'primary', // 'primary' | 'secondary' | 'outline'
    type = 'button',
    disabled = false,
    className = ''
}) => {
    let variantClasses = '';

    if (disabled) {
        variantClasses = 'bg-brand-border text-brand-muted border-brand-border cursor-not-allowed';
    } else if (variant === 'primary') {
        variantClasses = 'bg-brand-teal text-white border-brand-teal hover:bg-[#0c6b6a] focus:ring-2 focus:ring-brand-teal focus:ring-offset-1';
    } else if (variant === 'secondary') {
        variantClasses = 'bg-white text-brand-black border-brand-border hover:bg-gray-50 focus:ring-2 focus:ring-brand-teal';
    } else if (variant === 'outline') {
        variantClasses = 'bg-white text-brand-teal border-brand-teal hover:bg-gray-50 focus:ring-2 focus:ring-brand-teal';
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`px-5 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 border inline-flex items-center justify-center gap-2 ${variantClasses} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
