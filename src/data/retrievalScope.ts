export type RetrievalField =
  | "strengths"
  | "work.company"
  | "work.role"
  | "work.summary"
  | "projects.name"
  | "projects.background"
  | "projects.content"
  | "projects.outcomes"
  | "education"
  | "contact.phone"
  | "contact.email"
  | "hero.identity";

export interface RetrievalScopeRow {
  /** 对应模块锚点（不要改） */
  anchor: string;
  /** 展示名称（可改） */
  title: string;
  /** 是否参与检索 */
  enabled: boolean;
  /** 当前模块检索字段（可按需增删） */
  fields: RetrievalField[];
  /** 该模块参与排序的最大片段数 */
  maxSnippets: number;
}

/**
 * 智能问答检索范围配置表（你主要改这里）
 *
 * 可调项：
 * - enabled：是否参与检索
 * - fields：检索字段范围
 * - maxSnippets：模块最大候选片段数（越大覆盖越全，越小越聚焦）
 *
 * 字段说明（fields）：
 * - strengths: 个人优势列表
 * - work.company: 工作经历中的公司名称
 * - work.role: 工作经历中的岗位名称
 * - work.summary: 工作经历中的要点描述
 * - projects.name: 项目名称
 * - projects.background: 项目背景
 * - projects.content: 项目内容/职责描述
 * - projects.outcomes: 项目成果
 * - education: 教育经历
 * - contact.phone: 联系电话
 * - contact.email: 联系邮箱
 * - hero.identity: 首屏身份信息（姓名/岗位/年限）
 *
 * 推荐调参：
 * - 想“更精准”：减小 maxSnippets（如 8~12），并减少 fields
 * - 想“更全面”：增大 maxSnippets（如 15~25），并保留更多 fields
 * - 不想某模块参与检索：enabled 改为 false
 */
export const RETRIEVAL_SCOPE_TABLE: RetrievalScopeRow[] = [
  {
    anchor: "strengths",
    title: "个人优势",
    enabled: true,
    fields: ["strengths"],
    maxSnippets: 12
  },
  {
    anchor: "work",
    title: "工作经历",
    enabled: true,
    fields: ["work.company", "work.role", "work.summary"],
    // 工作经历通常文本较多，建议 12~24 之间
    maxSnippets: 18
  },
  {
    anchor: "projects",
    title: "项目经验",
    enabled: true,
    fields: [
      "projects.name",
      "projects.background",
      "projects.content",
      "projects.outcomes"
    ],
    // 项目是高频问答来源，通常给更高上限
    maxSnippets: 20
  },
  {
    anchor: "education",
    title: "教育经历",
    enabled: true,
    fields: ["education"],
    maxSnippets: 8
  },
  {
    anchor: "contact",
    title: "联系我",
    enabled: true,
    fields: ["contact.phone", "contact.email"],
    // 联系方式信息量少，保持小范围即可
    maxSnippets: 4
  },
  {
    anchor: "hero",
    title: "首屏信息",
    enabled: true,
    fields: ["hero.identity"],
    maxSnippets: 4
  }
];

/**
 * 常用配置参考（手动抄到上面的表里即可）
 *
 * 1) 面试偏项目：
 *    - projects.maxSnippets = 24
 *    - work.maxSnippets = 12
 *
 * 2) 面试偏履历：
 *    - work.maxSnippets = 22
 *    - projects.maxSnippets = 14
 *
 * 3) 只保留“工作+项目”：
 *    - strengths/education/contact/hero 的 enabled = false
 */

