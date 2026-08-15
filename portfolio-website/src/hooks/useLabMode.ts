import { useState, useEffect } from 'react';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

export function useLabMode() {
  const [is3DMode, setIs3DMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('ece_portfolio_lab_mode');
    if (saved !== null) {
      return saved === '3d';
    }
    return isWebGLAvailable();
  });

  const [webGLSupported, setWebGLSupported] = useState<boolean>(true);

  useEffect(() => {
    const supported = isWebGLAvailable();
    setWebGLSupported(supported);
    if (!supported && is3DMode) {
      setIs3DMode(false);
    }
  }, []);

  const toggleLabMode = () => {
    const nextMode = !is3DMode;
    setIs3DMode(nextMode);
    localStorage.setItem('ece_portfolio_lab_mode', nextMode ? '3d' : '2d');
  };

  return {
    is3DMode,
    toggleLabMode,
    webGLSupported
  };
}
