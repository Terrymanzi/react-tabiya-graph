import TaxonomyDataDemo from "./components/TaxonomyDataDemo";
import GraphBuilderDemo from "./components/GraphBuilderDemo";
import SigmaGraphDemo from "./components/SigmaGraphDemo";
import GraphNavigatorDemo from "./components/GraphNavigatorDemo";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-6">
      <header className="bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800">
          Taxonomy Graph Visualization
        </h1>
        <p className="text-gray-600 mt-2">
          Interactive visualization of occupation and skill taxonomy data using
          React, Graphology, and Sigma.js
        </p>
      </header>

      {/* Main Interactive Graph Navigator */}
      <GraphNavigatorDemo />

      {/* Additional Demo Components */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 bg-white p-4 rounded-lg shadow">
          Additional Demos & Data Views
        </h2>
        <div className="max-w-full mx-auto px-4 mb-8">
          <TaxonomyDataDemo />
        </div>
        <div className="max-w-full mx-auto px-4 mb-8">
          <GraphBuilderDemo />
        </div>
        <div className="max-w-full mx-auto px-4">
          <SigmaGraphDemo maxNodes={50} />
        </div>
      </div>
    </div>
  );
}

export default App;
