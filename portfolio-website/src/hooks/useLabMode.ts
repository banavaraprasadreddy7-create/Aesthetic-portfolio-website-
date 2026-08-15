import { useState } from 'react';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useLabMode() {
  const [webGLSupported] = useState<boolean>(() => isWebGLAvailable());

  const [is3DMode, setIs3DMode] = useState<boolean>(() => {
    const supported = isWebGLAvailable();
    if (!supported) {
      return false;
    }
    const saved = localStorage.getItem('ece_portfolio_lab_mode');
    if (saved !== null) {
      return saved === '3d';
    }
    return true;
  });

  const toggleLabMode = () => {
    if (!webGLSupported) return;
    setIs3DMode((prev) => {
      const nextMode = !prev;
      localStorage.setItem('ece_portfolio_lab_mode', nextMode ? '3d' : '2d');
      return nextMode;
    });
  };

  return {
    is3DMode,
    toggleLabMode,
    webGLSupported
  };
}
