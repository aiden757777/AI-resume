import { useAssistantSearch } from "../composables/useAssistantSearch";
const { input, answer, aiHealth, aiHealthText, ask } = useAssistantSearch();
function onAsk() {
    ask();
}
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "hero",
    ...{ class: "hero" },
});
/** @type {__VLS_StyleScopedClasses['hero']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container hero-center" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-center']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "hero-inner" },
});
/** @type {__VLS_StyleScopedClasses['hero-inner']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "hero-badge" },
});
/** @type {__VLS_StyleScopedClasses['hero-badge']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "hero-desc" },
});
/** @type {__VLS_StyleScopedClasses['hero-desc']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "hero-meta" },
});
/** @type {__VLS_StyleScopedClasses['hero-meta']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
let __VLS_0;
/** @ts-ignore @type {typeof __VLS_components.elInput | typeof __VLS_components.ElInput | typeof __VLS_components.elInput | typeof __VLS_components.ElInput} */
elInput;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.input),
    ...{ class: "assistant-input" },
    size: "large",
    clearable: true,
    placeholder: "关于我，你有什么想了解的吗？",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.input),
    ...{ class: "assistant-input" },
    size: "large",
    clearable: true,
    placeholder: "关于我，你有什么想了解的吗？",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.onAsk) });
/** @type {__VLS_StyleScopedClasses['assistant-input']} */ ;
const { default: __VLS_7 } = __VLS_3.slots;
{
    const { append: __VLS_8 } = __VLS_3.slots;
    let __VLS_9;
    /** @ts-ignore @type {typeof __VLS_components.elButton | typeof __VLS_components.ElButton | typeof __VLS_components.elButton | typeof __VLS_components.ElButton} */
    elButton;
    // @ts-ignore
    const __VLS_10 = __VLS_asFunctionalComponent1(__VLS_9, new __VLS_9({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_11 = __VLS_10({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_10));
    let __VLS_14;
    const __VLS_15 = ({ click: {} },
        { onClick: (__VLS_ctx.onAsk) });
    const { default: __VLS_16 } = __VLS_12.slots;
    // @ts-ignore
    [input, onAsk, onAsk,];
    var __VLS_12;
    var __VLS_13;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
var __VLS_4;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "ai-status-wrap" },
    role: "status",
    'aria-live': "polite",
});
/** @type {__VLS_StyleScopedClasses['ai-status-wrap']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span)({
    ...{ class: "ai-status-dot" },
    ...{ class: (`is-${__VLS_ctx.aiHealth}`) },
});
/** @type {__VLS_StyleScopedClasses['ai-status-dot']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ai-status-text" },
});
/** @type {__VLS_StyleScopedClasses['ai-status-text']} */ ;
(__VLS_ctx.aiHealthText);
if (__VLS_ctx.answer) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "answer-grid" },
    });
    /** @type {__VLS_StyleScopedClasses['answer-grid']} */ ;
    let __VLS_17;
    /** @ts-ignore @type {typeof __VLS_components.elCard | typeof __VLS_components.ElCard | typeof __VLS_components.elCard | typeof __VLS_components.ElCard} */
    elCard;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new __VLS_17({
        ...{ class: "answer-card answer-card--left" },
        shadow: "never",
    }));
    const __VLS_19 = __VLS_18({
        ...{ class: "answer-card answer-card--left" },
        shadow: "never",
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    /** @type {__VLS_StyleScopedClasses['answer-card']} */ ;
    /** @type {__VLS_StyleScopedClasses['answer-card--left']} */ ;
    const { default: __VLS_22 } = __VLS_20.slots;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "answer-title" },
    });
    /** @type {__VLS_StyleScopedClasses['answer-title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "answer-text" },
    });
    /** @type {__VLS_StyleScopedClasses['answer-text']} */ ;
    (__VLS_ctx.answer.text);
    // @ts-ignore
    [aiHealth, aiHealthText, answer, answer,];
    var __VLS_20;
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
