
export interface EducationItem {
  level: string;
  institution: string;
  year: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string;
  points: string[];
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
}
