<script setup>
import { ref, computed } from "vue";

const pattern = ref("");
const flags = ref("g");
const testText = ref("Hello World! hello world!");
const replacement = ref("");

const matches = computed(() => {
  if (!pattern.value || !testText.value) return [];
  try {
    const regex = new RegExp(pattern.value, flags.value);
    const results = [];
    let match;
    if (flags.value.includes("g")) {
      while ((match = regex.exec(testText.value)) !== null) {
        results.push({
          match: match[0],
          index: match.index,
          groups: match.slice(1),
        });
      }
    } else {
      match = regex.exec(testText.value);
      if (match)
        results.push({
          match: match[0],
          index: match.index,
          groups: match.slice(1),
        });
    }
    return results;
  } catch {
    return [];
  }
});

const highlighted = computed(() => {
  if (!pattern.value || !testText.value) return testText.value;
  try {
    const regex = new RegExp(pattern.value, flags.value);
    return testText.value.replace(
      regex,
      '<mark style="background:#fef08a;padding:2px 4px;border-radius:2px;">$&</mark>',
    );
  } catch {
    return testText.value;
  }
});

const replaced = computed(() => {
  if (!pattern.value || !testText.value || !replacement.value) return "";
  try {
    const regex = new RegExp(pattern.value, flags.value);
    return testText.value.replace(regex, replacement.value);
  } catch {
    return "";
  }
});

const presets = [
  { name: "邮箱", pattern: "[\\w.-]+@[\\w.-]+\\.\\w+" },
  { name: "手机号", pattern: "1[3-9]\\d{9}" },
  { name: "URL", pattern: "https?://[\\w.-]+(?:/[\\w./-]*)?" },
  { name: "IP地址", pattern: "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}" },
  { name: "中文", pattern: "[\\u4e00-\\u9fa5]+" },
];
</script>

<template>
  <div class="tool-card">
    <h2>🔍 正则测试</h2>
    <div class="input-group">
      <label>正则表达式</label>
      <div style="display: flex; gap: 10px">
        <input v-model="pattern" type="text" placeholder="输入正则表达式..." />
        <select v-model="flags" style="width: 100px">
          <option value="g">g (全局)</option>
          <option value="gi">gi (全局+忽略大小写)</option>
          <option value="gm">gm (全局+多行)</option>
          <option value="i">i (忽略大小写)</option>
        </select>
      </div>
    </div>
    <div class="input-group">
      <label>常用正则</label>
      <div class="btn-group">
        <button
          v-for="p in presets"
          :key="p.name"
          class="btn btn-secondary"
          @click="pattern = p.pattern"
        >
          {{ p.name }}
        </button>
      </div>
    </div>
    <div class="input-group">
      <label>测试文本</label>
      <textarea v-model="testText" rows="4"></textarea>
    </div>
    <div class="input-group">
      <label>替换为</label>
      <input
        v-model="replacement"
        type="text"
        placeholder="替换文本 (可用 $1, $2 等)"
      />
    </div>
    <div class="grid-2">
      <div>
        <h4 style="margin-bottom: 10px">匹配结果 ({{ matches.length }})</h4>
        <div class="result-box" v-html="highlighted"></div>
        <div v-if="matches.length" style="margin-top: 10px">
          <div
            v-for="(m, i) in matches"
            :key="i"
            style="font-size: 13px; margin: 4px 0"
          >
            [{{ m.index }}] "{{ m.match }}"
            {{ m.groups.length ? `分组: ${m.groups.join(", ")}` : "" }}
          </div>
        </div>
      </div>
      <div v-if="replaced">
        <h4 style="margin-bottom: 10px">替换结果</h4>
        <div class="result-box">{{ replaced }}</div>
      </div>
    </div>
  </div>
</template>
