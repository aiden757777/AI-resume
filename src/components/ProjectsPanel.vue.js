import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import SectionHead from "./SectionHead.vue";
const props = defineProps();
/** 多条时用 card：中间主卡片 + 两侧各露一部分；仅 1 条时用默认整幅 */
const isMobile = ref(false);
const carouselType = computed(() => {
    if (isMobile.value) {
        return undefined;
    }
    return props.resume.projects.length > 1 ? "card" : undefined;
});
/** 使用 CSS 变量控制三端高度（桌面/平板/手机） */
const carouselHeight = "var(--projects-carousel-height)";
/** 自动轮播间隔（ms），文案较长时不宜过短 */
const autoplayInterval = 8000;
/** 侧卡缩放：中间激活项相对两侧约 +20%（Element Plus active scale=1） */
const cardScaleInactive = 1 / 1.2;
function updateMobileState() {
    if (typeof window === "undefined") {
        return;
    }
    isMobile.value = window.innerWidth <= 767;
}
onMounted(() => {
    updateMobileState();
    window.addEventListener("resize", updateMobileState);
});
onBeforeUnmount(() => {
    window.removeEventListener("resize", updateMobileState);
});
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
    id: "projects",
    ...{ class: "content-section" },
});
/** @type {__VLS_StyleScopedClasses['content-section']} */ ;
const __VLS_0 = SectionHead;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    title: "项目经验",
}));
const __VLS_2 = __VLS_1({
    title: "项目经验",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
if (__VLS_ctx.resume.projects.length) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "projects-carousel-outer" },
    });
    /** @type {__VLS_StyleScopedClasses['projects-carousel-outer']} */ ;
    let __VLS_5;
    /** @ts-ignore @type {typeof __VLS_components.elCarousel | typeof __VLS_components.ElCarousel | typeof __VLS_components.elCarousel | typeof __VLS_components.ElCarousel} */
    elCarousel;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({
        ...{ class: "projects-carousel" },
        height: (__VLS_ctx.carouselHeight),
        type: (__VLS_ctx.carouselType),
        autoplay: (__VLS_ctx.resume.projects.length > 1),
        interval: (__VLS_ctx.autoplayInterval),
        arrow: "always",
        pauseOnHover: (true),
        cardScale: (__VLS_ctx.cardScaleInactive),
    }));
    const __VLS_7 = __VLS_6({
        ...{ class: "projects-carousel" },
        height: (__VLS_ctx.carouselHeight),
        type: (__VLS_ctx.carouselType),
        autoplay: (__VLS_ctx.resume.projects.length > 1),
        interval: (__VLS_ctx.autoplayInterval),
        arrow: "always",
        pauseOnHover: (true),
        cardScale: (__VLS_ctx.cardScaleInactive),
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    /** @type {__VLS_StyleScopedClasses['projects-carousel']} */ ;
    const { default: __VLS_10 } = __VLS_8.slots;
    for (const [item] of __VLS_vFor((__VLS_ctx.resume.projects))) {
        let __VLS_11;
        /** @ts-ignore @type {typeof __VLS_components.elCarouselItem | typeof __VLS_components.ElCarouselItem | typeof __VLS_components.elCarouselItem | typeof __VLS_components.ElCarouselItem} */
        elCarouselItem;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent1(__VLS_11, new __VLS_11({
            key: (item.name),
            ...{ class: "projects-carousel-item" },
        }));
        const __VLS_13 = __VLS_12({
            key: (item.name),
            ...{ class: "projects-carousel-item" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_12));
        /** @type {__VLS_StyleScopedClasses['projects-carousel-item']} */ ;
        const { default: __VLS_16 } = __VLS_14.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "projects-carousel-item-inner" },
        });
        /** @type {__VLS_StyleScopedClasses['projects-carousel-item-inner']} */ ;
        let __VLS_17;
        /** @ts-ignore @type {typeof __VLS_components.elCard | typeof __VLS_components.ElCard | typeof __VLS_components.elCard | typeof __VLS_components.ElCard} */
        elCard;
        // @ts-ignore
        const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new __VLS_17({
            shadow: "hover",
            ...{ class: "project-card project-card--slide" },
        }));
        const __VLS_19 = __VLS_18({
            shadow: "hover",
            ...{ class: "project-card project-card--slide" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_18));
        /** @type {__VLS_StyleScopedClasses['project-card']} */ ;
        /** @type {__VLS_StyleScopedClasses['project-card--slide']} */ ;
        const { default: __VLS_22 } = __VLS_20.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
        (item.name);
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "project-cover-slot" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['project-cover-slot']} */ ;
        if (item.coverImage) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
                src: (item.coverImage),
                alt: (`${item.name} 配图`),
                loading: "lazy",
            });
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "project-role" },
        });
        /** @type {__VLS_StyleScopedClasses['project-role']} */ ;
        (item.role);
        if (item.background?.trim()) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "project-block" },
            });
            /** @type {__VLS_StyleScopedClasses['project-block']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({
                ...{ class: "project-section-title" },
            });
            /** @type {__VLS_StyleScopedClasses['project-section-title']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "project-text" },
            });
            /** @type {__VLS_StyleScopedClasses['project-text']} */ ;
            (item.background);
        }
        if (item.content?.trim()) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "project-block" },
            });
            /** @type {__VLS_StyleScopedClasses['project-block']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({
                ...{ class: "project-section-title" },
            });
            /** @type {__VLS_StyleScopedClasses['project-section-title']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "project-text" },
            });
            /** @type {__VLS_StyleScopedClasses['project-text']} */ ;
            (item.content);
        }
        if (item.outcomes.length) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "project-block" },
            });
            /** @type {__VLS_StyleScopedClasses['project-block']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({
                ...{ class: "project-section-title" },
            });
            /** @type {__VLS_StyleScopedClasses['project-section-title']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
                ...{ class: "bullet-list bullet-list--plain bullet-list--outcomes" },
            });
            /** @type {__VLS_StyleScopedClasses['bullet-list']} */ ;
            /** @type {__VLS_StyleScopedClasses['bullet-list--plain']} */ ;
            /** @type {__VLS_StyleScopedClasses['bullet-list--outcomes']} */ ;
            for (const [outcome, idx] of __VLS_vFor((item.outcomes))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                    key: (idx),
                    ...{ class: "outcome-item" },
                });
                /** @type {__VLS_StyleScopedClasses['outcome-item']} */ ;
                __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                    ...{ class: "outcome-line" },
                    ...{ class: ({
                            'outcome-line--labeled': Boolean(outcome.label && outcome.body != null)
                        }) },
                    ...{ style: ({
                            marginLeft: outcome.indent > 0
                                ? `calc(var(--pj-indent) * ${outcome.indent})`
                                : '0'
                        }) },
                });
                /** @type {__VLS_StyleScopedClasses['outcome-line']} */ ;
                /** @type {__VLS_StyleScopedClasses['outcome-line--labeled']} */ ;
                if (outcome.label && outcome.body != null && outcome.body.length) {
                    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                        ...{ class: "outcome-label" },
                    });
                    /** @type {__VLS_StyleScopedClasses['outcome-label']} */ ;
                    (outcome.label);
                    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                        ...{ class: "outcome-sep" },
                    });
                    /** @type {__VLS_StyleScopedClasses['outcome-sep']} */ ;
                    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                        ...{ class: "outcome-body" },
                    });
                    /** @type {__VLS_StyleScopedClasses['outcome-body']} */ ;
                    (outcome.body);
                }
                else {
                    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                        ...{ class: "outcome-plain" },
                    });
                    /** @type {__VLS_StyleScopedClasses['outcome-plain']} */ ;
                    (outcome.text);
                }
                // @ts-ignore
                [resume, resume, resume, carouselHeight, carouselType, autoplayInterval, cardScaleInactive,];
            }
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
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
