<script setup lang="ts">
import type { ResumeData } from "../types";
import SectionHead from "./SectionHead.vue";

defineProps<{
  resume: ResumeData;
}>();

function isHighlightedTailLine(text: string) {
  return (
    text.startsWith("参与编写国家中宣部") ||
    text.startsWith("深度共建首批试点") ||
    text.startsWith("所负责融媒标准化产品")
  );
}
</script>

<template>
  <section id="work" class="content-section">
    <SectionHead title="工作经历" />

    <el-timeline class="work-timeline">
      <el-timeline-item
        v-for="item in resume.work"
        :key="`${item.company}-${item.period}`"
        :timestamp="item.period"
        placement="top"
      >
        <el-card shadow="hover" class="work-card">
          <h3>{{ item.company }} · {{ item.role }}</h3>
          <ul class="bullet-list bullet-list--plain">
            <li v-for="(line, index) in item.summary" :key="index">
              <span
                class="structured-line"
                :style="{
                  marginLeft: isHighlightedTailLine(line.text)
                    ? `calc(var(--work-indent) * ${line.indent} - var(--work-indent))`
                    : `calc(var(--work-indent) * ${line.indent})`
                }"
              >
                {{ line.text }}
              </span>
            </li>
          </ul>
        </el-card>
      </el-timeline-item>
    </el-timeline>
  </section>
</template>
