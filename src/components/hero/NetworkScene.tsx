import React, { useEffect, useRef, useState } from 'react';
import { Database } from 'lucide-react';

interface TopologyNode {
  id: string;
  label: string;
  type: 'gateway' | 'service' | 'broker' | 'cache' | 'database';
  xRatio: number; // 0 to 1 relative
  yRatio: number; // 0 to 1 relative
  protocol: string;
  storage?: string;
  description: string;
}

const NODES: TopologyNode[] = [
  {
    id: 'gateway',
    label: 'API GATEWAY',
    type: 'gateway',
    xRatio: 0.15,
    yRatio: 0.35,
    protocol: 'Ocelot / HTTP/2',
    description: 'Reverse proxy, SSL termination & rate limiting'
  },
  {
    id: 'identity',
    label: 'IDENTITY SERVER',
    type: 'gateway',
    xRatio: 0.18,
    yRatio: 0.75,
    protocol: 'OAuth2 / OpenID Connect',
    description: 'Duende STS token issuer & claims validation'
  },
  {
    id: 'catalog',
    label: 'CATALOG SVC',
    type: 'service',
    xRatio: 0.45,
    yRatio: 0.2,
    protocol: 'REST / BSON',
    storage: 'MongoDB',
    description: 'Product catalog & schema-less taxonomy'
  },
  {
    id: 'basket',
    label: 'BASKET SVC',
    type: 'service',
    xRatio: 0.45,
    yRatio: 0.45,
    protocol: 'REST / gRPC',
    storage: 'Redis Cache',
    description: 'Transient cart persistence & atomic updates'
  },
  {
    id: 'discount',
    label: 'DISCOUNT SVC',
    type: 'service',
    xRatio: 0.72,
    yRatio: 0.35,
    protocol: 'gRPC Protobuf',
    storage: 'PostgreSQL + Dapper',
    description: 'Sub-millisecond campaign & coupon engine'
  },
  {
    id: 'rabbitmq',
    label: 'RABBITMQ BROKER',
    type: 'broker',
    xRatio: 0.52,
    yRatio: 0.75,
    protocol: 'AMQP / MassTransit',
    description: 'Asynchronous event choreography & topic fanout'
  },
  {
    id: 'ordering',
    label: 'ORDERING SVC',
    type: 'service',
    xRatio: 0.82,
    yRatio: 0.75,
    protocol: 'CQRS / MediatR',
    storage: 'SQL Server + EF Core',
    description: 'Transactional fulfillment with ACID invariants'
  }
];

interface Edge {
  from: string;
  to: string;
  label: string;
  bidirectional?: boolean;
}

const EDGES: Edge[] = [
  { from: 'gateway', to: 'catalog', label: 'HTTP GET' },
  { from: 'gateway', to: 'basket', label: 'HTTP REST' },
  { from: 'gateway', to: 'identity', label: 'JWT Token Valid.' },
  { from: 'basket', to: 'discount', label: 'gRPC Call' },
  { from: 'basket', to: 'rabbitmq', label: 'BasketCheckout Event' },
  { from: 'rabbitmq', to: 'ordering', label: 'OrderPaymentConsumer' },
  { from: 'catalog', to: 'rabbitmq', label: 'ProductPriceChanged' }
];

interface Packet {
  edgeIndex: number;
  progress: number;
  speed: number;
  color: string;
}

export const NetworkScene: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeNode, setActiveNode] = useState<TopologyNode | null>(NODES[3]); // Basket service default
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    // Initial packets traveling between services
    const packets: Packet[] = [
      { edgeIndex: 0, progress: 0.1, speed: 0.006, color: '#173FE5' },
      { edgeIndex: 1, progress: 0.4, speed: 0.007, color: '#FF633D' },
      { edgeIndex: 3, progress: 0.2, speed: 0.009, color: '#173FE5' },
      { edgeIndex: 4, progress: 0.6, speed: 0.008, color: '#FF633D' },
      { edgeIndex: 5, progress: 0.8, speed: 0.007, color: '#191B24' },
      { edgeIndex: 6, progress: 0.3, speed: 0.005, color: '#173FE5' }
    ];

    let mousePos = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      // Check node hover
      let found: TopologyNode | null = null;
      for (const node of NODES) {
        const nx = node.xRatio * width;
        const ny = node.yRatio * height;
        const dist = Math.hypot(mousePos.x - nx, mousePos.y - ny);
        if (dist < 32) {
          found = node;
          break;
        }
      }
      if (found) {
        setActiveNode(found);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(25, 27, 36, 0.06)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw edges
      EDGES.forEach((edge) => {
        const fromNode = NODES.find((n) => n.id === edge.from);
        const toNode = NODES.find((n) => n.id === edge.to);
        if (!fromNode || !toNode) return;

        const x1 = fromNode.xRatio * width;
        const y1 = fromNode.yRatio * height;
        const x2 = toNode.xRatio * width;
        const y2 = toNode.yRatio * height;

        const isHighlighted =
          activeNode && (activeNode.id === fromNode.id || activeNode.id === toNode.id);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = isHighlighted ? 'rgba(23, 63, 229, 0.7)' : 'rgba(25, 27, 36, 0.2)';
        ctx.lineWidth = isHighlighted ? 2.5 : 1.2;
        ctx.setLineDash(isHighlighted ? [] : [4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Edge middle technical protocol label
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        if (width > 600) {
          ctx.font = '9px "IBM Plex Mono", monospace';
          ctx.fillStyle = isHighlighted ? '#173FE5' : '#8E929E';
          ctx.fillText(edge.label, mx + 4, my - 4);
        }
      });

      // Update and draw packets (signal flow)
      if (!isReducedMotion) {
        packets.forEach((pkt) => {
          pkt.progress += pkt.speed;
          if (pkt.progress >= 1) pkt.progress = 0;

          const edge = EDGES[pkt.edgeIndex];
          if (!edge) return;
          const fromNode = NODES.find((n) => n.id === edge.from);
          const toNode = NODES.find((n) => n.id === edge.to);
          if (!fromNode || !toNode) return;

          const x1 = fromNode.xRatio * width;
          const y1 = fromNode.yRatio * height;
          const x2 = toNode.xRatio * width;
          const y2 = toNode.yRatio * height;

          const px = x1 + (x2 - x1) * pkt.progress;
          const py = y1 + (y2 - y1) * pkt.progress;

          // Packet core
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.fill();

          // Packet glow ring
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.strokeStyle = pkt.color;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }

      // Draw nodes
      NODES.forEach((node) => {
        const nx = node.xRatio * width;
        const ny = node.yRatio * height;
        const isSelected = activeNode?.id === node.id;
        const distToMouse = Math.hypot(mousePos.x - nx, mousePos.y - ny);
        const isHovered = distToMouse < 32;

        const baseRadius = node.type === 'gateway' || node.type === 'broker' ? 24 : 20;
        const radius = isHovered || isSelected ? baseRadius + 3 : baseRadius;

        // Shadow / offset box for editorial feeling
        ctx.fillStyle = isSelected ? '#173FE5' : '#191B24';
        ctx.fillRect(nx - radius + 3, ny - radius + 3, radius * 2, radius * 2);

        // Main node face
        ctx.fillStyle = isSelected
          ? '#F3F0E8'
          : node.type === 'broker'
          ? '#EBE7DC'
          : '#FFFFFF';
        ctx.strokeStyle = isSelected ? '#173FE5' : '#191B24';
        ctx.lineWidth = 2;
        ctx.fillRect(nx - radius, ny - radius, radius * 2, radius * 2);
        ctx.strokeRect(nx - radius, ny - radius, radius * 2, radius * 2);

        // Inner status dot
        ctx.beginPath();
        ctx.arc(nx, ny - 6, 3, 0, Math.PI * 2);
        ctx.fillStyle =
          node.type === 'broker'
            ? '#FF633D'
            : node.type === 'gateway'
            ? '#173FE5'
            : '#D5F36B';
        ctx.fill();
        ctx.strokeStyle = '#191B24';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node ID label
        ctx.font = 'bold 9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = isSelected ? '#173FE5' : '#191B24';
        ctx.fillText(node.label.split(' ')[0], nx, ny + 8);

        // Small indicator underneath
        if (node.storage && width > 500) {
          ctx.font = '8px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#565968';
          ctx.fillText(`[${node.storage.split(' ')[0]}]`, nx, ny + radius + 12);
        }
      });

      if (!isReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [activeNode, isReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full border-2 border-[#191B24] bg-[#F3F0E8] shadow-[6px_6px_0px_#191B24] overflow-hidden"
      style={{ minHeight: '380px' }}
      aria-label="Interactive Distributed System Architecture Topology"
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between border-b-2 border-[#191B24] bg-[#EBE7DC] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#D5F36B] border border-[#191B24] rounded-full inline-block" />
          <span className="font-['IBM_Plex_Mono'] font-bold text-xs uppercase tracking-wider text-[#191B24]">
            LIVE TOPOLOGY TELEMETRY // ASP.NET CORE &amp; ASPIRE
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-['IBM_Plex_Mono'] text-[#565968]">
          <span className="hidden sm:inline">NODES: 07 // CONNECTIONS: 07</span>
          <span className="bg-[#173FE5] text-white px-2 py-0.5 border border-[#191B24] text-[10px] font-bold">
            HEALTHY: 100%
          </span>
        </div>
      </div>

      {/* Canvas Scene */}
      <div className="relative w-full h-[320px] sm:h-[380px]">
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-crosshair"
          title="Interactive Distributed Systems Topology. Hover or click to inspect nodes."
        />

        {/* Live Active Node Telemetry Card (Pinned bottom overlay) */}
        {activeNode && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-white border-2 border-[#191B24] p-3 shadow-[4px_4px_0px_#191B24] z-10 animate-in fade-in duration-150">
            <div className="flex items-start justify-between gap-3 border-b border-[#191B24]/15 pb-2 mb-2">
              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#173FE5] uppercase tracking-wider block font-semibold">
                  INSPECTED COMPONENT
                </span>
                <h4 className="font-['Space_Grotesk'] font-bold text-base text-[#191B24] leading-tight">
                  {activeNode.label}
                </h4>
              </div>
              <span className="font-['IBM_Plex_Mono'] text-[10px] bg-[#D5F36B] text-[#191B24] px-1.5 py-0.5 border border-[#191B24] font-bold">
                {activeNode.protocol}
              </span>
            </div>
            <p className="font-['IBM_Plex_Mono'] text-xs text-[#565968] leading-relaxed mb-2">
              {activeNode.description}
            </p>
            {activeNode.storage && (
              <div className="flex items-center gap-1.5 text-[11px] font-['IBM_Plex_Mono'] text-[#191B24] bg-[#F3F0E8] px-2 py-1 border border-[#191B24]/20">
                <Database className="w-3.5 h-3.5 text-[#173FE5]" />
                <span className="font-semibold">Persistence:</span> {activeNode.storage}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Telemetry Footer Strip */}
      <div className="flex flex-wrap items-center justify-between border-t border-[#191B24]/20 bg-[#EBE7DC]/60 px-4 py-2 text-[11px] font-['IBM_Plex_Mono'] text-[#565968]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#173FE5]" /> REST / HTTP
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#FF633D]" /> gRPC / RPC
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#191B24]" /> AMQP Event Bus
          </span>
        </div>
        <span className="hidden sm:inline">POINTER PROXIMITY ACTIVE // DRIVEN BY C# .NET ARCHITECTURE</span>
      </div>
    </div>
  );
};
