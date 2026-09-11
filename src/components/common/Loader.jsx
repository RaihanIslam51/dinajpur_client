import React from 'react';

export const Loader = ({ message = 'Loading Smart City data...' }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 gap-3 text-center">
            <div className="w-10 h-10 border-4 border-brand-border border-t-brand-teal rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-brand-muted">{message}</p>
        </div>
    );
};

export default Loader;
