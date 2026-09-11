/**
 * Enhanced fetch wrapper that makes .json() safer
 * Prevents "Unexpected token '<'" errors when server returns HTML instead of JSON
 */

const originalFetch = globalThis.fetch;

// Create a wrapper that enhances the Response object
export const safeFetch = async (...args) => {
    const response = await originalFetch(...args);
    
    // Store the original json method
    const originalJson = response.json.bind(response);
    
    // Override the json() method with a safer version
    response.json = async function() {
        // Check if response is OK
        if (!this.ok) {
            let errorText;
            try {
                // Clone so we can read it
                const cloned = this.clone();
                errorText = await cloned.text();
            } catch {
                errorText = 'Could not read error response';
            }
            console.error('HTTP error:', this.status, this.statusText, errorText.substring(0, 200));
            throw new Error(`HTTP error! status: ${this.status}`);
        }
        
        // Check content-type
        const contentType = this.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            let text;
            try {
                // Clone so we can read it
                const cloned = this.clone();
                text = await cloned.text();
            } catch {
                text = 'Could not read response';
            }
            console.error('Expected JSON but got:', contentType);
            console.error('Response preview:', text.substring(0, 300));
            throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
        }
        
        // Safe to parse as JSON
        return originalJson();
    };
    
    return response;
};

// Export as default for easier importing
export default safeFetch;
