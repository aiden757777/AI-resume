<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import type { ResumeData } from "../types";
import SectionHead from "./SectionHead.vue";

const props = defineProps<{
  resume: ResumeData;
}>();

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

</script>

<template>
  <section id="projects" class="content-section">
    <SectionHead title="项目经验" />

    <div v-if="resume.projects.length" class="projects-carousel-outer">
      <el-carousel
        class="projects-carousel"
        :height="carouselHeight"
        :type="carouselType"
        :autoplay="resume.projects.length > 1"
        :interval="autoplayInterval"
        arrow="always"
        :pause-on-hover="true"
        :card-scale="cardScaleInactive"
      >
        <el-carousel-item
          v-for="item in resume.projects"
          :key="item.name"
          class="projects-carousel-item"
        >
          <div class="projects-carousel-item-inner">
            <el-card shadow="hover" class="project-card project-card--slide">
              <h3>{{ item.name }}</h3>
              <div class="project-cover-slot" aria-hidden="true">
                <img
                  v-if="item.coverImage"
                  :src="item.coverImage"
                  :alt="`${item.name} 配图`"
                  loading="lazy"
                />
              </div>
              <p class="project-role">{{ item.role }}</p>

              <div v-if="item.background?.trim()" class="project-block">
                <h4 class="project-section-title">项目背景</h4>
                <p class="project-text">{{ item.background }}</p>
              </div>

              <div v-if="item.content?.trim()" class="project-block">
                <h4 class="project-section-title">项目内容</h4>
                <p class="project-text">{{ item.content }}</p>
              </div>

              <div v-if="item.outcomes.length" class="project-block">
                <h4 class="project-section-title">项目成果</h4>
                <ul class="bullet-list bullet-list--plain bullet-list--outcomes">
                  <li
                    v-for="(outcome, idx) in item.outcomes"
                    :key="idx"
                    class="outcome-item"
                  >
                    <div
                      class="outcome-line"
                      :class="{
                        'outcome-line--labeled':
                          Boolean(outcome.label && outcome.body != null)
                      }"
                      :style="{
                        marginLeft:
                          outcome.indent > 0
                            ? `calc(var(--pj-indent) * ${outcome.indent})`
                            : '0'
                      }"
                    >
                      <template
                        v-if="outcome.label && outcome.body != null && outcome.body.length"
                      >
                        <span class="outcome-label">{{ outcome.label }}</span>
                        <span class="outcome-sep">：</span>
                        <span class="outcome-body">{{ outcome.body }}</span>
                      </template>
                      <template v-else>
                        <span class="outcome-plain">{{ outcome.text }}</span>
                      </template>
                    </div>
                  </li>
                </ul>
              </div>
            </el-card>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </section>
</template>
