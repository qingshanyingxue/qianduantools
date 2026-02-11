<script setup>
import { ref, watch } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("255");
const inputBase = ref(10);
const results = ref({});
const error = ref("");
const { copied, copy } = useClipboard();

const convert = () => {
  if (!input.value) {
    results.value = {};
    return;
  }
  try {
    error.value = "";
    const num = parseInt(input.value, inputBase.value);
    if (isNaN(num)) throw new Error("无效数字");
    results.value = {
      "二进制 (2)": num.toString(2),
      "八进制 (8)": num.toString(8),
      "十进制 (10)": num.toString(10),
      "十六进制 (16)": num.toString(16).toUpperCase(),
    };
  } catch (e) {
    error.value = e.message;
    results.value = {};
  }
};

watch([input, inputBase], convert, { immediate: true });
</script>

<template>
  <div class="tool-card">
    <h2>🔢 进制转换</h2>
    <div style="display: flex; gap: 16px; flex-wrap: wrap">
      <div class="input-group" style="flex: 1; min-width: 200px">
        <label>输入数字</label>
        <input v-model="input" type="text" placeholder="输入数字..." />
      </div>
      <div class="input-group" style="width: 150px">
        <label>输入进制</label>
        <select v-model="inputBase">
          <option :value="2">二进制</option>
          <option :value="8">八进制</option>
          <option :value="10">十进制</option>
          <option :value="16">十六进制</option>
        </select>
      </div>
    </div>
    <div v-if="error" class="result-box" style="color: var(--error)">
      ❌ {{ error }}
    </div>
    <div v-else-if="Object.keys(results).length">
      <div v-for="(val, base) in results" :key="base" class="input-group">
        <label>{{ base }}</label>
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
