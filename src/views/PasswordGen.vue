<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const length = ref(16);
const count = ref(5);
const useLower = ref(true);
const useUpper = ref(true);
const useNumbers = ref(true);
const useSymbols = ref(true);
const passwords = ref([]);
const { copied, copy } = useClipboard();

const chars = computed(() => {
  let str = "";
  if (useLower.value) str += "abcdefghijklmnopqrstuvwxyz";
  if (useUpper.value) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (useNumbers.value) str += "0123456789";
  if (useSymbols.value) str += "!@#$%^&*()_+-=[]{}|;:,.<>?";
  return str;
});

const strength = computed(() => {
  const len = length.value;
  const types = [
    useLower.value,
    useUpper.value,
    useNumbers.value,
    useSymbols.value,
  ].filter(Boolean).length;
  if (len >= 16 && types >= 3) return { text: "强", color: "#22c55e" };
  if (len >= 12 && types >= 2) return { text: "中", color: "#eab308" };
  return { text: "弱", color: "#ef4444" };
});

const generate = () => {
  if (!chars.value) return;
  passwords.value = Array.from({ length: count.value }, () => {
    return Array.from(
      { length: length.value },
      () => chars.value[Math.floor(Math.random() * chars.value.length)],
    ).join("");
  });
};

generate();
</script>

<template>
  <div class="tool-card">
    <h2>🔑 密码生成</h2>
    <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 16px">
      <div class="input-group" style="margin: 0">
        <label>长度: {{ length }}</label>
        <input
          type="range"
          v-model="length"
          min="4"
          max="64"
          style="width: 200px"
        />
      </div>
      <div class="input-group" style="margin: 0">
        <label>数量</label>
        <input
          v-model="count"
          type="number"
          min="1"
          max="20"
          style="width: 80px"
        />
      </div>
      <div style="display: flex; gap: 16px; align-items: center">
        <label><input type="checkbox" v-model="useLower" /> 小写</label>
        <label><input type="checkbox" v-model="useUpper" /> 大写</label>
        <label><input type="checkbox" v-model="useNumbers" /> 数字</label>
        <label><input type="checkbox" v-model="useSymbols" /> 符号</label>
      </div>
    </div>
    <div style="margin-bottom: 16px">
      密码强度:
      <span :style="{ color: strength.color, fontWeight: 'bold' }">{{
        strength.text
      }}</span>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="generate" :disabled="!chars">
        生成
      </button>
      <button class="btn btn-secondary" @click="copy(passwords.join('\n'))">
        {{ copied ? "已复制!" : "复制全部" }}
      </button>
    </div>
    <div v-if="passwords.length" class="result-box">
      <div
        v-for="(pwd, i) in passwords"
        :key="i"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 6px 0;
          border-bottom: 1px solid #e2e8f0;
        "
      >
        <code style="font-size: 14px; word-break: break-all">{{ pwd }}</code>
        <button
          class="btn btn-secondary"
          style="
            padding: 4px 8px;
            font-size: 12px;
            flex-shrink: 0;
            margin-left: 10px;
          "
          @click="copy(pwd)"
        >
          复制
        </button>
      </div>
    </div>
  </div>
</template>
