<script setup lang="ts">
import type { ResumeData } from "../types";
import SectionHead from "./SectionHead.vue";

defineProps<{
  resume: ResumeData;
}>();
</script>

<template>
  <section id="strengths" class="content-section">
    <SectionHead title="关于我" />

    <el-card shadow="hover">
      <ul class="bullet-list">
        <li v-for="item in resume.strengths" :key="item">{{ item }}</li>
      </ul>
    </el-card>
  </section>
</template>
