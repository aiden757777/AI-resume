import { ref } from "vue";
import { SECTION_MAP } from "../data/sections";
import { RETRIEVAL_SCOPE_TABLE } from "../data/retrievalScope";
import { getResumeData } from "../utils/parseAnswer";
import rawReferenceResume from "../../referenceresume.md?raw";
const SUGGESTION_LIBRARY = [
    "你最核心的个人优势是什么？",
    "有哪些代表性工作成果？",
    "如何联系你？"
];
const INTENT_MAP = [
    {
        anchor: "strengths",
        title: "个人优势",
        keywords: [
            "个人优势",
            "优势",
            "能力",
            "擅长",
            "亮点",
            "特长",
            "强项",
            "核心价值",
            "价值",
            "卖点",
            "成果",
            "成就",
            "表现"
        ],
        reply: "我的核心优势集中在全链路产品能力、AI/XR/数字孪生实践和跨团队商业化推动。"
    },
    {
        anchor: "work",
        title: "工作经历",
        keywords: [
            "工作经历",
            "经历",
            "工作",
            "公司",
            "履历",
            "职业",
            "任职",
            "职位",
            "岗位",
            "职务",
            "从事",
            "就职",
            "工作内容",
            "职责",
            "在"
        ],
        reply: "我有连续多段产品经理经历，覆盖融媒、AI产品和XR商业化平台建设。"
    },
    {
        anchor: "projects",
        title: "项目经验",
        keywords: [
            "项目经验",
            "项目经历",
            "项目",
            "案例",
            "成果",
            "ROI",
            "上线",
            "落地",
            "实施",
            "交付",
            "负责",
            "操盘",
            "统筹",
            "商业化",
            "平台",
            "SaaS",
            "方案"
        ],
        reply: "代表项目包括XR综合管理服务SaaS、智绘湖口和解放军融媒调度平台。"
    },
    {
        anchor: "education",
        title: "教育经历",
        keywords: [
            "教育背景",
            "教育",
            "学历",
            "学位",
            "毕业",
            "学校",
            "专业",
            "本科",
            "硕士",
            "MBA",
            "研究生",
            "院校"
        ],
        reply: "我的教育背景覆盖通信工程本科与MBA硕士，兼具技术理解和商业视角。"
    },
    {
        anchor: "contact",
        title: "联系我",
        keywords: [
            "联系我",
            "联系方式",
            "怎么联系",
            "怎么找你",
            "联系",
            "电话",
            "手机号",
            "手机",
            "邮箱",
            "微信",
            "通讯",
            "联络",
            "私信"
        ],
        reply: "你可以在联系我模块查看电话和邮箱信息。"
    }
];
const STOP_WORDS = ["的", "了", "吗", "呢", "和", "与", "我", "你", "他", "她", "是"];
const WORK_FOCUS_KEYWORDS = [
    "公司",
    "公司经历",
    "任职",
    "就职",
    "岗位",
    "职位",
    "经理",
    "产品名称",
    "产品名"
];
function normalizeText(value) {
    return value.toLowerCase().replace(/[，。！？、,.!?\s]/g, "");
}
function extractTokens(query) {
    const cleaned = normalizeText(query);
    const byLexeme = cleaned.split(/[^a-z0-9\u4e00-\u9fa5]+/).filter(Boolean);
    const byBigram = Array.from({ length: Math.max(cleaned.length - 1, 0) }, (_, idx) => cleaned.slice(idx, idx + 2));
    return [...new Set([...byLexeme, ...byBigram].filter((item) => !STOP_WORDS.includes(item)))];
}
function normalizeStructuredAnswer(raw) {
    const text = raw.replace(/\r\n/g, "\n").trim();
    return text || "信息不足，建议查看对应模块。";
}
export function useAssistantSearch() {
    const resume = getResumeData();
    const input = ref("");
    const answer = ref(null);
    const aiHealth = ref("online");
    const aiHealthText = ref("AI在线");
    function collectFieldSnippets(field) {
        switch (field) {
            case "strengths":
                return resume.strengths;
            case "work.company":
                return resume.work.map((item) => item.company);
            case "work.role":
                return resume.work.map((item) => item.role);
            case "work.summary":
                return resume.work.flatMap((item) => item.summary.map((line) => line.text));
            case "projects.name":
                return resume.projects.map((item) => item.name);
            case "projects.background":
                return resume.projects.map((item) => item.background);
            case "projects.content":
                return resume.projects.map((item) => item.content);
            case "projects.outcomes":
                return resume.projects.flatMap((item) => item.outcomes.map((line) => line.text));
            case "education":
                return resume.education;
            case "contact.phone":
                return [`电话：${resume.profile.phone}`];
            case "contact.email":
                return [`邮箱：${resume.profile.email}`];
            case "hero.identity":
                return [
                    `${resume.profile.name} · ${resume.profile.title}`,
                    `${resume.profile.years} / ${resume.profile.age} / ${resume.profile.gender}`
                ];
            default:
                return [];
        }
    }
    function buildChunkByScope(scope) {
        const snippets = scope.fields
            .flatMap((field) => collectFieldSnippets(field))
            .filter(Boolean)
            .map((item) => item.trim())
            .filter(Boolean)
            .slice(0, scope.maxSnippets);
        return {
            anchor: scope.anchor,
            text: snippets.join(" "),
            snippets
        };
    }
    const resumeChunks = RETRIEVAL_SCOPE_TABLE.filter((item) => item.enabled).map((item) => buildChunkByScope(item));
    function sectionTitle(anchor) {
        if (anchor === "hero")
            return "首屏信息";
        return SECTION_MAP.find((item) => item.anchor === anchor)?.title ?? "对应模块";
    }
    function buildReferences(query, preferredAnchor, forcePreferredOnly = false) {
        const tokens = extractTokens(query);
        const ranked = resumeChunks
            .flatMap((chunk) => chunk.snippets.map((snippet) => {
            const normalized = normalizeText(snippet);
            const tokenScore = tokens.reduce((sum, token) => {
                if (!token)
                    return sum;
                return normalized.includes(token) ? sum + (token.length > 1 ? 2 : 1) : sum;
            }, 0);
            const bonus = chunk.anchor === preferredAnchor ? 2 : 0;
            return {
                text: snippet,
                anchor: chunk.anchor,
                anchorLabel: `跳转到${sectionTitle(chunk.anchor)}`,
                score: tokenScore + bonus
            };
        }))
            .sort((a, b) => b.score - a.score);
        const unique = ranked.filter((item, idx, arr) => arr.findIndex((ref) => ref.text === item.text && ref.anchor === item.anchor) === idx);
        const top = unique.filter((item) => item.score > 0).slice(0, 3);
        if (top.length >= 3) {
            if (!forcePreferredOnly)
                return top;
        }
        if (forcePreferredOnly && preferredAnchor) {
            return unique.filter((item) => item.anchor === preferredAnchor).slice(0, 3);
        }
        const preferredFallback = unique
            .filter((item) => item.anchor === preferredAnchor)
            .slice(0, 3);
        if (preferredFallback.length > 0) {
            return preferredFallback;
        }
        return unique.slice(0, 3);
    }
    function detectAnchor(query) {
        return SECTION_MAP.find((section) => [section.title, ...section.aliases].some((word) => query.includes(word)));
    }
    let latestAskId = 0;
    async function generateByDashscope(question, fullContext) {
        aiHealth.value = "checking";
        aiHealthText.value = "AI连接中...";
        try {
            const resp = await fetch("/api/assistant", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question, fullContext })
            });
            if (!resp.ok) {
                let message = "接口不可用";
                try {
                    const err = await resp.json();
                    if (typeof err?.error === "string" && err.error.trim()) {
                        message = err.error.trim();
                    }
                }
                catch {
                    // ignore
                }
                aiHealth.value = "offline";
                aiHealthText.value = `AI离线：${message}`;
                return null;
            }
            const data = await resp.json();
            const text = data?.text;
            if (typeof text === "string" && text.trim().length > 0) {
                aiHealth.value = "online";
                aiHealthText.value = "AI在线";
                return text.trim();
            }
            aiHealth.value = "offline";
            aiHealthText.value = "AI离线：返回空结果";
        }
        catch {
            aiHealth.value = "offline";
            aiHealthText.value = "AI离线：网络或服务异常";
        }
        return null;
    }
    async function ask(rawQuery) {
        const query = (rawQuery ?? input.value).trim();
        if (!query) {
            answer.value = null;
            return;
        }
        const baseAnswer = { text: "正在生成回答..." };
        const askId = ++latestAskId;
        answer.value = baseAnswer;
        const llmText = await generateByDashscope(query, rawReferenceResume);
        if (askId !== latestAskId)
            return; // 用户已发起新一轮提问
        if (llmText) {
            answer.value = {
                text: normalizeStructuredAnswer(llmText)
            };
        }
    }
    return {
        input,
        answer,
        aiHealth,
        aiHealthText,
        ask
    };
}
