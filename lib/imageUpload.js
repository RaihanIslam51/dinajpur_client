/**
 * Utility function for uploading images to imgbb.com
 * @param {File[]} files - Array of files to upload
 * @returns {Promise<string[]>} - Array of uploaded image URLs
 */
export const uploadImagesToImgbb = async (files) => {
    const uploadedUrls = [];

    for (const file of files) {
        try {
            // Convert file to base64
            const base64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
                reader.onerror = error => reject(error);
            });

            // Upload to imgbb
            const formDataUpload = new FormData();
            formDataUpload.append('key', process.env.NEXT_PUBLIC_IMGBB_API_KEY);
            formDataUpload.append('image', base64);

            const response = await fetch('https://api.imgbb.com/1/upload', {
                method: 'POST',
                body: formDataUpload,
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('imgbb API error:', response.status, errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Expected JSON but got:', contentType, text.substring(0, 100));
                throw new Error('imgbb response is not JSON');
            }

            const data = await response.json();

            if (data.success) {
                uploadedUrls.push(data.data.url);
                console.log('✅ Image uploaded to imgbb:', data.data.url);
            } else {
                console.error('❌ imgbb upload failed:', data);
                throw new Error(data.error?.message || 'Image upload failed');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    }

    return uploadedUrls;
};