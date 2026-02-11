<script setup>
import { ref } from "vue";
import CryptoJS from "crypto-js";
import { useClipboard } from "../composables/useClipboard";

const input = ref("");
const results = ref({});
const { copied, copy } = useClipboard();

const calculate = () => {
  if (!input.value) {
    results.value = {};
    return;
  }
  results.value = {
    MD5: CryptoJS.MD5(input.value).toString(),
    "SHA-1": CryptoJS.SHA1(input.value).toString(),
    "SHA-256": CryptoJS.SHA256(input.value).toString(),
    "SHA-512": CryptoJS.SHA512(input.value).toString(),
    "SHA-3": CryptoJS.SHA3(input.value).toString(),
  };
};
</script>

<template>
  <div class="tool-card">
    <h2>🔒 Hash加密</h2>
    <div class="input-group">
      <label>输入文本</label>
      <textarea
        v-model="input"
        rows="4"
        placeholder="输入要加密的文本..."
        @input="calculate"
      ></textarea>
    </div>
    <div v-if="Object.keys(results).length">
      <div v-for="(hash, algo) in results" :key="algo" class="input-group">
        <label>{{ algo }}</label>
        <div style="display: flex; gap: 10px">
          <input :value="hash" type="text" readonly style="font-size: 12px" />
          <button class="btn btn-secondary" @click="copy(hash)">
            {{ copied ? "✓" : "复制" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
