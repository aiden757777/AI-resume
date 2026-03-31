import SectionHead from "./SectionHead.vue";
const __VLS_props = defineProps();
function isHighlightedTailLine(text) {
    return (text.startsWith("参与编写国家中宣部") ||
        text.startsWith("深度共建首批试点") ||
        text.startsWith("所负责融媒标准化产品"));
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
    id: "work",
    ...{ class: "content-section" },
});
/** @type {__VLS_StyleScopedClasses['content-section']} */ ;
const __VLS_0 = SectionHead;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    title: "工作经历",
}));
const __VLS_2 = __VLS_1({
    title: "工作经历",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
/** @ts-ignore @type {typeof __VLS_components.elTimeline | typeof __VLS_components.ElTimeline | typeof __VLS_components.elTimeline | typeof __VLS_components.ElTimeline} */
elTimeline;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({
    ...{ class: "work-timeline" },
}));
const __VLS_7 = __VLS_6({
    ...{ class: "work-timeline" },
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
/** @type {__VLS_StyleScopedClasses['work-timeline']} */ ;
const { default: __VLS_10 } = __VLS_8.slots;
for (const [item] of __VLS_vFor((__VLS_ctx.resume.work))) {
    let __VLS_11;
    /** @ts-ignore @type {typeof __VLS_components.elTimelineItem | typeof __VLS_components.ElTimelineItem | typeof __VLS_components.elTimelineItem | typeof __VLS_components.ElTimelineItem} */
    elTimelineItem;
    // @ts-ignore
    const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new __VLS_11({
        key: (`${item.company}-${item.period}`),
        timestamp: (item.period),
        placement: "top",
    }));
    const __VLS_13 = __VLS_12({
        key: (`${item.company}-${item.period}`),
        timestamp: (item.period),
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_12));
    const { default: __VLS_16 } = __VLS_14.slots;
    let __VLS_17;
    /** @ts-ignore @type {typeof __VLS_components.elCard | typeof __VLS_components.ElCard | typeof __VLS_components.elCard | typeof __VLS_components.ElCard} */
    elCard;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new __VLS_17({
        shadow: "hover",
        ...{ class: "work-card" },
    }));
    const __VLS_19 = __VLS_18({
        shadow: "hover",
        ...{ class: "work-card" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    /** @type {__VLS_StyleScopedClasses['work-card']} */ ;
    const { default: __VLS_22 } = __VLS_20.slots;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
    (item.company);
    (item.role);
    __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
        ...{ class: "bullet-list bullet-list--plain" },
    });
    /** @type {__VLS_StyleScopedClasses['bullet-list']} */ ;
    /** @type {__VLS_StyleScopedClasses['bullet-list--plain']} */ ;
    for (const [line, index] of __VLS_vFor((item.summary))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
            key: (index),
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "structured-line" },
            ...{ style: ({
                    marginLeft: __VLS_ctx.isHighlightedTailLine(line.text)
                        ? `calc(var(--work-indent) * ${line.indent} - var(--work-indent))`
                        : `calc(var(--work-indent) * ${line.indent})`
                }) },
        });
        /** @type {__VLS_StyleScopedClasses['structured-line']} */ ;
        (line.text);
        // @ts-ignore
        [resume, isHighlightedTailLine,];
    }
    // @ts-ignore
    [];
    var __VLS_20;
    // @ts-ignore
    [];
    var __VLS_14;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_8;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
