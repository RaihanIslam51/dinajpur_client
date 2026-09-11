import React from 'react';

export const Badge = ({ children, variant = 'teal', className = '' }) => {
    let classes = 'bg-brand-teal text-white border-brand-teal';
    if (variant === 'outline') {
        classes = 'bg-white text-brand-teal border border-brand-teal';
    } else if (variant === 'muted') {
        classes = 'bg-gray-100 text-brand-muted border border-brand-border';
    }

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${classes} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
