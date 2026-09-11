import React from 'react';

export const Card = ({ children, className = '' }) => {
    return (
        <div className={`bg-white border border-brand-border rounded-lg p-5 text-brand-black transition-all duration-200 hover:border-brand-teal ${className}`}>
            {children}
        </div>
    );
};

export default Card;
