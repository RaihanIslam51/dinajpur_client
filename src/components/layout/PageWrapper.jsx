import React from 'react';
import Sidebar from './Sidebar';

export const PageWrapper = ({ children, showSidebar = false }) => {
    if (showSidebar) {
        return (
            <div className="flex-1 flex max-w-7xl w-full mx-auto">
                <Sidebar />
                <main className="flex-1 p-6 md:p-8 w-full overflow-x-hidden">
                    {children}
                </main>
            </div>
        );
    }

    return (
        <div className="w-full">
            {children}
        </div>
    );
};

export default PageWrapper;
