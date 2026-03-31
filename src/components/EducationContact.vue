<script setup lang="ts">
import type { ResumeData } from "../types";
import SectionHead from "./SectionHead.vue";

defineProps<{
  resume: ResumeData;
}>();

function parseEducationLine(line: string) {
  const trimmed = line.trim();
  const m = trimmed.match(/^(.*?)(\d{4}\.\d{2}\s*-\s*\d{4}\.\d{2})$/);
  if (!m) {
    return { school: trimmed, majorDegree: "", period: "" };
  }
  const beforePeriod = m[1].trim();
  const tokens = beforePeriod.split(/\s+/).filter(Boolean);
  const majorDegree =
    tokens.length >= 2 ? `${tokens[tokens.length - 2]} ${tokens[tokens.length - 1]}` : "";
  const school =
    tokens.length >= 3 ? tokens.slice(0, -2).join(" ") : beforePeriod;

  return {
    school,
    majorDegree,
    period: m[2].replace(/\s+/g, " ").trim()
  };
}
</script>

<template>
  <section id="education" class="content-section">
    <SectionHead title="教育经历" />

    <el-card shadow="hover">
      <ul class="bullet-list education-list">
        <li v-for="item in resume.education" :key="item">
          <span class="education-school">{{ parseEducationLine(item).school }}</span>
          <span class="education-degree">{{ parseEducationLine(item).majorDegree }}</span>
          <span class="education-period">{{ parseEducationLine(item).period }}</span>
        </li>
      </ul>
    </el-card>
  </section>

  <section id="contact" class="content-section">
    <SectionHead title="联系我" />

    <el-card shadow="hover" class="contact-card">
      <p>电话：{{ resume.profile.phone }}</p>
      <p>邮箱：{{ resume.profile.email }}</p>
    </el-card>
  </section>
</template>
