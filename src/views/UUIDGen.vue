<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const count = ref(5);
const uuids = ref([]);
const uppercase = ref(false);
const noDash = ref(false);
const { copied, copy } = useClipboard();

const generateUUID = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

const generate = () => {
  uuids.value = Array.from({ length: count.value }, () => {
    let uuid = generateUUID();
    if (noDash.value) uuid = uuid.replace(/-/g, "");
    if (uppercase.value) uuid = uuid.toUpperCase();
    return uuid;
  });
};

const copyAll = () => {
  copy(uuids.value.join("\n"));
};

generate();
</script>

<template>
  <div class="tool-card">
    <h2>🆔 UUID生成</h2>
    <div
      style="
        display: flex;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
        margin-bottom: 16px;
      "
    >
      <div class="input-group" style="margin: 0; width: auto">
        <label style="margin-bottom: 4px">数量</label>
        <input
          v-model="count"
          type="number"
          min="1"
          max="100"
          style="width: 80px"
        />
      </div>
      <label
        style="display: flex; align-items: center; gap: 6px; cursor: pointer"
      >
        <input type="checkbox" v-model="uppercase" /> 大写
      </label>
      <label
        style="display: flex; align-items: center; gap: 6px; cursor: pointer"
      >
        <input type="checkbox" v-model="noDash" /> 无横线
      </label>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="generate">生成</button>
      <button
        class="btn btn-secondary"
        @click="copyAll"
        :disabled="!uuids.length"
      >
        {{ copied ? "已复制!" : "复制全部" }}
      </button>
    </div>
    <div v-if="uuids.length" class="result-box">
      <div
        v-for="(uuid, i) in uuids"
        :key="i"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 4px 0;
        "
      >
        <span>{{ uuid }}</span>
        <button
          class="btn btn-secondary"
          style="padding: 4px 8px; font-size: 12px"
          @click="copy(uuid)"
        >
          复制
        </button>
      </div>
    </div>
  </div>
</template>
