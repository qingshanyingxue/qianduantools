<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useClipboard } from "../composables/useClipboard";

const currentTs = ref(Date.now());
const inputTs = ref("");
const inputDate = ref("");
const tsResult = ref("");
const dateResult = ref("");
const { copied, copy } = useClipboard();

let timer;

onMounted(() => {
  timer = setInterval(() => (currentTs.value = Date.now()), 1000);
});

onUnmounted(() => clearInterval(timer));

const tsToDate = () => {
  const ts = parseInt(inputTs.value);
  if (isNaN(ts)) {
    dateResult.value = "请输入有效的时间戳";
    return;
  }
  const date = new Date(ts.toString().length === 10 ? ts * 1000 : ts);
  dateResult.value = date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const dateToTs = () => {
  const date = new Date(inputDate.value);
  if (isNaN(date.getTime())) {
    tsResult.value = "请输入有效的日期";
    return;
  }
  tsResult.value = `秒: ${Math.floor(date.getTime() / 1000)}\n毫秒: ${date.getTime()}`;
};

const setNow = () => {
  inputDate.value = new Date().toISOString().slice(0, 16);
};
</script>

<template>
  <div class="tool-card">
    <h2>⏰ 时间戳转换</h2>
    <div
      class="result-box"
      style="margin-bottom: 20px; text-align: center; font-size: 1.25rem"
    >
      当前时间戳: {{ currentTs }} (毫秒) |
      {{ Math.floor(currentTs / 1000) }} (秒)
    </div>
    <div class="grid-2">
      <div>
        <div class="input-group">
          <label>时间戳转日期</label>
          <input
            v-model="inputTs"
            type="text"
            placeholder="输入时间戳 (秒或毫秒)"
          />
        </div>
        <button class="btn btn-primary" @click="tsToDate">转换</button>
        <div v-if="dateResult" class="result-box">{{ dateResult }}</div>
      </div>
      <div>
        <div class="input-group">
          <label>日期转时间戳</label>
          <input v-model="inputDate" type="datetime-local" />
        </div>
        <div class="btn-group">
          <button class="btn btn-primary" @click="dateToTs">转换</button>
          <button class="btn btn-secondary" @click="setNow">当前时间</button>
        </div>
        <div v-if="tsResult" class="result-box">{{ tsResult }}</div>
      </div>
    </div>
  </div>
</template>
