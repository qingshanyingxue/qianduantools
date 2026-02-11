<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("");
const indent = ref(2);
const { copied, copy } = useClipboard();
const error = ref("");

const formatted = computed(() => {
  if (!input.value.trim()) return "";
  try {
    error.value = "";
    const obj = JSON.parse(input.value);
    return JSON.stringify(obj, null, indent.value);
  } catch (e) {
    error.value = e.message;
    return "";
  }
});

const compress = () => {
  if (!input.value.trim()) return;
  try {
    const obj = JSON.parse(input.value);
    input.value = JSON.stringify(obj);
    error.value = "";
  } catch (e) {
    error.value = e.message;
  }
};

const format = () => {
  if (formatted.value) {
    input.value = formatted.value;
  }
};
</script>

<template>
  <div class="tool-card">
    <h2>📋 JSON格式化</h2>
    <div class="input-group">
      <label>输入JSON</label>
      <textarea
        v-model="input"
        rows="10"
        placeholder="粘贴JSON数据..."
      ></textarea>
    </div>
    <div
      class="input-group"
      style="display: flex; align-items: center; gap: 16px"
    >
      <label style="margin: 0">缩进空格:</label>
      <select v-model="indent" style="width: auto">
        <option :value="2">2</option>
        <option :value="4">4</option>
      </select>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="format">格式化</button>
      <button class="btn btn-secondary" @click="compress">压缩</button>
      <button
        class="btn btn-secondary"
        @click="copy(formatted)"
        :disabled="!formatted"
      >
        {{ copied ? "已复制!" : "复制结果" }}
      </button>
    </div>
    <div v-if="error" class="result-box" style="color: var(--error)">
      ❌ {{ error }}
    </div>
    <div v-else-if="formatted" class="result-box">{{ formatted }}</div>
  </div>
</template>
