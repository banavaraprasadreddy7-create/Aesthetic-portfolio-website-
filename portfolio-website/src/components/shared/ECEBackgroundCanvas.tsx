import { useEffect, useRef } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  pulse: number;
  pulseSpeed: number;
}

interface TracePath {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  x3: number;
  y3: number;
  progress: number;
  speed: number;
  color: string;
}

export function ECEBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initElements();
    };

    window.addEventListener('resize', handleResize);

    let nodes: ParticleNode[] = [];
    let traces: TracePath[] = [];
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    function initElements() {
      nodes = [];
      traces = [];

      // Generate 3D Vias / Microcontroller Junction Nodes
      const nodeCount = Math.floor((width * height) / 18000);
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: 2 + Math.random() * 2.5,
          pulse: Math.random(),
          pulseSpeed: 0.005 + Math.random() * 0.01,
        });
      }

      // Generate 45-degree Angled PCB Traces
      const traceCount = Math.floor(width / 70);
      for (let i = 0; i < traceCount; i++) {
        const x1 = Math.random() * width;
        const y1 = Math.random() * height;
        const length = 120 + Math.random() * 200;
        const angle = (Math.floor(Math.random() * 8) * Math.PI) / 4; // 45-degree steps

        const x2 = x1 + Math.cos(angle) * (length * 0.5);
        const y2 = y1 + Math.sin(angle) * (length * 0.5);
        
        const angle2 = angle + (Math.random() > 0.5 ? Math.PI / 4 : -Math.PI / 4);
        const x3 = x2 + Math.cos(angle2) * (length * 0.5);
        const y3 = y2 + Math.sin(angle2) * (length * 0.5);

        traces.push({
          x1, y1, x2, y2, x3, y3,
          progress: Math.random(),
          speed: 0.003 + Math.random() * 0.005,
          color: Math.random() > 0.4 ? 'rgba(0, 240, 255, ' : 'rgba(249, 115, 22, '
        });
      }
    }

    initElements();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Technical blueprint grid background
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.6)';
      ctx.lineWidth = 1;
      const gridSize = 45;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw PCB Traces & Moving Energy Signals
      traces.forEach((t) => {
        // Trace line
        ctx.beginPath();
        ctx.strokeStyle = `${t.color}0.18)`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(t.x1, t.y1);
        ctx.lineTo(t.x2, t.y2);
        ctx.lineTo(t.x3, t.y3);
        ctx.stroke();

        // Moving Signal Pulse
        t.progress = (t.progress + t.speed) % 1;
        let px = t.x1;
        let py = t.y1;

        if (t.progress < 0.5) {
          const ratio = t.progress * 2;
          px = t.x1 + (t.x2 - t.x1) * ratio;
          py = t.y1 + (t.y2 - t.y1) * ratio;
        } else {
          const ratio = (t.progress - 0.5) * 2;
          px = t.x2 + (t.x3 - t.x2) * ratio;
          py = t.y2 + (t.y3 - t.y2) * ratio;
        }

        // Glowing pulse head
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `${t.color}0.95)`;
        ctx.shadowColor = `${t.color}1)`;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw Vias / Nodes with Interactive Distance Glow
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const mDist = Math.hypot(n.x - mouseX, n.y - mouseY);
        const isHovered = mDist < 120;

        ctx.beginPath();
        ctx.arc(n.x, n.y, isHovered ? n.size * 2 : n.size, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#00f0ff' : 'rgba(249, 115, 22, 0.6)';
        ctx.shadowColor = isHovered ? '#00f0ff' : '#f97316';
        ctx.shadowBlur = isHovered ? 12 : 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-15] pointer-events-none w-full h-full bg-dark-950">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Dark Readability Vignette Overlay */}
      <div className="absolute inset-0 bg-dark-950/75 pointer-events-none" />
    </div>
  );
}
