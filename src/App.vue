<script setup lang="ts">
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
const activeAnchor = ref<string>("strengths");
const showSideRail = ref(false);

function jumpTo(anchor: string) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleScroll() {
  showSideRail.value = window.scrollY > Math.max(320, window.innerHeight * 0.55);

  const sections = navSections.value
    .map((item) => ({ anchor: item.anchor, el: document.getElementById(item.anchor) }))
    .filter((entry): entry is { anchor: string; el: HTMLElement } => Boolean(entry.el));

  if (sections.length === 0) {
    return;
  }

  const viewportH = window.innerHeight;
  const marker = viewportH * 0.42;
  const nearPageBottom =
    window.scrollY + viewportH >= document.documentElement.scrollHeight - 4;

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
</script>

<template>
  <div class="page-shell">
    <div class="tech-orb orb-a"></div>
    <div class="tech-orb orb-b"></div>
    <div class="tech-grid"></div>

    <header class="site-header">
      <div class="container nav-row">
        <span class="brand">Aiden / PM</span>
        <nav>
          <button
            v-for="item in navSections"
            :key="item.id"
            :class="{ active: activeAnchor === item.anchor }"
            @click="jumpTo(item.anchor)"
          >
            {{ item.title }}
          </button>
        </nav>
      </div>
    </header>

    <main>
      <HeroAssistant class="fade-in hero-anim" @jump-to="jumpTo" />
      <div class="container content-wrap">
        <ProfileStrengths class="fade-in stagger-1" :resume="resume" />
        <WorkTimeline class="fade-in stagger-2" :resume="resume" />
        <ProjectsPanel class="fade-in stagger-3" :resume="resume" />
        <EducationContact class="fade-in stagger-4" :resume="resume" />
      </div>
    </main>

    <aside class="side-rail" :class="{ visible: showSideRail }" aria-label="页面快速定位">
      <button
        v-for="item in navSections"
        :key="`rail-${item.id}`"
        type="button"
        :class="{ active: activeAnchor === item.anchor }"
        @click="jumpTo(item.anchor)"
      >
        <span class="dot" aria-hidden="true"></span>
        <span class="label">{{ item.title }}</span>
      </button>
    </aside>
  </div>
</template>
