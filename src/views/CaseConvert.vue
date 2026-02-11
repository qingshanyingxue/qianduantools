<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("hello world example");
const { copied, copy } = useClipboard();

const conversions = computed(() => {
  const text = input.value.trim();
  if (!text) return {};

  const words = text.toLowerCase().split(/[\s_-]+/);

  return {
    "小写 (lowercase)": text.toLowerCase(),
    "大写 (UPPERCASE)": text.toUpperCase(),
    "首字母大写 (Title Case)": words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    "句子格式 (Sentence case)":
      text.charAt(0).toUpperCase() + text.slice(1).toLowerCase(),
    "驼峰命名 (camelCase)": words
      .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(""),
    "帕斯卡命名 (PascalCase)": words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(""),
    "蛇形命名 (snake_case)": words.join("_"),
    "大蛇形 (SCREAMING_SNAKE)": words.join("_").toUpperCase(),
    "短横线 (kebab-case)": words.join("-"),
    "常量格式 (CONSTANT_CASE)": words.join("_").toUpperCase(),
    "点分隔 (dot.case)": words.join("."),
    "路径格式 (path/case)": words.join("/"),
  };
});
</script>

<template>
  <div class="tool-card">
    <h2>🔤 大小写转换</h2>
    <div class="input-group">
      <label>输入文本</label>
      <textarea
        v-model="input"
        rows="3"
        placeholder="输入要转换的文本..."
      ></textarea>
    </div>
    <div v-if="Object.keys(conversions).length">
      <div v-for="(val, name) in conversions" :key="name" class="input-group">
        <label>{{ name }}</label>
        <div style="display: flex; gap: 10px">
          <input :value="val" type="text" readonly />
          <button class="btn btn-secondary" @click="copy(val)">
            {{ copied ? "✓" : "复制" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
