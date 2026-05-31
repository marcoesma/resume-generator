// TypeScript interfaces for Resume JSON structure (GPT format)

export interface Location {
  city: string;
  state: string;
  country: string;
}

export interface MetaValidation {
  timeline_ok: boolean;
  overlaps: string[];
  total_years_experience: number;
  jd_alignment_score: number;
  remote_in_my_current_location_availability: boolean;
  is_fully_remote: boolean;
  mandatory_languages: string[];
}

export interface Meta {
  target_company: string;
  application_date: string;
  validation: MetaValidation;
}

export interface Basics {
  full_name: string;
  headline: string;
  email: string;
  phone: string;
  location: Location;
  linkedin: string;
  summary: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field_of_study: string;
  start_date: string;
  end_date: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface CoverLetterMeta {
  id: string;
  version: string;
  created_at: string;
  updated_at: string;
}

export interface CoverLetterJob {
  company: string;
  position: string;
  job_id: string | null;
}

export interface CoverLetterApplicant {
  full_name: string;
  email: string;
  phone: string;
  location: string;
}

export interface CoverLetter {
  meta: CoverLetterMeta;
  job: CoverLetterJob;
  applicant: CoverLetterApplicant;
  content: string;
}

export interface ResumeDraft {
  code: string;
  meta?: Meta;
  basics: Basics;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications?: CertificationItem[];
  coverletter: CoverLetter;
}

export type TemplateType = "modern" | "style1" | "style2" | "style3";
