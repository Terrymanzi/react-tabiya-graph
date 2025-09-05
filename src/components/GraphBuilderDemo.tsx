import React, { useMemo } from "react";
import { useTaxonomyData } from "../hooks/useTaxonomyData";
import {
  buildGraph,
  getGraphStatistics,
  filterGraphByOccupationGroup,
} from "../utils/buildGraph";

const GraphBuilderDemo: React.FC = () => {
  const { occupations, skills, associations, loading, error } =
    useTaxonomyData();

  // Build the graph when data is available
  const graph = useMemo(() => {
    if (
      occupations.length > 0 &&
      skills.length > 0 &&
      associations.length > 0
    ) {
      return buildGraph(occupations, skills, associations);
    }
    return null;
  }, [occupations, skills, associations]);

  // Get graph statistics
  const graphStats = useMemo(() => {
    if (graph) {
      return getGraphStatistics(graph);
    }
    return null;
  }, [graph]);

  // Get unique occupation groups for filtering demo
  const occupationGroups = useMemo(() => {
    const groups = new Set(occupations.map((occ) => occ.group).filter(Boolean));
    return Array.from(groups).slice(0, 5); // Show first 5 groups
  }, [occupations]);

  // Create a filtered graph for the first occupation group (as an example)
  const filteredGraph = useMemo(() => {
    if (graph && occupationGroups.length > 0) {
      return filterGraphByOccupationGroup(graph, occupationGroups[0]);
    }
    return null;
  }, [graph, occupationGroups]);

  const filteredGraphStats = useMemo(() => {
    if (filteredGraph) {
      return getGraphStatistics(filteredGraph);
    }
    return null;
  }, [filteredGraph]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-2 text-gray-600">
            Building graph from taxonomy data...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Error building graph
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!graph || !graphStats) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
        <p className="text-gray-600">No graph data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Graph Builder Demo
      </h2>

      {/* Main Graph Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            Total Nodes
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            {graphStats.totalNodes}
          </p>
          <p className="text-sm text-blue-600">Nodes in graph</p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="text-lg font-semibold text-green-800 mb-2">
            Total Edges
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {graphStats.totalEdges}
          </p>
          <p className="text-sm text-green-600">Relationships</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">
            Occupations
          </h3>
          <p className="text-3xl font-bold text-purple-600">
            {graphStats.occupationNodes}
          </p>
          <p className="text-sm text-purple-600">Blue nodes</p>
        </div>

        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <h3 className="text-lg font-semibold text-orange-800 mb-2">Skills</h3>
          <p className="text-3xl font-bold text-orange-600">
            {graphStats.skillNodes}
          </p>
          <p className="text-sm text-orange-600">Green nodes</p>
        </div>
      </div>

      {/* Graph Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Graph Properties
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <strong>Type:</strong> Directed graph
            </li>
            <li>
              <strong>Average Degree:</strong>{" "}
              {graphStats.averageDegree.toFixed(2)}
            </li>
            <li>
              <strong>Node Colors:</strong> Blue (occupations), Green (skills)
            </li>
            <li>
              <strong>Node Sizes:</strong> Based on number of associations
              (5-30)
            </li>
            <li>
              <strong>Edge Direction:</strong> Occupation → Skill
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Node Distribution
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Occupation Nodes:</span>
              <span className="text-sm font-medium">
                {graphStats.nodeTypes.occupations}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Skill Nodes:</span>
              <span className="text-sm font-medium">
                {graphStats.nodeTypes.skills}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">
                Total Relationships:
              </span>
              <span className="text-sm font-medium">
                {graphStats.totalEdges}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Graph Example */}
      {filteredGraph && filteredGraphStats && occupationGroups.length > 0 && (
        <div className="border-t pt-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Filtered Graph Example: "{occupationGroups[0]}" Group
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-600">Filtered Nodes</p>
              <p className="text-2xl font-bold text-indigo-700">
                {filteredGraphStats.totalNodes}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-600">Filtered Edges</p>
              <p className="text-2xl font-bold text-indigo-700">
                {filteredGraphStats.totalEdges}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-600">Occupations</p>
              <p className="text-2xl font-bold text-indigo-700">
                {filteredGraphStats.occupationNodes}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-600">Related Skills</p>
              <p className="text-2xl font-bold text-indigo-700">
                {filteredGraphStats.skillNodes}
              </p>
            </div>
          </div>

          <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
            <p className="text-sm text-indigo-700">
              This filtered graph shows only occupations from the "
              {occupationGroups[0]}" group and their associated skills. This
              demonstrates how you can create focused views of the taxonomy data
              for specific domains or analysis.
            </p>
          </div>
        </div>
      )}

      {/* Available Occupation Groups */}
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Available Occupation Groups (Sample)
        </h3>
        <div className="flex flex-wrap gap-2">
          {occupationGroups.map((group, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm border"
            >
              {group}
            </span>
          ))}
          {occupationGroups.length === 5 && (
            <span className="px-3 py-1 bg-gray-200 text-gray-500 rounded-full text-sm">
              ... and more
            </span>
          )}
        </div>
      </div>

      {/* Usage Information */}
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Graph Usage
        </h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">
            The generated Graphology graph can be used with visualization
            libraries like Sigma.js:
          </p>
          <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
            <li>Blue nodes represent occupations</li>
            <li>Green nodes represent skills</li>
            <li>
              Node size indicates the number of associations (connections)
            </li>
            <li>Edges show which skills are required for each occupation</li>
            <li>
              The graph can be filtered by occupation groups for focused
              analysis
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GraphBuilderDemo;
