# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# React Tabiya Graph

A modern React application built with Vite, TypeScript, and TailwindCSS for graph visualization and data processing.

## 🚀 Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **PostCSS & Autoprefixer** - CSS processing

## 📦 Key Dependencies

- **Graphology** - Graph data structure library
- **Sigma** - Graph visualization library
- **Papa Parse** - CSV parsing library
- **Axios** - HTTP client for API requests

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd react-tabiya-graph
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   └── ExampleComponent.tsx
├── assets/             # Static assets
├── App.tsx            # Main App component
├── main.tsx          # Application entry point
└── index.css         # Global styles with Tailwind directives
```

## 🎨 Styling

This project uses TailwindCSS for styling. The configuration is set up with:

- PostCSS for processing
- Autoprefixer for browser compatibility
- Custom Tailwind configuration in `tailwind.config.js`

## 📊 Graph Visualization

The project includes libraries for graph visualization:

- **Graphology**: For creating and managing graph data structures
- **Sigma**: For rendering interactive graph visualizations
- **Papa Parse**: For processing CSV data that can be converted to graph format

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - TailwindCSS configuration
- `postcss.config.js` - PostCSS configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint configuration

## 🚦 Development

The development server supports:

- Hot Module Replacement (HMR)
- TypeScript compilation
- ESLint integration
- TailwindCSS processing

## 📈 Building for Production

```bash
npm run build
```

This will create an optimized build in the `dist` directory.

## 🧪 Testing the Setup

Click the "Test Libraries" button in the example component to verify all dependencies are working correctly. Check the browser console for output from:

- Graphology graph creation
- Papa Parse CSV processing
- Axios availability confirmation

## 📝 License

This project is private and not licensed for public use.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
