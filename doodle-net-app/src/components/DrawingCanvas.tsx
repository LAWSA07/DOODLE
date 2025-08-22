'use client';

import React, { forwardRef, useState } from 'react';
import { useDrawingCanvas } from '@/hooks/useDrawingCanvas';

type Props = {
  width?: number;
  height?: number;
  className?: string;
  onDrawingStart?: () => void;
};

const DrawingCanvas = forwardRef<HTMLCanvasElement, Props>(
  ({ width = 800, height = 600, className, onDrawingStart }, ref) => {
    const { canvasRef, startDrawing, draw, stopDrawing } = useDrawingCanvas();

    // Bridge internal ref to forwarded ref
    React.useEffect(() => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(canvasRef.current);
      } else {
        (ref as React.MutableRefObject<HTMLCanvasElement | null>).current = canvasRef.current;
      }
    }, [canvasRef, ref]);

    const handleStartDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
      onDrawingStart?.();
      startDrawing(e);
    };

    return (
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleStartDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={handleStartDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        className={`${className ?? 'border-2 border-gray-300 rounded-lg cursor-crosshair w-full max-w-full'} transition-all duration-300 hover:shadow-lg`}
      />
    );
  }
);

DrawingCanvas.displayName = 'DrawingCanvas';

export default DrawingCanvas;


