'use client';

import { useEffect } from 'react';

/**
 * Component that patches global fetch to handle JSON parsing errors gracefully
 */
export default function FetchPatcher() {
    useEffect(() => {
        // Only patch if not already patched
        if (typeof window !== 'undefined' && !window.__fetchPatched) {
            const originalFetch = window.fetch;
            
            // Store original fetch for direct access
            window.originalFetch = originalFetch;

            window.fetch = async function(...args) {
                try {
                    const response = await originalFetch(...args);

                    // Store the original json method
                    const originalJson = response.json.bind(response);

                    // Override the json() method with a safer version
                    response.json = async function() {
                        // Check if response is OK
                        if (!this.ok) {
                            let errorText;
                            try {
                                const cloned = this.clone();
                                errorText = await cloned.text();
                            } catch {
                                errorText = 'Could not read error response';
                            }
                            console.error('HTTP error:', this.status, this.statusText);
                            console.error('Error response preview:', errorText.substring(0, 300));
                            throw new Error(`HTTP error! status: ${this.status}`);
                        }

                        // Check content-type
                        const contentType = this.headers.get('content-type');
                        if (!contentType || !contentType.includes('application/json')) {
                            let text;
                            try {
                                const cloned = this.clone();
                                text = await cloned.text();
                            } catch {
                                text = 'Could not read response';
                            }
                            console.error('Expected JSON but got content-type:', contentType);
                            console.error('Response preview:', text.substring(0, 300));
                            throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                        }

                        // Safe to parse as JSON
                        return originalJson();
                    };

                    return response;
                } catch (error) {
                    // If the fetch itself fails, rethrow the error
                    console.error('Fetch error in FetchPatcher:', error);
                    throw error;
                }
            };

            window.__fetchPatched = true;
            console.log('✅ Global fetch patched for safe JSON parsing');
        }
    }, []);

    return null; // This component doesn't render anything
}
