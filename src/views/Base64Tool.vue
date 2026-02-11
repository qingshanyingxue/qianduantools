<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("");
const output = ref("");
const { copied, copy } = useClipboard();

const encode = () => {
  try {
    output.value = btoa(unescape(encodeURIComponent(input.value)));
  } catch (e) {
    output.value = "编码失败: " + e.message;
  }
};

const decode = () => {
  try {
    output.value = decodeURIComponent(escape(atob(input.value)));
  } catch (e) {
    output.value = "解码失败: " + e.message;
  }
};
</script>

<template>
  <div class="tool-card">
    <h2>🔐 Base64编解码</h2>
    <div class="input-group">
      <label>输入文本</label>
      <textarea
        v-model="input"
        rows="6"
        placeholder="输入要编码或解码的文本..."
      ></textarea>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="encode">编码</button>
      <button class="btn btn-primary" @click="decode">解码</button>
      <button
        class="btn btn-secondary"
        @click="copy(output)"
        :disabled="!output"
      >
        {{ copied ? "已复制!" : "复制结果" }}
      </button>
    </div>
    <div v-if="output" class="result-box">{{ output }}</div>
  </div>
</template>
