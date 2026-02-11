<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const input = ref("");
const output = ref("");
const { copied, copy } = useClipboard();

const escapeMap = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;",
  "`": "&#x60;",
  "=": "&#x3D;",
};

const unescapeMap = Object.fromEntries(
  Object.entries(escapeMap).map(([k, v]) => [v, k]),
);

const escape = () => {
  output.value = input.value.replace(/[&<>"'`=/]/g, (char) => escapeMap[char]);
};

const unescape = () => {
  output.value = input.value.replace(
    /&amp;|&lt;|&gt;|&quot;|&#39;|&#x2F;|&#x60;|&#x3D;/g,
    (entity) => unescapeMap[entity],
  );
};

const entities = [
  { char: "&", entity: "&amp;", name: "Ampersand" },
  { char: "<", entity: "&lt;", name: "Less than" },
  { char: ">", entity: "&gt;", name: "Greater than" },
  { char: '"', entity: "&quot;", name: "Double quote" },
  { char: "'", entity: "&#39;", name: "Single quote" },
  { char: " ", entity: "&nbsp;", name: "Non-breaking space" },
  { char: "©", entity: "&copy;", name: "Copyright" },
  { char: "®", entity: "&reg;", name: "Registered" },
  { char: "™", entity: "&trade;", name: "Trademark" },
  { char: "€", entity: "&euro;", name: "Euro" },
  { char: "£", entity: "&pound;", name: "Pound" },
  { char: "¥", entity: "&yen;", name: "Yen" },
];
</script>

<template>
  <div class="tool-card">
    <h2>🏷️ HTML转义</h2>
    <div class="input-group">
      <label>输入文本</label>
      <textarea
        v-model="input"
        rows="6"
        placeholder="输入HTML或需要转义的文本..."
      ></textarea>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="escape">转义</button>
      <button class="btn btn-primary" @click="unescape">反转义</button>
      <button
        class="btn btn-secondary"
        @click="copy(output)"
        :disabled="!output"
      >
        {{ copied ? "已复制!" : "复制结果" }}
      </button>
    </div>
    <div v-if="output" class="result-box">{{ output }}</div>

    <div style="margin-top: 24px">
      <h4 style="margin-bottom: 12px">常用HTML实体</h4>
      <div
        style="
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 8px;
        "
      >
        <div
          v-for="e in entities"
          :key="e.entity"
          style="
            display: flex;
            justify-content: space-between;
            padding: 8px 12px;
            background: #f1f5f9;
            border-radius: 6px;
            font-size: 13px;
          "
        >
          <span>{{ e.char }} → {{ e.entity }}</span>
          <button
            style="
              background: none;
              border: none;
              cursor: pointer;
              color: var(--primary);
            "
            @click="copy(e.entity)"
          >
            复制
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
