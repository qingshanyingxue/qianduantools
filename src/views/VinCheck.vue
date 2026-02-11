<script setup>
import { ref, computed } from "vue";

const vin = ref("");

// VIN字符对应值
const transliteration = {
  A: 1,
  B: 2,
  C: 3,
  D: 4,
  E: 5,
  F: 6,
  G: 7,
  H: 8,
  J: 1,
  K: 2,
  L: 3,
  M: 4,
  N: 5,
  P: 7,
  R: 9,
  S: 2,
  T: 3,
  U: 4,
  V: 5,
  W: 6,
  X: 7,
  Y: 8,
  Z: 9,
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
};

// 位置权重
const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

// 世界制造商代码 (WMI)
const wmiCodes = {
  "1G": "美国通用",
  "1F": "美国福特",
  "1H": "美国本田",
  "1N": "美国日产",
  "2T": "加拿大丰田",
  "3V": "墨西哥大众",
  "4T": "美国丰田",
  JT: "日本丰田",
  JH: "日本本田",
  JN: "日本日产",
  JM: "日本马自达",
  JS: "日本铃木",
  KM: "韩国现代",
  KN: "韩国起亚",
  LF: "中国一汽",
  LG: "中国广汽",
  LH: "中国东风",
  LJ: "中国江淮",
  LL: "中国奇瑞",
  LS: "中国上汽",
  LV: "中国一汽大众",
  LZ: "中国长安",
  SA: "英国",
  SC: "英国路虎",
  SJ: "英国捷豹",
  VF: "法国雷诺",
  VS: "西班牙",
  WA: "德国奥迪",
  WB: "德国宝马",
  WD: "德国戴姆勒",
  WF: "德国福特",
  WP: "德国保时捷",
  WV: "德国大众",
  YV: "瑞典沃尔沃",
  ZA: "意大利阿尔法",
  ZF: "意大利法拉利",
};

// 年份代码
const yearCodes = {
  A: 2010,
  B: 2011,
  C: 2012,
  D: 2013,
  E: 2014,
  F: 2015,
  G: 2016,
  H: 2017,
  J: 2018,
  K: 2019,
  L: 2020,
  M: 2021,
  N: 2022,
  P: 2023,
  R: 2024,
  S: 2025,
  T: 2026,
  V: 2027,
  W: 2028,
  X: 2029,
  Y: 2030,
  1: 2001,
  2: 2002,
  3: 2003,
  4: 2004,
  5: 2005,
  6: 2006,
  7: 2007,
  8: 2008,
  9: 2009,
};

const validateResult = computed(() => {
  const v = vin.value.trim().toUpperCase();
  if (!v) return null;

  const errors = [];
  const info = {};

  // 长度检查
  if (v.length !== 17) {
    errors.push(`VIN必须为17位，当前${v.length}位`);
    return { valid: false, errors, info };
  }

  // 字符检查 (不能包含I, O, Q)
  if (/[IOQ]/.test(v)) {
    errors.push("VIN不能包含字母 I, O, Q");
  }

  // 格式检查
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(v)) {
    errors.push("VIN只能包含字母(除I,O,Q)和数字");
  }

  // 校验位计算 (第9位)
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const char = v[i];
    const value = transliteration[char];
    if (value === undefined) {
      errors.push(`无效字符: ${char}`);
      continue;
    }
    sum += value * weights[i];
  }
  const checkDigit = sum % 11;
  const expectedCheck = checkDigit === 10 ? "X" : String(checkDigit);

  if (v[8] !== expectedCheck) {
    errors.push(`校验位错误，第9位应为 ${expectedCheck}，实际为 ${v[8]}`);
  }

  // 解析信息
  const wmi = v.substring(0, 2);
  info.manufacturer = wmiCodes[wmi] || "未知制造商";
  info.wmi = v.substring(0, 3);

  const yearCode = v[9];
  info.year = yearCodes[yearCode] || "未知年份";

  info.plant = v[10];
  info.serial = v.substring(11);

  return {
    valid: errors.length === 0,
    errors,
    info,
  };
});

const examples = [
  "LVSHFFAL5GE123456",
  "WVWZZZ3CZWE123456",
  "1HGBH41JXMN109186",
];
</script>

<template>
  <div class="tool-card">
    <h2>🚙 车架号(VIN)校验</h2>
    <div class="input-group">
      <label>输入车架号</label>
      <input
        v-model="vin"
        type="text"
        placeholder="输入17位车架号..."
        maxlength="17"
        style="text-transform: uppercase"
      />
    </div>

    <div
      v-if="validateResult"
      class="result-box"
      :style="{ background: validateResult.valid ? '#dcfce7' : '#fee2e2' }"
    >
      <div style="font-weight: bold; margin-bottom: 10px">
        {{ validateResult.valid ? "✅ 车架号有效" : "❌ 车架号无效" }}
      </div>
      <div v-if="validateResult.errors.length">
        <div
          v-for="err in validateResult.errors"
          :key="err"
          style="color: var(--error)"
        >
          • {{ err }}
        </div>
      </div>
      <div v-if="validateResult.valid" style="margin-top: 10px">
        <div>制造商: {{ validateResult.info.manufacturer }}</div>
        <div>WMI代码: {{ validateResult.info.wmi }}</div>
        <div>生产年份: {{ validateResult.info.year }}</div>
        <div>工厂代码: {{ validateResult.info.plant }}</div>
        <div>生产序号: {{ validateResult.info.serial }}</div>
      </div>
    </div>

    <div style="margin-top: 24px">
      <h4 style="margin-bottom: 12px">示例VIN (点击填入)</h4>
      <div class="btn-group">
        <button
          v-for="ex in examples"
          :key="ex"
          class="btn btn-secondary"
          @click="vin = ex"
        >
          {{ ex }}
        </button>
      </div>
    </div>

    <div style="margin-top: 24px">
      <h4 style="margin-bottom: 12px">VIN结构说明</h4>
      <div class="result-box" style="font-size: 13px">
        <div>• 1-3位: WMI (世界制造商识别码)</div>
        <div>• 4-8位: VDS (车辆说明部分)</div>
        <div>• 9位: 校验位</div>
        <div>• 10位: 生产年份</div>
        <div>• 11位: 装配工厂</div>
        <div>• 12-17位: 生产序号</div>
      </div>
    </div>
  </div>
</template>
