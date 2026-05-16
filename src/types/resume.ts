// ─── Core Types ─────────────────────────────────────────────────────────────

export type LanguageLevel =
  | 'Native' | 'Fluent' | 'Advanced' | 'Intermediate' | 'Basic' | 'Beginner'

export type TemplateId   = 'modern' | 'professional' | 'minimal'
export type FontSize     = 'sm' | 'md' | 'lg'
export type LineSpacing  = 'compact' | 'normal' | 'relaxed'
export type FontFamily   = 'inter' | 'merriweather' | 'roboto'

export type SectionId =
  | 'summary' | 'experience' | 'education' | 'skills'
  | 'languages' | 'certifications' | 'projects'

// ─── Section Models ──────────────────────────────────────────────────────────

export interface PersonalInfo {
  firstName:  string
  lastName:   string
  title:      string
  email:      string
  phone:      string
  location:   string
  website:    string
  linkedin:   string
  github:     string
  photo:      string   // base64 data URL or empty
}

export interface Achievement {
  id:   string
  text: string
}

export interface WorkExperience {
  id:           string
  company:      string
  position:     string
  startDate:    string
  endDate:      string
  current:      boolean
  location:     string
  achievements: Achievement[]
}

export interface Education {
  id:          string
  institution: string
  degree:      string
  field:       string
  startDate:   string
  endDate:     string
  gpa:         string
  description: string
}

export interface Skill {
  id:       string
  name:     string
  level:    number   // 0–100
  category: string
}

export interface Language {
  id:    string
  name:  string
  level: LanguageLevel
}

export interface Certification {
  id:           string
  name:         string
  issuer:       string
  date:         string
  credentialId: string
  url:          string
}

export interface Project {
  id:           string
  name:         string
  description:  string
  url:          string
  technologies: string
  startDate:    string
  endDate:      string
}

// ─── Layout / Theme ──────────────────────────────────────────────────────────

export interface SectionConfig {
  id:      SectionId
  label:   string
  icon:    string
  enabled: boolean
  order:   number
}

export interface ThemeConfig {
  primaryColor: string
  accentColor:  string
  fontFamily:   FontFamily
  fontSize:     FontSize
  lineSpacing:  LineSpacing
}

// ─── Root Data Shape ─────────────────────────────────────────────────────────

export interface ResumeData {
  personal:       PersonalInfo
  summary:        string
  experience:     WorkExperience[]
  education:      Education[]
  skills:         Skill[]
  languages:      Language[]
  certifications: Certification[]
  projects:       Project[]
  sections:       SectionConfig[]
  theme:          ThemeConfig
  template:       TemplateId
}
