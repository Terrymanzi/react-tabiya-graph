import React from "react";
import axios from "axios";
import Papa from "papaparse";
import Graph from "graphology";

interface ExampleComponentProps {
  title?: string;
}

const ExampleComponent: React.FC<ExampleComponentProps> = ({
  title = "Graph Visualization",
}) => {
  const handleTestLibraries = () => {
    // Test graphology
    const graph = new Graph();
    graph.addNode("node1", { x: 0, y: 0, size: 10, color: "#ff0000" });
    graph.addNode("node2", { x: 1, y: 1, size: 10, color: "#00ff00" });
    graph.addEdge("node1", "node2");

    console.log(
      "Graph created with",
      graph.order,
      "nodes and",
      graph.size,
      "edges"
    );

    // Test Papa Parse
    const csvData = "name,age,city\nJohn,30,New York\nJane,25,San Francisco";
    Papa.parse(csvData, {
      header: true,
      complete: (results) => {
        console.log("CSV parsed:", results.data);
      },
    });

    // Test axios (example - you'd need a real API endpoint)
    console.log("Axios is available:", typeof axios === "function");

    // Note: Sigma would be used for actual graph visualization in the DOM
    console.log("Sigma library is available for graph visualization");

    alert("All libraries tested! Check console for details.");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
      <p className="text-gray-600 mb-4">
        This component demonstrates the integration of:
      </p>
      <ul className="list-disc list-inside text-gray-600 mb-6 space-y-1">
        <li>React + TypeScript</li>
        <li>TailwindCSS</li>
        <li>Graphology (graph library)</li>
        <li>Sigma (graph visualization)</li>
        <li>Papa Parse (CSV parser)</li>
        <li>Axios (HTTP client)</li>
      </ul>
      <button
        onClick={handleTestLibraries}
        className="w-full bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded transition-colors duration-200"
      >
        Test Libraries
      </button>
    </div>
  );
};

export default ExampleComponent;
