<script setup>
import { ref } from "vue";
import { useClipboard } from "../composables/useClipboard";

const type = ref("paragraphs");
const count = ref(3);
const output = ref("");
const { copied, copy } = useClipboard();

const words = [
  "lorem",
  "ipsum",
  "dolor",
  "sit",
  "amet",
  "consectetur",
  "adipiscing",
  "elit",
  "sed",
  "do",
  "eiusmod",
  "tempor",
  "incididunt",
  "ut",
  "labore",
  "et",
  "dolore",
  "magna",
  "aliqua",
  "enim",
  "ad",
  "minim",
  "veniam",
  "quis",
  "nostrud",
  "exercitation",
  "ullamco",
  "laboris",
  "nisi",
  "aliquip",
  "ex",
  "ea",
  "commodo",
  "consequat",
  "duis",
  "aute",
  "irure",
  "in",
  "reprehenderit",
  "voluptate",
  "velit",
  "esse",
  "cillum",
  "fugiat",
  "nulla",
  "pariatur",
  "excepteur",
  "sint",
  "occaecat",
  "cupidatat",
  "non",
  "proident",
  "sunt",
  "culpa",
  "qui",
  "officia",
  "deserunt",
  "mollit",
  "anim",
  "id",
  "est",
  "laborum",
];

const randomWord = () => words[Math.floor(Math.random() * words.length)];

const generateSentence = () => {
  const len = 8 + Math.floor(Math.random() * 12);
  const sentence = Array.from({ length: len }, randomWord).join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
};

const generateParagraph = () => {
  const len = 4 + Math.floor(Math.random() * 4);
  return Array.from({ length: len }, generateSentence).join(" ");
};

const generate = () => {
  if (type.value === "words") {
    output.value = Array.from({ length: count.value }, randomWord).join(" ");
  } else if (type.value === "sentences") {
    output.value = Array.from({ length: count.value }, generateSentence).join(
      " ",
    );
  } else {
    output.value = Array.from({ length: count.value }, generateParagraph).join(
      "\n\n",
    );
  }
};

generate();
</script>

<template>
  <div class="tool-card">
    <h2>📰 占位文本生成</h2>
    <div
      style="
        display: flex;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
        margin-bottom: 16px;
      "
    >
      <div class="input-group" style="margin: 0">
        <label>类型</label>
        <select v-model="type" style="width: 120px">
          <option value="words">单词</option>
          <option value="sentences">句子</option>
          <option value="paragraphs">段落</option>
        </select>
      </div>
      <div class="input-group" style="margin: 0">
        <label>数量</label>
        <input
          v-model="count"
          type="number"
          min="1"
          max="50"
          style="width: 80px"
        />
      </div>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" @click="generate">生成</button>
      <button class="btn btn-secondary" @click="copy(output)">
        {{ copied ? "已复制!" : "复制" }}
      </button>
    </div>
    <div v-if="output" class="result-box" style="white-space: pre-wrap">
      {{ output }}
    </div>
  </div>
</template>
