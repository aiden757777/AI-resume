<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>

<template>
  <header class="section-head">
    <h2>{{ title }}</h2>
  </header>
</template>
