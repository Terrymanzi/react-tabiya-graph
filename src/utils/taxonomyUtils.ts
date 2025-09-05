import type { Occupation, Skill, Association } from "../hooks/useTaxonomyData";

// Utility functions for working with taxonomy data
export const taxonomyUtils = {
  /**
   * Get skills associated with a specific occupation
   */
  getSkillsForOccupation: (
    occupationId: string,
    associations: Association[],
    skills: Skill[]
  ): Skill[] => {
    const associatedSkillIds = associations
      .filter((assoc) => assoc.occupation_id === occupationId)
      .map((assoc) => assoc.skill_id);

    return skills.filter((skill) => associatedSkillIds.includes(skill.id));
  },

  /**
   * Get occupations that require a specific skill
   */
  getOccupationsForSkill: (
    skillId: string,
    associations: Association[],
    occupations: Occupation[]
  ): Occupation[] => {
    const associatedOccupationIds = associations
      .filter((assoc) => assoc.skill_id === skillId)
      .map((assoc) => assoc.occupation_id);

    return occupations.filter((occupation) =>
      associatedOccupationIds.includes(occupation.id)
    );
  },

  /**
   * Group occupations by their group
   */
  groupOccupationsByGroup: (
    occupations: Occupation[]
  ): Record<string, Occupation[]> => {
    return occupations.reduce((groups, occupation) => {
      const group = occupation.group || "Ungrouped";
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(occupation);
      return groups;
    }, {} as Record<string, Occupation[]>);
  },

  /**
   * Group skills by their group
   */
  groupSkillsByGroup: (skills: Skill[]): Record<string, Skill[]> => {
    return skills.reduce((groups, skill) => {
      const group = skill.group || "Ungrouped";
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(skill);
      return groups;
    }, {} as Record<string, Skill[]>);
  },

  /**
   * Search occupations by title
   */
  searchOccupations: (
    occupations: Occupation[],
    searchTerm: string
  ): Occupation[] => {
    const term = searchTerm.toLowerCase();
    return occupations.filter(
      (occupation) =>
        occupation.title.toLowerCase().includes(term) ||
        occupation.group.toLowerCase().includes(term)
    );
  },

  /**
   * Search skills by title
   */
  searchSkills: (skills: Skill[], searchTerm: string): Skill[] => {
    const term = searchTerm.toLowerCase();
    return skills.filter(
      (skill) =>
        skill.title.toLowerCase().includes(term) ||
        skill.group.toLowerCase().includes(term)
    );
  },

  /**
   * Get statistics about the taxonomy data
   */
  getStatistics: (
    occupations: Occupation[],
    skills: Skill[],
    associations: Association[]
  ) => {
    const occupationGroups = new Set(
      occupations.map((o) => o.group).filter(Boolean)
    );
    const skillGroups = new Set(skills.map((s) => s.group).filter(Boolean));

    return {
      totalOccupations: occupations.length,
      totalSkills: skills.length,
      totalAssociations: associations.length,
      uniqueOccupationGroups: occupationGroups.size,
      uniqueSkillGroups: skillGroups.size,
      averageSkillsPerOccupation: associations.length / occupations.length || 0,
      occupationGroups: Array.from(occupationGroups),
      skillGroups: Array.from(skillGroups),
    };
  },
};
