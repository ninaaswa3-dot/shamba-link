/**
 * Compresses and resizes an uploaded image using HTML5 Canvas to WebP format.
 * Max width is constrained to 800px, quality set to 70%.
 */
export async function compressAndResizeImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    // If the browser doesn't support FileReader or Canvas, return original file
    if (typeof window === 'undefined' || !window.FileReader || !window.HTMLCanvasElement) {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800; // Constrain resolution to 800px width
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return reject(new Error('Canvas context generation failed'));
        }
         
        ctx.drawImage(img, 0, 0, width, height);
         
        // Export to high-efficiency WebP format at 0.7 (70%) compression quality
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Image compression output was null'));
            }
          },
          'image/webp',
          0.7
        );
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
}
