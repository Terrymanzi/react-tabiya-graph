import React, { useRef, useEffect, useState, useCallback } from "react";
import Graph from "graphology";
import Sigma from "sigma";
import type {
  SigmaNodeAttributes,
  SigmaEdgeAttributes,
} from "../utils/buildGraph";

// Tooltip component for node information
const NodeTooltip: React.FC<{
  node: string;
  graph: Graph<SigmaNodeAttributes, SigmaEdgeAttributes>;
  x: number;
  y: number;
}> = ({ node, graph, x, y }) => {
  const nodeData = graph.getNodeAttributes(node);

  return (
    <div
      className="absolute z-10 bg-black bg-opacity-80 text-white p-2 rounded-md text-sm pointer-events-none"
      style={{
        left: x + 10,
        top: y - 10,
        transform: "translateY(-100%)",
        whiteSpace: "nowrap",
      }}
    >
      <div className="font-semibold">{nodeData.label}</div>
      <div className="text-gray-300 text-xs">Type: {nodeData.nodeType}</div>
      {nodeData.description && (
        <div className="text-gray-300 text-xs max-w-60">
          {nodeData.description.length > 80
            ? `${nodeData.description.substring(0, 80)}...`
            : nodeData.description}
        </div>
      )}
    </div>
  );
};

// Legend component
const GraphLegend: React.FC = () => (
  <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-lg">
    <div className="text-sm text-gray-700 space-y-2">
      <div className="font-semibold mb-2">Node Types:</div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        <span>Occupations</span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span>Skills</span>
      </div>
    </div>
  </div>
);

interface GraphNavigatorProps {
  graph: Graph<SigmaNodeAttributes, SigmaEdgeAttributes>;
  width?: number;
  height?: number;
  className?: string;
}

const GraphNavigator: React.FC<GraphNavigatorProps> = ({
  graph,
  width = 800,
  height = 600,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sigmaRef = useRef<Sigma<
    SigmaNodeAttributes,
    SigmaEdgeAttributes
  > | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Stable mouse move handler - no dependencies that change
  const handleMouseMove = useCallback((event: MouseEvent) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  }, []);

  // Initialize Sigma - only when graph reference actually changes
  useEffect(() => {
    if (!containerRef.current || !graph) {
      return;
    }

    console.log("Initializing Sigma with graph:", graph.order, "nodes");

    // Clean up previous instance
    if (sigmaRef.current) {
      sigmaRef.current.kill();
      sigmaRef.current = null;
    }

    try {
      // Ensure nodes have proper colors based on type
      graph.forEachNode((nodeId: string) => {
        const nodeType = graph.getNodeAttribute(nodeId, "nodeType");
        if (nodeType === "occupation") {
          graph.setNodeAttribute(nodeId, "color", "#3B82F6"); // Blue
        } else if (nodeType === "skill") {
          graph.setNodeAttribute(nodeId, "color", "#10B981"); // Green
        }
      });

      // Create new Sigma instance
      const sigma = new Sigma(graph, containerRef.current, {
        defaultNodeColor: "#999",
        defaultEdgeColor: "#ddd",
        labelFont: "Arial, sans-serif",
        labelSize: 12,
        labelWeight: "normal",
        renderEdgeLabels: false,
        enableEdgeEvents: false,
      });

      sigmaRef.current = sigma;

      // Set up event listeners
      sigma.on("enterNode", ({ node }) => {
        setHoveredNode(node);
      });

      sigma.on("leaveNode", () => {
        setHoveredNode(null);
      });

      sigma.on("clickNode", ({ node }) => {
        console.log("Clicked node:", graph.getNodeAttributes(node));

        // Focus on clicked node
        const nodePosition = sigma.getNodeDisplayData(node);
        if (nodePosition) {
          sigma.getCamera().animate(
            {
              x: nodePosition.x,
              y: nodePosition.y,
              ratio: 0.5,
            },
            { duration: 500 }
          );
        }
      });

      sigma.on("clickStage", () => {
        setHoveredNode(null);
        // Reset to full view
        sigma.getCamera().animate({ x: 0, y: 0, ratio: 1 }, { duration: 500 });
      });

      console.log("Sigma initialized successfully");
    } catch (error) {
      console.error("Error initializing Sigma:", error);
    }

    // Cleanup function
    return () => {
      console.log("Cleaning up Sigma instance");
      if (sigmaRef.current) {
        sigmaRef.current.kill();
        sigmaRef.current = null;
      }
    };
  }, [graph]); // Only depend on graph - remove handleMouseMove dependency

  // Separate effect for mouse move listener
  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  // Handle container resize
  useEffect(() => {
    if (sigmaRef.current) {
      sigmaRef.current.refresh();
    }
  }, [width, height]);

  if (!graph || graph.order === 0) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 border border-gray-300 rounded-lg ${className}`}
        style={{ width, height }}
      >
        <div className="text-gray-500 text-center">
          <div className="text-xl mb-2">📊</div>
          <div>No graph data available</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Graph container */}
      <div
        ref={containerRef}
        className="border border-gray-300 rounded-lg bg-white overflow-hidden"
        style={{ width, height, position: "relative" }}
      />

      {/* Tooltip */}
      {hoveredNode && (
        <NodeTooltip
          node={hoveredNode}
          graph={graph}
          x={mousePosition.x}
          y={mousePosition.y}
        />
      )}

      {/* Controls overlay */}
      <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-lg">
        <div className="text-sm text-gray-700 space-y-1">
          <div className="font-semibold">Graph Controls:</div>
          <div>
            • <span className="font-mono text-xs">Mouse wheel</span> - Zoom
          </div>
          <div>
            • <span className="font-mono text-xs">Click & drag</span> - Pan
          </div>
          <div>
            • <span className="font-mono text-xs">Hover</span> - Node info
          </div>
          <div>
            • <span className="font-mono text-xs">Click node</span> - Focus
          </div>
          <div>
            • <span className="font-mono text-xs">Click background</span> -
            Reset view
          </div>
        </div>
      </div>

      {/* Legend */}
      <GraphLegend />

      {/* Statistics overlay */}
      <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-lg">
        <div className="text-sm text-gray-700">
          <div className="font-semibold mb-1">Graph Statistics:</div>
          <div>Nodes: {graph.order}</div>
          <div>Edges: {graph.size}</div>
        </div>
      </div>
    </div>
  );
};

export default GraphNavigator;
