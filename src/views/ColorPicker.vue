<script setup>
import { ref, computed, watch } from "vue";
import { useClipboard } from "../composables/useClipboard";

const hexColor = ref("#4f46e5");
const { copied, copy } = useClipboard();

const rgb = computed(() => {
  const hex = hexColor.value.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return { r, g, b };
});

const rgbString = computed(
  () => `rgb(${rgb.value.r}, ${rgb.value.g}, ${rgb.value.b})`,
);

const hsl = computed(() => {
  let { r, g, b } = rgb.value;
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0,
    s = 0,
    l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
});

const hslString = computed(
  () => `hsl(${hsl.value.h}, ${hsl.value.s}%, ${hsl.value.l}%)`,
);

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#000000",
  "#ffffff",
];
</script>

<template>
  <div class="tool-card">
    <h2>🎨 颜色转换</h2>
    <div
      style="display: flex; gap: 20px; align-items: flex-start; flex-wrap: wrap"
    >
      <div>
        <input
          type="color"
          v-model="hexColor"
          style="width: 150px; height: 150px; border: none; cursor: pointer"
        />
      </div>
      <div style="flex: 1; min-width: 300px">
        <div class="input-group">
          <label>HEX</label>
          <div style="display: flex; gap: 10px">
            <input v-model="hexColor" type="text" />
            <button class="btn btn-secondary" @click="copy(hexColor)">
              {{ copied ? "✓" : "复制" }}
            </button>
          </div>
        </div>
        <div class="input-group">
          <label>RGB</label>
          <div style="display: flex; gap: 10px">
            <input :value="rgbString" type="text" readonly />
            <button class="btn btn-secondary" @click="copy(rgbString)">
              复制
            </button>
          </div>
        </div>
        <div class="input-group">
          <label>HSL</label>
          <div style="display: flex; gap: 10px">
            <input :value="hslString" type="text" readonly />
            <button class="btn btn-secondary" @click="copy(hslString)">
              复制
            </button>
          </div>
        </div>
        <div class="input-group">
          <label>预设颜色</label>
          <div style="display: flex; gap: 8px; flex-wrap: wrap">
            <div
              v-for="c in presets"
              :key="c"
              @click="hexColor = c"
              :style="{
                background: c,
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                cursor: 'pointer',
                border: '2px solid #e2e8f0',
              }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
