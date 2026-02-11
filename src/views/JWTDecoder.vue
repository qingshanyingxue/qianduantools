<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const token = ref("");
const { copied, copy } = useClipboard();

const decoded = computed(() => {
  if (!token.value) return null;
  try {
    const parts = token.value.split(".");
    if (parts.length !== 3) throw new Error("Invalid JWT format");

    const decodeBase64 = (str) => {
      const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(escape(atob(base64))));
    };

    const header = decodeBase64(parts[0]);
    const payload = decodeBase64(parts[1]);

    // Check expiration
    let expInfo = null;
    if (payload.exp) {
      const expDate = new Date(payload.exp * 1000);
      const now = new Date();
      expInfo = {
        date: expDate.toLocaleString("zh-CN"),
        expired: expDate < now,
      };
    }

    return { header, payload, signature: parts[2], expInfo };
  } catch (e) {
    return { error: e.message };
  }
});

const sampleToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE5MTYyMzkwMjJ9.4S5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5";
</script>

<template>
  <div class="tool-card">
    <h2>🎫 JWT解析</h2>
    <div class="input-group">
      <label>JWT Token</label>
      <textarea
        v-model="token"
        rows="4"
        placeholder="粘贴JWT Token..."
      ></textarea>
    </div>
    <div class="btn-group">
      <button class="btn btn-secondary" @click="token = sampleToken">
        示例Token
      </button>
      <button class="btn btn-secondary" @click="token = ''">清空</button>
    </div>

    <div v-if="decoded">
      <div v-if="decoded.error" class="result-box" style="color: var(--error)">
        ❌ {{ decoded.error }}
      </div>
      <template v-else>
        <div class="input-group" style="margin-top: 20px">
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <label>Header</label>
            <button
              class="btn btn-secondary"
              style="padding: 4px 12px"
              @click="copy(JSON.stringify(decoded.header, null, 2))"
            >
              复制
            </button>
          </div>
          <div class="result-box" style="background: #fef3c7">
            {{ JSON.stringify(decoded.header, null, 2) }}
          </div>
        </div>

        <div class="input-group">
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <label>Payload</label>
            <button
              class="btn btn-secondary"
              style="padding: 4px 12px"
              @click="copy(JSON.stringify(decoded.payload, null, 2))"
            >
              复制
            </button>
          </div>
          <div class="result-box" style="background: #dbeafe">
            {{ JSON.stringify(decoded.payload, null, 2) }}
          </div>
        </div>

        <div v-if="decoded.expInfo" class="input-group">
          <label>过期时间</label>
          <div
            class="result-box"
            :style="{
              background: decoded.expInfo.expired ? '#fee2e2' : '#dcfce7',
            }"
          >
            {{ decoded.expInfo.date }}
            <span
              :style="{
                color: decoded.expInfo.expired
                  ? 'var(--error)'
                  : 'var(--success)',
                fontWeight: 'bold',
                marginLeft: '10px',
              }"
            >
              {{ decoded.expInfo.expired ? "已过期" : "有效" }}
            </span>
          </div>
        </div>

        <div class="input-group">
          <label>Signature</label>
          <div
            class="result-box"
            style="background: #fce7f3; font-size: 12px; word-break: break-all"
          >
            {{ decoded.signature }}
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
