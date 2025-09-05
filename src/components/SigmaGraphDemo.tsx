import React, { useRef, useEffect, useState } from "react";
import { Sigma } from "sigma";
import {
  buildSigmaGraph,
  type SigmaNodeAttributes,
  type SigmaEdgeAttributes,
} from "../utils/buildGraph";
import { useTaxonomyData } from "../hooks/useTaxonomyData";

// Simple interface for the component
interface SigmaGraphProps {
  maxNodes?: number;
}

const SigmaGraphDemo: React.FC<SigmaGraphProps> = ({ maxNodes = 100 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sigmaRef = useRef<Sigma<
    SigmaNodeAttributes,
    SigmaEdgeAttributes
  > | null>(null);
  const [isGraphVisible, setIsGraphVisible] = useState(false);
  const { occupations, skills, associations, loading, error } =
    useTaxonomyData();

  useEffect(() => {
    if (!containerRef.current || loading || error) return;
    if (
      occupations.length === 0 ||
      skills.length === 0 ||
      associations.length === 0
    )
      return;
    if (!isGraphVisible) return;

    // Create a smaller subset of data for better performance
    const limitedOccupations = occupations.slice(0, Math.min(maxNodes / 2, 50));
    const limitedSkills = skills.slice(0, Math.min(maxNodes / 2, 50));

    // Filter associations to only include the limited nodes
    const occupationIds = new Set(limitedOccupations.map((o) => o.id));
    const skillIds = new Set(limitedSkills.map((s) => s.id));
    const limitedAssociations = associations
      .filter(
        (a) => occupationIds.has(a.occupation_id) && skillIds.has(a.skill_id)
      )
      .slice(0, 200); // Limit associations too

    // Build the graph
    const graph = buildSigmaGraph(
      limitedOccupations,
      limitedSkills,
      limitedAssociations
    );

    // Clear any existing sigma instance
    if (sigmaRef.current) {
      sigmaRef.current.kill();
    }

    try {
      // Create new sigma instance
      const sigma = new Sigma(graph, containerRef.current, {
        defaultNodeColor: "#999",
        defaultEdgeColor: "#ccc",
        labelFont: "Arial",
        labelSize: 12,
        labelWeight: "normal",
        enableEdgeEvents: true,
        renderEdgeLabels: false,
      });

      sigmaRef.current = sigma as Sigma<
        SigmaNodeAttributes,
        SigmaEdgeAttributes
      >;

      // Add some basic interactions
      sigma.on("enterNode", ({ node }) => {
        const nodeType = graph.getNodeAttribute(node, "nodeType");
        console.log(
          `Hovering over ${nodeType}: ${graph.getNodeAttribute(node, "label")}`
        );
      });

      sigma.on("clickNode", ({ node }) => {
        const nodeLabel = graph.getNodeAttribute(node, "label");
        const nodeType = graph.getNodeAttribute(node, "nodeType");
        alert(`Clicked ${nodeType}: ${nodeLabel}`);
      });
    } catch (err) {
      console.error("Error creating Sigma instance:", err);
    }

    return () => {
      if (sigmaRef.current) {
        sigmaRef.current.kill();
        sigmaRef.current = null;
      }
    };
  }, [
    occupations,
    skills,
    associations,
    loading,
    error,
    maxNodes,
    isGraphVisible,
  ]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-2 text-gray-600">
            Loading data for visualization...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <h3 className="text-sm font-medium text-red-800">
            Error loading graph data
          </h3>
          <p className="mt-2 text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          Interactive Graph Visualization
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          This demo shows how to use the built graph with Sigma.js for
          interactive visualization. Blue nodes are occupations, green nodes are
          skills.
        </p>

        {!isGraphVisible ? (
          <div className="text-center">
            <button
              onClick={() => setIsGraphVisible(true)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors duration-200"
            >
              Load Interactive Graph (Limited to {maxNodes} nodes)
            </button>
            <p className="text-gray-500 text-xs mt-2">
              Note: This will load a subset of the data for better performance
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
              <p className="text-blue-800 text-sm">
                <strong>Interactions:</strong> Hover over nodes to see details,
                click nodes for more info. Drag to pan, scroll to zoom.
              </p>
            </div>

            <div
              ref={containerRef}
              className="w-full h-96 border border-gray-300 rounded-lg bg-gray-50"
              style={{ position: "relative" }}
            >
              {/* Sigma will render here */}
            </div>

            <div className="mt-4 flex justify-between items-center">
              <button
                onClick={() => setIsGraphVisible(false)}
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-1 px-4 rounded text-sm transition-colors duration-200"
              >
                Hide Graph
              </button>
              <p className="text-gray-500 text-xs">
                Showing subset of data (max {maxNodes} nodes) for performance
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SigmaGraphDemo;
