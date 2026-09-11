import React from 'react';
import { Button } from './Button';

export const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-lg p-6 shadow-xl animate-slideUp">
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
                    <h3 className="text-lg font-bold text-brand-black">{title}</h3>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black transition-colors font-bold text-xl px-2"
                    >
                        ✕
                    </button>
                </div>
                <div className="mb-6">{children}</div>
                <div className="flex justify-end gap-3 pt-2">
                    <Button variant="secondary" onClick={onClose}>Close</Button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
