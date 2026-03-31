<script setup lang="ts">
import { useAssistantSearch } from "../composables/useAssistantSearch";

const { input, answer, aiHealth, aiHealthText, ask } = useAssistantSearch();

function onAsk() {
  ask();
}
</script>

<template>
  <section id="hero" class="hero">
    <div class="container hero-center">
      <div class="hero-inner">
        <p class="hero-badge">Welcome Aiden‘s Resume Assistant</p>
        <h1>您好，我是何锡明</h1>
        <p class="hero-desc">
          10年产品全链路工作经验 具备0-1-N产品全生命周期管理能力
        </p>
        <div class="hero-meta">
          <span>AI+XR+DT</span>
          <span>技术落地产品化</span>
          <span>商业结果意识</span>
        </div>

        <el-input
          v-model="input"
          class="assistant-input"
          size="large"
          clearable
          placeholder="关于我，你有什么想了解的吗？"
          @keyup.enter="onAsk"
        >
          <template #append>
            <el-button type="primary" @click="onAsk">提问</el-button>
          </template>
        </el-input>
        <div class="ai-status-wrap" role="status" aria-live="polite">
          <span class="ai-status-dot" :class="`is-${aiHealth}`" />
          <span class="ai-status-text">{{ aiHealthText }}</span>
        </div>

        <div v-if="answer" class="answer-grid">
          <el-card class="answer-card answer-card--left" shadow="never">
            <p class="answer-title">智能回答</p>
            <p class="answer-text">{{ answer.text }}</p>
          </el-card>
        </div>
      </div>
    </div>
  </section>
</template>
