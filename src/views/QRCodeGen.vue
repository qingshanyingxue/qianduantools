<script setup>
import { ref, watch } from "vue";
import QRCode from "qrcode";

const text = ref("https://example.com");
const size = ref(256);
const color = ref("#000000");
const bgColor = ref("#ffffff");
const qrDataUrl = ref("");

const generate = async () => {
  if (!text.value) return;
  try {
    qrDataUrl.value = await QRCode.toDataURL(text.value, {
      width: size.value,
      color: { dark: color.value, light: bgColor.value },
    });
  } catch (e) {
    console.error(e);
  }
};

const download = () => {
  const link = document.createElement("a");
  link.download = "qrcode.png";
  link.href = qrDataUrl.value;
  link.click();
};

watch([text, size, color, bgColor], generate, { immediate: true });
</script>

<template>
  <div class="tool-card">
    <h2>📱 二维码生成</h2>
    <div class="grid-2">
      <div>
        <div class="input-group">
          <label>内容</label>
          <textarea
            v-model="text"
            rows="4"
            placeholder="输入文本或URL..."
          ></textarea>
        </div>
        <div class="input-group">
          <label>尺寸: {{ size }}px</label>
          <input type="range" v-model="size" min="128" max="512" step="32" />
        </div>
        <div style="display: flex; gap: 16px">
          <div class="input-group" style="flex: 1">
            <label>前景色</label>
            <input
              type="color"
              v-model="color"
              style="width: 100%; height: 40px"
            />
          </div>
          <div class="input-group" style="flex: 1">
            <label>背景色</label>
            <input
              type="color"
              v-model="bgColor"
              style="width: 100%; height: 40px"
            />
          </div>
        </div>
        <button
          class="btn btn-primary"
          @click="download"
          :disabled="!qrDataUrl"
        >
          下载二维码
        </button>
      </div>
      <div style="display: flex; justify-content: center; align-items: center">
        <img
          v-if="qrDataUrl"
          :src="qrDataUrl"
          alt="QR Code"
          style="
            max-width: 100%;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          "
        />
      </div>
    </div>
  </div>
</template>
