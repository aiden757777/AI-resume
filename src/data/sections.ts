import type { SectionId } from "../types";

export interface SectionMeta {
  id: SectionId;
  anchor: string;
  title: string;
  aliases: string[];
}

export const SECTION_MAP: SectionMeta[] = [
  {
    id: "hero",
    anchor: "hero",
    title: "智能助手",
    aliases: ["问答", "助手", "首页", "首屏"]
  },
  {
    id: "strengths",
    anchor: "strengths",
    title: "个人优势",
    aliases: ["优势", "能力", "技能", "亮点"]
  },
  {
    id: "work",
    anchor: "work",
    title: "工作经历",
    aliases: ["工作", "履历", "经历", "公司"]
  },
  {
    id: "projects",
    anchor: "projects",
    title: "项目经验",
    aliases: ["项目", "案例", "成果", "负责"]
  },
  {
    id: "education",
    anchor: "education",
    title: "教育经历",
    aliases: ["教育", "学历", "毕业", "学校", "硕士", "本科"]
  },
  {
    id: "contact",
    anchor: "contact",
    title: "联系我",
    aliases: ["联系", "电话", "邮箱", "微信"]
  }
];
