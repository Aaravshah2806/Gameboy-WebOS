import { useRef, useCallback } from 'react';

export function useScreenshot() {
  const capture = useCallback((elementId) => {
    const element = document.getElementById(elementId);
    if (!element) {
      console.warn('Element not found for screenshot');
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const rect = element.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const data = `
      data:image/svg+xml,
      <svg xmlns="http://www.w3.org/2000/svg" width="${rect.width}" height="${rect.height}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml">
            ${element.outerHTML}
          </div>
        </foreignObject>
      </svg>
    `;

    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = '#9BBC0F';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      
      const link = document.createElement('a');
      link.download = `gameboy-screenshot-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.onerror = () => {
      console.warn('SVG capture failed, using element bounds');
    };
    img.src = data;
  }, []);

  return { capture };
}
