import { useEffect, useRef, useState } from "react";

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  year: number;
  active: boolean;
}

export default function CobwebVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [activeNode, setActiveNode] = useState<string | null>(null);

  useEffect(() => {
    // Initialize nodes in a spiral/web pattern
    const newNodes: Node[] = [
      // Year 1
      { id: "y1-prog", label: "Programming", x: 0.5, y: 0.3, year: 1, active: false },
      { id: "y1-math", label: "Math", x: 0.3, y: 0.25, year: 1, active: false },
      { id: "y1-web", label: "Web Basics", x: 0.7, y: 0.25, year: 1, active: false },
      { id: "y1-tools", label: "Tools & Git", x: 0.5, y: 0.15, year: 1, active: false },

      // Year 2
      { id: "y2-dsa", label: "Data Structures", x: 0.4, y: 0.5, year: 2, active: false },
      { id: "y2-algo", label: "Algorithms", x: 0.6, y: 0.5, year: 2, active: false },
      { id: "y2-db", label: "Databases", x: 0.3, y: 0.45, year: 2, active: false },
      { id: "y2-oop", label: "OOP Design", x: 0.7, y: 0.45, year: 2, active: false },
      { id: "y2-os", label: "OS & Networks", x: 0.5, y: 0.6, year: 2, active: false },

      // Year 3
      { id: "y3-systems", label: "Systems", x: 0.25, y: 0.7, year: 3, active: false },
      { id: "y3-ai", label: "AI/ML", x: 0.5, y: 0.75, year: 3, active: false },
      { id: "y3-security", label: "Security", x: 0.75, y: 0.7, year: 3, active: false },
      { id: "y3-team", label: "Teamwork", x: 0.35, y: 0.65, year: 3, active: false },

      // Year 4
      { id: "y4-spec", label: "Specialization", x: 0.2, y: 0.85, year: 4, active: false },
      { id: "y4-distrib", label: "Distributed", x: 0.5, y: 0.9, year: 4, active: false },
      { id: "y4-capstone", label: "Capstone", x: 0.8, y: 0.85, year: 4, active: false },

      // Master
      { id: "m-research", label: "Research", x: 0.3, y: 1.0, year: 5, active: false },
      { id: "m-theory", label: "Theory", x: 0.5, y: 1.0, year: 5, active: false },
      { id: "m-leadership", label: "Leadership", x: 0.7, y: 1.0, year: 5, active: false },
    ];

    setNodes(newNodes);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw web lines (connections)
    ctx.strokeStyle = "rgba(190, 24, 93, 0.15)";
    ctx.lineWidth = 1.5;

    nodes.forEach((node, i) => {
      nodes.slice(i + 1).forEach((otherNode) => {
        const distance = Math.sqrt(
          (node.x - otherNode.x) ** 2 + (node.y - otherNode.y) ** 2
        );
        const maxDistance = 0.35;

        if (distance < maxDistance) {
          const opacity = 1 - distance / maxDistance;
          ctx.strokeStyle = `rgba(190, 24, 93, ${opacity * 0.25})`;

          if (
            (activeNode === node.id || activeNode === otherNode.id) &&
            (Math.abs(node.year - otherNode.year) <= 1 || distance < 0.15)
          ) {
            ctx.strokeStyle = `rgba(190, 24, 93, ${opacity * 0.6})`;
            ctx.lineWidth = 2.5;
          } else {
            ctx.lineWidth = 1.5;
          }

          ctx.beginPath();
          ctx.moveTo(node.x * width, node.y * height);
          ctx.lineTo(otherNode.x * width, otherNode.y * height);
          ctx.stroke();
        }
      });
    });

    // Draw nodes
    nodes.forEach((node) => {
      const x = node.x * width;
      const y = node.y * height;
      const radius = activeNode === node.id ? 10 : 7;

      // Node circle
      ctx.fillStyle =
        activeNode === node.id
          ? "#be185d"
          : `rgba(190, 24, 93, ${0.5 + node.year * 0.08})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Node border
      ctx.strokeStyle = "#16110f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Year indicator ring
      const yearColors = ["#f59e0b", "#ec4899", "#78716c", "#000000", "#831843"];
      ctx.strokeStyle = yearColors[node.year - 1] || "#000000";
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }, [nodes, activeNode]);

  const handleCanvasMouseMove = (
    e: React.MouseEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hovered = nodes.find((node) => {
      const nodeX = node.x * rect.width;
      const nodeY = node.y * rect.height;
      const distance = Math.sqrt((nodeX - x) ** 2 + (nodeY - y) ** 2);
      return distance < 15;
    });

    if (hovered) {
      setActiveNode(hovered.id);
      canvas.style.cursor = "pointer";
    } else {
      setActiveNode(null);
      canvas.style.cursor = "default";
    }
  };

  const handleCanvasLeave = () => {
    setActiveNode(null);
  };

  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-black/70">
        Interactive learning web — hover to explore connections between topics
      </p>
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        className="w-full border border-black/10 rounded bg-gradient-to-b from-white/40 to-pink-50/40"
        onMouseMove={handleCanvasMouseMove}
        onMouseLeave={handleCanvasLeave}
      />
      <div className="mt-4 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="text-xs font-semibold text-black/70">1st Year</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-pink-500" />
          <span className="text-xs font-semibold text-black/70">2nd Year</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-stone-700" />
          <span className="text-xs font-semibold text-black/70">3rd Year</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-black" />
          <span className="text-xs font-semibold text-black/70">4th Year</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-pink-950" />
          <span className="text-xs font-semibold text-black/70">Master's</span>
        </div>
      </div>
    </div>
  );
}
