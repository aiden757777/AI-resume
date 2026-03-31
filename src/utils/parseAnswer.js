import rawAnswer from "../../anser.md?raw";
function safeLine(value) {
    return value?.trim() ?? "";
}
function between(lines, start, end) {
    const s = lines.findIndex((line) => line.trim() === start);
    if (s === -1) {
        return [];
    }
    const e = end && end.length > 0
        ? lines.findIndex((line, index) => index > s && line.trim() === end)
        : -1;
    const endIndex = e > -1 ? e : lines.length;
    return lines.slice(s + 1, endIndex).filter((line) => line.trim().length > 0);
}
function parseWorkSection(lines) {
    const items = [];
    let current = null;
    let currentBaseIndent = 0;
    function getIndentLevel(value) {
        const leading = value.match(/^\s*/)?.[0] ?? "";
        const spaces = leading.replace(/\t/g, "    ").length;
        return Math.floor(spaces / 4);
    }
    for (const line of lines) {
        const indent = getIndentLevel(line);
        const text = line.trim();
        // 兼容两种工作标题格式：
        // 1) 埃洛克航空科技 产品经理 2023.06-2026.01
        // 2) 公司：埃洛克航空科技 职位：产品经理 2023.06-2026.01
        // 3) 公司：中科大洋 岗位：产品经理 2016.07-2020.10
        const companyMatch = text.match(/^(.+?)\s+(产品经理|产品负责人)\s+(\d{4}\.\d{2}-\d{4}\.\d{2})$/) ??
            text.match(/^公司：\s*(.+?)\s+(?:职位|岗位)：\s*(产品经理|产品负责人)\s+(\d{4}\.\d{2}-\d{4}\.\d{2})$/);
        if (companyMatch) {
            if (current) {
                items.push(current);
            }
            current = {
                company: companyMatch[1],
                role: companyMatch[2],
                period: companyMatch[3],
                summary: []
            };
            currentBaseIndent = indent;
            continue;
        }
        if (current) {
            current.summary.push({
                text,
                indent: Math.max(0, indent - currentBaseIndent)
            });
        }
    }
    if (current) {
        items.push(current);
    }
    return items;
}
function appendSentence(base, extra) {
    if (!extra) {
        return base;
    }
    if (!base) {
        return extra;
    }
    return `${base} ${extra}`.trim();
}
/** 识别「业务价值：xxx」类成果行，拆成 label + body 便于排版 */
function enrichOutcome(text, indent) {
    const trimmed = text.trim();
    const m = trimmed.match(/^([^：\n]{2,28})：\s*(.+)$/su);
    if (m && m[1].length >= 2 && m[2].trim().length > 0) {
        return {
            text: trimmed,
            label: m[1],
            body: m[2].trim(),
            indent
        };
    }
    return { text: trimmed, indent };
}
/** 以「中文/字母标签 + 全角冒号 + 正文」开头的新成果条（非 1. / • 列表） */
function isOutcomeCategoryLine(text) {
    const t = text.trim();
    return (/^[\u4e00-\u9fa5A-Za-z0-9]{2,24}：\s*\S/.test(t) && !/^\d+\./.test(t));
}
function parseProjectSection(lines) {
    const items = [];
    let current = null;
    let mode = null;
    let currentBaseIndent = 0;
    function getIndentLevel(value) {
        const leading = value.match(/^\s*/)?.[0] ?? "";
        const spaces = leading.replace(/\t/g, "    ").length;
        return Math.floor(spaces / 4);
    }
    for (const line of lines) {
        const indent = getIndentLevel(line);
        const text = line.trim();
        if (!text) {
            continue;
        }
        const headerMatch = text.match(/^(.+?)\s+(产品负责人|产品经理)$/);
        if (headerMatch) {
            if (current) {
                items.push(current);
            }
            current = {
                name: headerMatch[1].trim(),
                role: headerMatch[2].trim(),
                background: "",
                content: "",
                outcomes: []
            };
            currentBaseIndent = indent;
            mode = null;
            continue;
        }
        if (!current) {
            continue;
        }
        if (text.startsWith("项目背景：")) {
            current.background = appendSentence(current.background, text.replace("项目背景：", "").trim());
            mode = "background";
            continue;
        }
        if (text.startsWith("项目内容：")) {
            current.content = appendSentence(current.content, text.replace("项目内容：", "").trim());
            mode = "content";
            continue;
        }
        if (text.startsWith("项目成果：")) {
            mode = "outcomes";
            continue;
        }
        if (/^\d+\./.test(text) || text.startsWith("•")) {
            const raw = text.replace(/^•\s*/, "");
            current.outcomes.push(enrichOutcome(raw, Math.max(0, indent - currentBaseIndent)));
            mode = "outcomes";
            continue;
        }
        if (mode === "background") {
            current.background = appendSentence(current.background, text);
            continue;
        }
        if (mode === "content") {
            current.content = appendSentence(current.content, text);
            continue;
        }
        if (mode === "outcomes") {
            const trimmed = text.trim();
            if (isOutcomeCategoryLine(trimmed)) {
                current.outcomes.push(enrichOutcome(trimmed, Math.max(0, indent - currentBaseIndent)));
                continue;
            }
            const lastIdx = current.outcomes.length - 1;
            if (lastIdx >= 0) {
                const prev = current.outcomes[lastIdx];
                const mergedText = appendSentence(prev.text, text);
                if (prev.label != null && prev.body != null) {
                    const mergedBody = appendSentence(prev.body, text);
                    current.outcomes[lastIdx] = {
                        ...prev,
                        text: mergedText,
                        body: mergedBody
                    };
                }
                else {
                    current.outcomes[lastIdx] = {
                        ...prev,
                        text: mergedText
                    };
                }
            }
            else {
                current.outcomes.push(enrichOutcome(trimmed, Math.max(0, indent - currentBaseIndent)));
            }
        }
    }
    if (current) {
        items.push(current);
    }
    return items;
}
export function getResumeData() {
    const lines = rawAnswer.split("\n");
    const profile = {
        name: safeLine(lines[0]),
        title: safeLine(lines[1]),
        years: safeLine(lines[2]),
        age: safeLine(lines[3]),
        gender: safeLine(lines[4]),
        phone: safeLine(lines[5]).replace("电话", ""),
        email: safeLine(lines[6]).replace("邮箱：", "")
    };
    const strengths = between(lines, "个人优势", "工作经历").map((line) => line.trim().replace(/^•\s*/, ""));
    const workLines = between(lines, "工作经历", "项目经验");
    const projectLines = between(lines, "项目经验", "教育经历");
    const educationLines = between(lines, "教育经历");
    const projects = parseProjectSection(projectLines);
    // 按用户提供顺序绑定封面图：XR -> 智绘湖口 -> 解放军
    const coverImages = [
        "/project-covers/xr.png",
        "/project-covers/zhihui-hukou.png",
        "/project-covers/plamc.png"
    ];
    projects.forEach((project, index) => {
        project.coverImage = coverImages[index];
    });
    return {
        profile,
        strengths,
        work: parseWorkSection(workLines),
        projects,
        education: educationLines.map((line) => line.trim())
    };
}
