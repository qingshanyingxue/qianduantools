<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const imageData = ref(null);
const base64Output = ref("");
const imageInfo = ref(null);
const { copied, copy } = useClipboard();

const handleFile = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  imageInfo.value = {
    name: file.name,
    type: file.type,
    size: (file.size / 1024).toFixed(2) + " KB",
  };

  const reader = new FileReader();
  reader.onload = (event) => {
    imageData.value = event.target.result;
    base64Output.value = event.target.result;

    const img = new Image();
    img.onload = () => {
      imageInfo.value.width = img.width;
      imageInfo.value.height = img.height;
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
};

const downloadResized = (scale) => {
  if (!imageData.value) return;
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const link = document.createElement("a");
    link.download = `resized_${scale}x.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };
  img.src = imageData.value;
};

const convertFormat = (format) => {
  if (!imageData.value) return;
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const link = document.createElement("a");
    link.download = `converted.${format}`;
    link.href = canvas.toDataURL(`image/${format}`, 0.9);
    link.click();
  };
  img.src = imageData.value;
};
</script>

<template>
  <div class="tool-card">
    <h2>🖼️ 图片工具</h2>
    <div class="input-group">
      <label>选择图片</label>
      <input
        type="file"
        accept="image/*"
        @change="handleFile"
        style="padding: 10px"
      />
    </div>

    <div v-if="imageData" class="grid-2" style="margin-top: 20px">
      <div>
        <img
          :src="imageData"
          style="
            max-width: 100%;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          "
        />
        <div
          v-if="imageInfo"
          style="
            margin-top: 10px;
            font-size: 14px;
            color: var(--text-secondary);
          "
        >
          <p>文件名: {{ imageInfo.name }}</p>
          <p>类型: {{ imageInfo.type }}</p>
          <p>大小: {{ imageInfo.size }}</p>
          <p v-if="imageInfo.width">
            尺寸: {{ imageInfo.width }} x {{ imageInfo.height }}
          </p>
        </div>
      </div>
      <div>
        <div class="input-group">
          <label>缩放下载</label>
          <div class="btn-group">
            <button class="btn btn-secondary" @click="downloadResized(0.25)">
              25%
            </button>
            <button class="btn btn-secondary" @click="downloadResized(0.5)">
              50%
            </button>
            <button class="btn btn-secondary" @click="downloadResized(0.75)">
              75%
            </button>
            <button class="btn btn-secondary" @click="downloadResized(1)">
              100%
            </button>
            <button class="btn btn-secondary" @click="downloadResized(2)">
              200%
            </button>
          </div>
        </div>
        <div class="input-group">
          <label>格式转换</label>
          <div class="btn-group">
            <button class="btn btn-secondary" @click="convertFormat('png')">
              PNG
            </button>
            <button class="btn btn-secondary" @click="convertFormat('jpeg')">
              JPEG
            </button>
            <button class="btn btn-secondary" @click="convertFormat('webp')">
              WebP
            </button>
          </div>
        </div>
        <div class="input-group">
          <label>Base64</label>
          <textarea
            :value="base64Output"
            rows="6"
            readonly
            style="font-size: 12px"
          ></textarea>
          <button
            class="btn btn-secondary"
            style="margin-top: 8px"
            @click="copy(base64Output)"
          >
            {{ copied ? "已复制!" : "复制Base64" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
