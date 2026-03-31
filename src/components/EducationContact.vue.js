import SectionHead from "./SectionHead.vue";
const __VLS_props = defineProps();
function parseEducationLine(line) {
    const trimmed = line.trim();
    const m = trimmed.match(/^(.*?)(\d{4}\.\d{2}\s*-\s*\d{4}\.\d{2})$/);
    if (!m) {
        return { school: trimmed, majorDegree: "", period: "" };
    }
    const beforePeriod = m[1].trim();
    const tokens = beforePeriod.split(/\s+/).filter(Boolean);
    const majorDegree = tokens.length >= 2 ? `${tokens[tokens.length - 2]} ${tokens[tokens.length - 1]}` : "";
    const school = tokens.length >= 3 ? tokens.slice(0, -2).join(" ") : beforePeriod;
    return {
        school,
        majorDegree,
        period: m[2].replace(/\s+/g, " ").trim()
    };
}
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "education",
    ...{ class: "content-section" },
});
/** @type {__VLS_StyleScopedClasses['content-section']} */ ;
const __VLS_0 = SectionHead;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    title: "教育经历",
}));
const __VLS_2 = __VLS_1({
    title: "教育经历",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
/** @ts-ignore @type {typeof __VLS_components.elCard | typeof __VLS_components.ElCard | typeof __VLS_components.elCard | typeof __VLS_components.ElCard} */
elCard;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({
    shadow: "hover",
}));
const __VLS_7 = __VLS_6({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
const { default: __VLS_10 } = __VLS_8.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
    ...{ class: "bullet-list education-list" },
});
/** @type {__VLS_StyleScopedClasses['bullet-list']} */ ;
/** @type {__VLS_StyleScopedClasses['education-list']} */ ;
for (const [item] of __VLS_vFor((__VLS_ctx.resume.education))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
        key: (item),
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "education-school" },
    });
    /** @type {__VLS_StyleScopedClasses['education-school']} */ ;
    (__VLS_ctx.parseEducationLine(item).school);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "education-degree" },
    });
    /** @type {__VLS_StyleScopedClasses['education-degree']} */ ;
    (__VLS_ctx.parseEducationLine(item).majorDegree);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "education-period" },
    });
    /** @type {__VLS_StyleScopedClasses['education-period']} */ ;
    (__VLS_ctx.parseEducationLine(item).period);
    // @ts-ignore
    [resume, parseEducationLine, parseEducationLine, parseEducationLine,];
}
// @ts-ignore
[];
var __VLS_8;
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "contact",
    ...{ class: "content-section" },
});
/** @type {__VLS_StyleScopedClasses['content-section']} */ ;
const __VLS_11 = SectionHead;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new __VLS_11({
    title: "联系我",
}));
const __VLS_13 = __VLS_12({
    title: "联系我",
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
let __VLS_16;
/** @ts-ignore @type {typeof __VLS_components.elCard | typeof __VLS_components.ElCard | typeof __VLS_components.elCard | typeof __VLS_components.ElCard} */
elCard;
// @ts-ignore
const __VLS_17 = __VLS_asFunctionalComponent1(__VLS_16, new __VLS_16({
    shadow: "hover",
    ...{ class: "contact-card" },
}));
const __VLS_18 = __VLS_17({
    shadow: "hover",
    ...{ class: "contact-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_17));
/** @type {__VLS_StyleScopedClasses['contact-card']} */ ;
const { default: __VLS_21 } = __VLS_19.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
(__VLS_ctx.resume.profile.phone);
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
(__VLS_ctx.resume.profile.email);
// @ts-ignore
[resume, resume,];
var __VLS_19;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
