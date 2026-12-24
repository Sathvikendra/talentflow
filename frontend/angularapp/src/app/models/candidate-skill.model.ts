import { Candidate } from './candidate.model';
import { Skill } from './skill.model';

export interface CandidateSkill {
  candidate: Candidate;
  skill: Skill;
  proficiency: string | null;
  yearsExperience: number | null;
  source: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCandidateSkillRequest {
  candidateId: number;
  skillId: number;
  proficiency: string | null;
  yearsExperience: number | null;
  source: string;
}
