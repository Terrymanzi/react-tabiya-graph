import { useState, useEffect } from "react";
import Papa from "papaparse";
import axios from "axios";

// Type definitions for CSV row data
interface OccupationRow {
  ID?: string;
  PREFERREDLABEL?: string;
  OCCUPATIONGROUPCODE?: string;
  CODE?: string;
  // Fallback fields for different CSV formats
  id?: string;
  title?: string;
  preferredLabel?: string;
  name?: string;
  group?: string;
  occupationGroup?: string;
  category?: string;
}

interface SkillRow {
  ID?: string;
  PREFERREDLABEL?: string;
  SKILLTYPE?: string;
  REUSELEVEL?: string;
  // Fallback fields for different CSV formats
  id?: string;
  title?: string;
  preferredLabel?: string;
  name?: string;
  group?: string;
  skillGroup?: string;
  category?: string;
}

interface AssociationRow {
  OCCUPATIONID?: string;
  SKILLID?: string;
  RELATIONTYPE?: string;
  // Fallback fields for different CSV formats
  occupation_id?: string;
  occupationId?: string;
  occupation?: string;
  skill_id?: string;
  skillId?: string;
  skill?: string;
}

// Type definitions for processed data
export interface Occupation {
  id: string;
  title: string;
  group: string;
}

export interface Skill {
  id: string;
  title: string;
  group: string;
}

export interface Association {
  occupation_id: string;
  skill_id: string;
}

export interface TaxonomyData {
  occupations: Occupation[];
  skills: Skill[];
  associations: Association[];
  loading: boolean;
  error: string | null;
}

// Custom hook for loading taxonomy data
export const useTaxonomyData = (): TaxonomyData => {
  const [occupations, setOccupations] = useState<Occupation[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [associations, setAssociations] = useState<Association[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load all CSV files in parallel
        const [occupationsResponse, skillsResponse, associationsResponse] =
          await Promise.all([
            axios.get("/data/occupations.csv"),
            axios.get("/data/skills.csv"),
            axios.get("/data/occupation_to_skill_relations.csv"), // Using the actual file name from the directory
          ]);

        // Parse occupations CSV
        const parsedOccupations = await new Promise<Occupation[]>(
          (resolve, reject) => {
            Papa.parse(occupationsResponse.data, {
              header: true,
              skipEmptyLines: true,
              complete: (results) => {
                if (results.errors.length > 0) {
                  reject(
                    new Error(
                      `Error parsing occupations: ${results.errors[0].message}`
                    )
                  );
                  return;
                }

                const occupations = (results.data as OccupationRow[]).map(
                  (row: OccupationRow) => ({
                    id: row.ID || row.id || "",
                    title:
                      row.PREFERREDLABEL ||
                      row.preferredLabel ||
                      row.title ||
                      row.name ||
                      "",
                    group:
                      row.OCCUPATIONGROUPCODE ||
                      row.CODE ||
                      row.group ||
                      row.occupationGroup ||
                      row.category ||
                      "",
                  })
                );

                resolve(occupations);
              },
              error: (error) => reject(error),
            });
          }
        );

        // Parse skills CSV
        const parsedSkills = await new Promise<Skill[]>((resolve, reject) => {
          Papa.parse(skillsResponse.data, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              if (results.errors.length > 0) {
                reject(
                  new Error(
                    `Error parsing skills: ${results.errors[0].message}`
                  )
                );
                return;
              }

              const skills = (results.data as SkillRow[]).map(
                (row: SkillRow) => ({
                  id: row.ID || row.id || "",
                  title:
                    row.PREFERREDLABEL ||
                    row.preferredLabel ||
                    row.title ||
                    row.name ||
                    "",
                  group:
                    row.SKILLTYPE ||
                    row.REUSELEVEL ||
                    row.group ||
                    row.skillGroup ||
                    row.category ||
                    "",
                })
              );

              resolve(skills);
            },
            error: (error) => reject(error),
          });
        });

        // Parse associations CSV
        const parsedAssociations = await new Promise<Association[]>(
          (resolve, reject) => {
            Papa.parse(associationsResponse.data, {
              header: true,
              skipEmptyLines: true,
              complete: (results) => {
                if (results.errors.length > 0) {
                  reject(
                    new Error(
                      `Error parsing associations: ${results.errors[0].message}`
                    )
                  );
                  return;
                }

                const associations = (results.data as AssociationRow[]).map(
                  (row: AssociationRow) => ({
                    occupation_id:
                      row.OCCUPATIONID ||
                      row.occupation_id ||
                      row.occupationId ||
                      row.occupation ||
                      "",
                    skill_id:
                      row.SKILLID ||
                      row.skill_id ||
                      row.skillId ||
                      row.skill ||
                      "",
                  })
                );

                resolve(associations);
              },
              error: (error) => reject(error),
            });
          }
        );

        // Update state with parsed data
        setOccupations(parsedOccupations);
        setSkills(parsedSkills);
        setAssociations(parsedAssociations);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load taxonomy data";
        setError(errorMessage);
        console.error("Error loading taxonomy data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return {
    occupations,
    skills,
    associations,
    loading,
    error,
  };
};
