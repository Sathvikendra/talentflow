
import { Skill } from './skill.model';
import { Requirement } from './requirement.model';

export type SkillImportance = 'REQUIRED' | 'PREFERRED' | 'OPTIONAL';

export interface RequirementSkill {
  requirement: Requirement;
  skill: Skill;
  importance: SkillImportance | string;
  minimumYears: number | null;
  createdAt?: string;
}

export interface CreateRequirementSkillRequest {
  requirementId: number;
  skillId: number;
  importance: SkillImportance;
  minimumYears: number | null;
}
