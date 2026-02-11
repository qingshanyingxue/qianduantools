<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("");
const output = ref("");
const { copied, copy } = useClipboard();

const encode = () => {
  output.value = encodeURIComponent(input.value);
};

const decode = () => {
  try {
    output.value = decodeURIComponent(input.value);
  } catch (e) {
    output.value = "解码失败: " + e.message;
  }
};

const encodeAll = () => {
  output.value = encodeURI(input.value);
};
</script>

<template>
  <div class="tool-card">
    <h2>🔗 URL编解码</h2>
    <div class="input-group">
      <label>输入URL或文本</label>
      <textarea
        v-model="input"
        rows="6"
        placeholder="输入URL或需要编码的文本..."
      ></textarea>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="encode">编码(组件)</button>
      <button class="btn btn-primary" @click="encodeAll">编码(完整URL)</button>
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
