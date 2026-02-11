<script setup>
import { ref, computed } from "vue";

const plate = ref("");

// 省份简称
const provinceAbbrs = [
  "京",
  "津",
  "沪",
  "渝",
  "冀",
  "豫",
  "云",
  "辽",
  "黑",
  "湘",
  "皖",
  "鲁",
  "新",
  "苏",
  "浙",
  "赣",
  "鄂",
  "桂",
  "甘",
  "晋",
  "蒙",
  "陕",
  "吉",
  "闽",
  "贵",
  "粤",
  "川",
  "青",
  "藏",
  "琼",
  "宁",
];

// 车牌规则
const patterns = {
  normal:
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤川青藏琼宁][A-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]$/,
  newEnergy:
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤川青藏琼宁][A-Z](([0-9]{5}[DF])|([DF][A-HJ-NP-Z0-9][0-9]{4}))$/,
  newEnergyLarge:
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤川青藏琼宁][A-Z][0-9]{4}[DF]$/,
  embassy: /^使[0-9]{6}$/,
  consulate:
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤川青藏琼宁][A-Z][0-9]{4}领$/,
  hkMacao: /^粤Z[A-HJ-NP-Z0-9]{4}[港澳]$/,
  military: /^[A-Z]{2}[0-9]{5}$/,
  armed:
    /^WJ[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤川青藏琼宁]?[0-9]{4}[A-Z]?$/,
};

const validateResult = computed(() => {
  const p = plate.value.trim().toUpperCase();
  if (!p) return null;

  // 检查各种类型
  if (patterns.newEnergy.test(p) || patterns.newEnergyLarge.test(p)) {
    return { valid: true, type: "新能源车牌", color: "绿色" };
  }
  if (patterns.normal.test(p)) {
    const last = p[p.length - 1];
    if (last === "挂") return { valid: true, type: "挂车号牌", color: "黄色" };
    if (last === "学")
      return { valid: true, type: "教练车号牌", color: "黄色" };
    if (last === "警") return { valid: true, type: "警用车牌", color: "白色" };
    if (last === "港")
      return { valid: true, type: "港澳入境车", color: "黑色" };
    if (last === "澳")
      return { valid: true, type: "港澳入境车", color: "黑色" };
    return { valid: true, type: "普通车牌", color: "蓝色/黄色" };
  }
  if (patterns.embassy.test(p)) {
    return { valid: true, type: "使馆车牌", color: "黑色" };
  }
  if (patterns.consulate.test(p)) {
    return { valid: true, type: "领馆车牌", color: "黑色" };
  }
  if (patterns.hkMacao.test(p)) {
    return { valid: true, type: "粤港/粤澳车牌", color: "黑色" };
  }
  if (patterns.military.test(p)) {
    return { valid: true, type: "军用车牌", color: "白色" };
  }
  if (patterns.armed.test(p)) {
    return { valid: true, type: "武警车牌", color: "白色" };
  }

  // 详细错误分析
  const errors = [];
  if (p.length < 7) errors.push("车牌号长度不足");
  if (p.length > 8) errors.push("车牌号长度过长");
  if (!provinceAbbrs.includes(p[0]) && !["使", "W"].includes(p[0])) {
    errors.push("首位应为省份简称");
  }
  if (p.length >= 2 && !/[A-Z]/.test(p[1]) && p[0] !== "使") {
    errors.push("第二位应为字母(城市代码)");
  }

  return { valid: false, errors };
});

const examples = [
  { plate: "京A12345", desc: "普通蓝牌" },
  { plate: "京AD12345", desc: "新能源小型车" },
  { plate: "京A12345D", desc: "新能源大型车" },
  { plate: "京A1234警", desc: "警用车牌" },
  { plate: "京A1234学", desc: "教练车" },
  { plate: "粤Z1234港", desc: "港澳入境车" },
];
</script>

<template>
  <div class="tool-card">
    <h2>🚗 车牌号校验</h2>
    <div class="input-group">
      <label>输入车牌号</label>
      <input
        v-model="plate"
        type="text"
        placeholder="如: 京A12345"
        maxlength="10"
        style="text-transform: uppercase"
      />
    </div>

    <div
      v-if="validateResult"
      class="result-box"
      :style="{ background: validateResult.valid ? '#dcfce7' : '#fee2e2' }"
    >
      <div v-if="validateResult.valid">
        <div style="font-weight: bold; color: var(--success)">
          ✅ 车牌号格式有效
        </div>
        <div style="margin-top: 8px">类型: {{ validateResult.type }}</div>
        <div>底色: {{ validateResult.color }}</div>
      </div>
      <div v-else>
        <div style="font-weight: bold; color: var(--error)">
          ❌ 车牌号格式无效
        </div>
        <div
          v-for="err in validateResult.errors"
          :key="err"
          style="margin-top: 4px"
        >
          • {{ err }}
        </div>
      </div>
    </div>

    <div style="margin-top: 24px">
      <h4 style="margin-bottom: 12px">示例车牌 (点击填入)</h4>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button
          v-for="ex in examples"
          :key="ex.plate"
          class="btn btn-secondary"
          @click="plate = ex.plate"
        >
          {{ ex.plate }} ({{ ex.desc }})
        </button>
      </div>
    </div>

    <div style="margin-top: 24px">
      <h4 style="margin-bottom: 12px">车牌类型说明</h4>
      <div class="result-box" style="font-size: 13px">
        <div>• 蓝牌: 普通小型车 (7位)</div>
        <div>• 黄牌: 大型车/挂车/教练车</div>
        <div>• 绿牌: 新能源车 (8位，含D或F)</div>
        <div>• 白牌: 军车/警车/武警车</div>
        <div>• 黑牌: 外资/港澳/使领馆车</div>
      </div>
    </div>
  </div>
</template>
