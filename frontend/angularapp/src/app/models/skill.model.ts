export interface Skill {
  id: number;
  name: string;
  normalizedName: string;
  category: string | null;
  createdAt?: string;
}

export interface CreateSkillRequest {
  name: string;
  normalizedName: string;
  category: string | null;
}
