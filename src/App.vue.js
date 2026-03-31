import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import HeroAssistant from "./components/HeroAssistant.vue";
import ProfileStrengths from "./components/ProfileStrengths.vue";
import WorkTimeline from "./components/WorkTimeline.vue";
import ProjectsPanel from "./components/ProjectsPanel.vue";
import EducationContact from "./components/EducationContact.vue";
import { SECTION_MAP } from "./data/sections";
import { getResumeData } from "./utils/parseAnswer";
const resume = getResumeData();
const navSections = computed(() => SECTION_MAP.filter((item) => item.id !== "hero"));
const activeAnchor = ref("strengths");
const showSideRail = ref(false);
function jumpTo(anchor) {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
function handleScroll() {
    showSideRail.value = window.scrollY > Math.max(320, window.innerHeight * 0.55);
    const sections = navSections.value
        .map((item) => ({ anchor: item.anchor, el: document.getElementById(item.anchor) }))
        .filter((entry) => Boolean(entry.el));
    if (sections.length === 0) {
        return;
    }
    const viewportH = window.innerHeight;
    const marker = viewportH * 0.42;
    const nearPageBottom = window.scrollY + viewportH >= document.documentElement.scrollHeight - 4;
    if (nearPageBottom) {
        activeAnchor.value = sections[sections.length - 1].anchor;
        return;
    }
    // 使用“离参考线最近”的区块，避免长模块和临界位置高亮错位
    let current = sections[0].anchor;
    let minDistance = Number.POSITIVE_INFINITY;
    for (const section of sections) {
        const rect = section.el.getBoundingClientRect();
        const sectionMarker = rect.top <= marker && rect.bottom >= marker;
        const distance = Math.abs(rect.top - marker);
        if (sectionMarker) {
            current = section.anchor;
            minDistance = 0;
            break;
        }
        if (distance < minDistance) {
            minDistance = distance;
            current = section.anchor;
        }
    }
    activeAnchor.value = current;
}
onMounted(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    setTimeout(handleScroll, 80);
    setTimeout(handleScroll, 380);
    handleScroll();
});
onBeforeUnmount(() => {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-shell" },
});
/** @type {__VLS_StyleScopedClasses['page-shell']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tech-orb orb-a" },
});
/** @type {__VLS_StyleScopedClasses['tech-orb']} */ ;
/** @type {__VLS_StyleScopedClasses['orb-a']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tech-orb orb-b" },
});
/** @type {__VLS_StyleScopedClasses['tech-orb']} */ ;
/** @type {__VLS_StyleScopedClasses['orb-b']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tech-grid" },
});
/** @type {__VLS_StyleScopedClasses['tech-grid']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
    ...{ class: "site-header" },
});
/** @type {__VLS_StyleScopedClasses['site-header']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container nav-row" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-row']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "brand" },
});
/** @type {__VLS_StyleScopedClasses['brand']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({});
for (const [item] of __VLS_vFor((__VLS_ctx.navSections))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.jumpTo(item.anchor);
                // @ts-ignore
                [navSections, jumpTo,];
            } },
        key: (item.id),
        ...{ class: ({ active: __VLS_ctx.activeAnchor === item.anchor }) },
    });
    /** @type {__VLS_StyleScopedClasses['active']} */ ;
    (item.title);
    // @ts-ignore
    [activeAnchor,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.main, __VLS_intrinsics.main)({});
const __VLS_0 = HeroAssistant;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onJumpTo': {} },
    ...{ class: "fade-in hero-anim" },
}));
const __VLS_2 = __VLS_1({
    ...{ 'onJumpTo': {} },
    ...{ class: "fade-in hero-anim" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ jumpTo: {} },
    { onJumpTo: (__VLS_ctx.jumpTo) });
/** @type {__VLS_StyleScopedClasses['fade-in']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-anim']} */ ;
var __VLS_3;
var __VLS_4;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container content-wrap" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['content-wrap']} */ ;
const __VLS_7 = ProfileStrengths;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
    ...{ class: "fade-in stagger-1" },
    resume: (__VLS_ctx.resume),
}));
const __VLS_9 = __VLS_8({
    ...{ class: "fade-in stagger-1" },
    resume: (__VLS_ctx.resume),
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
/** @type {__VLS_StyleScopedClasses['fade-in']} */ ;
/** @type {__VLS_StyleScopedClasses['stagger-1']} */ ;
const __VLS_12 = WorkTimeline;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new __VLS_12({
    ...{ class: "fade-in stagger-2" },
    resume: (__VLS_ctx.resume),
}));
const __VLS_14 = __VLS_13({
    ...{ class: "fade-in stagger-2" },
    resume: (__VLS_ctx.resume),
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
/** @type {__VLS_StyleScopedClasses['fade-in']} */ ;
/** @type {__VLS_StyleScopedClasses['stagger-2']} */ ;
const __VLS_17 = ProjectsPanel;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new __VLS_17({
    ...{ class: "fade-in stagger-3" },
    resume: (__VLS_ctx.resume),
}));
const __VLS_19 = __VLS_18({
    ...{ class: "fade-in stagger-3" },
    resume: (__VLS_ctx.resume),
}, ...__VLS_functionalComponentArgsRest(__VLS_18));
/** @type {__VLS_StyleScopedClasses['fade-in']} */ ;
/** @type {__VLS_StyleScopedClasses['stagger-3']} */ ;
const __VLS_22 = EducationContact;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
    ...{ class: "fade-in stagger-4" },
    resume: (__VLS_ctx.resume),
}));
const __VLS_24 = __VLS_23({
    ...{ class: "fade-in stagger-4" },
    resume: (__VLS_ctx.resume),
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
/** @type {__VLS_StyleScopedClasses['fade-in']} */ ;
/** @type {__VLS_StyleScopedClasses['stagger-4']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
    ...{ class: "side-rail" },
    ...{ class: ({ visible: __VLS_ctx.showSideRail }) },
    'aria-label': "页面快速定位",
});
/** @type {__VLS_StyleScopedClasses['side-rail']} */ ;
/** @type {__VLS_StyleScopedClasses['visible']} */ ;
for (const [item] of __VLS_vFor((__VLS_ctx.navSections))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.jumpTo(item.anchor);
                // @ts-ignore
                [navSections, jumpTo, jumpTo, resume, resume, resume, resume, showSideRail,];
            } },
        key: (`rail-${item.id}`),
        type: "button",
        ...{ class: ({ active: __VLS_ctx.activeAnchor === item.anchor }) },
    });
    /** @type {__VLS_StyleScopedClasses['active']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "dot" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['dot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "label" },
    });
    /** @type {__VLS_StyleScopedClasses['label']} */ ;
    (item.title);
    // @ts-ignore
    [activeAnchor,];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
