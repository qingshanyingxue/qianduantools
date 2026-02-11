<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const value = ref(16);
const baseSize = ref(16);
const { copied, copy } = useClipboard();

const conversions = computed(() => {
  const px = value.value;
  const base = baseSize.value;
  return {
    px: px,
    rem: (px / base).toFixed(4).replace(/\.?0+$/, ""),
    em: (px / base).toFixed(4).replace(/\.?0+$/, ""),
    pt: (px * 0.75).toFixed(2).replace(/\.?0+$/, ""),
    "%": ((px / base) * 100).toFixed(2).replace(/\.?0+$/, ""),
    "vw (1920px)": ((px / 1920) * 100).toFixed(4).replace(/\.?0+$/, ""),
    "vh (1080px)": ((px / 1080) * 100).toFixed(4).replace(/\.?0+$/, ""),
  };
});

const presets = [
  8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96,
];
</script>

<template>
  <div class="tool-card">
    <h2>📐 CSS单位转换</h2>
    <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 16px">
      <div class="input-group" style="margin: 0; flex: 1; min-width: 150px">
        <label>像素值 (px)</label>
        <input v-model="value" type="number" min="0" />
      </div>
      <div class="input-group" style="margin: 0; flex: 1; min-width: 150px">
        <label>根字体大小 (px)</label>
        <input v-model="baseSize" type="number" min="1" />
      </div>
    </div>
    <div class="input-group">
      <label>常用尺寸</label>
      <div class="btn-group">
        <button
          v-for="p in presets"
          :key="p"
          class="btn btn-secondary"
          :style="{
            background: value === p ? 'var(--primary)' : '',
            color: value === p ? 'white' : '',
          }"
          @click="value = p"
        >
          {{ p }}
        </button>
      </div>
    </div>
    <div style="margin-top: 20px">
      <div v-for="(val, unit) in conversions" :key="unit" class="input-group">
        <label>{{ unit }}</label>
        <div style="display: flex; gap: 10px">
          <input
            :value="
              val + (unit === 'px' || unit === 'pt' ? 'px' : unit.split(' ')[0])
            "
            type="text"
            readonly
          />
          <button
            class="btn btn-secondary"
            @click="
              copy(
                val +
                  (unit === 'px' || unit === 'pt' ? 'px' : unit.split(' ')[0]),
              )
            "
          >
            {{ copied ? "✓" : "复制" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
