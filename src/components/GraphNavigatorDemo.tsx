import React, { useMemo } from "react";
import { useTaxonomyData } from "../hooks/useTaxonomyData";
import { buildSigmaGraph } from "../utils/buildGraph";
import GraphNavigator from "./GraphNavigator";

const GraphNavigatorDemo: React.FC = () => {
  const { occupations, skills, associations, loading, error } =
    useTaxonomyData();

  // Build a smaller graph for the demo (performance)
  const demoGraph = useMemo(() => {
    if (
      occupations.length > 0 &&
      skills.length > 0 &&
      associations.length > 0
    ) {
      // Take a subset for better performance in demo
      const limitedOccupations = occupations.slice(0, 30);
      const limitedSkills = skills.slice(0, 50);

      // Filter associations to only include the limited nodes
      const occupationIds = new Set(limitedOccupations.map((o) => o.id));
      const skillIds = new Set(limitedSkills.map((s) => s.id));
      const limitedAssociations = associations
        .filter(
          (a) => occupationIds.has(a.occupation_id) && skillIds.has(a.skill_id)
        )
        .slice(0, 150);

      return buildSigmaGraph(
        limitedOccupations,
        limitedSkills,
        limitedAssociations
      );
    }
    return null;
  }, [occupations, skills, associations]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-6xl mx-auto">
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-2 text-gray-600">Loading graph data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-6xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <h3 className="text-sm font-medium text-red-800">
            Error loading data
          </h3>
          <p className="mt-2 text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!demoGraph) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-6xl mx-auto">
        <p className="text-gray-600 text-center">
          No graph data available for visualization
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-6xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Interactive Graph Navigator
        </h2>
        <p className="text-gray-600">
          A full-featured graph visualization component with zoom, pan, drag,
          and hover tooltips. This demo shows a subset of {demoGraph.order}{" "}
          nodes and {demoGraph.size} edges from the taxonomy data.
        </p>
      </div>

      {/* Graph Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-600">Total Nodes</div>
          <div className="text-2xl font-bold text-blue-700">
            {demoGraph.order}
          </div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
          <div className="text-sm text-green-600">Total Edges</div>
          <div className="text-2xl font-bold text-green-700">
            {demoGraph.size}
          </div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
          <div className="text-sm text-purple-600">Occupations</div>
          <div className="text-2xl font-bold text-purple-700">
            {
              demoGraph
                .nodes()
                .filter(
                  (nodeId) =>
                    demoGraph.getNodeAttribute(nodeId, "nodeType") ===
                    "occupation"
                ).length
            }
          </div>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
          <div className="text-sm text-orange-600">Skills</div>
          <div className="text-2xl font-bold text-orange-700">
            {
              demoGraph
                .nodes()
                .filter(
                  (nodeId) =>
                    demoGraph.getNodeAttribute(nodeId, "nodeType") === "skill"
                ).length
            }
          </div>
        </div>
      </div>

      {/* Features List */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          GraphNavigator Features:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Interactive zoom and pan controls</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Node drag and repositioning</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Hover tooltips with node information</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Click to focus on specific nodes</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Color-coded node types (blue/green)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Built-in legend and controls overlay</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Real-time graph statistics display</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Responsive design with custom sizing</span>
            </div>
          </div>
        </div>
      </div>

      {/* The Graph Navigator Component */}
      <div className="flex justify-center">
        <GraphNavigator
          graph={demoGraph}
          width={900}
          height={600}
          className="border-2 border-gray-200 rounded-lg"
        />
      </div>

      {/* Usage Instructions */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">
          How to Use:
        </h3>
        <div className="text-sm text-blue-700 space-y-1">
          <p>
            <strong>Zoom:</strong> Use mouse wheel to zoom in/out
          </p>
          <p>
            <strong>Pan:</strong> Click and drag on empty space to move around
          </p>
          <p>
            <strong>Node Info:</strong> Hover over any node to see details in a
            tooltip
          </p>
          <p>
            <strong>Focus:</strong> Click on a node to center the view on it
          </p>
          <p>
            <strong>Reset:</strong> Click on empty background to return to full
            view
          </p>
        </div>
      </div>
    </div>
  );
};

export default GraphNavigatorDemo;
