import Graph from "graphology";
import type { Occupation, Skill, Association } from "../hooks/useTaxonomyData";

// Standard Sigma.js compatible node attributes
export interface SigmaNodeAttributes {
  label: string;
  size: number;
  color: string;
  x: number;
  y: number;
  // Custom attributes for our app logic
  nodeType: "occupation" | "skill";
  group?: string;
  description?: string; // Add description for tooltips
}

// Edge attributes interface for type safety
export interface SigmaEdgeAttributes {
  label?: string;
  weight?: number;
  color?: string;
}

// Original node attributes interface for non-Sigma use cases
export interface NodeAttributes {
  type: "occupation" | "skill";
  label: string;
  size: number;
  color: string;
  group?: string;
  x?: number;
  y?: number;
}

// Original edge attributes interface
export interface EdgeAttributes {
  label?: string;
  weight?: number;
}

/**
 * Builds a Sigma.js compatible Graphology graph instance from taxonomy data
 * @param occupations Array of occupation objects
 * @param skills Array of skill objects
 * @param associations Array of association objects linking occupations to skills
 * @returns A Graphology graph instance compatible with Sigma.js
 */
export function buildSigmaGraph(
  occupations: Occupation[],
  skills: Skill[],
  associations: Association[]
): Graph<SigmaNodeAttributes, SigmaEdgeAttributes> {
  // Create a new directed graph
  const graph = new Graph<SigmaNodeAttributes, SigmaEdgeAttributes>({
    type: "directed",
  });

  // Count associations for each node to determine size
  const occupationAssociationCounts = new Map<string, number>();
  const skillAssociationCounts = new Map<string, number>();

  // Count associations for sizing
  associations.forEach((association) => {
    // Count for occupations
    const occCount =
      occupationAssociationCounts.get(association.occupation_id) || 0;
    occupationAssociationCounts.set(association.occupation_id, occCount + 1);

    // Count for skills
    const skillCount = skillAssociationCounts.get(association.skill_id) || 0;
    skillAssociationCounts.set(association.skill_id, skillCount + 1);
  });

  // Add occupation nodes
  occupations.forEach((occupation, index) => {
    const associationCount =
      occupationAssociationCounts.get(occupation.id) || 0;

    // Calculate size based on number of associations (minimum size of 8, maximum of 25)
    const size = Math.max(8, Math.min(25, 8 + associationCount * 0.5));

    // Position nodes in a rough circle for better initial layout
    const angle = (index / occupations.length) * 2 * Math.PI;
    const radius = 150;

    graph.addNode(occupation.id, {
      nodeType: "occupation",
      label: occupation.title,
      size: size,
      color: "#3B82F6", // Blue color for occupations
      group: occupation.group,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    });
  });

  // Add skill nodes
  skills.forEach((skill, index) => {
    const associationCount = skillAssociationCounts.get(skill.id) || 0;

    // Calculate size based on number of associations (minimum size of 8, maximum of 25)
    const size = Math.max(8, Math.min(25, 8 + associationCount * 0.5));

    // Position skills in a different area/pattern
    const angle = (index / skills.length) * 2 * Math.PI;
    const radius = 300; // Larger radius for skills

    graph.addNode(skill.id, {
      nodeType: "skill",
      label: skill.title,
      size: size,
      color: "#10B981", // Green color for skills
      group: skill.group,
      x: Math.cos(angle) * radius + 50, // Offset to separate from occupations
      y: Math.sin(angle) * radius + 50,
    });
  });

  // Add edges between occupations and skills
  associations.forEach((association, index) => {
    // Check if both nodes exist before adding edge
    if (
      graph.hasNode(association.occupation_id) &&
      graph.hasNode(association.skill_id)
    ) {
      // Create a unique edge key
      const edgeKey = `${association.occupation_id}-${association.skill_id}-${index}`;

      try {
        graph.addEdgeWithKey(
          edgeKey,
          association.occupation_id,
          association.skill_id,
          {
            label: "requires",
            weight: 1,
            color: "#999",
          }
        );
      } catch (error) {
        // Edge might already exist if there are duplicate associations
        console.warn(`Could not add edge ${edgeKey}:`, error);
      }
    } else {
      console.warn(
        `Skipping association: occupation ${association.occupation_id} or skill ${association.skill_id} not found in graph`
      );
    }
  });

  console.log(
    `Sigma graph built with ${graph.order} nodes and ${graph.size} edges`
  );
  console.log(
    `Occupations: ${occupations.length}, Skills: ${skills.length}, Associations: ${associations.length}`
  );

  return graph;
}

/**
 * Builds a Graphology graph instance from taxonomy data
 * @param occupations Array of occupation objects
 * @param skills Array of skill objects
 * @param associations Array of association objects linking occupations to skills
 * @returns A Graphology graph instance with nodes and edges
 */
export function buildGraph(
  occupations: Occupation[],
  skills: Skill[],
  associations: Association[]
): Graph<NodeAttributes, EdgeAttributes> {
  // Create a new directed graph
  const graph = new Graph<NodeAttributes, EdgeAttributes>({ type: "directed" });

  // Count associations for each node to determine size
  const occupationAssociationCounts = new Map<string, number>();
  const skillAssociationCounts = new Map<string, number>();

  // Count associations for sizing
  associations.forEach((association) => {
    // Count for occupations
    const occCount =
      occupationAssociationCounts.get(association.occupation_id) || 0;
    occupationAssociationCounts.set(association.occupation_id, occCount + 1);

    // Count for skills
    const skillCount = skillAssociationCounts.get(association.skill_id) || 0;
    skillAssociationCounts.set(association.skill_id, skillCount + 1);
  });

  // Add occupation nodes
  occupations.forEach((occupation, index) => {
    const associationCount =
      occupationAssociationCounts.get(occupation.id) || 0;

    // Calculate size based on number of associations (minimum size of 5, maximum of 30)
    const size = Math.max(5, Math.min(30, 5 + associationCount * 2));

    // Position nodes in a rough circle for better initial layout
    const angle = (index / occupations.length) * 2 * Math.PI;
    const radius = 200;

    graph.addNode(occupation.id, {
      type: "occupation",
      label: occupation.title,
      size: size,
      color: "#3B82F6", // Blue color for occupations
      group: occupation.group,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    });
  });

  // Add skill nodes
  skills.forEach((skill, index) => {
    const associationCount = skillAssociationCounts.get(skill.id) || 0;

    // Calculate size based on number of associations (minimum size of 5, maximum of 30)
    const size = Math.max(5, Math.min(30, 5 + associationCount * 2));

    // Position skills in a different area/pattern
    const angle = (index / skills.length) * 2 * Math.PI;
    const radius = 400; // Larger radius for skills

    graph.addNode(skill.id, {
      type: "skill",
      label: skill.title,
      size: size,
      color: "#10B981", // Green color for skills
      group: skill.group,
      x: Math.cos(angle) * radius + 100, // Offset to separate from occupations
      y: Math.sin(angle) * radius + 100,
    });
  });

  // Add edges between occupations and skills
  associations.forEach((association, index) => {
    // Check if both nodes exist before adding edge
    if (
      graph.hasNode(association.occupation_id) &&
      graph.hasNode(association.skill_id)
    ) {
      // Create a unique edge key
      const edgeKey = `${association.occupation_id}-${association.skill_id}-${index}`;

      try {
        graph.addEdgeWithKey(
          edgeKey,
          association.occupation_id,
          association.skill_id,
          {
            label: "requires",
            weight: 1,
          }
        );
      } catch (error) {
        // Edge might already exist if there are duplicate associations
        console.warn(`Could not add edge ${edgeKey}:`, error);
      }
    } else {
      console.warn(
        `Skipping association: occupation ${association.occupation_id} or skill ${association.skill_id} not found in graph`
      );
    }
  });

  console.log(`Graph built with ${graph.order} nodes and ${graph.size} edges`);
  console.log(
    `Occupations: ${occupations.length}, Skills: ${skills.length}, Associations: ${associations.length}`
  );

  return graph;
}

/**
 * Helper function to get graph statistics
 * @param graph The Graphology graph instance
 * @returns Object containing graph statistics
 */
export function getGraphStatistics(
  graph: Graph<NodeAttributes, EdgeAttributes>
) {
  const nodes = graph.nodes();

  const occupationNodes = nodes.filter(
    (nodeId) => graph.getNodeAttribute(nodeId, "type") === "occupation"
  );

  const skillNodes = nodes.filter(
    (nodeId) => graph.getNodeAttribute(nodeId, "type") === "skill"
  );

  return {
    totalNodes: graph.order,
    totalEdges: graph.size,
    occupationNodes: occupationNodes.length,
    skillNodes: skillNodes.length,
    averageDegree: graph.size / graph.order || 0,
    nodeTypes: {
      occupations: occupationNodes.length,
      skills: skillNodes.length,
    },
  };
}

/**
 * Helper function to get Sigma graph statistics
 * @param graph The Sigma-compatible Graphology graph instance
 * @returns Object containing graph statistics
 */
export function getSigmaGraphStatistics(
  graph: Graph<SigmaNodeAttributes, SigmaEdgeAttributes>
) {
  const nodes = graph.nodes();

  const occupationNodes = nodes.filter(
    (nodeId) => graph.getNodeAttribute(nodeId, "nodeType") === "occupation"
  );

  const skillNodes = nodes.filter(
    (nodeId) => graph.getNodeAttribute(nodeId, "nodeType") === "skill"
  );

  return {
    totalNodes: graph.order,
    totalEdges: graph.size,
    occupationNodes: occupationNodes.length,
    skillNodes: skillNodes.length,
    averageDegree: graph.size / graph.order || 0,
    nodeTypes: {
      occupations: occupationNodes.length,
      skills: skillNodes.length,
    },
  };
}

/**
 * Helper function to filter graph by occupation group
 * @param graph The original graph
 * @param occupationGroup The group to filter by
 * @returns A new graph containing only nodes related to the specified group
 */
export function filterGraphByOccupationGroup(
  graph: Graph<NodeAttributes, EdgeAttributes>,
  occupationGroup: string
): Graph<NodeAttributes, EdgeAttributes> {
  const filteredGraph = new Graph<NodeAttributes, EdgeAttributes>({
    type: "directed",
  });

  // Find occupation nodes in the specified group
  const occupationNodes = graph.nodes().filter((nodeId) => {
    const nodeType = graph.getNodeAttribute(nodeId, "type");
    const nodeGroup = graph.getNodeAttribute(nodeId, "group");
    return nodeType === "occupation" && nodeGroup === occupationGroup;
  });

  // Get all skills connected to these occupations
  const connectedSkills = new Set<string>();
  occupationNodes.forEach((occupationId) => {
    graph.outNeighbors(occupationId).forEach((skillId) => {
      connectedSkills.add(skillId);
    });
  });

  // Add occupation nodes
  occupationNodes.forEach((nodeId) => {
    filteredGraph.addNode(nodeId, graph.getNodeAttributes(nodeId));
  });

  // Add connected skill nodes
  connectedSkills.forEach((nodeId) => {
    filteredGraph.addNode(nodeId, graph.getNodeAttributes(nodeId));
  });

  // Add edges between the filtered nodes
  graph.edges().forEach((edgeId) => {
    const [source, target] = graph.extremities(edgeId);
    if (filteredGraph.hasNode(source) && filteredGraph.hasNode(target)) {
      filteredGraph.addEdgeWithKey(
        edgeId,
        source,
        target,
        graph.getEdgeAttributes(edgeId)
      );
    }
  });

  return filteredGraph;
}
