<script setup>
import { ref, computed } from "vue";

const text1 = ref("");
const text2 = ref("");

const diff = computed(() => {
  if (!text1.value && !text2.value) return [];
  const lines1 = text1.value.split("\n");
  const lines2 = text2.value.split("\n");
  const maxLen = Math.max(lines1.length, lines2.length);
  const result = [];

  for (let i = 0; i < maxLen; i++) {
    const l1 = lines1[i] ?? "";
    const l2 = lines2[i] ?? "";
    if (l1 === l2) {
      result.push({ type: "same", line: i + 1, content: l1 });
    } else {
      if (l1) result.push({ type: "removed", line: i + 1, content: l1 });
      if (l2) result.push({ type: "added", line: i + 1, content: l2 });
    }
  }
  return result;
});

const stats = computed(() => {
  const added = diff.value.filter((d) => d.type === "added").length;
  const removed = diff.value.filter((d) => d.type === "removed").length;
  const same = diff.value.filter((d) => d.type === "same").length;
  return { added, removed, same };
});

const swap = () => {
  const temp = text1.value;
  text1.value = text2.value;
  text2.value = temp;
};

const clear = () => {
  text1.value = "";
  text2.value = "";
};
</script>

<template>
  <div class="tool-card">
    <h2>📝 文本对比</h2>
    <div class="grid-2">
      <div class="input-group">
        <label>原始文本</label>
        <textarea
          v-model="text1"
          rows="10"
          placeholder="输入原始文本..."
        ></textarea>
      </div>
      <div class="input-group">
        <label>对比文本</label>
        <textarea
          v-model="text2"
          rows="10"
          placeholder="输入对比文本..."
        ></textarea>
      </div>
    </div>
    <div class="btn-group" style="margin: 16px 0">
      <button class="btn btn-secondary" @click="swap">🔄 交换</button>
      <button class="btn btn-secondary" @click="clear">🗑️ 清空</button>
    </div>
    <div v-if="diff.length" style="margin-bottom: 16px">
      <span style="color: var(--success)">+{{ stats.added }} 新增</span> |
      <span style="color: var(--error)">-{{ stats.removed }} 删除</span> |
      <span>{{ stats.same }} 相同</span>
    </div>
    <div v-if="diff.length" class="result-box" style="max-height: 400px">
      <div
        v-for="(d, i) in diff"
        :key="i"
        :style="{
          background:
            d.type === 'added'
              ? '#dcfce7'
              : d.type === 'removed'
                ? '#fee2e2'
                : 'transparent',
          padding: '2px 8px',
          borderLeft:
            d.type === 'added'
              ? '3px solid #22c55e'
              : d.type === 'removed'
                ? '3px solid #ef4444'
                : '3px solid transparent',
        }"
      >
        <span style="color: #94a3b8; margin-right: 10px">{{ d.line }}</span>
        <span
          :style="{
            color:
              d.type === 'added'
                ? '#16a34a'
                : d.type === 'removed'
                  ? '#dc2626'
                  : 'inherit',
          }"
        >
          {{ d.type === "added" ? "+" : d.type === "removed" ? "-" : " " }}
          {{ d.content || "(空行)" }}
        </span>
      </div>
    </div>
  </div>
</template>
