import { chemistryCurriculum } from "./chemistry-curriculum.js";
import { biologyCurriculum } from "./biology-curriculum.js";
import { physicsCurriculum } from "./physics-curriculum.js";

const curricula = { chem: chemistryCurriculum, bio: biologyCurriculum, phys: physicsCurriculum };

export function getCurriculumMetrics(subject) {
  const entries = subject ? [curricula[subject]] : Object.values(curricula);
  const modules = entries.flatMap(curriculum => curriculum.modules);
  return { modules: modules.length, lessons: modules.reduce((sum, module) => sum + module.lessons.length, 0) };
}
