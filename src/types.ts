export type SectionId =
  | "hero"
  | "strengths"
  | "work"
  | "projects"
  | "education"
  | "contact";

export interface BasicProfile {
  name: string;
  title: string;
  years: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
}

export interface ResumeLine {
  text: string;
  indent: number;
  /** 「类别：说明」类行解析出的标签（不含冒号） */
  label?: string;
  /** 对应说明正文 */
  body?: string;
}

export interface WorkItem {
  company: string;
  role: string;
  period: string;
  summary: ResumeLine[];
}

export interface ProjectItem {
  name: string;
  role: string;
  coverImage?: string;
  background: string;
  content: string;
  outcomes: ResumeLine[];
}

export interface ResumeData {
  profile: BasicProfile;
  strengths: string[];
  work: WorkItem[];
  projects: ProjectItem[];
  education: string[];
}
